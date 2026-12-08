import ControlContext from "@/contexts/ControlContext";
import { useCallback, useMemo, useState } from "react";
import type { ControlType } from "@/types/controls";
import type { ControlPropType } from "@/types/controlProps";
import type {
  ControlLabelType,
  GroupNameType,
  ListenerType,
  ValueControlTypeName,
} from "./ControlProvider.types";
import { useListen, useProcessor } from "./ControlProvider.hooks";

const ControlProvider = ({ children }: { children: React.ReactNode }) => {
  const [controlProps, setControlProps] = useState<
    Map<GroupNameType, Map<ControlLabelType, ControlPropType>>
  >(new Map());
  const [listeners, setListeners] = useState<
    ListenerType<ValueControlTypeName>[]
  >([]);

  const { process, updateControlPropValue } = useProcessor(setControlProps);
  useListen(listeners, updateControlPropValue);

  const add = useCallback(
    (groupName: GroupNameType, controlsToAdd: ControlType[]) => {
      setControlProps((prevOuterMap) => {
        const nextOuterMap = new Map(prevOuterMap);

        const prevInnerMap = nextOuterMap.get(groupName);
        const nextInnerMap = new Map<ControlLabelType, ControlPropType>(
          prevInnerMap,
        );
        controlsToAdd.forEach((control) => {
          const controlProp = process(groupName, control);
          nextInnerMap.set(controlProp.label, controlProp);
        });

        nextOuterMap.set(groupName, nextInnerMap);
        return nextOuterMap;
      });
      setListeners((prev) => {
        const newListeners: ListenerType<ValueControlTypeName>[] = [];
        controlsToAdd.forEach((control) => {
          if ("listen" in control && control.listen) {
            const { type, label, initValue, listen } = control;
            newListeners.push({
              groupName,
              label,
              type,
              prevValue: initValue,
              listen,
            });
          }
        });
        return newListeners.length > 0 ? [...prev, ...newListeners] : prev;
      });
    },
    [process],
  );

  const remove = useCallback(
    (groupName: GroupNameType, controlLabelsToRemove: string[]) => {
      setControlProps((prevOuterMap) => {
        if (!prevOuterMap.get(groupName)) return prevOuterMap;
        const nextOuterMap = new Map(prevOuterMap);

        const prevInnerMap = nextOuterMap.get(groupName);
        const nextInnerMap = new Map<ControlLabelType, ControlPropType>(
          prevInnerMap,
        );
        controlLabelsToRemove.forEach((label) => {
          nextInnerMap.delete(label);
        });

        nextOuterMap.set(groupName, nextInnerMap);
        return nextOuterMap;
      });
      setListeners((prev) =>
        prev.filter(
          (listener) =>
            !(
              listener.groupName === groupName &&
              controlLabelsToRemove.includes(listener.label)
            ),
        ),
      );
    },
    [],
  );

  const removeGroup = useCallback((groupName: string) => {
    setControlProps((prevOuterMap) => {
      if (!prevOuterMap.get(groupName)) return prevOuterMap;
      const nextOuterMap = new Map(prevOuterMap);
      nextOuterMap.delete(groupName);
      return nextOuterMap;
    });
    setListeners((prev) =>
      prev.filter((listener) => listener.groupName !== groupName),
    );
  }, []);

  const clearAll = useCallback(() => {
    setControlProps(new Map());
    setListeners([]);
  }, []);

  const value = useMemo(
    () => ({
      controls: controlProps,
      add,
      remove,
      removeGroup,
      clearAll,
    }),
    [controlProps, add, remove, removeGroup, clearAll],
  );

  return <ControlContext value={value}>{children}</ControlContext>;
};

export default ControlProvider;

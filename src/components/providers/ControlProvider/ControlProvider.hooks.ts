import { useCallback, useEffect, useRef } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { ControlPropType } from "@/types/controlProps";
import type {
  ControlLabelType,
  ControlValue,
  GroupNameType,
  ListenerType,
  UpdateControlPropValueType,
  ValueControlTypeName,
} from "./ControlProvider.types";
import { isControlPropType } from "./ControlProvider.utils";
import type { ControlType } from "@/types/controls";

export const useProcessor = (
  setControlProps: Dispatch<
    SetStateAction<Map<string, Map<string, ControlPropType>>>
  >,
) => {
  const updateControlPropValue: UpdateControlPropValueType = useCallback(
    <T extends ValueControlTypeName>(
      groupName: GroupNameType,
      label: ControlLabelType,
      type: T,
      value: ControlValue<T>,
    ) => {
      setControlProps((prevOuterMap) => {
        const prevControlProp = prevOuterMap.get(groupName)?.get(label);
        if (!prevControlProp || !isControlPropType(prevControlProp, type)) {
          return prevOuterMap;
        }
        if ("value" in prevControlProp && prevControlProp.value === value) {
          return prevOuterMap;
        }

        const nextOuterMap = new Map(prevOuterMap);
        const prevInnerMap = nextOuterMap.get(groupName);
        const nextInnerMap = new Map(prevInnerMap);
        nextInnerMap.set(label, { ...prevControlProp, value });

        nextOuterMap.set(groupName, nextInnerMap);
        return nextOuterMap;
      });
    },
    [setControlProps],
  );

  const createOnChange = useCallback(
    <T extends ValueControlTypeName>(
      groupName: GroupNameType,
      label: ControlLabelType,
      type: T,
      update?: (value: ControlValue<T>) => void,
    ) =>
      (value: ControlValue<T>) => {
        updateControlPropValue(groupName, label, type, value);
        update?.(value);
      },
    [updateControlPropValue],
  );

  const process = useCallback(
    (groupName: GroupNameType, control: ControlType): ControlPropType => {
      switch (control.type) {
        case "range": {
          const { initValue, update, listen, ...rest } = control;
          void listen;
          return {
            value: initValue,
            onChange: createOnChange(
              groupName,
              control.label,
              control.type,
              update,
            ),
            ...rest,
          };
        }
        case "checkbox": {
          const { initValue, update, listen, ...rest } = control;
          void listen;
          return {
            value: initValue,
            onChange: createOnChange(
              groupName,
              control.label,
              control.type,
              update,
            ),
            ...rest,
          };
        }
        case "text-input": {
          const { initValue, update, listen, ...rest } = control;
          void listen;
          return {
            value: initValue,
            onChange: createOnChange(
              groupName,
              control.label,
              control.type,
              update,
            ),
            ...rest,
          };
        }
        case "select": {
          const { initValue, update, listen, ...rest } = control;
          void listen;
          return {
            value: initValue,
            onChange: createOnChange(
              groupName,
              control.label,
              control.type,
              update,
            ),
            ...rest,
          };
        }
        case "color": {
          const { initValue, update, listen, ...rest } = control;
          void listen;
          return {
            value: initValue,
            onChange: createOnChange(
              groupName,
              control.label,
              control.type,
              update,
            ),
            ...rest,
          };
        }
        case "texture": {
          const { initValue, update, listen, ...rest } = control;
          void listen;
          return {
            value: initValue,
            onChange: createOnChange(
              groupName,
              control.label,
              control.type,
              update,
            ),
            ...rest,
          };
        }
        case "plain-text":
        case "image-view": {
          return control;
        }
      }
    },
    [createOnChange],
  );

  return { process, updateControlPropValue };
};

export const useListen = (
  listeners: ListenerType<ValueControlTypeName>[],
  updateControlProp: UpdateControlPropValueType,
) => {
  const rafIdRef = useRef<number>(null);

  useEffect(() => {
    if (listeners.length === 0) return;

    const loop = () => {
      listeners.forEach((listener) => {
        const { groupName, label, type, prevValue, listen } = listener;
        const value = listen();
        if (value !== prevValue) {
          updateControlProp(groupName, label, type, value);
          listener.prevValue = value;
        }
      });
      rafIdRef.current = requestAnimationFrame(loop);
    };
    rafIdRef.current = requestAnimationFrame(loop);

    return () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [listeners, updateControlProp]);
};

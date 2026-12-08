import { memo, useCallback } from "react";
import ControlGrid from "./ControlGrid";
import ColorPicker, {
  type HSBObject,
  hsbObjToHex,
} from "@jinni-labs/ui/ColorPicker";
import Text from "@jinni-labs/ui/Text";
import type { ColorControlPropType } from "@/types/controlProps";

const ColorControl = ({ label, value, onChange }: ColorControlPropType) => {
  const onColorChange = useCallback(
    (_: Event | React.SyntheticEvent, value: HSBObject) => {
      const hex = hsbObjToHex(value);
      onChange(hex);
    },
    [onChange],
  );

  return (
    <ControlGrid>
      <Text className="typo-label-medium wrap-break-word select-none">
        {label}
      </Text>
      <ColorPicker
        className="col-span-2"
        defaultValue={value}
        onChange={onColorChange}
      />
    </ControlGrid>
  );
};

export default memo(ColorControl);

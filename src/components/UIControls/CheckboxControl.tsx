import { memo, useCallback } from "react";
import ControlGrid from "./ControlGrid";
import Checkbox from "@jinni-labs/ui/Checkbox";
import Text from "@jinni-labs/ui/Text";
import type { CheckboxControlPropType } from "@/types/controlProps";

const CheckboxControl = ({
  label,
  value,
  onChange,
}: CheckboxControlPropType) => {
  const onCheckboxChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onChange(event.target.checked);
    },
    [onChange],
  );

  return (
    <ControlGrid>
      <Text className="typo-label-medium wrap-break-word select-none">
        {label}
      </Text>
      <Checkbox
        className="col-span-2"
        checked={value}
        onChange={onCheckboxChange}
        size="sm"
      />
    </ControlGrid>
  );
};

export default memo(CheckboxControl);

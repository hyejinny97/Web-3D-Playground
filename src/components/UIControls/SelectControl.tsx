import { memo, useCallback } from "react";
import ControlGrid from "./ControlGrid";
import Select from "@jinni-labs/ui/Select";
import Option, { type OptionValueType } from "@jinni-labs/ui/Option";
import Text from "@jinni-labs/ui/Text";
import type { SelectControlPropType } from "@/types/controlProps";

const SelectControl = ({
  label,
  options,
  value,
  onChange,
}: SelectControlPropType) => {
  const onSelectChange = useCallback(
    (_: Event | React.SyntheticEvent, value: OptionValueType) => {
      onChange(value);
    },
    [onChange],
  );

  return (
    <ControlGrid>
      <Text className="typo-label-medium wrap-break-word select-none">
        {label}
      </Text>
      <Select
        className="col-span-2 min-w-0! w-full!"
        defaultValue={value}
        onChange={onSelectChange}
        size="sm"
      >
        {options.map(({ label, value }) => (
          <Option key={value} value={value}>
            {label}
          </Option>
        ))}
      </Select>
    </ControlGrid>
  );
};

export default memo(SelectControl);

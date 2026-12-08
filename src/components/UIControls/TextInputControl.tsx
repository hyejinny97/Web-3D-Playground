import { memo, useCallback } from "react";
import ControlGrid from "./ControlGrid";
import Input from "@jinni-labs/ui/Input";
import Text from "@jinni-labs/ui/Text";
import type { TextInputControlPropType } from "@/types/controlProps";

const TextInputControl = ({
  label,
  value,
  onChange,
}: TextInputControlPropType) => {
  const onInputChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onChange(event.target.value);
    },
    [onChange],
  );

  return (
    <ControlGrid>
      <Text className="typo-label-medium wrap-break-word select-none">
        {label}
      </Text>
      <Input
        className="col-span-2 min-w-0! w-full!"
        type="text"
        defaultValue={value}
        onChange={onInputChange}
        size="sm"
      />
    </ControlGrid>
  );
};

export default memo(TextInputControl);

import { memo, useCallback } from "react";
import ControlGrid from "./ControlGrid";
import Text from "@jinni-labs/ui/Text";
import Slider, { type SliderValueType } from "@jinni-labs/ui/Slider";
import NumberInput, { type ValueType } from "@jinni-labs/ui/NumberInput";
import type { RangeControlPropType } from "@/types/controlProps";

const RangeControl = ({
  label,
  min = 1,
  max = 5,
  step = 1,
  marks = false,
  value,
  onChange,
}: RangeControlPropType) => {
  const onSliderChange = useCallback(
    (_: React.SyntheticEvent | Event, val: SliderValueType) => {
      const newValue = val as number;
      onChange(newValue);
    },
    [onChange],
  );

  const onNumberInputChange = useCallback(
    (_: React.SyntheticEvent | Event, val: ValueType) => {
      const newValue = val as number;
      onChange(newValue);
    },
    [onChange],
  );

  return (
    <ControlGrid>
      <Text className="typo-label-medium wrap-break-word select-none">
        {label}
      </Text>
      <Slider
        value={value}
        onChange={onSliderChange}
        min={min}
        max={max}
        step={step}
        size="md"
        marks={marks}
      />
      <NumberInput
        className="min-w-full! w-full! [&_input]:px-2.5!"
        value={value}
        onChange={onNumberInputChange}
        min={min}
        max={max}
        step={step}
        size="sm"
      />
    </ControlGrid>
  );
};

export default memo(RangeControl);

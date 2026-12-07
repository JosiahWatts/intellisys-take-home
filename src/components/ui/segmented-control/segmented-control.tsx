import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { useId } from "react";
import {
  segmentedControl,
  segmentedControlGroup,
  segmentedControlLabel,
  segmentedControlOption,
} from "./segmented-control.css";

export interface SegmentedControlOption<Value extends string> {
  value: Value;
  label: string;
}

export interface SegmentedControlProps<Value extends string> {
  label: string;
  options: readonly SegmentedControlOption<Value>[];
  value: Value;
  onValueChange: (value: Value) => void;
}

export function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  onValueChange,
}: SegmentedControlProps<Value>) {
  const labelId = useId();

  return (
    <div className={segmentedControl}>
      <span id={labelId} className={segmentedControlLabel}>
        {label}
      </span>
      <RadioGroup
        aria-labelledby={labelId}
        className={segmentedControlGroup}
        value={value}
        onValueChange={onValueChange}
      >
        {options.map((option) => (
          <Radio.Root key={option.value} value={option.value} className={segmentedControlOption}>
            {option.label}
          </Radio.Root>
        ))}
      </RadioGroup>
    </div>
  );
}

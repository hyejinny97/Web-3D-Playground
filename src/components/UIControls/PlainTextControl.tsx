import { memo } from "react";
import ControlGrid from "./ControlGrid";
import Text from "@jinni-labs/ui/Text";
import type { PlainTextControlPropType } from "@/types/controlProps";

const PlainTextControl = ({ label, content }: PlainTextControlPropType) => {
  return (
    <ControlGrid>
      <Text className="typo-label-medium wrap-break-word select-none">
        {label}
      </Text>
      <Text className="col-span-2 typo-label-small text-(--jinni-color-gray-600)!">
        {content}
      </Text>
    </ControlGrid>
  );
};

export default memo(PlainTextControl);

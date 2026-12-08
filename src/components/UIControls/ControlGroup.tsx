import { memo } from "react";
import AccordionItem from "@jinni-labs/ui/AccordionItem";
import AccordionSummary from "@jinni-labs/ui/AccordionSummary";
import AccordionDetails from "@jinni-labs/ui/AccordionDetails";
import List from "@jinni-labs/ui/List";
import ListItem from "@jinni-labs/ui/ListItem";
import type { ControlPropType } from "@/types/controlProps";
import { getControlByType } from "./UIControls.utils";

const ControlGroup = ({
  groupName,
  controlProps,
}: {
  groupName: string;
  controlProps: Map<string, ControlPropType>;
}) => (
  <AccordionItem defaultExpanded>
    <AccordionSummary className="typo-title-small p-2!">
      {groupName}
    </AccordionSummary>
    <AccordionDetails className="p-0!">
      <List className="p-0!">
        {[...controlProps].map(([label, controlProp]) => (
          <ListItem key={label} className="p-1!">
            {getControlByType(controlProp)}
          </ListItem>
        ))}
      </List>
    </AccordionDetails>
  </AccordionItem>
);

export default memo(ControlGroup);

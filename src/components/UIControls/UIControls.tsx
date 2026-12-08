import useControl from "@/hooks/useControl";
import Box, { type BoxProps } from "@jinni-labs/ui/Box";
import Accordion from "@jinni-labs/ui/Accordion";
import ControlGroup from "./ControlGroup";

const UIControls = (props: BoxProps) => {
  const { controls } = useControl();

  if (controls.size === 0) return null;

  return (
    <Box
      className="absolute top-3.75 left-3.75 px-3 py-1.5 bg-(--jinni-color-surface-container-lowest)"
      round="sm"
      elevation={5}
      {...props}
    >
      <Accordion className="min-w-75 w-75 max-h-[80vh] overflow-y-auto">
        {[...controls].map(([groupName, controlProps]) => (
          <ControlGroup
            key={groupName}
            groupName={groupName}
            controlProps={controlProps}
          />
        ))}
      </Accordion>
    </Box>
  );
};

export default UIControls;

import RangeControl from "./RangeControl";
import CheckboxControl from "./CheckboxControl";
import PlainTextControl from "./PlainTextControl";
import TextInputControl from "./TextInputControl";
import SelectControl from "./SelectControl";
import ColorControl from "./ColorControl";
import TextureControl from "./TextureControl";
import ImageViewControl from "./ImageViewControl";
import type { ControlPropType } from "@/types/controlProps";

export const getControlByType = (control: ControlPropType) => {
  switch (control.type) {
    case "range":
      return <RangeControl {...control} />;
    case "checkbox":
      return <CheckboxControl {...control} />;
    case "plain-text":
      return <PlainTextControl {...control} />;
    case "text-input":
      return <TextInputControl {...control} />;
    case "select":
      return <SelectControl {...control} />;
    case "color":
      return <ColorControl {...control} />;
    case "texture":
      return <TextureControl {...control} />;
    case "image-view":
      return <ImageViewControl {...control} />;
  }
};

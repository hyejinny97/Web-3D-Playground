import type { HEX } from "@jinni-labs/ui/types";

type BaseControlPropType = {
  label: string;
};

export interface RangeControlPropType extends BaseControlPropType {
  type: "range";
  min?: number;
  max?: number;
  step?: number;
  marks?: boolean;
  value: number;
  onChange: (value: number) => void;
}

export interface CheckboxControlPropType extends BaseControlPropType {
  type: "checkbox";
  value: boolean;
  onChange: (value: boolean) => void;
}

export interface PlainTextControlPropType extends BaseControlPropType {
  type: "plain-text";
  content: string;
}

export interface TextInputControlPropType extends BaseControlPropType {
  type: "text-input";
  value: string;
  onChange: (value: string) => void;
}

export interface SelectControlPropType extends BaseControlPropType {
  type: "select";
  options: { label: string; value: string | number }[];
  value: string | number;
  onChange: (value: string | number) => void;
}

export interface ColorControlPropType extends BaseControlPropType {
  type: "color";
  value: HEX;
  onChange: (value: HEX) => void;
}

export interface TextureControlPropType extends BaseControlPropType {
  type: "texture";
  imageUrl: string;
  value: boolean;
  onChange: (value: boolean) => void;
}

export interface ImageViewControlPropType extends BaseControlPropType {
  type: "image-view";
  imageUrl: string;
}

export type ControlPropType =
  | RangeControlPropType
  | CheckboxControlPropType
  | PlainTextControlPropType
  | TextInputControlPropType
  | SelectControlPropType
  | ColorControlPropType
  | TextureControlPropType
  | ImageViewControlPropType;

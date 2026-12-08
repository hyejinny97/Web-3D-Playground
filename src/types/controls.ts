import type { HEX } from "@jinni-labs/ui/types";

interface BaseControlType {
  label: string;
}

export interface RangeControlType extends BaseControlType {
  type: "range";
  min?: number;
  max?: number;
  step?: number;
  marks?: boolean;
  initValue: number;
  update?: (value: number) => void;
  listen?: () => number;
}

export interface CheckboxControlType extends BaseControlType {
  type: "checkbox";
  initValue: boolean;
  update?: (value: boolean) => void;
  listen?: () => boolean;
}

export interface PlainTextControlType extends BaseControlType {
  type: "plain-text";
  content: string;
}

export interface TextInputControlType extends BaseControlType {
  type: "text-input";
  initValue: string;
  update?: (value: string) => void;
  listen?: () => string;
}

export interface SelectControlType extends BaseControlType {
  type: "select";
  options: { label: string; value: string | number }[];
  initValue: string | number;
  update?: (value: string | number) => void;
  listen?: () => string | number;
}

export interface ColorControlType extends BaseControlType {
  type: "color";
  initValue: HEX;
  update?: (value: HEX) => void;
  listen?: () => HEX;
}

export interface TextureControlType extends BaseControlType {
  type: "texture";
  imageUrl: string;
  initValue: boolean;
  update?: (value: boolean) => void;
  listen?: () => boolean;
}

export interface ImageViewControlType extends BaseControlType {
  type: "image-view";
  imageUrl: string;
}

export type ControlType =
  | RangeControlType
  | CheckboxControlType
  | PlainTextControlType
  | TextInputControlType
  | SelectControlType
  | ColorControlType
  | TextureControlType
  | ImageViewControlType;

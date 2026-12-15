export const TILE1_COLOR = "#d4d4d8" as const;

export const TILE2_COLOR = "#ffffff" as const;

export const PLANE_SIZE = {
  width: 15,
  height: 8,
} as const;

export const SPHERE_RADIUS = 1 as const;

export const LIGHTS = {
  ambient: "AmbientLight",
  hemisphere: "HemiSphereLight",
  directional: "DirectionalLight",
  point: "PointLight",
  spot: "SpotLight",
  rectArea: "RectAreaLight",
} as const;

export const TILE1_COLOR = "#d4d4d8" as const;

export const TILE2_COLOR = "#ffffff" as const;

export const PLANE_SIZE = {
  width: 10,
  height: 8,
} as const;

export const SPHERE_RADIUS = 1 as const;

export const LIGHTS = {
  directional: "DirectionalLight",
  point: "PointLight",
  spot: "SpotLight",
} as const;

export const DEFAULT_SHADOW_OPTIONS = {
  mapSize: Math.pow(2, 9),
  radius: 1,
} as const;

export const DEFAULT_SHADOW_CAMERA_OPTIONS = {
  showHelper: true,
  near: 1,
  far: 10,
} as const;

export const DEFAULT_LIGHT_OPTIONS = {
  showHelper: true,
  positionX: PLANE_SIZE.width / 5,
  positionY: SPHERE_RADIUS * 6,
  positionZ: -PLANE_SIZE.height / 6,
} as const;

export const WALL_HEIGHT = DEFAULT_LIGHT_OPTIONS.positionY;

export const MODEL_NAME = {
  wall: "wall",
} as const;

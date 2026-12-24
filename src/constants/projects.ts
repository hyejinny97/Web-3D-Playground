import { TAGS, type ProjectType } from "./tags";
import { lazy } from "react";
import image_url_basic_geometries from "@/assets/images/projects/basic_geometries.png";
import image_url_polyhedron_geometry from "@/assets/images/projects/polyhedron_geometry.png";
import image_url_extrude_geometry from "@/assets/images/projects/extrude_geometry.png";
import image_url_text_geometry from "@/assets/images/projects/text_geometry.png";
import image_url_shape_geometry from "@/assets/images/projects/shape_geometry.png";
import image_url_korea from "@/assets/images/projects/korea.png";
import image_url_lathe_geometry from "@/assets/images/projects/lathe_geometry.png";
import image_url_parametric_geometry from "@/assets/images/projects/parametric_geometry.png";
import image_url_wireframe_edges_geometry from "@/assets/images/projects/wireframe_edges_geometry.png";
import image_url_tube_geometry from "@/assets/images/projects/tube_geometry.png";
import image_url_mesh_materials from "@/assets/images/projects/mesh_materials.png";
import image_url_line_materials from "@/assets/images/projects/line_materials.png";
import image_url_point_materials from "@/assets/images/projects/point_materials.png";
import image_url_texture_mapping from "@/assets/images/projects/texture_mapping.png";
import image_url_texture_properties from "@/assets/images/projects/texture_properties.png";
import image_url_texture_mipmaps from "@/assets/images/projects/texture_mipmaps.png";
import image_url_basic_transform from "@/assets/images/projects/basic_transform.png";
import image_url_solar_system from "@/assets/images/projects/solar_system.png";
import image_url_gltf_model from "@/assets/images/projects/gltf_model.png";
import image_url_follow_curve from "@/assets/images/projects/follow_curve.png";
import image_url_animated_model from "@/assets/images/projects/animated_model.png";
import image_url_clone_model from "@/assets/images/projects/clone_model.png";
import image_url_move_character from "@/assets/images/projects/move_character.png";
import image_url_fire_cannon from "@/assets/images/projects/fire_cannon.png";
import image_url_cross_bridge from "@/assets/images/projects/cross_bridge.png";
import image_url_cloth_simulation from "@/assets/images/projects/cloth_simulation.png";
import image_url_open_door from "@/assets/images/projects/open_door.png";
import image_url_grab_doll from "@/assets/images/projects/grab_doll.png";
import image_url_hit_punching_bag from "@/assets/images/projects/hit_punching_bag.png";
import image_url_bees_flowers from "@/assets/images/projects/bees_flowers.png";
import image_url_orca_seal from "@/assets/images/projects/orca_seal.png";
import image_url_wild_geese from "@/assets/images/projects/wild_geese.png";
import image_url_bullfight from "@/assets/images/projects/bullfight.png";
import image_url_lion_buffalos from "@/assets/images/projects/lion_buffalos.png";
import image_url_stone_path from "@/assets/images/projects/stone_path.png";
import image_url_cameras from "@/assets/images/projects/cameras.png";
import image_url_camera_controls from "@/assets/images/projects/camera_controls.png";
import image_url_lights from "@/assets/images/projects/lights.png";
import image_url_shadow from "@/assets/images/projects/shadow.png";
import image_url_beam_projector from "@/assets/images/projects/beam_projector.png";
import image_url_scene_background from "@/assets/images/projects/scene_background.png";
import image_url_dynamic_env_map from "@/assets/images/projects/dynamic_env_map.png";
import image_url_fogs from "@/assets/images/projects/fogs.png";

export const BASIC_PROJECT: ProjectType = {
  id: "base",
  title: "",
  tags: [],
  component: lazy(() => import("@/components/projects/BasicCanvas")),
};

const MODEL_PROJECTS: ProjectType[] = [
  {
    id: "geometries",
    title: "Basic geometries",
    imageUrl: image_url_basic_geometries,
    tags: [TAGS.geometry, TAGS.raycaster],
    component: lazy(() => import("@/components/projects/GeometriesCanvas")),
  },
  {
    id: "polyhedron-geometry",
    title: "PolyhedronGeometry",
    imageUrl: image_url_polyhedron_geometry,
    tags: [TAGS.geometry, TAGS.raycaster],
    component: lazy(
      () => import("@/components/projects/PolyhedronGeometryCanvas"),
    ),
  },
  {
    id: "shape-geometry",
    title: "ShapeGeometry",
    imageUrl: image_url_shape_geometry,
    tags: [TAGS.geometry],
    component: lazy(() => import("@/components/projects/ShapeGeometryCanvas")),
  },
  {
    id: "extrude-geometry",
    title: "ExtrudeGeometry",
    imageUrl: image_url_extrude_geometry,
    tags: [TAGS.geometry, TAGS.raycaster],
    component: lazy(
      () => import("@/components/projects/ExtrudeGeometryCanvas"),
    ),
  },
  {
    id: "text-geometry",
    title: "TextGeometry",
    imageUrl: image_url_text_geometry,
    tags: [TAGS.geometry],
    component: lazy(() => import("@/components/projects/TextGeometryCanvas")),
  },
  {
    id: "lathe-geometry",
    title: "LatheGeometry",
    imageUrl: image_url_lathe_geometry,
    tags: [TAGS.geometry],
    component: lazy(() => import("@/components/projects/LatheGeometryCanvas")),
  },
  {
    id: "parametric-geometry",
    title: "ParametricGeometry",
    imageUrl: image_url_parametric_geometry,
    tags: [TAGS.geometry],
    component: lazy(
      () => import("@/components/projects/ParametricGeometryCanvas"),
    ),
  },
  {
    id: "edges-geometry",
    title: "Wireframe/EdgesGeometry",
    imageUrl: image_url_wireframe_edges_geometry,
    tags: [TAGS.geometry, TAGS.raycaster],
    component: lazy(() => import("@/components/projects/EdgesGeometryCanvas")),
  },
  {
    id: "tube-geometry",
    title: "TubeGeometry",
    imageUrl: image_url_tube_geometry,
    tags: [TAGS.geometry],
    component: lazy(() => import("@/components/projects/TubeGeometryCanvas")),
  },
  {
    id: "korea",
    title: "Korea",
    imageUrl: image_url_korea,
    tags: [TAGS.geometry, TAGS.raycaster],
    component: lazy(() => import("@/components/projects/KoreaCanvas")),
  },
  {
    id: "mesh-materials",
    title: "Mesh Materials",
    imageUrl: image_url_mesh_materials,
    tags: [TAGS.material, TAGS.raycaster],
    component: lazy(() => import("@/components/projects/MeshMaterialsCanvas")),
  },
  {
    id: "line-materials",
    title: "Line Materials",
    imageUrl: image_url_line_materials,
    tags: [TAGS.material, TAGS.raycaster],
    component: lazy(() => import("@/components/projects/LineMaterialsCanvas")),
  },
  {
    id: "point-materials",
    title: "Point Materials",
    imageUrl: image_url_point_materials,
    tags: [TAGS.material],
    component: lazy(() => import("@/components/projects/PointMaterialsCanvas")),
  },
  {
    id: "texture-mapping",
    title: "Texture Mapping",
    imageUrl: image_url_texture_mapping,
    tags: [TAGS.material],
    component: lazy(() => import("@/components/projects/TextureMappingCanvas")),
  },
  {
    id: "texture-properties",
    title: "Texture Properties",
    imageUrl: image_url_texture_properties,
    tags: [TAGS.material],
    component: lazy(
      () => import("@/components/projects/TexturePropertiesCanvas"),
    ),
  },
  {
    id: "texture-mipmaps",
    title: "Texture Mipmaps and MinFilter",
    imageUrl: image_url_texture_mipmaps,
    tags: [TAGS.material],
    component: lazy(() => import("@/components/projects/TextureMipmapsCanvas")),
  },
  {
    id: "dynamic-environment-map",
    title: "Dynamic Environment Map",
    imageUrl: image_url_dynamic_env_map,
    tags: [TAGS.material],
    component: lazy(() => import("@/components/projects/DynamicEnvMapCanvas")),
  },
  {
    id: "basic-transform",
    title: "Basics of transform",
    imageUrl: image_url_basic_transform,
    tags: [TAGS.transform],
    component: lazy(() => import("@/components/projects/BasicTransformCanvas")),
  },
  {
    id: "solar-system",
    title: "Solar system",
    imageUrl: image_url_solar_system,
    tags: [TAGS.transform],
    component: lazy(() => import("@/components/projects/SolarSystemCanvas")),
  },
];

const THREE_D_FILE_PROJECTS: ProjectType[] = [
  {
    id: "gltf-model",
    title: "GLTF Model",
    imageUrl: image_url_gltf_model,
    tags: [TAGS.gltf],
    component: lazy(
      () => import("@/components/projects/GLTFModelCanvas/index"),
    ),
  },
  {
    id: "follow-curve",
    title: "Follow a curve",
    imageUrl: image_url_follow_curve,
    tags: [TAGS.gltf],
    component: lazy(
      () => import("@/components/projects/FollowCurveCanvas/index"),
    ),
  },
  {
    id: "animated-model",
    title: "Animated Model",
    imageUrl: image_url_animated_model,
    tags: [TAGS.gltf, TAGS.animation],
    component: lazy(() => import("@/components/projects/AnimatedModelCanvas")),
  },
  {
    id: "clone-model",
    title: "Clone Model",
    imageUrl: image_url_clone_model,
    tags: [TAGS.gltf, TAGS.animation],
    component: lazy(() => import("@/components/projects/CloneModelCanvas")),
  },
  {
    id: "move-character",
    title: "Move a character",
    imageUrl: image_url_move_character,
    tags: [TAGS.gltf, TAGS.animation],
    component: lazy(() => import("@/components/projects/MoveCharacterCanvas")),
  },
];

const PHYSICS_PROJECTS: ProjectType[] = [
  {
    id: "fire-cannon",
    title: "Fire a cannon",
    imageUrl: image_url_fire_cannon,
    tags: [TAGS.cannon, TAGS.gltf],
    component: lazy(
      () => import("@/components/projects/FireCannonCanvas/index"),
    ),
  },
  {
    id: "cross-bridge",
    title: "Cross a bridge",
    imageUrl: image_url_cross_bridge,
    tags: [TAGS.cannon, TAGS.lock, TAGS.gltf],
    component: lazy(() => import("@/components/projects/CrossBridgeCanvas")),
  },
  {
    id: "cloth-simulation",
    title: "Cloth simulation",
    imageUrl: image_url_cloth_simulation,
    tags: [TAGS.cannon, TAGS.distance],
    component: lazy(
      () => import("@/components/projects/ClothSimulationCanvas"),
    ),
  },
  {
    id: "open-door",
    title: "Open the door",
    imageUrl: image_url_open_door,
    tags: [TAGS.cannon, TAGS.hinge, TAGS.raycaster, TAGS.gltf],
    component: lazy(() => import("@/components/projects/OpenDoorCanvas")),
  },
  {
    id: "grab-doll",
    title: "Grab a doll",
    imageUrl: image_url_grab_doll,
    tags: [TAGS.cannon, TAGS.point, TAGS.raycaster, TAGS.gltf],
    component: lazy(() => import("@/components/projects/GrabDollCanvas")),
  },
  {
    id: "hit-punching-bag",
    title: "Hit a punching bag",
    imageUrl: image_url_hit_punching_bag,
    tags: [TAGS.cannon, TAGS.coneTwist, TAGS.raycaster, TAGS.gltf],
    component: lazy(() => import("@/components/projects/HitPunchingBagCanvas")),
  },
];

const GAME_AI_PROJECTS: ProjectType[] = [
  {
    id: "bees-flowers",
    title: "Bees and Flowers",
    imageUrl: image_url_bees_flowers,
    tags: [TAGS.yuka, TAGS.arrive, TAGS.gltf],
    component: lazy(() => import("@/components/projects/BeesFlowersCanvas")),
  },
  {
    id: "orca-seal",
    title: "A orca and a seal",
    imageUrl: image_url_orca_seal,
    tags: [TAGS.yuka, TAGS.pursuit, TAGS.seek, TAGS.gltf],
    component: lazy(() => import("@/components/projects/OrcaSealCanvas")),
  },
  {
    id: "wild-geese",
    title: "A flock of wild geese",
    imageUrl: image_url_wild_geese,
    tags: [TAGS.yuka, TAGS.offsetPursuit, TAGS.seek, TAGS.gltf],
    component: lazy(() => import("@/components/projects/WildGeeseCanvas")),
  },
  {
    id: "bullfight",
    title: "Bullfight",
    imageUrl: image_url_bullfight,
    tags: [TAGS.yuka, TAGS.interpose, TAGS.offsetPursuit, TAGS.seek, TAGS.gltf],
    component: lazy(() => import("@/components/projects/BullfightCanvas")),
  },
  {
    id: "lion-buffalos",
    title: "A Lion and Buffaloes",
    imageUrl: image_url_lion_buffalos,
    tags: [TAGS.yuka, TAGS.flee, TAGS.seek, TAGS.arrive, TAGS.gltf],
    component: lazy(() => import("@/components/projects/LionBuffalosCanvas")),
  },
  {
    id: "stone-path",
    title: "Walking on a stone path",
    imageUrl: image_url_stone_path,
    tags: [TAGS.yuka, TAGS.avoidance, TAGS.arrive, TAGS.gltf],
    component: lazy(
      () => import("@/components/projects/WalkingStonePathCanvas"),
    ),
  },
];

const CAMERA_PROJECTS: ProjectType[] = [
  {
    id: "cameras",
    title: "Types of cameras",
    imageUrl: image_url_cameras,
    tags: [],
    component: lazy(() => import("@/components/projects/CamerasCanvas")),
  },
  {
    id: "camera-controls",
    title: "Camera controls",
    imageUrl: image_url_camera_controls,
    tags: [],
    component: lazy(() => import("@/components/projects/CameraControlsCanvas")),
  },
];

const LIGHT_PROJECTS: ProjectType[] = [
  {
    id: "lights",
    title: "Types of lights",
    imageUrl: image_url_lights,
    tags: [],
    component: lazy(() => import("@/components/projects/LightsCanvas")),
  },
  {
    id: "shadow",
    title: "Shadow",
    imageUrl: image_url_shadow,
    tags: [],
    component: lazy(() => import("@/components/projects/ShadowCanvas")),
  },
  {
    id: "beam-projector",
    title: "Beam Projector",
    imageUrl: image_url_beam_projector,
    tags: [TAGS.gltf],
    component: lazy(() => import("@/components/projects/BeamProjectorCanvas")),
  },
];

const SCENE_PROJECTS: ProjectType[] = [
  {
    id: "scene-background",
    title: "Scene Background",
    imageUrl: image_url_scene_background,
    tags: [],
    component: lazy(
      () => import("@/components/projects/SceneBackgroundCanvas"),
    ),
  },
  {
    id: "fogs",
    title: "Types of fogs",
    imageUrl: image_url_fogs,
    tags: [],
    component: lazy(() => import("@/components/projects/FogsCanvas")),
  },
];

export const ALL_PROJECTS = [
  BASIC_PROJECT,
  ...MODEL_PROJECTS,
  ...THREE_D_FILE_PROJECTS,
  ...PHYSICS_PROJECTS,
  ...GAME_AI_PROJECTS,
  ...CAMERA_PROJECTS,
  ...LIGHT_PROJECTS,
  ...SCENE_PROJECTS,
];

export const PROJECTS_BY_DOMAIN = [
  { domain: "Model", projects: MODEL_PROJECTS },
  { domain: "3D File", projects: THREE_D_FILE_PROJECTS },
  { domain: "Physics", projects: PHYSICS_PROJECTS },
  { domain: "Game AI", projects: GAME_AI_PROJECTS },
  { domain: "Camera", projects: CAMERA_PROJECTS },
  { domain: "Light", projects: LIGHT_PROJECTS },
  { domain: "Scene", projects: SCENE_PROJECTS },
];

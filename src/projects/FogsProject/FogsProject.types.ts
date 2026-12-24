import * as THREE from "three";
import type { FOGS } from "./FogsProject.constants";

export type FogType = (typeof FOGS)[keyof typeof FOGS];

export interface ModelType {
  root: THREE.Object3D;
  update: (time: number) => void; // 단위: ms
  createControlUI: () => void;
  reset: () => void;
}

export interface FogServiceType {
  createControlUI: () => void;
  reset: () => void;
}

export interface Fog1ServiceType extends FogServiceType {
  fog: THREE.Fog;
}

export interface Fog2ServiceType extends FogServiceType {
  fog: THREE.FogExp2;
}

export interface ModelOptionType {
  fog: boolean;
}

export interface Fog1OptionType {
  color: THREE.Color;
  near: number;
  far: number;
}

export interface Fog2OptionType {
  color: THREE.Color;
  density: number;
}

export interface FogManagerType {
  fogService: Fog1ServiceType | Fog2ServiceType | null;
  setFogToScene: (fog: FogType) => void;
  update: () => void;
}

export interface FogServiceMapSchema {
  [FOGS.fog1]: Fog1ServiceType;
  [FOGS.fog2]: Fog2ServiceType;
}

export type TypedMap<T> = Omit<
  Map<keyof T, T[keyof T]>,
  "get" | "set" | "has" | "delete"
> & {
  get<K extends keyof T>(key: K): T[K] | undefined;
  set<K extends keyof T>(key: K, value: T[K]): TypedMap<T>;
  has<K extends keyof T>(key: K): boolean;
  delete<K extends keyof T>(key: K): boolean;
};

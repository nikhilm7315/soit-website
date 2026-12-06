/**
 * Virtual Campus Tour - Type Definitions
 * Discriminated TypeScript types for Panorama & Standard Photograph scenes.
 */

export type LocationCategory =
  | "campus_grounds"
  | "administration"
  | "central_facilities"
  | "departments"
  | "soit_main"
  | "soit_block_2";

export type ViewerType = "panorama" | "standard_photo";

export type AvailabilityStatus = "available" | "unavailable" | "coming_soon";

export type HotspotType = "scene" | "info";

export interface PanoramaCoordinates {
  pitch: number;
  yaw: number;
}

export interface StandardPhotoCoordinates {
  /** X position as percentage of image width (0 - 100) */
  x: number;
  /** Y position as percentage of image height (0 - 100) */
  y: number;
}

export interface BaseHotspot {
  id: string;
  title: string;
  isCalibrated: boolean;
  tooltipText?: string;
  description?: string;
}

export interface PanoramaSceneHotspot extends BaseHotspot {
  type: "scene";
  targetSceneId: string;
  coordinates?: PanoramaCoordinates;
}

export interface PanoramaInfoHotspot extends BaseHotspot {
  type: "info";
  infoTitle: string;
  infoDescription?: string;
  coordinates?: PanoramaCoordinates;
}

export type PanoramaHotspot = PanoramaSceneHotspot | PanoramaInfoHotspot;

export interface StandardPhotoSceneHotspot extends BaseHotspot {
  type: "scene";
  targetSceneId: string;
  coordinates?: StandardPhotoCoordinates;
}

export interface StandardPhotoInfoHotspot extends BaseHotspot {
  type: "info";
  infoTitle: string;
  infoDescription?: string;
  coordinates?: StandardPhotoCoordinates;
}

export type StandardPhotoHotspot =
  | StandardPhotoSceneHotspot
  | StandardPhotoInfoHotspot;

export type TourHotspot = PanoramaHotspot | StandardPhotoHotspot;

export interface PanoramaViewerConfig {
  haov?: number;
  vaov?: number;
  minPitch?: number;
  maxPitch?: number;
  minYaw?: number;
  maxYaw?: number;
  avoidShowingBackground?: boolean;
  yaw?: number;
  pitch?: number;
  vOffset?: number;
  minHfov?: number;
  hfov?: number;
  maxHfov?: number;
  autoRotate?: number;
  autoRotateInactivityDelay?: number;
  friction?: number;
  sceneFadeDuration?: number;
}

export interface StandardPhotoViewerConfig {
  aspectRatio?: number;
  maxZoom?: number;
  minZoom?: number;
  allowPan?: boolean;
}

export interface BaseTourScene {
  id: string;
  title: string;
  category: LocationCategory;
  description?: string;
  productionImagePath: string;
  thumbnailPath: string;
  mobileImagePath?: string;
  connections: string[];
  availability: AvailabilityStatus;
}

export interface PanoramaTourScene extends BaseTourScene {
  viewerType: "panorama";
  hotspots: PanoramaHotspot[];
  config?: PanoramaViewerConfig;
}

export interface StandardPhotoTourScene extends BaseTourScene {
  viewerType: "standard_photo";
  hotspots: StandardPhotoHotspot[];
  config?: StandardPhotoViewerConfig;
}

export type TourScene = PanoramaTourScene | StandardPhotoTourScene;

export type SceneRegistry = Record<string, TourScene>;

export interface CategoryMetadata {
  id: LocationCategory;
  label: string;
  description?: string;
}

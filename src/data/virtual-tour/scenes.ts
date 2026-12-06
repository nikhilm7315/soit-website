
import {
  CategoryMetadata,
  LocationCategory,
  PanoramaViewerConfig,
  SceneRegistry,
  StandardPhotoViewerConfig,
  TourScene,
} from "./types";

export const INITIAL_SCENE_ID = "main_gate";

export const LOCATION_CATEGORIES: CategoryMetadata[] = [
  {
    id: "campus_grounds",
    label: "Campus Grounds & Entrance",
    description: "Main university entry points, campus gate, and surrounding services",
  },
  {
    id: "administration",
    label: "Administrative Complex",
    description: "Central administrative offices and reception halls",
  },
  {
    id: "central_facilities",
    label: "Central Facilities & Library",
    description: "Knowledge Resource Centre and Central Library",
  },
  {
    id: "departments",
    label: "Academic Departments",
    description: "University teaching departments including UIT, ECE, and Civil Engineering",
  },
  {
    id: "soit_main",
    label: "SoIT Main Block",
    description: "School of Information Technology Main Building - Classrooms, Labs, and Offices",
  },
  {
    id: "soit_block_2",
    label: "SoIT Block 2",
    description: "School of Information Technology Block 2 - Academic extension and faculty facilities",
  },
];

export const DEFAULT_PANORAMA_CONFIG: PanoramaViewerConfig = {
  haov: 360,
  vaov: 80,
  minPitch: -35,
  maxPitch: 35,
  vOffset: 0,
  minHfov: 10,
  hfov: 75,
  autoRotate: 2,
  autoRotateInactivityDelay: 3000,
  friction: 0.06,
  sceneFadeDuration: 1000,
};

export const DEFAULT_STANDARD_PHOTO_CONFIG: StandardPhotoViewerConfig = {
  maxZoom: 3,
  minZoom: 1,
  allowPan: true,
};

export const SCENE_REGISTRY: SceneRegistry = {

  // CAMPUS GROUNDS & ENTRANCE (2 Scenes)

  main_gate: {
    id: "main_gate",
    title: "Main Gate",
    category: "campus_grounds",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/main_gate.webp",
    thumbnailPath: "/panoramas/thumbnails/main_gate_thumb.webp",
    mobileImagePath: "/panoramas/optimized/main_gate_mobile.webp",
    description:
      "The primary entrance to the RGPV campus along Airport Road, featuring the main security checkpoint, vehicle access lanes, and pedestrian avenues leading into the university grounds.",
    connections: ["admin_block", "cafeteria_stationery_photocopy"],
    availability: "available",
    config: {
      ...DEFAULT_PANORAMA_CONFIG,
      vaov: 85,
    },
    hotspots: [
      {
        id: "main_gate_to_admin_block",
        type: "scene",
        targetSceneId: "admin_block",
        title: "Go to Admin Block",
        isCalibrated: true,
        coordinates: { pitch: 10.78, yaw: 175.13 },
        tooltipText: "Admin Block",
      },
      {
        id: "main_gate_to_cafeteria",
        type: "scene",
        targetSceneId: "cafeteria_stationery_photocopy",
        title: "Go to Cafeteria, Stationery & Photocopy",
        isCalibrated: true,
        coordinates: { pitch: -1.84, yaw: 157.21 },
        tooltipText: "Cafeteria & Stationery",
      },
    ],
  },

  cafeteria_stationery_photocopy: {
    id: "cafeteria_stationery_photocopy",
    title: "Cafeteria, Stationery & Photocopy",
    category: "campus_grounds",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/cafeteria_stationery_photocopy.webp",
    thumbnailPath: "/panoramas/thumbnails/cafeteria_stationery_photocopy_thumb.webp",
    mobileImagePath: "/panoramas/optimized/cafeteria_stationery_photocopy_mobile.webp",
    description:
      "Campus convenience facility offering stationery, photocopying services, daily essentials, and quick refreshments for students, faculty, and campus visitors.",
    connections: ["main_gate"],
    availability: "available",
    config: {
      ...DEFAULT_PANORAMA_CONFIG,
      vaov: 100,
    },
    hotspots: [
      {
        id: "cafeteria_to_main_gate",
        type: "scene",
        targetSceneId: "main_gate",
        title: "Return to Main Gate",
        isCalibrated: true,
        coordinates: { pitch: -22.31, yaw: 16.48 },
        tooltipText: "Main Gate",
      },
    ],
  },


  // ADMINISTRATION (2 Scenes)

  admin_block: {
    id: "admin_block",
    title: "Admin Block",
    category: "administration",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/admin_block.jpeg",
    thumbnailPath: "/panoramas/thumbnails/admin_block_thumb.webp",
    description:
      "The primary administrative complex of RGPV, accommodating university governance offices, administrative departments, and general inquiry services for students and visitors.",
    connections: ["main_gate", "admin_inside"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "admin_block_to_main_gate",
        type: "scene",
        targetSceneId: "main_gate",
        title: "Go back to Main Gate",
        isCalibrated: true,
        coordinates: { pitch: -5, yaw: 160 },
        tooltipText: "Main Gate",
      },
      {
        id: "admin_block_to_admin_inside",
        type: "scene",
        targetSceneId: "admin_inside",
        title: "Go inside Admin Block",
        isCalibrated: true,
        coordinates: { pitch: -5, yaw: -55 },
        tooltipText: "Enter Admin Block",
      },
    ],
  },

  admin_inside: {
    id: "admin_inside",
    title: "Admin Block Inside",
    category: "administration",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/admin_inside.jpeg",
    thumbnailPath: "/panoramas/thumbnails/admin_inside_thumb.webp",
    description:
      "The central interior foyer of the Administrative Block, featuring wide corridors, departmental reception desks, and staircases connecting the building's administrative offices.",
    connections: ["admin_block", "krc", "central_library"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "admin_inside_to_admin_block",
        type: "scene",
        targetSceneId: "admin_block",
        title: "Go back outside Admin Block",
        isCalibrated: true,
        coordinates: { pitch: -5, yaw: 60 },
        tooltipText: "Exit to Admin Outside",
      },
      {
        id: "admin_inside_to_krc",
        type: "scene",
        targetSceneId: "krc",
        title: "Go to KRC",
        isCalibrated: true,
        coordinates: { pitch: -5, yaw: -150 },
        tooltipText: "KRC",
      },
      {
        id: "admin_inside_to_central_lib",
        type: "scene",
        targetSceneId: "central_library",
        title: "Go to Central Library",
        isCalibrated: true,
        coordinates: { pitch: -5, yaw: -138 },
        tooltipText: "Central Library",
      },
    ],
  },


  // CENTRAL FACILITIES & LIBRARY (2 Scenes)

  krc: {
    id: "krc",
    title: "KRC (Knowledge Resource Centre)",
    category: "central_facilities",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/krc_v2.webp",
    thumbnailPath: "/panoramas/thumbnails/krc_v2_thumb.webp",
    mobileImagePath: "/panoramas/optimized/krc_v2_mobile.webp",
    description:
      "The Knowledge Resource Centre at RGPV, providing reference collections, quiet study areas, reading spaces, and access to academic learning materials.",
    connections: ["admin_inside", "uit", "central_library"],
    availability: "available",
    config: {
      ...DEFAULT_PANORAMA_CONFIG,
      haov: 360,
      vaov: 80,
      minYaw: -180,
      maxYaw: 180,
      minPitch: -30,
      maxPitch: 30,
      avoidShowingBackground: false,
      minHfov: 20,
      maxHfov: 85,
      hfov: 70,
      yaw: 0,
      pitch: 0,
    },
    hotspots: [
      {
        id: "krc_to_admin_inside",
        type: "scene",
        targetSceneId: "admin_inside",
        title: "Go back to Admin Block",
        isCalibrated: true,
        coordinates: { pitch: 0.59, yaw: 42.26 },
        tooltipText: "Admin Block",
      },
      {
        id: "krc_to_uit",
        type: "scene",
        targetSceneId: "uit",
        title: "Go to UIT",
        isCalibrated: true,
        coordinates: { pitch: -0.71, yaw: -42.58 },
        tooltipText: "UIT",
      },
      {
        id: "krc_to_central_lib",
        type: "scene",
        targetSceneId: "central_library",
        title: "Go to Central Library",
        isCalibrated: true,
        coordinates: { pitch: 0.12, yaw: 19.59 },
        tooltipText: "Central Library",
      },
    ],
  },

  central_library: {
    id: "central_library",
    title: "Central Library",
    category: "central_facilities",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/central_library_v2.webp",
    thumbnailPath: "/panoramas/thumbnails/central_library_v2_thumb.webp",
    mobileImagePath: "/panoramas/optimized/central_library_v2_mobile.webp",
    description:
      "The central university library, housing extensive academic book collections, course references, journals, and dedicated reading halls for university students and researchers.",
    connections: ["admin_inside", "uit", "krc"],
    availability: "available",
    config: {
      ...DEFAULT_PANORAMA_CONFIG,
      haov: 360,
      vaov: 80,
      minYaw: -180,
      maxYaw: 180,
      minPitch: -30,
      maxPitch: 30,
      avoidShowingBackground: false,
      minHfov: 20,
      maxHfov: 85,
      hfov: 70,
      yaw: 0,
      pitch: 0,
    },
    hotspots: [
      {
        id: "central_lib_to_admin_inside",
        type: "scene",
        targetSceneId: "admin_inside",
        title: "Go back to Admin Block",
        isCalibrated: true,
        coordinates: { pitch: -14.08, yaw: -94.78 },
        tooltipText: "Admin Block",
      },
      {
        id: "central_lib_to_uit",
        type: "scene",
        targetSceneId: "uit",
        title: "Go to UIT",
        isCalibrated: true,
        coordinates: { pitch: -14.46, yaw: -8.5 },
        tooltipText: "UIT",
      },
      {
        id: "central_lib_to_krc",
        type: "scene",
        targetSceneId: "krc",
        title: "Go to KRC",
        isCalibrated: true,
        coordinates: { pitch: -12.39, yaw: -78.3 },
        tooltipText: "KRC",
      },
    ],
  },

  // ==========================================
  // ACADEMIC DEPARTMENTS (3 Scenes)
  // ==========================================
  uit: {
    id: "uit",
    title: "UIT (University Institute of Technology)",
    category: "departments",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/uit.jpeg",
    thumbnailPath: "/panoramas/thumbnails/uit_thumb.webp",
    description:
      "The University Institute of Technology academic building, housing classrooms, departmental offices, and lecture halls for engineering and technology degree programs across the campus.",
    connections: ["krc", "central_library", "ece_dept"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "uit_to_krc",
        type: "scene",
        targetSceneId: "krc",
        title: "Go to KRC",
        isCalibrated: true,
        coordinates: { pitch: -5, yaw: 160 },
        tooltipText: "KRC",
      },
      {
        id: "uit_to_central_lib",
        type: "scene",
        targetSceneId: "central_library",
        title: "Go back to Library",
        isCalibrated: true,
        coordinates: { pitch: -5, yaw: 120 },
        tooltipText: "Central Library",
      },
      {
        id: "uit_to_ece_dept",
        type: "scene",
        targetSceneId: "ece_dept",
        title: "Go to ECE Department",
        isCalibrated: true,
        coordinates: { pitch: -10.92, yaw: -29.03 },
        tooltipText: "ECE Department",
      },
    ],
  },

  ece_dept: {
    id: "ece_dept",
    title: "ECE Department",
    category: "departments",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/ece_dept.jpeg",
    thumbnailPath: "/panoramas/thumbnails/ece_dept_thumb.webp",
    description:
      "The Department of Electronics and Communication Engineering building, accommodating instructional classrooms, departmental staff offices, and academic spaces dedicated to electronics coursework.",
    connections: ["uit", "civil_dept"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "ece_to_uit",
        type: "scene",
        targetSceneId: "uit",
        title: "Go to UIT",
        isCalibrated: true,
        coordinates: { pitch: -10, yaw: 118 },
        tooltipText: "UIT",
      },
      {
        id: "ece_to_civil",
        type: "scene",
        targetSceneId: "civil_dept",
        title: "Go to Civil Department",
        isCalibrated: true,
        coordinates: { pitch: -5, yaw: -112 },
        tooltipText: "Civil Department",
      },
    ],
  },

  civil_dept: {
    id: "civil_dept",
    title: "Civil Department",
    category: "departments",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/civil_dept.jpeg",
    thumbnailPath: "/panoramas/thumbnails/civil_dept_thumb.webp",
    description:
      "The Department of Civil Engineering facility, housing lecture rooms, faculty offices, and academic teaching spaces for structural, environmental, and infrastructure studies.",
    connections: ["ece_dept", "soit_main", "soit_block2_exterior"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "civil_to_ece",
        type: "scene",
        targetSceneId: "ece_dept",
        title: "Go to ECE Department",
        isCalibrated: true,
        coordinates: { pitch: -0.19, yaw: 128.72 },
        tooltipText: "ECE Department",
      },
      {
        id: "civil_to_soit_main",
        type: "scene",
        targetSceneId: "soit_main",
        title: "Go to SoIT",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: -103 },
        tooltipText: "SoIT Main Block",
      },
      {
        id: "civil_to_soit_block2",
        type: "scene",
        targetSceneId: "soit_block2_exterior",
        title: "Go to SoIT Block 2",
        isCalibrated: true,
        coordinates: { pitch: 12.03, yaw: -47.97 },
        tooltipText: "SoIT Block 2",
      },
    ],
  },

  // ==========================================
  // SOIT MAIN BLOCK EXTERIOR (1 Scene)
  // ==========================================
  soit_main: {
    id: "soit_main",
    title: "SOIT Main Block",
    category: "soit_main",
    viewerType: "standard_photo",
    productionImagePath: "/panoramas/optimized/soit_main.webp",
    thumbnailPath: "/panoramas/thumbnails/soit_main_thumb.webp",
    description:
      "The main building of the School of Information Technology, featuring an entrance portico, multi-storey red-brick facade, and access to departmental classrooms, laboratories, and offices.",
    connections: ["civil_dept", "soit_block2_exterior", "ground_floor"],
    availability: "available",
    config: DEFAULT_STANDARD_PHOTO_CONFIG,
    hotspots: [
      {
        id: "soit_main_to_civil",
        type: "scene",
        targetSceneId: "civil_dept",
        title: "Go back to Civil Department",
        isCalibrated: true,
        coordinates: { x: 92.08, y: 29.69 },
        tooltipText: "Civil Department",
      },
      {
        id: "soit_main_to_block2",
        type: "scene",
        targetSceneId: "soit_block2_exterior",
        title: "Go to SoIT Block 2",
        isCalibrated: true,
        coordinates: { x: 90.19, y: 58.72 },
        tooltipText: "SoIT Block 2",
      },
      {
        id: "soit_main_to_ground_floor",
        type: "scene",
        targetSceneId: "ground_floor",
        title: "Enter Ground Floor",
        isCalibrated: true,
        coordinates: { x: 62.06, y: 63.15 },
        tooltipText: "Enter Building",
      },
    ],
  },

  // ==========================================
  // SOIT BLOCK 2 (4 Scenes)
  // ==========================================
  soit_block2_exterior: {
    id: "soit_block2_exterior",
    title: "SoIT Block 2 Exterior",
    category: "soit_block_2",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/soit_block2_exterior_v2.webp",
    thumbnailPath: "/panoramas/thumbnails/soit_block2_exterior_v2_thumb.webp",
    mobileImagePath: "/panoramas/optimized/soit_block2_exterior_v2_mobile.webp",
    description:
      "The exterior of SoIT Block 2, an academic extension building housing additional lecture halls, faculty workspaces, and instructional areas.",
    connections: [
      "civil_dept",
      "soit_main",
      "soit_block2_ground_floor",
      "soit_block2_classroom",
    ],
    availability: "available",
    config: {
      ...DEFAULT_PANORAMA_CONFIG,
      haov: 360,
      vaov: 118,
      minYaw: -180,
      maxYaw: 180,
      minPitch: -35,
      maxPitch: 35,
      avoidShowingBackground: false,
      minHfov: 20,
      maxHfov: 85,
      hfov: 70,
      yaw: 0,
      pitch: 0,
    },
    hotspots: [
      {
        id: "b2ext_to_civil",
        type: "scene",
        targetSceneId: "civil_dept",
        title: "Go to Civil Department",
        isCalibrated: true,
        coordinates: { pitch: -0.68, yaw: -31.35 },
        tooltipText: "Civil Department",
      },
      {
        id: "b2ext_to_soit_main",
        type: "scene",
        targetSceneId: "soit_main",
        title: "Go to SoIT Main Block",
        isCalibrated: true,
        coordinates: { pitch: 3.45, yaw: 22.95 },
        tooltipText: "SoIT Main Block",
      },
      {
        id: "b2ext_to_b2_ground",
        type: "scene",
        targetSceneId: "soit_block2_ground_floor",
        title: "Enter Ground Floor Gallery",
        isCalibrated: true,
        coordinates: { pitch: -0.71, yaw: -13.49 },
        tooltipText: "Ground Floor Gallery",
      },
      {
        id: "b2ext_to_b2_class",
        type: "scene",
        targetSceneId: "soit_block2_classroom",
        title: "Go to First Floor Classroom",
        isCalibrated: true,
        coordinates: { pitch: 9.54, yaw: -14.58 },
        tooltipText: "First Floor Classroom",
      },
      {
        id: "b2ext_info_2nd_floor",
        type: "info",
        title: "Block 2 - Second Floor",
        infoTitle: "Block 2 - Second Floor",
        infoDescription: "Second Floor is currently restricted/unavailable.",
        isCalibrated: true,
        coordinates: { pitch: 18.49, yaw: -14.62 },
        tooltipText: "Second Floor (Unavailable)",
      },
    ],
  },

  soit_block2_ground_floor: {
    id: "soit_block2_ground_floor",
    title: "SoIT Block 2 Ground Floor Gallery",
    category: "soit_block_2",
    viewerType: "panorama",
    productionImagePath:
      "/panoramas/optimized/soit_block2_ground_floor_v2.webp",
    thumbnailPath:
      "/panoramas/thumbnails/soit_block2_ground_floor_v2_thumb.webp",
    mobileImagePath:
      "/panoramas/optimized/soit_block2_ground_floor_v2_mobile.webp",
    description:
      "The ground floor corridor of SoIT Block 2, providing wide circulation pathways, informational notice boards, and direct entry to ground-level classrooms and faculty rooms.",
    connections: ["soit_block2_exterior", "soit_block2_faculty_cabin"],
    availability: "available",
    config: {
      ...DEFAULT_PANORAMA_CONFIG,
      haov: 360,
      vaov: 82,
      minYaw: -180,
      maxYaw: 180,
      minPitch: -30,
      maxPitch: 30,
      avoidShowingBackground: false,
      minHfov: 20,
      maxHfov: 85,
      hfov: 70,
      yaw: 0,
      pitch: 0,
    },
    hotspots: [
      {
        id: "b2gf_to_exterior",
        type: "scene",
        targetSceneId: "soit_block2_exterior",
        title: "Exit to Block 2 Exterior",
        isCalibrated: true,
        coordinates: { pitch: 1.88, yaw: 56.16 },
        tooltipText: "Block 2 Exterior",
      },
      {
        id: "b2gf_to_faculty",
        type: "scene",
        targetSceneId: "soit_block2_faculty_cabin",
        title: "Go to Faculty Cabin",
        isCalibrated: true,
        coordinates: { pitch: 1.58, yaw: -96.56 },
        tooltipText: "Faculty Cabin",
      },
    ],
  },

  soit_block2_faculty_cabin: {
    id: "soit_block2_faculty_cabin",
    title: "SoIT Block 2 Faculty Cabin",
    category: "soit_block_2",
    viewerType: "standard_photo",
    productionImagePath: "/panoramas/optimized/soit_block2_faculty_cabin.webp",
    thumbnailPath: "/panoramas/thumbnails/soit_block2_faculty_cabin_thumb.webp",
    description:
      "A faculty office within SoIT Block 2, arranged with individual workspaces and consultation seating for academic mentoring, student guidance, and course preparation.",
    connections: ["soit_block2_ground_floor"],
    availability: "available",
    config: DEFAULT_STANDARD_PHOTO_CONFIG,
    hotspots: [
      {
        id: "b2fac_to_ground",
        type: "scene",
        targetSceneId: "soit_block2_ground_floor",
        title: "Back to Ground Floor Gallery",
        isCalibrated: true,
        coordinates: { x: 12.5, y: 88.84 },
        tooltipText: "Ground Floor Gallery",
      },
    ],
  },

  soit_block2_classroom: {
    id: "soit_block2_classroom",
    title: "SoIT Block 2 Classroom",
    category: "soit_block_2",
    viewerType: "panorama",
    productionImagePath:
      "/panoramas/optimized/soit_block2_classroom_v2.webp",
    thumbnailPath:
      "/panoramas/thumbnails/soit_block2_classroom_v2_thumb.webp",
    mobileImagePath:
      "/panoramas/optimized/soit_block2_classroom_v2_mobile.webp",
    description:
      "A spacious instructional classroom in SoIT Block 2, equipped with tiered bench seating, a whiteboard teaching area, and large windows for natural ventilation.",
    connections: ["soit_block2_exterior"],
    availability: "available",
    config: {
      ...DEFAULT_PANORAMA_CONFIG,
      haov: 360,
      vaov: 75,
      minYaw: -180,
      maxYaw: 180,
      minPitch: -28,
      maxPitch: 28,
      avoidShowingBackground: false,
      minHfov: 20,
      maxHfov: 85,
      hfov: 70,
      yaw: 0,
      pitch: 0,
    },
    hotspots: [
      {
        id: "b2cls_to_exterior",
        type: "scene",
        targetSceneId: "soit_block2_exterior",
        title: "Back to Block 2 Exterior",
        isCalibrated: true,
        coordinates: { pitch: 4.65, yaw: -116.99 },
        tooltipText: "Block 2 Exterior",
      },
    ],
  },


  // SOIT MAIN BLOCK INTERIOR (15 Scenes)

  ground_floor: {
    id: "ground_floor",
    title: "Ground Floor",
    category: "soit_main",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/Ground_floor.webp",
    thumbnailPath: "/panoramas/thumbnails/Ground_floor_thumb.webp",
    description:
      "The central ground floor entrance lobby of the SoIT Main Building, providing immediate access to the central staircase, hallways, and ground-level departmental facilities.",
    connections: ["soit_main", "stairs_1st"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "gf_to_soit_main",
        type: "scene",
        targetSceneId: "soit_main",
        title: "Exit SoIT",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: 70 },
        tooltipText: "Exit Building",
      },
      {
        id: "gf_to_stairs",
        type: "scene",
        targetSceneId: "stairs_1st",
        title: "To Stairs (1st Floor)",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: -145 },
        tooltipText: "Stairs to 1st Floor",
      },
    ],
  },

  stairs_1st: {
    id: "stairs_1st",
    title: "Stairs to 1st Floor",
    category: "soit_main",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/Stairs_to_1st_Floor.webp",
    thumbnailPath: "/panoramas/thumbnails/Stairs_to_1st_Floor_thumb.webp",
    description:
      "The primary staircase connecting the ground floor to the first floor in the SoIT building, featuring wide treads, protective railings, and natural lighting.",
    connections: ["ground_floor", "first_floor"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "stairs1_to_gf",
        type: "scene",
        targetSceneId: "ground_floor",
        title: "Back to Ground Floor",
        isCalibrated: true,
        coordinates: { pitch: -10, yaw: 170 },
        tooltipText: "Ground Floor",
      },
      {
        id: "stairs1_to_1f",
        type: "scene",
        targetSceneId: "first_floor",
        title: "Up to 1st Floor",
        isCalibrated: true,
        coordinates: { pitch: 10, yaw: -140 },
        tooltipText: "1st Floor",
      },
    ],
  },

  first_floor: {
    id: "first_floor",
    title: "First Floor",
    category: "soit_main",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/First floor.webp",
    thumbnailPath: "/panoramas/thumbnails/First floor_thumb.webp",
    description:
      "The central first-floor foyer of the SoIT Main Building, serving as a primary junction connecting instructional computing laboratories, classrooms, and upper-level stairwells.",
    connections: ["stairs_1st", "cyber_lab", "washroom", "office", "corr_2nd"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "1f_to_stairs",
        type: "scene",
        targetSceneId: "stairs_1st",
        title: "Down Stairs",
        isCalibrated: true,
        coordinates: { pitch: -10, yaw: 160 },
        tooltipText: "Down to Stairs",
      },
      {
        id: "1f_to_cyber",
        type: "scene",
        targetSceneId: "cyber_lab",
        title: "Cyber Lab",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: -110 },
        tooltipText: "Cyber Lab",
      },
      {
        id: "1f_to_washroom",
        type: "scene",
        targetSceneId: "washroom",
        title: "Washroom",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: -170 },
        tooltipText: "Washroom",
      },
      {
        id: "1f_to_office",
        type: "scene",
        targetSceneId: "office",
        title: "Office",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: 45 },
        tooltipText: "Office",
      },
      {
        id: "1f_to_corr2",
        type: "scene",
        targetSceneId: "corr_2nd",
        title: "Way to 2nd Floor",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: 120 },
        tooltipText: "Way to 2nd Floor",
      },
    ],
  },

  cyber_lab: {
    id: "cyber_lab",
    title: "Cyber Lab",
    category: "soit_main",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/Cyber_Lab.webp",
    thumbnailPath: "/panoramas/thumbnails/Cyber_Lab_thumb.webp",
    description:
      "A dedicated computing laboratory on the first floor of SoIT, arranged with desktop computer workstations and instructional display boards for practical programming coursework.",
    connections: ["first_floor"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "cyber_to_1f",
        type: "scene",
        targetSceneId: "first_floor",
        title: "Back to 1st Floor",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: 120 },
        tooltipText: "1st Floor",
      },
    ],
  },

  washroom: {
    id: "washroom",
    title: "Washroom",
    category: "soit_main",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/Washroom.webp",
    thumbnailPath: "/panoramas/thumbnails/Washroom_thumb.webp",
    description:
      "Restroom facilities located along the main building corridor, maintained for student, faculty, and visitor convenience.",
    connections: ["first_floor", "bs_1st"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "wash_to_1f",
        type: "scene",
        targetSceneId: "first_floor",
        title: "Back to 1st Floor",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: 20 },
        tooltipText: "1st Floor",
      },
      {
        id: "wash_to_bs1",
        type: "scene",
        targetSceneId: "bs_1st",
        title: "To BS 1st",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: -146 },
        tooltipText: "BS 1st",
      },
    ],
  },

  bs_1st: {
    id: "bs_1st",
    title: "BS 1st",
    category: "soit_main",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/BS_1st.webp",
    thumbnailPath: "/panoramas/thumbnails/BS_1st_thumb.webp",
    description:
      "An instructional classroom on the first floor of the SoIT building, arranged with student desks and front teaching boards for lectures and tutorials.",
    connections: ["washroom", "bs_2nd"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "bs1_to_wash",
        type: "scene",
        targetSceneId: "washroom",
        title: "Back to Washroom",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: 20 },
        tooltipText: "Washroom",
      },
      {
        id: "bs1_to_bs2",
        type: "scene",
        targetSceneId: "bs_2nd",
        title: "To BS 2nd",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: -100 },
        tooltipText: "BS 2nd",
      },
    ],
  },

  bs_2nd: {
    id: "bs_2nd",
    title: "BS 2nd",
    category: "soit_main",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/BS_2nd.webp",
    thumbnailPath: "/panoramas/thumbnails/BS_2nd_thumb.webp",
    description:
      "A lecture classroom on the second floor of the SoIT building, providing bench seating, chalkboard teaching areas, and exterior windows for natural light.",
    connections: ["bs_1st", "ds_lab"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "bs2_to_bs1",
        type: "scene",
        targetSceneId: "bs_1st",
        title: "Back to BS 1st",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: 36 },
        tooltipText: "BS 1st",
      },
      {
        id: "bs2_to_dslab",
        type: "scene",
        targetSceneId: "ds_lab",
        title: "DS Lab",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: -35 },
        tooltipText: "DS Lab",
      },
    ],
  },

  ds_lab: {
    id: "ds_lab",
    title: "DS Lab",
    category: "soit_main",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/DS_Lab.webp",
    thumbnailPath: "/panoramas/thumbnails/DS_Lab_thumb.webp",
    description:
      "The Data Science computing laboratory inside SoIT, arranged with networked computer workstations for software practicals, data analysis exercises, and student project sessions.",
    connections: ["bs_2nd"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "dslab_to_bs2",
        type: "scene",
        targetSceneId: "bs_2nd",
        title: "Back to BS 2nd",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: 80 },
        tooltipText: "BS 2nd",
      },
    ],
  },

  office: {
    id: "office",
    title: "Office",
    category: "soit_main",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/Office.webp",
    thumbnailPath: "/panoramas/thumbnails/Office_thumb.webp",
    description:
      "The departmental administrative office of SoIT, handling academic records, administrative coordination, student inquiries, and official university communications.",
    connections: ["first_floor", "conf_hall", "staff_room"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "office_to_1f",
        type: "scene",
        targetSceneId: "first_floor",
        title: "Back to 1st Floor",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: 82 },
        tooltipText: "1st Floor",
      },
      {
        id: "office_to_conf",
        type: "scene",
        targetSceneId: "conf_hall",
        title: "Conference Hall",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: 170 },
        tooltipText: "Conference Hall",
      },
      {
        id: "office_to_staff",
        type: "scene",
        targetSceneId: "staff_room",
        title: "Staff Room",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: -18 },
        tooltipText: "Staff Room",
      },
    ],
  },

  conf_hall: {
    id: "conf_hall",
    title: "Conference Hall",
    category: "soit_main",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/Conference_Hall.webp",
    thumbnailPath: "/panoramas/thumbnails/Conference_Hall_thumb.webp",
    description:
      "The departmental conference hall, furnished with central meeting tables and presentation equipment for faculty discussions, departmental reviews, and academic seminars.",
    connections: ["office"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "conf_to_office",
        type: "scene",
        targetSceneId: "office",
        title: "Back to Office",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: -60 },
        tooltipText: "Office",
      },
    ],
  },

  staff_room: {
    id: "staff_room",
    title: "Staff Room",
    category: "soit_main",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/Staff room.webp",
    thumbnailPath: "/panoramas/thumbnails/Staff room_thumb.webp",
    description:
      "A departmental faculty room providing individual desks, reading materials, and workspace for professors and instructors between lecture sessions.",
    connections: ["office"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "staff_to_office",
        type: "scene",
        targetSceneId: "office",
        title: "Back to Office",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: -140 },
        tooltipText: "Office",
      },
    ],
  },

  way_2nd: {
    id: "way_2nd",
    title: "Way to 2nd Floor",
    category: "soit_main",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/Way_2nd_Floor.webp",
    thumbnailPath: "/panoramas/thumbnails/Way_2nd_Floor_thumb.webp",
    description:
      "The staircase landing leading up to the second floor of the SoIT building, providing access between first-floor laboratories and second-floor academic classrooms.",
    connections: ["first_floor", "corr_2nd"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "way2_to_1f",
        type: "scene",
        targetSceneId: "first_floor",
        title: "Back to 1st Floor",
        isCalibrated: true,
        coordinates: { pitch: -10, yaw: 140 },
        tooltipText: "1st Floor",
      },
      {
        id: "way2_to_corr2",
        type: "scene",
        targetSceneId: "corr_2nd",
        title: "Up to 2nd Floor",
        isCalibrated: true,
        coordinates: { pitch: 10, yaw: 0 },
        tooltipText: "2nd Floor Corridor",
      },
    ],
  },

  corr_2nd: {
    id: "corr_2nd",
    title: "2nd Floor Corridor",
    category: "soit_main",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/2nd_Floor_Corridoor.webp",
    thumbnailPath: "/panoramas/thumbnails/2nd_Floor_Corridoor_thumb.webp",
    description:
      "The second-floor corridor of the SoIT building, flanked by upper-level lecture rooms, instructional spaces, and stairways leading to the rooftop terrace.",
    connections: ["first_floor", "terrace", "aiml_class"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "corr2_to_1f",
        type: "scene",
        targetSceneId: "first_floor",
        title: "Down to Way 2nd Floor",
        isCalibrated: true,
        coordinates: { pitch: -10, yaw: 80 },
        tooltipText: "1st Floor",
      },
      {
        id: "corr2_to_terrace",
        type: "scene",
        targetSceneId: "terrace",
        title: "Terrace",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: 128 },
        tooltipText: "Terrace",
      },
      {
        id: "corr2_to_aiml",
        type: "scene",
        targetSceneId: "aiml_class",
        title: "AIML Class",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: -15 },
        tooltipText: "AIML Class",
      },
    ],
  },

  terrace: {
    id: "terrace",
    title: "Terrace",
    category: "soit_main",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/Terrace.webp",
    thumbnailPath: "/panoramas/thumbnails/Terrace_thumb.webp",
    description:
      "The open rooftop terrace of the SoIT Main Building, offering panoramic views across the university campus grounds, neighbouring academic facilities, and surrounding greenery.",
    connections: ["corr_2nd"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "terrace_to_corr2",
        type: "scene",
        targetSceneId: "corr_2nd",
        title: "Back to 2nd Floor",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: 85 },
        tooltipText: "2nd Floor Corridor",
      },
    ],
  },

  aiml_class: {
    id: "aiml_class",
    title: "AIML Class",
    category: "soit_main",
    viewerType: "panorama",
    productionImagePath: "/panoramas/optimized/AIML_Class.webp",
    thumbnailPath: "/panoramas/thumbnails/AIML_Class_thumb.webp",
    description:
      "An instructional classroom on the second floor of the SoIT building, equipped with student desks and front instructional boards for advanced degree coursework and seminars.",
    connections: ["corr_2nd"],
    availability: "available",
    config: DEFAULT_PANORAMA_CONFIG,
    hotspots: [
      {
        id: "aiml_to_corr2",
        type: "scene",
        targetSceneId: "corr_2nd",
        title: "Back to 2nd Floor",
        isCalibrated: true,
        coordinates: { pitch: 0, yaw: 90 },
        tooltipText: "2nd Floor Corridor",
      },
    ],
  },
};

/**
 * Returns an array of all registered tour scenes.
 */
export function getAllScenes(): TourScene[] {
  return Object.values(SCENE_REGISTRY);
}

/**
 * Retrieves a tour scene by its unique identifier.
 */
export function getSceneById(id: string): TourScene | undefined {
  return SCENE_REGISTRY[id];
}

/**
 * Returns scenes filtered by location category.
 */
export function getScenesByCategory(category: LocationCategory): TourScene[] {
  return getAllScenes().filter((scene) => scene.category === category);
}

/**
 * Returns all scenes directly connected to the specified scene.
 */
export function getConnectedScenes(sceneId: string): TourScene[] {
  const scene = getSceneById(sceneId);
  if (!scene) return [];
  return scene.connections
    .map((connId) => getSceneById(connId))
    .filter((s): s is TourScene => s !== undefined);
}

export const STUDIO_URL = 'https://dronelab-web.lucaf.me/'
export const PROJECT_URL = 'https://dronelab.lucaf.me/'
export const REPO_URL = 'https://github.com/lucialuka/DroneLab'

export interface ShowcaseItem {
  id: 'demo' | 'device' | 'globe' | 'flight' | 'seafloor' | 'analytics'
  label: string
  title: string
  caption: string
  src: string
  alt: string
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'demo',
    label: 'Demo',
    title: 'Full 3D Studio',
    caption: '105 robots · 3D Earth · Online RL · Lucia AI',
    src: 'assets/dronelab-showcase.gif',
    alt: 'DroneLab 3D Studio showcase animation walking through device customization, globe selection, flight, and training.',
  },
  {
    id: 'device',
    label: 'Device',
    title: 'Airframe Studio',
    caption: 'Part-level 3D editing · CoM/inertia · Lucia AI',
    src: 'assets/studio-device.png',
    alt: 'DroneLab Device Studio showing a 3D quadrotor stage with the Lucia AI co-pilot panel alongside.',
  },
  {
    id: 'globe',
    label: 'Globe',
    title: '3D Earth Picker',
    caption: 'Water boundaries · Survey bathymetry · Terrain-aware missions',
    src: 'assets/studio-globe.png',
    alt: 'DroneLab 3D interactive Earth globe highlighting real-world flying and marine survey locations.',
  },
  {
    id: 'flight',
    label: 'Flight',
    title: 'Live Flight & RL',
    caption: '6-DoF RK4 · 240 Hz · live policy rollout',
    src: 'assets/studio-flight.png',
    alt: 'DroneLab live 3D flight viewport with obstacle terrain, telemetry, and online reinforcement learning controls.',
  },
  {
    id: 'seafloor',
    label: 'Seafloor',
    title: 'Monterey Canyon Head',
    caption: 'USGS and CSUMB multibeam · 1.4 km cutaway',
    src: 'assets/monterey-canyon-head.png',
    alt: 'Monterey Canyon Head in DroneLab Seafloor cutaway view with measured bathymetry, depth scale, and sea-level outline.',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    title: 'Datasets & Curves',
    caption: 'Live reward curves · Datasets · Deployment bundles',
    src: 'assets/studio-analytics.png',
    alt: 'DroneLab analytics workspace displaying live reinforcement learning reward curves and dataset inspection tools.',
  },
]

export interface MetricItem {
  value: string
  label: string
  detail: string
  sourceLabel: string
  sourceUrl: string
}

export const METRICS: MetricItem[] = [
  {
    value: '105',
    label: 'Robots',
    detail: '58 families',
    sourceLabel: 'api/robots/catalog',
    sourceUrl: 'https://dronelab-web.lucaf.me/api/robots/catalog',
  },
  {
    value: '36',
    label: '3D Meshes',
    detail: 'Meter-scale GLB',
    sourceLabel: 'robot_catalog.py',
    sourceUrl: 'https://github.com/lucialuka/DroneLab/blob/main/backend/catalog/robot_catalog.py',
  },
  {
    value: '16',
    label: 'Marine',
    detail: '6 USV · 10 UUV',
    sourceLabel: 'docs/MARINE.md',
    sourceUrl: 'https://github.com/lucialuka/DroneLab/blob/main/docs/MARINE.md',
  },
  {
    value: '2 m',
    label: 'USGS Survey',
    detail: 'Monterey Canyon Head',
    sourceLabel: 'docs/MARINE.md',
    sourceUrl: 'https://github.com/lucialuka/DroneLab/blob/main/docs/MARINE.md',
  },
  {
    value: '4',
    label: 'RL Algos',
    detail: 'PPO · SAC · TD3 · BC',
    sourceLabel: 'trainer.py',
    sourceUrl: 'https://github.com/lucialuka/DroneLab/blob/main/backend/rl/trainer.py',
  },
  {
    value: '240 Hz',
    label: 'Physics',
    detail: '6-DoF RK4',
    sourceLabel: 'ARCHITECTURE.md',
    sourceUrl: 'https://github.com/lucialuka/DroneLab/blob/main/docs/ARCHITECTURE.md',
  },
]

export interface CapabilityItem {
  id: string
  title: string
  tagline: string
  specs: string[]
  imageSrc?: string
  visual?: 'lucia' | 'onboard'
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'airframe-studio',
    title: 'Airframe Studio',
    tagline: 'Edit parts in 3D or import CAD.',
    specs: ['105 designs', 'Air / land / marine filters', 'Motor count', 'CAD import'],
    imageSrc: 'assets/studio-device.png',
  },
  {
    id: 'real-world-playgrounds',
    title: 'Real-World Earth',
    tagline: 'Drop pins onto real terrain and weather.',
    specs: ['Shared terrain & collision', 'Water and bridge boundaries', 'Ordered missions', 'Local conditions'],
    imageSrc: 'assets/studio-globe.png',
  },
  {
    id: 'marine-surveys',
    title: 'Measured Seafloors',
    tagline: 'Explore Monterey Canyon and Challenger Deep with survey bathymetry.',
    specs: ['16 marine craft', 'USGS, GMRT and NOAA surveys', 'Hull depth limits', 'Cluttered sonar'],
    imageSrc: 'assets/monterey-canyon-head.png',
  },
  {
    id: 'rl-training',
    title: 'Online RL & Export',
    tagline: 'Check datasets during training and export for your vehicle.',
    specs: ['PPO · SAC · TD3', 'BC / DAgger', 'SSH workers', 'ONNX deployment ZIP'],
    imageSrc: 'assets/studio-analytics.png',
  },
  {
    id: 'lucia-copilot',
    title: 'Lucia AI Co-Pilot',
    tagline: 'Reshape robots and scenes by prompt.',
    specs: ['EN / ZH', 'Plan · Auto · Full', 'LucaGate', 'BYOK / Ollama'],
    visual: 'lucia',
  },
  {
    id: 'onboard-supervisor',
    title: 'Onboard Supervisor',
    tagline: 'Companion route checks with local LLM option.',
    specs: ['Local ENU', 'Route check', 'Companion Py', 'Optional LLM'],
    visual: 'onboard',
  },
]

export interface SpecPair {
  k: string
  v: string
}

export interface ArchitectureNode {
  id: 'studio' | 'physics' | 'catalog' | 'gis' | 'rl' | 'runtime'
  label: string
  metric: string
  specs: SpecPair[]
}

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'studio',
    label: 'Studio UI',
    metric: 'React 19',
    specs: [
      { k: 'Stack', v: 'Vite · Three.js' },
      { k: 'Stages', v: 'Device · World · Model · Data' },
      { k: 'Socket', v: '/ws/sim' },
      { k: 'Themes', v: '#000000 / #f3eee3' },
    ],
  },
  {
    id: 'physics',
    label: 'Physics',
    metric: '60–480 Hz',
    specs: [
      { k: 'Solver', v: '6-DoF RK4 · swept contact' },
      { k: 'Substeps', v: 'max(2, round(dt × Hz))' },
      { k: 'Frame', v: 'ENU → [x, z, -y]' },
      { k: 'Marine', v: '8 Hz DVL · pressure' },
    ],
  },
  {
    id: 'catalog',
    label: 'Catalog & CAD',
    metric: '105 craft',
    specs: [
      { k: 'Library', v: '58 families · 36 GLB' },
      { k: 'Marine', v: '6 USV · 10 UUV' },
      { k: 'Import', v: 'URDF · SDF · MJCF · STEP · USD' },
      { k: 'Export', v: 'URDF + RobotSpec' },
    ],
  },
  {
    id: 'gis',
    label: 'World & GIS',
    metric: 'USGS 2 m',
    specs: [
      { k: 'Buildings', v: 'Closed mesh with roof profiles' },
      { k: 'Canyon Head', v: '1.4 km near Moss Landing' },
      { k: 'Flow', v: 'NOAA drifter seasons' },
      { k: 'Heightfield', v: 'Shared render + contact' },
    ],
  },
  {
    id: 'rl',
    label: 'RL & Datasets',
    metric: '4 algos',
    specs: [
      { k: 'Policies', v: 'PPO · SAC · TD3 · BC/DAgger' },
      { k: 'Rewards', v: '8 profiles · 12-ep ramp' },
      { k: 'Datasets', v: 'JSONL · CSV · Parquet · NPZ' },
      { k: 'Export', v: 'ONNX deployment ZIP' },
    ],
  },
  {
    id: 'runtime',
    label: 'Desktop Runtime',
    metric: 'macOS 12+',
    specs: [
      { k: 'Engine', v: 'CPython 3.12.16' },
      { k: 'Loopback', v: '127.0.0.1:47821' },
      { k: 'Signing', v: 'SHA-256 ad-hoc' },
      { k: 'Workspace', v: '~/DroneLab_Workspace' },
    ],
  },
]

export interface ArchitectureItem {
  id: string
  title: string
  subtitle: string
  specs: SpecPair[]
}

export const ARCHITECTURE_ITEMS: ArchitectureItem[] = [
  {
    id: 'physics',
    title: 'Physics & Coordinates',
    subtitle: '6-DoF RK4 · 60–480 Hz',
    specs: [
      { k: 'Substeps', v: 'max(2, round(dt × Hz))' },
      { k: 'Backend ENU', v: '+X East · +Y North · +Z Up' },
      { k: 'Three.js Map', v: '[x, y, z] → [x, z, -y]' },
      { k: 'Marine Nav', v: '8 Hz DVL · pressure · sonar' },
    ],
  },
  {
    id: 'cad-marine',
    title: 'CAD & Marine Models',
    subtitle: '105 designs · 16 marine craft',
    specs: [
      { k: 'Catalog', v: '58 families · 36 GLB' },
      { k: 'Fleet', v: '6 USV · 10 UUV' },
      { k: 'Import', v: 'URDF · XACRO · SDF · MJCF' },
      { k: 'CAD / PX4', v: 'STEP · IGES · USD · .param' },
    ],
  },
  {
    id: 'gis-rl',
    title: 'GIS & RL Export',
    subtitle: 'Measured seabed · 4 RL algorithms',
    specs: [
      { k: 'Canyon Head', v: '1.4 km near Moss Landing' },
      { k: 'Bathymetry', v: 'USGS 2 m + GMRT + Terrarium' },
      { k: 'Training', v: 'PPO · SAC · TD3 · BC / DAgger' },
      { k: 'Export', v: 'Dataset files and ONNX deployment ZIP' },
    ],
  },
  {
    id: 'desktop-signing',
    title: 'Desktop & Signing',
    subtitle: 'macOS 12+ · community build',
    specs: [
      { k: 'Engine', v: 'CPython 3.12.16' },
      { k: 'Loopback', v: '127.0.0.1:47821' },
      { k: 'Integrity', v: 'SHA-256 ad-hoc' },
      { k: 'Workspace', v: '~/DroneLab_Workspace' },
    ],
  },
]

export interface FlightControlItem {
  keys: string[]
  action: string
}

export const FLIGHT_CONTROLS: FlightControlItem[] = [
  { keys: ['W', 'A', 'S', 'D'], action: 'Pitch / Roll' },
  { keys: ['Q', 'E'], action: 'Yaw' },
  { keys: ['Space', 'Shift'], action: 'Climb / Dive' },
  { keys: ['M'], action: 'Manual' },
  { keys: ['H'], action: 'Hover' },
  { keys: ['R'], action: 'Reset' },
  { keys: ['B'], action: 'Incident' },
]

export const INSTALL_COMMANDS = {
  homebrew: `brew tap lucialuka/dronelab https://github.com/lucialuka/DroneLab.git
brew install --cask lucialuka/dronelab/dronelab`,
  curlForTag(tag: string): string {
    const safeTag = /^v?\d+\.\d+\.\d+(-[\w.]+)?$/.test(tag.trim())
      ? tag.trim().startsWith('v')
        ? tag.trim()
        : `v${tag.trim()}`
      : 'v1.4.2'
    return `curl -fsSL https://raw.githubusercontent.com/lucialuka/DroneLab/${safeTag}/scripts/install-macos.sh | /bin/bash`
  },
} as const

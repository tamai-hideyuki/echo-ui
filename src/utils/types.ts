export interface ParticleData {
  id: string
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  color: string
  shape: 'circle' | 'triangle' | 'square' | 'line'
  rotation: number
  rotationSpeed: number
  pulsePhase: number
}

export interface MousePosition {
  x: number
  y: number
}

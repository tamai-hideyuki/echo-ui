import { ParticleData } from './types'

const colors = [
  '#FFD1DC', // pastel pink
  '#AEC6CF', // pastel blue
  '#CBAACB', // pastel purple
  '#B4E7CE', // pastel green
  '#FDFD96', // pastel yellow
  '#E6E6FA', // lavender
  '#F0E68C', // khaki
]

const shapes: Array<'circle' | 'triangle' | 'square' | 'line'> = [
  'circle',
  'triangle',
  'square',
  'line',
]

export const createParticle = (
  width: number,
  height: number,
  id: string
): ParticleData => {
  return {
    id,
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
    size: Math.random() * 30 + 10,
    opacity: Math.random() * 0.6 + 0.2,
    color: colors[Math.floor(Math.random() * colors.length)],
    shape: shapes[Math.floor(Math.random() * shapes.length)],
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.02,
    pulsePhase: Math.random() * Math.PI * 2,
  }
}

export const updateParticle = (
  particle: ParticleData,
  width: number,
  height: number,
  mouseX?: number,
  mouseY?: number
): ParticleData => {
  let { x, y, vx, vy } = particle

  // マウスとの相互作用
  if (mouseX !== undefined && mouseY !== undefined) {
    const dx = mouseX - x
    const dy = mouseY - y
    const distance = Math.sqrt(dx * dx + dy * dy)
    const minDistance = 100

    if (distance < minDistance) {
      const force = (minDistance - distance) / minDistance
      vx -= (dx / distance) * force * 0.5
      vy -= (dy / distance) * force * 0.5
    }
  }

  // 位置更新
  x += vx
  y += vy

  // 速度の減衰
  vx *= 0.99
  vy *= 0.99

  // 画面端での反転
  if (x < 0 || x > width) {
    vx *= -1
    x = Math.max(0, Math.min(width, x))
  }
  if (y < 0 || y > height) {
    vy *= -1
    y = Math.max(0, Math.min(height, y))
  }

  // ランダムな力を加える（浮遊感）
  if (Math.random() < 0.02) {
    vx += (Math.random() - 0.5) * 0.3
    vy += (Math.random() - 0.5) * 0.3
  }

  return {
    ...particle,
    x,
    y,
    vx,
    vy,
    rotation: particle.rotation + particle.rotationSpeed,
    pulsePhase: particle.pulsePhase + 0.05,
  }
}

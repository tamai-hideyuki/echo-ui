import React, { useMemo } from 'react'
import { ParticleData } from '@/utils/types'

interface ParticleProps {
  data: ParticleData
}

const Particle: React.FC<ParticleProps> = ({ data }) => {
  const { x, y, size, opacity, color, shape, rotation, pulsePhase } = data

  // 呼吸するようなサイズ変化
  const pulseSize = size + Math.sin(pulsePhase) * (size * 0.2)

  const style: React.CSSProperties = {
    position: 'absolute',
    left: x,
    top: y,
    width: pulseSize,
    height: pulseSize,
    opacity,
    transform: `translate(-50%, -50%) rotate(${rotation}rad)`,
    transition: 'opacity 0.3s ease-out',
    pointerEvents: 'none',
  }

  const renderShape = useMemo(() => {
    switch (shape) {
      case 'circle':
        return (
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              backgroundColor: color
            }}
          />
        )
      case 'triangle':
        return (
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: `${pulseSize / 2}px solid transparent`,
              borderRight: `${pulseSize / 2}px solid transparent`,
              borderBottom: `${pulseSize}px solid ${color}`,
            }}
          />
        )
      case 'square':
        return (
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '4px',
              backgroundColor: color
            }}
          />
        )
      case 'line':
        return (
          <div
            style={{
              width: pulseSize * 1.5,
              height: 2,
              backgroundColor: color,
            }}
          />
        )
      default:
        return null
    }
  }, [shape, color, pulseSize])

  return <div style={style}>{renderShape}</div>
}

export default Particle

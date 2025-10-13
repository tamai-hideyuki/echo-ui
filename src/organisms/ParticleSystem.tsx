import React, { useEffect, useState, useRef, useCallback } from 'react'
import Particle from '@/atoms/Particle'
import { ParticleData, MousePosition } from '@/utils/types'
import { createParticle, updateParticle } from '@/utils/particleHelpers'

interface ParticleSystemProps {
  particleCount?: number
  backgroundColor?: string
}

const ParticleSystem: React.FC<ParticleSystemProps> = ({
  particleCount = 30,
  backgroundColor = '#1a1a2e',
}) => {
  const [particles, setParticles] = useState<ParticleData[]>([])
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const mouseRef = useRef<MousePosition>({ x: -1000, y: -1000 })
  const animationFrameRef = useRef<number>()

  // 初期化
  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    updateDimensions()
    window.addEventListener('resize', updateDimensions)

    return () => window.removeEventListener('resize', updateDimensions)
  }, [])

  // パーティクル生成
  useEffect(() => {
    if (dimensions.width === 0 || dimensions.height === 0) return

    const newParticles = Array.from({ length: particleCount }, (_, i) =>
      createParticle(dimensions.width, dimensions.height, `particle-${i}`)
    )
    setParticles(newParticles)
  }, [dimensions.width, dimensions.height, particleCount])

  // マウス追跡
  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouseRef.current = { x: e.clientX, y: e.clientY }
  }, [])

  const handleMouseLeave = useCallback(() => {
    mouseRef.current = { x: -1000, y: -1000 }
  }, [])

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [handleMouseMove, handleMouseLeave])

  // アニメーションループ
  useEffect(() => {
    const animate = () => {
      setParticles((prevParticles) =>
        prevParticles.map((particle) =>
          updateParticle(
            particle,
            dimensions.width,
            dimensions.height,
            mouseRef.current.x,
            mouseRef.current.y
          )
        )
      )

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    if (particles.length > 0) {
      animate()
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [dimensions.width, dimensions.height, particles.length])

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor
      }}
    >
      {particles.map((particle) => (
        <Particle key={particle.id} data={particle} />
      ))}
    </div>
  )
}

export default ParticleSystem

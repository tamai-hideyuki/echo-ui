import React from 'react'
import ParticleSystem from './organisms/ParticleSystem'

const App: React.FC = () => {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <ParticleSystem particleCount={40} backgroundColor="#0f0e17" />
    </div>
  )
}

export default App

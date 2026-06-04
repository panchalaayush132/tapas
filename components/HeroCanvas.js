import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function HeroCanvas() {
  const containerRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current) return

    const container = containerRef.current
    let width = container.clientWidth
    let height = container.clientHeight

    // Scene
    const scene = new THREE.Scene()

    // Camera
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
    camera.position.z = 250
    camera.position.y = 80

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Optimize density for mobile to keep FPS smooth and screen clean
    const isMobileDevice = typeof window !== 'undefined' && window.innerWidth < 768
    const numParticlesX = isMobileDevice ? 35 : 55
    const numParticlesY = isMobileDevice ? 35 : 55
    const count = numParticlesX * numParticlesY

    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    const colorViolet = new THREE.Color('#7c5cff')
    const colorCyan = new THREE.Color('#3de3c9')

    let index = 0
    const gap = 12

    for (let x = 0; x < numParticlesX; x++) {
      for (let y = 0; y < numParticlesY; y++) {
        // Center the grid
        const posX = (x - numParticlesX / 2) * gap
        const posZ = (y - numParticlesY / 2) * gap
        positions[index] = posX
        positions[index + 1] = 0 // Will animate Y
        positions[index + 2] = posZ

        // Gradient color from cyan to violet
        const ratio = x / numParticlesX
        const mixedColor = colorViolet.clone().lerp(colorCyan, ratio)
        colors[index] = mixedColor.r
        colors[index + 1] = mixedColor.g
        colors[index + 2] = mixedColor.b

        index += 3
      }
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    // Create a circular particle texture using canvas
    const canvasParticle = document.createElement('canvas')
    canvasParticle.width = 16
    canvasParticle.height = 16
    const ctx = canvasParticle.getContext('2d')
    const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8)
    grad.addColorStop(0, 'rgba(255,255,255,1)')
    grad.addColorStop(0.5, 'rgba(255,255,255,0.5)')
    grad.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 16, 16)

    const texture = new THREE.CanvasTexture(canvasParticle)

    const material = new THREE.PointsMaterial({
      size: isMobileDevice ? 2.8 : 4.5, // sharper and smaller on mobile screens
      vertexColors: true,
      map: texture,
      transparent: true,
      alphaTest: 0.01,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    // Mouse movement interaction
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const onMouseMove = (event) => {
      mouseX = (event.clientX - window.innerWidth / 2) * 0.15
      mouseY = (event.clientY - window.innerHeight / 2) * 0.1
    }

    window.addEventListener('mousemove', onMouseMove)

    // Resize listener
    const onResize = () => {
      if (!containerRef.current) return
      width = containerRef.current.clientWidth
      height = containerRef.current.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener('resize', onResize)

    // Animation variables
    let animationFrameId
    let clock = new THREE.Clock()

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)

      const time = clock.getElapsedTime() * 1.5
      const positionAttr = geometry.attributes.position

      // Wave calculation
      let idx = 0
      for (let x = 0; x < numParticlesX; x++) {
        for (let y = 0; y < numParticlesY; y++) {
          const posX = (x - numParticlesX / 2) * gap
          const posZ = (y - numParticlesY / 2) * gap
          
          // Double sine wave
          const wave1 = Math.sin(x * 0.25 + time) * 14
          const wave2 = Math.cos(y * 0.2 + time) * 14
          const wave3 = Math.sin((x + y) * 0.1 + time) * 8
          
          positionAttr.array[idx + 1] = wave1 + wave2 + wave3

          idx += 3
        }
      }
      positionAttr.needsUpdate = true

      // Smooth mouse follow
      targetX += (mouseX - targetX) * 0.05
      targetY += (mouseY - targetY) * 0.05

      // Gentle auto-rotation over time + mouse rotation so it stays dynamic on mobile
      particles.rotation.y = time * 0.03 + targetX * 0.0008
      particles.rotation.x = time * 0.015 + targetY * 0.0008

      // Render
      renderer.render(scene, camera)
    }

    animate()

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }

      geometry.dispose()
      material.dispose()
      texture.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-80"
      style={{ minHeight: '100%', width: '100%' }}
    />
  )
}

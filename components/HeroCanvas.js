import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function HeroCanvas() {
  const containerRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current) return

    const container = containerRef.current
    let width = container.clientWidth
    let height = container.clientHeight

    // Scene with subtle background
    const scene = new THREE.Scene()
    scene.fog = new THREE.Fog(0x000000, 500, 1000)

    // Premium camera
    const camera = new THREE.PerspectiveCamera(65, width / height, 0.1, 1000)
    camera.position.z = 280
    camera.position.y = 60

    // Advanced WebGL renderer
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: 'high-performance',
      precision: 'highp'
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.LinearToneMapping
    container.appendChild(renderer.domElement)

    // Premium lighting
    const ambientLight = new THREE.AmbientLight(0x7c5cff, 0.4)
    scene.add(ambientLight)
    
    const pointLight1 = new THREE.PointLight(0x7c5cff, 0.6)
    pointLight1.position.set(150, 100, 150)
    scene.add(pointLight1)
    
    const pointLight2 = new THREE.PointLight(0x3de3c9, 0.5)
    pointLight2.position.set(-150, -50, -150)
    scene.add(pointLight2)

    // Optimize for mobile
    const isMobileDevice = typeof window !== 'undefined' && window.innerWidth < 768
    const numParticlesX = isMobileDevice ? 40 : 65
    const numParticlesY = isMobileDevice ? 40 : 65
    const count = numParticlesX * numParticlesY

    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    const colorViolet = new THREE.Color('#7c5cff')
    const colorCyan = new THREE.Color('#3de3c9')
    const colorPink = new THREE.Color('#ff006e')

    let index = 0
    const gap = isMobileDevice ? 10 : 11

    for (let x = 0; x < numParticlesX; x++) {
      for (let y = 0; y < numParticlesY; y++) {
        const posX = (x - numParticlesX / 2) * gap
        const posZ = (y - numParticlesY / 2) * gap
        positions[index] = posX
        positions[index + 1] = 0
        positions[index + 2] = posZ

        // Rich gradient: violet → cyan → pink
        const ratio = x / numParticlesX
        let mixedColor
        if (ratio < 0.5) {
          mixedColor = colorViolet.clone().lerp(colorCyan, ratio * 2)
        } else {
          mixedColor = colorCyan.clone().lerp(colorPink, (ratio - 0.5) * 2)
        }
        colors[index] = mixedColor.r
        colors[index + 1] = mixedColor.g
        colors[index + 2] = mixedColor.b

        index += 3
      }
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    // Premium particle texture
    const canvasParticle = document.createElement('canvas')
    canvasParticle.width = 32
    canvasParticle.height = 32
    const ctx = canvasParticle.getContext('2d')
    const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16)
    grad.addColorStop(0, 'rgba(255,255,255,1)')
    grad.addColorStop(0.3, 'rgba(255,255,255,0.8)')
    grad.addColorStop(0.6, 'rgba(255,255,255,0.3)')
    grad.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 32, 32)

    const texture = new THREE.CanvasTexture(canvasParticle)

    const material = new THREE.PointsMaterial({
      size: isMobileDevice ? 3.2 : 5.5,
      vertexColors: true,
      map: texture,
      transparent: true,
      alphaTest: 0.01,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    // Mouse tracking
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const onMouseMove = (event) => {
      mouseX = (event.clientX - window.innerWidth / 2) * 0.12
      mouseY = (event.clientY - window.innerHeight / 2) * 0.08
    }

    window.addEventListener('mousemove', onMouseMove)

    // Smooth resize
    const onResize = () => {
      if (!containerRef.current) return
      width = containerRef.current.clientWidth
      height = containerRef.current.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener('resize', onResize)

    // Animation loop
    let animationFrameId
    let clock = new THREE.Clock()

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)

      const time = clock.getElapsedTime() * 0.8
      const positionAttr = geometry.attributes.position

      let idx = 0
      for (let x = 0; x < numParticlesX; x++) {
        for (let y = 0; y < numParticlesY; y++) {
          const posX = (x - numParticlesX / 2) * gap
          const posZ = (y - numParticlesY / 2) * gap
          
          // Sophisticated wave pattern with multiple layers
          const wave1 = Math.sin(x * 0.15 + time) * 18
          const wave2 = Math.cos(y * 0.15 + time * 0.7) * 18
          const wave3 = Math.sin((x + y) * 0.08 + time * 0.5) * 12
          const wave4 = Math.cos((x - y) * 0.12 + time * 0.3) * 8
          
          positionAttr.array[idx + 1] = wave1 + wave2 + wave3 + wave4

          idx += 3
        }
      }
      positionAttr.needsUpdate = true

      // Smooth easing for mouse follow
      const easing = 0.04
      targetX += (mouseX - targetX) * easing
      targetY += (mouseY - targetY) * easing

      // Fluid rotation with mouse interaction
      particles.rotation.y = time * 0.02 + targetX * 0.0006
      particles.rotation.x = time * 0.01 + targetY * 0.0006
      particles.rotation.z = time * 0.005

      renderer.render(scene, camera)
    }

    animate()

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
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-90"
      style={{ minHeight: '100%', width: '100%' }}
    />
  )
}

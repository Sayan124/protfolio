import { useEffect, useRef } from 'react'

function randomBetween(min, max) {
  return Math.random() * (max - min) + min
}

function createFlake(width, height, radiusRange, speedRange, windRange, randomY = true) {
  const radius = randomBetween(radiusRange[0], radiusRange[1])
  return {
    x: randomBetween(0, width),
    y: randomY ? randomBetween(0, height) : -radius,
    radius,
    speed: randomBetween(speedRange[0], speedRange[1]),
    wind: randomBetween(windRange[0], windRange[1]),
    swayAmp: randomBetween(0.08, 0.25),
    swayFreq: randomBetween(0.5, 1.3),
    phase: randomBetween(0, Math.PI * 2),
  }
}

/**
 * Full-viewport fixed snowfall overlay that initializes flakes across the
 * entire screen and wraps seamlessly on all four edges.
 */
export function SnowfallOverlay({
  color = 'rgba(225, 236, 255, 0.72)',
  snowflakeCount = 65,
  radius = [0.8, 2.5],
  speed = [0.55, 1.55],
  wind = [-0.3, 0.6],
}) {
  const canvasRef = useRef(null)
  const radiusMin = radius[0]
  const radiusMax = radius[1]
  const speedMin = speed[0]
  const speedMax = speed[1]
  const windMin = wind[0]
  const windMax = wind[1]

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = Math.max(window.innerWidth, 1)
    let height = Math.max(window.innerHeight, 1)
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const syncCanvasSize = () => {
      const nextWidth = Math.max(canvas.clientWidth || window.innerWidth, 1)
      const nextHeight = Math.max(canvas.clientHeight || window.innerHeight, 1)
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.round(nextWidth * nextDpr)
      canvas.height = Math.round(nextHeight * nextDpr)

      return { nextWidth, nextHeight, nextDpr }
    }

    const initial = syncCanvasSize()
    width = initial.nextWidth
    height = initial.nextHeight
    dpr = initial.nextDpr

    const rRange = [radiusMin, radiusMax]
    const sRange = [speedMin, speedMax]
    const wRange = [windMin, windMax]

    const flakes = Array.from({ length: snowflakeCount }, () =>
      createFlake(width, height, rRange, sRange, wRange, true)
    )

    const handleResize = () => {
      const prevWidth = width
      const prevHeight = height
      const updated = syncCanvasSize()
      width = updated.nextWidth
      height = updated.nextHeight
      dpr = updated.nextDpr

      if (prevWidth > 0 && prevHeight > 0) {
        for (const flake of flakes) {
          flake.x = (flake.x / prevWidth) * width
          flake.y = (flake.y / prevHeight) * height
        }
      }
    }

    window.addEventListener('resize', handleResize, { passive: true })
    const resizeObserver =
      typeof ResizeObserver === 'function' ? new ResizeObserver(handleResize) : null
    resizeObserver?.observe(canvas)

    let rafId = 0
    let lastTime = performance.now()
    const frameMs = 1000 / 60

    const render = (now) => {
      const deltaMs = Math.min(Math.max(now - lastTime, 0), 50)
      lastTime = now
      const dt = deltaMs / frameMs
      const timeSec = now * 0.001

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = color
      ctx.beginPath()

      for (const flake of flakes) {
        const sway = Math.sin(timeSec * flake.swayFreq + flake.phase) * flake.swayAmp
        flake.x += (flake.wind + sway) * dt
        flake.y += flake.speed * dt

        if (flake.y > height + flake.radius) {
          flake.y = -flake.radius
          flake.x = randomBetween(0, width)
        }

        if (flake.x > width + flake.radius) {
          flake.x = -flake.radius
        } else if (flake.x < -flake.radius) {
          flake.x = width + flake.radius
        }

        ctx.moveTo(flake.x + flake.radius, flake.y)
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2)
      }

      ctx.fill()
      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      resizeObserver?.disconnect()
    }
  }, [color, snowflakeCount, radiusMin, radiusMax, speedMin, speedMax, windMin, windMax])

  return (
    <canvas
      ref={canvasRef}
      data-testid="SnowfallCanvas"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 500,
        pointerEvents: 'none',
        backgroundColor: 'transparent',
      }}
    />
  )
}

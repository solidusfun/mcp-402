import { useEffect, useRef } from 'react'

export default function GridBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let w = (canvas.width = window.innerWidth * devicePixelRatio)
    let h = (canvas.height = window.innerHeight * devicePixelRatio)
    let mouseX = w / 2
    let mouseY = h / 2
    let rafId

    const GAP = 40 * devicePixelRatio
    const RADIUS = 180 * devicePixelRatio

    const onResize = () => {
      w = canvas.width = window.innerWidth * devicePixelRatio
      h = canvas.height = window.innerHeight * devicePixelRatio
    }

    const onMove = (e) => {
      mouseX = e.clientX * devicePixelRatio
      mouseY = e.clientY * devicePixelRatio
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      // Vertical lines
      for (let x = 0; x < w; x += GAP) {
        const dx = x - mouseX
        const dist = Math.abs(dx)
        const alpha = Math.max(0.03, 0.14 - (dist / RADIUS) * 0.11)
        ctx.strokeStyle = `rgba(91, 208, 255, ${alpha})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }

      // Horizontal lines
      for (let y = 0; y < h; y += GAP) {
        const dy = y - mouseY
        const dist = Math.abs(dy)
        const alpha = Math.max(0.03, 0.14 - (dist / RADIUS) * 0.11)
        ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }

      // Glow spot at cursor
      const grad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, RADIUS)
      grad.addColorStop(0, 'rgba(232, 121, 249, 0.15)')
      grad.addColorStop(1, 'rgba(232, 121, 249, 0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)

      rafId = requestAnimationFrame(draw)
    }

    draw()
    window.addEventListener('resize', onResize)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('touchmove', (e) => {
      if (e.touches[0]) {
        mouseX = e.touches[0].clientX * devicePixelRatio
        mouseY = e.touches[0].clientY * devicePixelRatio
      }
    })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <div className="grid-bg">
      <canvas ref={canvasRef} />
    </div>
  )
}

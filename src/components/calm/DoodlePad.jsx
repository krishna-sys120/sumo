import { useEffect, useRef, useState } from 'react'
import { Eraser, Trash2 } from 'lucide-react'
import { KEYS, read, write } from '../../lib/storage'
import { useToast } from '../../context/ToastContext'

const CANVAS_W = 1000
const CANVAS_H = 620
const COLORS = ['#C4709A', '#8F7BD8', '#4F93BD', '#E08A6A', '#5E9C7B', '#49364F', '#FFFDF9']

export default function DoodlePad() {
  const canvasRef = useRef(null)
  const drawingRef = useRef(false)
  const lastRef = useRef(null)
  const [color, setColor] = useState(COLORS[0])
  const [size, setSize] = useState(5)
  const [hasInk, setHasInk] = useState(false)
  const { notify } = useToast()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    const saved = read(KEYS.doodle, null)
    if (typeof saved === 'string' && saved.startsWith('data:image')) {
      const img = new Image()
      img.onload = () => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        setHasInk(true)
      }
      img.src = saved
    }
  }, [])

  const persist = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    try {
      const small = document.createElement('canvas')
      small.width = 640
      small.height = Math.round((640 * CANVAS_H) / CANVAS_W)
      small.getContext('2d').drawImage(canvas, 0, 0, small.width, small.height)
      const ok = write(KEYS.doodle, small.toDataURL('image/png'))
      if (!ok) {
        notify({
          tone: 'info',
          title: 'Your doodle is here, but not saved.',
          message: 'Browser storage is full or blocked. It will stay until you refresh.',
        })
      }
    } catch {
      /* drawing is still usable even if saving fails */
    }
  }

  const position = (event) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    return {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    }
  }

  const start = (event) => {
    const canvas = canvasRef.current
    if (!canvas) return
    event.preventDefault()
    try {
      canvas.setPointerCapture(event.pointerId)
    } catch {
      /* older browsers */
    }
    const ctx = canvas.getContext('2d')
    const point = position(event)
    drawingRef.current = true
    lastRef.current = point
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(point.x, point.y, (size * 1.9) / 2, 0, Math.PI * 2)
    ctx.fill()
    setHasInk(true)
  }

  const move = (event) => {
    if (!drawingRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const point = position(event)
    const previous = lastRef.current || point
    ctx.strokeStyle = color
    ctx.lineWidth = size * 1.9
    ctx.beginPath()
    ctx.moveTo(previous.x, previous.y)
    ctx.lineTo(point.x, point.y)
    ctx.stroke()
    lastRef.current = point
  }

  const end = () => {
    if (!drawingRef.current) return
    drawingRef.current = false
    lastRef.current = null
    persist()
  }

  const clear = () => {
    const canvas = canvasRef.current
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
    write(KEYS.doodle, '')
    setHasInk(false)
    notify({ tone: 'info', title: 'Fresh paper.', message: 'Nothing was sent anywhere, as always.' })
  }

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5" role="group" aria-label="Brush colour">
          {COLORS.map((swatch, index) => (
            <button
              key={swatch}
              type="button"
              onClick={() => setColor(swatch)}
              aria-label={index === COLORS.length - 1 ? 'Cream eraser colour' : `Brush colour ${index + 1}`}
              aria-pressed={color === swatch}
              className={`h-7 w-7 rounded-full border-2 transition hover:scale-110 ${
                color === swatch ? 'border-plum/50 shadow-sm dark:border-white/70' : 'border-white/80 dark:border-white/20'
              }`}
              style={{ backgroundColor: swatch }}
            >
              {index === COLORS.length - 1 ? (
                <Eraser size={12} className="mx-auto text-plum/40" aria-hidden="true" />
              ) : null}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <label htmlFor="brush-size" className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-ink/40 dark:text-white/40">
            brush
          </label>
          <input
            id="brush-size"
            type="range"
            min="2"
            max="14"
            value={size}
            onChange={(event) => setSize(Number(event.target.value))}
            className="h-1.5 w-24 cursor-pointer accent-[#C4709A]"
          />
          <button
            type="button"
            onClick={clear}
            className="inline-flex items-center gap-1 rounded-full border border-white/80 bg-white/70 px-2.5 py-1.5 text-[11px] font-extrabold text-ink/55 transition hover:bg-white hover:text-ink dark:border-white/10 dark:bg-white/10 dark:text-white/55"
          >
            <Trash2 size={11} /> Clear
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-[#FFFDF8] shadow-inner dark:border-white/10 dark:bg-[#322838]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.55] dark:opacity-[0.15]"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(73,54,79,0.16) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
          aria-hidden="true"
        />
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={end}
          onPointerLeave={end}
          onPointerCancel={end}
          className="relative block h-auto w-full cursor-crosshair touch-none"
          role="img"
          aria-label="A blank doodle pad. Draw with a mouse, stylus or finger."
        />
        {!hasInk ? (
          <p className="pointer-events-none absolute inset-0 grid place-items-center px-6 text-center font-hand text-2xl text-ink/25 dark:text-white/25">
            draw a blob. a flower. a rude little cloud.
          </p>
        ) : null}
      </div>
      <p className="mt-2 text-[11px] font-semibold text-ink/35 dark:text-white/35">
        Saved automatically in this browser only. A doodle does not have to be good.
      </p>
    </div>
  )
}

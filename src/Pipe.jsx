import { useEffect, useRef, useState } from 'react'

// Satu pipa menerus: rute dihitung dari posisi nyata tiap peralatan ([data-unit]),
// jadi tetap pas di ukuran layar apa pun. Fluida mengikuti posisi scroll.
const R = 26

function rounded(pts) {
  const p = pts.filter((q, i) => !i || Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]) > 1)
  let d = `M${p[0][0]} ${p[0][1]}`
  for (let i = 1; i < p.length - 1; i++) {
    const [a, b, c] = [p[i - 1], p[i], p[i + 1]]
    const l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1])
    const r = Math.min(R, l1 / 2, l2 / 2)
    d += `L${b[0] - ((b[0] - a[0]) / l1) * r} ${b[1] - ((b[1] - a[1]) / l1) * r}`
    d += `Q${b[0]} ${b[1]} ${b[0] + ((c[0] - b[0]) / l2) * r} ${b[1] + ((c[1] - b[1]) / l2) * r}`
  }
  const e = p[p.length - 1]
  return d + `L${e[0]} ${e[1]}`
}

export default function Pipe({ root }) {
  const [geo, setGeo] = useState(null)
  const path = useRef(null)
  const fluid = useRef(null)

  useEffect(() => {
    const el = root.current
    const measure = () => {
      const base = el.getBoundingClientRect()
      const at = n => { const r = n.getBoundingClientRect(); return [r.left - base.left, r.top - base.top] }
      const mobile = base.width < 860
      const lane = 20
      const pts = []
      el.querySelectorAll('[data-unit]').forEach((u, i) => {
        const a = at(u.querySelector('[data-port=in]')), b = at(u.querySelector('[data-port=out]'))
        const last = pts[pts.length - 1]
        if (last) {
          if (mobile) {
            pts.push([last[0], last[1] + 26], [lane, last[1] + 26], [lane, a[1] - 30], [a[0], a[1] - 30])
          } else {
            const y = at(u.closest('section'))[1]
            pts.push([last[0], y], [a[0], y])
          }
        }
        pts.push(a)
        if (Math.abs(a[0] - b[0]) > 2) { const m = (a[1] + b[1]) / 2; pts.push([a[0], m], [b[0], m]) }
        pts.push(b)
      })
      setGeo({ d: rounded(pts), w: base.width, h: el.scrollHeight })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    document.fonts?.ready.then(measure)
    return () => ro.disconnect()
  }, [root])

  useEffect(() => {
    if (!geo) return
    const p = path.current, L = p.getTotalLength(), table = []
    for (let l = 0; l <= L; l += 6) table.push([p.getPointAtLength(l).y, l])
    const units = [...root.current.querySelectorAll('[data-on]')]
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    fluid.current.style.strokeDasharray = `${L} ${L}`
    let cur = null, raf
    const tick = () => {
      const top = root.current.getBoundingClientRect().top
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4
      const y = atEnd ? 1e9 : -top + innerHeight * 0.66
      let lo = 0, hi = table.length - 1
      while (lo < hi) { const m = (lo + hi + 1) >> 1; table[m][0] <= y ? lo = m : hi = m - 1 }
      const goal = y >= table[table.length - 1][0] ? L : table[lo][1]
      cur = cur === null ? (still ? goal : 0) : still ? goal : cur + (goal - cur) * 0.09
      fluid.current.style.strokeDashoffset = L - cur
      const yNow = p.getPointAtLength(cur).y
      units.forEach(u => u.classList.toggle('on', u.getBoundingClientRect().top - top < yNow + 4))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [geo, root])

  return (
    <svg className="pipe" aria-hidden="true" width={geo?.w} height={geo?.h}>
      {geo && <>
        <path className="pipe-wall" d={geo.d} ref={path} />
        <path className="pipe-bore" d={geo.d} />
        <path className="pipe-fluid" d={geo.d} ref={fluid} />
      </>}
    </svg>
  )
}

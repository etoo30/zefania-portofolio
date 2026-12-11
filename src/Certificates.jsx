import { useEffect, useRef, useState } from 'react'
import { certs, publication } from './content.js'
import { Valve } from './Equipment.jsx'

// Urutan geser di penampil: paper dulu, lalu pelatihan.
const files = [publication, ...certs.filter(c => c.file)]
const src = (f, small) => `./sertifikat/${f}${small ? '-kecil' : ''}.webp`
const Arrow = ({ flip }) => <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" style={flip && { transform: 'scaleX(-1)' }}><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>


export function Thumb({ cert, onOpen, className = '' }) {
  return (
    <button type="button" className={`thumb ${className}`} onClick={() => onOpen(cert.file)} aria-label={`View certificate: ${cert.name}`}>
      <img src={src(cert.file, true)} alt="" loading="lazy" width="520" height="367" /><span>View</span>
    </button>
  )
}

export default function Certificates({ onOpen }) {
  return (
    <ul className="valves">{certs.map(c => (
      <li key={c.name}>
        <Valve />
        <strong>{c.name}</strong>
        <span>{c.about}<small>{c.by}{c.when && `, ${c.when}`}</small></span>
        {c.file && <Thumb cert={c} onOpen={onOpen} />}
      </li>
    ))}</ul>
  )
}

export function Viewer({ file, onFile }) {
  const dialog = useRef(null)
  const at = files.findIndex(c => c.file === file)
  const now = files[at]
  const step = d => onFile(files[(at + d + files.length) % files.length].file)
  useEffect(() => { if (file && !dialog.current.open) dialog.current.showModal() }, [file])
  return (
    <dialog ref={dialog} aria-label="Certificate" onClose={() => onFile(null)}
      onClick={e => e.target === dialog.current && dialog.current.close()}
      onKeyDown={e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}>
      {now && <div className="viewer">
        <img src={src(now.file)} alt={`Certificate: ${now.name}, issued to Zefania Sinaringtyas Widuri by ${now.by}`} />
        <div className="viewer-bar">
          <p><b>{now.name}</b></p>
          <button type="button" onClick={() => step(-1)} aria-label="Previous certificate"><Arrow flip /></button>
          <button type="button" onClick={() => step(1)} aria-label="Next certificate"><Arrow /></button>
          <button type="button" onClick={() => dialog.current.close()}>Close</button>
        </div>
      </div>}
    </dialog>
  )
}

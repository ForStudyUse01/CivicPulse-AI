import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect, useRef, useState } from 'react'
import { MAP_CENTER } from '../../data/seed'
import { CATEGORIES, STATUSES, URGENCIES, type Issue } from '../../data/types'
import { reducedMotion } from '../../lib/motion'

type Props = {
  label: string
  issues?: Issue[]
  selected?: string
  onSelect?: (id: string) => void
  /** Location-picker mode: the chosen point, and what to do when the map is clicked. */
  picked?: [number, number] | null
  onPick?: (lat: number, lng: number) => void
  onReady?: (map: L.Map) => void
}

const pin = (urgency: string) => L.divIcon({ className: 'mk-box', html: `<span class="mk mk-${urgency}"></span>`, iconSize: [30, 30], popupAnchor: [0, -12] })

// Built with textContent: titles come from whoever filled in the form, so they are never parsed as HTML.
function popup(issue: Issue) {
  const box = document.createElement('div')
  const add = (tag: string, text: string) => {
    const el = box.appendChild(document.createElement(tag))
    el.textContent = text
    return el
  }
  add('strong', issue.title)
  add('p', `${CATEGORIES[issue.category]} · ${issue.place}`)
  add('p', `${URGENCIES[issue.classification.urgency]} urgency · ${STATUSES[issue.status]} · demo record`)
  add('a', 'Open details').setAttribute('href', `#/issue/${issue.id}`)
  return box
}

export function IssueMap({ label, issues, selected, onSelect, picked, onPick, onReady }: Props) {
  const host = useRef<HTMLDivElement>(null)
  const map = useRef<L.Map | null>(null)
  const layer = useRef<L.LayerGroup | null>(null)
  const markers = useRef(new Map<string, L.Marker>())
  const pickedMarker = useRef<L.Marker | null>(null)
  const handlers = useRef({ onSelect, onPick })
  handlers.current = { onSelect, onPick }
  const [offline, setOffline] = useState(false)

  useEffect(() => {
    const m = L.map(host.current!, { center: MAP_CENTER, zoom: 14 })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    })
      .on('tileerror', () => setOffline(true))
      .on('tileload', () => setOffline(false))
      .addTo(m)
    m.on('click', (e) => handlers.current.onPick?.(e.latlng.lat, e.latlng.lng))
    map.current = m
    layer.current = L.layerGroup().addTo(m)
    const resize = new ResizeObserver(() => m.invalidateSize())
    resize.observe(host.current!)
    onReady?.(m)
    return () => {
      resize.disconnect()
      m.remove()
      map.current = null
      pickedMarker.current = null
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    layer.current!.clearLayers()
    markers.current.clear()
    for (const issue of issues ?? []) {
      const name = `${issue.title}, ${URGENCIES[issue.classification.urgency].toLowerCase()} urgency`
      const marker = L.marker([issue.lat, issue.lng], { icon: pin(issue.classification.urgency), title: name, alt: name })
        .bindPopup(() => popup(issue))
        .on('click', () => handlers.current.onSelect?.(issue.id))
      marker.addTo(layer.current!)
      markers.current.set(issue.id, marker)
    }
  }, [issues])

  useEffect(() => {
    const marker = selected ? markers.current.get(selected) : undefined
    if (!marker || !map.current) return
    map.current.setView(marker.getLatLng(), Math.max(map.current.getZoom(), 15), { animate: !reducedMotion() })
    marker.openPopup()
  }, [selected])

  useEffect(() => {
    pickedMarker.current?.remove()
    pickedMarker.current = picked ? L.marker(picked, { icon: pin('picked'), alt: 'Chosen location', keyboard: false }).addTo(map.current!) : null
  }, [picked])

  return (
    <div className="map-box">
      <div ref={host} className="geo" role="region" aria-label={label} data-lenis-prevent />
      {offline && <p className="map-offline" role="status">Map tiles did not load. Markers still work; check your connection for the street map.</p>}
    </div>
  )
}

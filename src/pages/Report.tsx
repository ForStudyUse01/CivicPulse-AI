import type L from 'leaflet'
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { Analysis, DemoNote, PageHead } from '../components/issues'
import { IssueMap } from '../components/map/IssueMap'
import { addIssue } from '../data/store'
import { CATEGORIES, type Category, type Issue } from '../data/types'
import { shrinkImage } from '../lib/image'
import { validateReport, type ReportDraft, type ReportErrors } from '../lib/validate'
import './pages.css'

const EMPTY: ReportDraft = { title: '', description: '', category: '', place: '', point: null }
const FIELD_ORDER = ['title', 'description', 'category', 'point', 'place'] as const

export default function Report() {
  const [draft, setDraft] = useState(EMPTY)
  const [image, setImage] = useState('')
  const [imageError, setImageError] = useState('')
  const [errors, setErrors] = useState<ReportErrors>({})
  const [state, setState] = useState<'editing' | 'sending' | 'sent' | 'failed'>('editing')
  const [result, setResult] = useState<{ issue: Issue; kept: boolean } | null>(null)
  const form = useRef<HTMLFormElement>(null)
  const ticket = useRef<HTMLElement>(null)
  const map = useRef<L.Map | null>(null)

  const set = (patch: Partial<ReportDraft>) => {
    setDraft((d) => ({ ...d, ...patch }))
    setErrors((e) => Object.fromEntries(Object.entries(e).filter(([key]) => !(key in patch))))
  }

  async function pickImage(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = '' // lets the same file be chosen again after removing it
    if (!file) return
    setImageError('')
    try {
      setImage(await shrinkImage(file))
    } catch (error) {
      setImageError(error instanceof Error ? error.message : 'That image could not be read.')
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    const found = validateReport(draft)
    setErrors(found)
    const first = FIELD_ORDER.find((name) => found[name])
    if (first) {
      form.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus()
      return
    }
    setState('sending')
    try {
      const [lat, lng] = draft.point!
      setResult(await addIssue({
        title: draft.title.trim(),
        description: draft.description.trim(),
        category: draft.category as Category,
        place: draft.place.trim(),
        lat,
        lng,
        image: image || undefined,
      }))
      setState('sent')
    } catch {
      setState('failed')
    }
  }

  useEffect(() => {
    if (state !== 'sent') return
    ticket.current?.focus({ preventScroll: true })
    ticket.current?.scrollIntoView({ block: 'start' })
  }, [state])

  function reset() {
    setDraft(EMPTY)
    setImage('')
    setResult(null)
    setState('editing')
  }

  const locked = state === 'sending' || state === 'sent'
  const describe = (name: keyof ReportErrors) => ({
    'data-field': name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })
  const problem = (name: keyof ReportErrors) => errors[name] && <p className="field-error" id={`${name}-error`}>{errors[name]}</p>

  return (
    <div className="page wrap page-report">
      <PageHead title="Report an issue" lead="Say what is wrong and where. You get a ticket, a first reading of how urgent it is, and a status you can follow.">
        <DemoNote>This is a demonstration. Your report stays in this browser and is not sent to any city or service.</DemoNote>
      </PageHead>

      <div className="report">
        <form ref={form} onSubmit={submit} noValidate aria-label="Issue report">
          <fieldset disabled={locked}>
            <div className="field">
              <label htmlFor="title">Issue title</label>
              <input id="title" value={draft.title} maxLength={80} onChange={(e) => set({ title: e.target.value })} placeholder="Streetlight out near the bus stop" {...describe('title')} />
              {problem('title')}
            </div>
            <div className="field">
              <label htmlFor="description">What is happening?</label>
              <textarea id="description" rows={5} value={draft.description} maxLength={600} onChange={(e) => set({ description: e.target.value })} placeholder="What you see, how long it has been like this, who it affects." {...describe('description')} />
              <p className="field-hint">{draft.description.length} of 600 characters</p>
              {problem('description')}
            </div>

            <fieldset className="field" aria-describedby={errors.category ? 'category-error' : undefined}>
              <legend>Category</legend>
              <div className="choices">
                {Object.entries(CATEGORIES).map(([key, name], n) => (
                  <label key={key}>
                    <input type="radio" name="category" value={key} checked={draft.category === key} onChange={() => set({ category: key })} data-field={n === 0 ? 'category' : undefined} />
                    <span>{name}</span>
                  </label>
                ))}
              </div>
              {problem('category')}
            </fieldset>

            <div className="field">
              <span className="field-name">Location</span>
              <p className="field-hint">Click the map to drop a pin. With a keyboard: move the map with the arrow keys, then use the button.</p>
              <IssueMap label="Choose the location of the issue" picked={draft.point} onReady={(m) => (map.current = m)} onPick={(lat, lng) => !locked && set({ point: [lat, lng] })} />
              <div className="row">
                <button type="button" className="button" data-field="point" onClick={() => map.current && set({ point: [map.current.getCenter().lat, map.current.getCenter().lng] })}>Put pin at map centre</button>
                <p className="field-hint" role="status">{draft.point ? `Pin at ${draft.point[0].toFixed(4)}, ${draft.point[1].toFixed(4)}` : 'No pin yet'}</p>
              </div>
              {problem('point')}
              <label htmlFor="place">Street or landmark</label>
              <input id="place" value={draft.place} maxLength={80} onChange={(e) => set({ place: e.target.value })} placeholder="Beside the library entrance" {...describe('place')} />
              {problem('place')}
            </div>

            <div className="field">
              <span className="field-name">Photo (optional)</span>
              <label className="drop">
                <input type="file" accept="image/*" onChange={pickImage} />
                <span>{image ? 'Choose a different photo' : 'Choose a photo'}</span>
              </label>
              {imageError && <p className="field-error" role="alert">{imageError}</p>}
              {image && (
                <div className="preview">
                  <img src={image} alt="Photo attached to this report" />
                  <button type="button" className="button" onClick={() => setImage('')}>Remove photo</button>
                </div>
              )}
            </div>
          </fieldset>

          {state === 'failed' && <p className="field-error" role="alert">The report was not saved. Try sending it again.</p>}
          {state !== 'sent' && (
            <button type="submit" className="button button-solid submit" disabled={state === 'sending'}>
              {state === 'sending' ? 'Sending report' : 'Submit report'}
            </button>
          )}
        </form>

        <aside ref={ticket} className="ticket" data-state={state} data-lenis-prevent tabIndex={-1} aria-label="Your ticket">
          <p className="ticket-id">{result ? result.issue.id : 'Draft ticket'}</p>
          <h2>{draft.title || 'Your title will appear here'}</h2>
          <p className="ticket-meta">
            {draft.category ? CATEGORIES[draft.category as Category] : 'No category yet'} · {draft.place || (draft.point ? 'Pin placed' : 'No location yet')}
          </p>
          {image && <img src={image} alt="" />}
          <p className="ticket-text">{draft.description || 'Describe the problem and it shows here as you type.'}</p>

          <div aria-live="polite">
            {state === 'sending' && <p className="analysing"><span className="loading-line" />Reading the report with demo rules</p>}
            {state === 'sent' && result && (
              <>
                <p className="success">Report {result.issue.id} saved.</p>
                {!result.kept && <p className="field-error">This browser would not store it, so it will be gone after a reload.</p>}
                <h3>Classification</h3>
                <Analysis result={result.issue.classification} />
                <div className="row">
                  <a className="button button-solid" href={`#/issue/${result.issue.id}`}>View issue</a>
                  <a className="button" href="#/dashboard">See dashboard</a>
                  <button type="button" className="button" onClick={reset}>Report another</button>
                </div>
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}

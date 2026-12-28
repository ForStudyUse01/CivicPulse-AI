import './pages.css'

export default function NotFound() {
  return (
    <div className="page-state">
      <h1>There is no page at this address.</h1>
      <p>The link may be old or mistyped.</p>
      <a className="button button-solid" href="#/">Go to the home page</a>
    </div>
  )
}

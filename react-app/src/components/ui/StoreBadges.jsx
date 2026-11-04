import { asset } from '../../lib/projects'
import { Apple, Play } from './Icons'

/**
 * App store badges. `stores` is `{ appStore, googlePlay }`: a store's listing
 * URL makes its badge a link, and a missing one shows a dimmed "coming soon"
 * badge. The App Store link uses Apple's own badge, unmodified, as Apple's
 * marketing guidelines ask.
 */
export default function StoreBadges({ stores = {} }) {
  const { appStore, googlePlay } = stores
  return (
    <div className="store-badges" aria-label="App store availability">
      {appStore ? (
        <a className="store-badge-link" href={appStore} target="_blank" rel="noopener noreferrer">
          <img src={asset('projects/app-store-badge.svg')} alt="Download on the App Store" width="132" height="44" />
        </a>
      ) : (
        <span className="store-badge" title="Coming soon">
          <Apple size={20} />
          <span><small>Coming soon on the</small><b>App Store</b></span>
        </span>
      )}
      {googlePlay ? (
        <a className="store-badge store-badge--live" href={googlePlay} target="_blank" rel="noopener noreferrer">
          <Play size={20} />
          <span><small>Get it on</small><b>Google Play</b></span>
        </a>
      ) : (
        <span className="store-badge" title="Coming soon">
          <Play size={20} />
          <span><small>Coming soon on</small><b>Google Play</b></span>
        </span>
      )}
    </div>
  )
}

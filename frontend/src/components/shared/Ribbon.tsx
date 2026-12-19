
import { PanelLeft } from 'lucide-react'

function BrandMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 18 12 5l7 13Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.5"
      />
      <circle cx="5" cy="18" r="2.2" fill="currentColor" />
      <circle cx="12" cy="5" r="2.2" fill="currentColor" />
      <circle cx="19" cy="18" r="2.2" fill="currentColor" />
      <circle cx="12" cy="14" r="1.5" className="brand-core" />
    </svg>
  )
}

type RibbonProps = {
  explorerOpen: boolean
  onToggleExplorer: () => void
}

function Ribbon({ explorerOpen, onToggleExplorer }: RibbonProps) {
  return (
    <aside className="ribbon" aria-label="Actions">
      <div className="ribbon-brand" title="NetScope">
        <BrandMark />
      </div>

      <div className="ribbon-group">
        <button
          type="button"
          className="ribbon-button"
          aria-pressed={explorerOpen}
          aria-label="Toggle explorer"
          title="Toggle explorer"
          onClick={onToggleExplorer}
        >
          <PanelLeft size={17} strokeWidth={1.6} />
        </button>
      </div>
    </aside>
  )
}

export default Ribbon

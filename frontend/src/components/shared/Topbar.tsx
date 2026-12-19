import { Search } from 'lucide-react'
import { useLocation } from 'react-router'
import { navigationItems } from '../../app/navigation'

type TopbarProps = {
  onOpenPalette: () => void
}

function Topbar({ onOpenPalette }: TopbarProps) {
  const { pathname } = useLocation()
  const current = navigationItems.find((item) => item.path === pathname)
  const Icon = current?.icon

  return (
    <header className="tabbar">
      <div className="tab" aria-current="page">
        {Icon && <Icon size={14} strokeWidth={1.7} />}
        <span>{current?.label ?? 'NetScope'}</span>
      </div>

      <div className="tabbar-fill" />

      <button type="button" className="palette-trigger" onClick={onOpenPalette}>
        <Search size={13} />
        <span>Go to…</span>
        <kbd className="mono">Ctrl K</kbd>
      </button>
    </header>
  )
}

export default Topbar
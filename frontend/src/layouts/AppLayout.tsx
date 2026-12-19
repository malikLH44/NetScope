
import { useCallback, useEffect, useState } from 'react'
import { Outlet } from 'react-router'
import CommandPalette from '../components/shared/CommandPalette'
import Ribbon from '../components/shared/Ribbon'
import Sidebar from '../components/shared/Sidebar'
import StatusBar from '../components/shared/StatusBar'
import Topbar from '../components/shared/Topbar'

function AppLayout() {
  const [explorerOpen, setExplorerOpen] = useState(
    () => window.matchMedia('(min-width: 901px)').matches,
  )
  const [paletteOpen, setPaletteOpen] = useState(false)

  const toggleExplorer = useCallback(() => setExplorerOpen((open) => !open), [])
  const closePalette = useCallback(() => setPaletteOpen(false), [])
  const openPalette = useCallback(() => setPaletteOpen(true), [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target

      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest('input, textarea, select, [contenteditable="true"]'))
      ) {
        return
      }

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className={`app-layout${explorerOpen ? '' : ' explorer-closed'}`}>
      <Ribbon
        explorerOpen={explorerOpen}
        onToggleExplorer={toggleExplorer}
      />

      {explorerOpen && <Sidebar />}

      <div className="app-main">
        <Topbar onOpenPalette={openPalette} />
        <main className="app-content">
          <Outlet />
        </main>
      </div>

      <StatusBar />

      <CommandPalette
        open={paletteOpen}
        onClose={closePalette}
        onToggleExplorer={toggleExplorer}
      />
    </div>
  )
}

export default AppLayout

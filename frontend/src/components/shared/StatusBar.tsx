// Ces états sont fixes pour l'instant : aucune connexion n'existe encore.
// Ils seront alimentés par un hook de santé de l'API (TanStack Query) plus tard.
function StatusBar() {
  return (
    <footer className="statusbar mono">
      <div className="statusbar-group">
        <span className="statusbar-item">
          <span className="state-dot" />
          Data: none
        </span>
        <span className="statusbar-item">Hubble: not connected</span>
        <span className="statusbar-item">API: not checked</span>
      </div>

      <div className="statusbar-group">
        <span className="statusbar-item">{import.meta.env.MODE}</span>
      </div>
    </footer>
  )
}

export default StatusBar
import { NavLink } from 'react-router'
import { navigationItems } from '../../app/navigation'

function Sidebar() {
  return (
    <aside className="explorer" aria-label="Explorer">
      <div className="pane-head">
        <span>Views</span>
        <span className="mono pane-head-meta">{navigationItems.length}</span>
      </div>

      <nav className="explorer-nav" aria-label="Main navigation">
        {navigationItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `explorer-link${isActive ? ' explorer-link-active' : ''}`
            }
          >
            <Icon size={15} strokeWidth={1.7} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="explorer-cluster">
        <div className="pane-head pane-head-flush">
          <span>Cluster</span>
        </div>
        <div className="explorer-empty">
          <span className="mono">No cluster connected</span>
          <span>Namespaces and workloads will be listed here.</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
import { useState } from 'react'
import ArchitectureMap from '../features/overview/ArchitectureMap'
import NodeInspector from '../features/overview/NodeInspector'

function OverviewPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  return (
    <div className="view">
      <div className="view-main canvas">
        <ArchitectureMap selectedId={selectedId} onSelect={setSelectedId} />

        <div className="view-chip">
          <h1>Overview</h1>
          <p>
            Component map of the NetScope platform. It shows how the parts are
            wired, not observed traffic.
          </p>
          <span className="chip-state mono">No data source connected</span>
        </div>
      </div>

      <NodeInspector nodeId={selectedId} onSelect={setSelectedId} />
    </div>
  )
}

export default OverviewPage
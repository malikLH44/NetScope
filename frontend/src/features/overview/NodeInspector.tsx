import {
  architectureEdges,
  architectureNodes,
  layerMeta,
  nodeById,
} from './architecture'
import type { ArchLayer } from './architecture'

type NodeInspectorProps = {
  nodeId: string | null
  onSelect: (id: string) => void
}

const layers = Object.keys(layerMeta) as ArchLayer[]

function NodeInspector({ nodeId, onSelect }: NodeInspectorProps) {
  const node = nodeId ? nodeById.get(nodeId) : undefined

  if (!node) {
    return (
      <aside className="inspector" aria-label="Inspector">
        <div className="pane-head">
          <span>Inspector</span>
        </div>
        <div className="inspector-body">
          <p className="inspector-hint">
            Select a node to see its role and its links. Hovering a node
            highlights its neighbours.
          </p>

          <h2 className="inspector-section">Layers</h2>
          <ul className="inspector-legend">
            {layers.map((layer) => (
              <li key={layer} className={`layer-${layer}`}>
                <span className="layer-dot" />
                <span>{layerMeta[layer].label}</span>
                <span className="mono inspector-count">
                  {architectureNodes.filter((n) => n.layer === layer).length}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    )
  }

  const outgoing = architectureEdges.filter((edge) => edge.from === node.id)
  const incoming = architectureEdges.filter((edge) => edge.to === node.id)

  return (
    <aside className="inspector" aria-label="Inspector">
      <div className="pane-head">
        <span>Inspector</span>
      </div>

      <div className="inspector-body">
        <h2 className="inspector-title mono">{node.label}</h2>
        <p className="inspector-role">{node.role}</p>

        <dl className="inspector-fields">
          <dt>Layer</dt>
          <dd>{layerMeta[node.layer].label}</dd>
          <dt>Status</dt>
          <dd className="mono">Not checked</dd>
        </dl>

        <h2 className="inspector-section">Outgoing · {outgoing.length}</h2>
        <ul className="inspector-links">
          {outgoing.map((edge) => {
            const target = nodeById.get(edge.to)
            if (!target) return null
            return (
              <li key={edge.to}>
                <button
                  type="button"
                  className={`inspector-link layer-${target.layer}`}
                  onClick={() => onSelect(target.id)}
                >
                  <span className="layer-dot" />
                  <span className="mono">{target.label}</span>
                  <span className="inspector-link-kind">{edge.label}</span>
                </button>
              </li>
            )
          })}
          {outgoing.length === 0 && <li className="inspector-none">None</li>}
        </ul>

        <h2 className="inspector-section">Incoming · {incoming.length}</h2>
        <ul className="inspector-links">
          {incoming.map((edge) => {
            const source = nodeById.get(edge.from)
            if (!source) return null
            return (
              <li key={edge.from}>
                <button
                  type="button"
                  className={`inspector-link layer-${source.layer}`}
                  onClick={() => onSelect(source.id)}
                >
                  <span className="layer-dot" />
                  <span className="mono">{source.label}</span>
                  <span className="inspector-link-kind">{edge.label}</span>
                </button>
              </li>
            )
          })}
          {incoming.length === 0 && <li className="inspector-none">None</li>}
        </ul>

        <p className="inspector-note">
          Architecture map. It shows how components are wired, not observed
          traffic.
        </p>
      </div>
    </aside>
  )
}

export default NodeInspector
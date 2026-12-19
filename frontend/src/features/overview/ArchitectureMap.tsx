
import { useId, useMemo, useState } from 'react'
import { architectureEdges, architectureNodes, nodeById } from './architecture'

const NODE_RADIUS = 7

type Point = { x: number; y: number }

function moveToward(from: Point, toward: Point, distance: number): Point {
  const dx = toward.x - from.x
  const dy = toward.y - from.y
  const length = Math.hypot(dx, dy) || 1

  return {
    x: Math.round((from.x + (dx / length) * distance) * 10) / 10,
    y: Math.round((from.y + (dy / length) * distance) * 10) / 10,
  }
}

function edgePath(a: Point, b: Point): string {
  const control: Point = {
    x: (a.x + b.x) / 2 - (b.y - a.y) * 0.12,
    y: (a.y + b.y) / 2 + (b.x - a.x) * 0.12,
  }

  const start = moveToward(a, control, NODE_RADIUS + 3)
  const end = moveToward(b, control, NODE_RADIUS + 7)

  return `M${start.x},${start.y} Q${control.x},${control.y} ${end.x},${end.y}`
}

const edgeShapes = architectureEdges.map((edge) => {
  const from = nodeById.get(edge.from)
  const to = nodeById.get(edge.to)

  if (!from || !to) {
    throw new Error(`Unknown node in edge ${edge.from} -> ${edge.to}`)
  }

  return { ...edge, d: edgePath(from, to) }
})

type ArchitectureMapProps = {
  selectedId: string | null
  onSelect: (id: string | null) => void
}

function ArchitectureMap({ selectedId, onSelect }: ArchitectureMapProps) {
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [focusedId, setFocusedId] = useState<string | null>(null)

  const focusId = hoverId ?? focusedId ?? selectedId

  const markerPrefix = useId().replace(/:/g, '')
  const arrowId = `arrow-${markerPrefix}`
  const arrowActiveId = `arrow-active-${markerPrefix}`

  const related = useMemo(() => {
    if (!focusId) return null

    const ids = new Set<string>([focusId])

    for (const edge of architectureEdges) {
      if (edge.from === focusId) ids.add(edge.to)
      if (edge.to === focusId) ids.add(edge.from)
    }

    return ids
  }, [focusId])

  return (
    <svg
      className="archmap"
      viewBox="0 0 1000 600"
      preserveAspectRatio="xMidYMid meet"
      role="group"
      aria-label="NetScope architecture map"
    >
      <defs>
        <marker
          id={arrowId}
          viewBox="0 0 8 8"
          refX="8"
          refY="4"
          markerWidth="8"
          markerHeight="8"
          markerUnits="userSpaceOnUse"
          orient="auto"
        >
          <path d="M0,0.5 L8,4 L0,7.5 z" className="arrow-head" />
        </marker>

        <marker
          id={arrowActiveId}
          viewBox="0 0 8 8"
          refX="8"
          refY="4"
          markerWidth="8"
          markerHeight="8"
          markerUnits="userSpaceOnUse"
          orient="auto"
        >
          <path
            d="M0,0.5 L8,4 L0,7.5 z"
            className="arrow-head arrow-head-active"
          />
        </marker>
      </defs>

      <rect
        x="0"
        y="0"
        width="1000"
        height="600"
        fill="transparent"
        onClick={() => onSelect(null)}
      />

      <g>
        {edgeShapes.map((edge) => {
          const active =
            focusId !== null &&
            (edge.from === focusId || edge.to === focusId)

          const dimmed = focusId !== null && !active

          const className = [
            'edge',
            edge.kind === 'supervision' ? 'edge-supervision' : '',
            active ? 'edge-active' : '',
            dimmed ? 'edge-dim' : '',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <path
              key={`${edge.from}-${edge.to}`}
              d={edge.d}
              className={className}
              markerEnd={`url(#${active ? arrowActiveId : arrowId})`}
              pointerEvents="none"
            />
          )
        })}
      </g>

      <g>
        {architectureNodes.map((node) => {
          const selected = node.id === selectedId
          const dimmed = related !== null && !related.has(node.id)

          return (
            <g
              key={node.id}
              className={`gnode layer-${node.layer}${selected ? ' is-selected' : ''}${
                dimmed ? ' is-dim' : ''
              }`}
              transform={`translate(${node.x} ${node.y})`}
              tabIndex={0}
              role="button"
              aria-label={`${node.label}: ${node.role}`}
              aria-pressed={selected}
              onClick={(event) => {
                event.stopPropagation()
                onSelect(selected ? null : node.id)
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onSelect(selected ? null : node.id)
                }
              }}
              onMouseEnter={() => setHoverId(node.id)}
              onMouseLeave={() => setHoverId(null)}
              onFocus={() => setFocusedId(node.id)}
              onBlur={() => setFocusedId(null)}
            >
              <circle className="gnode-hit" r={24} />
              <circle className="gnode-ring" r={14} />
              <circle className="gnode-core" r={NODE_RADIUS} />

              <text className="gnode-label" y={32} textAnchor="middle">
                {node.label}
              </text>
            </g>
          )
        })}
      </g>
    </svg>
  )
}

export default ArchitectureMap

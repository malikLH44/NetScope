
export type ArchLayer = 'cluster' | 'ingest' | 'serve' | 'monitor'
export type ArchEdgeKind = 'data' | 'supervision'

export type ArchNode = {
  id: string
  label: string
  role: string
  layer: ArchLayer
  x: number
  y: number
}

export type ArchEdge = {
  from: string
  to: string
  kind: ArchEdgeKind
  label: string
}

// Description statique de l'architecture NetScope.
// Ce ne sont PAS des données observées.
export const layerMeta: Record<ArchLayer, { label: string }> = {
  cluster: { label: 'Cluster and datapath' },
  ingest: { label: 'Collection' },
  serve: { label: 'API, storage and UI' },
  monitor: { label: 'Supervision' },
}

export const edgeKindLabel: Record<ArchEdgeKind, string> = {
  data: 'Data path',
  supervision: 'Monitoring',
}

// Coordonnées dans un repère 1000 x 600.
export const architectureNodes: ArchNode[] = [
  { id: 'kubernetes', label: 'Kubernetes', role: 'Cluster orchestrator', layer: 'cluster', x: 120, y: 300 },
  { id: 'cilium', label: 'Cilium', role: 'CNI and eBPF datapath', layer: 'cluster', x: 270, y: 190 },
  { id: 'hubble', label: 'Hubble', role: 'Flow observability layer', layer: 'cluster', x: 430, y: 300 },
  { id: 'collector', label: 'Go Collector', role: 'Reads flows from Hubble and forwards them', layer: 'ingest', x: 600, y: 170 },
  { id: 'api', label: 'FastAPI', role: 'HTTP API consumed by the interface', layer: 'serve', x: 720, y: 340 },
  { id: 'postgres', label: 'PostgreSQL', role: 'Persistent storage', layer: 'serve', x: 880, y: 250 },
  { id: 'ui', label: 'React UI', role: 'This application', layer: 'serve', x: 860, y: 460 },
  { id: 'prometheus', label: 'Prometheus', role: 'Metrics collection', layer: 'monitor', x: 560, y: 480 },
  { id: 'grafana', label: 'Grafana', role: 'Metrics dashboards', layer: 'monitor', x: 380, y: 520 },
]

export const architectureEdges: ArchEdge[] = [
  { from: 'kubernetes', to: 'cilium', kind: 'data', label: 'Configuration' },
  { from: 'cilium', to: 'hubble', kind: 'data', label: 'Flow events' },
  { from: 'hubble', to: 'collector', kind: 'data', label: 'Flow collection' },
  { from: 'collector', to: 'api', kind: 'data', label: 'Event ingestion' },
  { from: 'ui', to: 'api', kind: 'data', label: 'HTTP requests' },
  { from: 'api', to: 'postgres', kind: 'data', label: 'SQL writes' },
  { from: 'prometheus', to: 'collector', kind: 'supervision', label: 'Metrics scraping' },
  { from: 'prometheus', to: 'api', kind: 'supervision', label: 'Metrics scraping' },
  { from: 'grafana', to: 'prometheus', kind: 'supervision', label: 'Metrics queries' },
]

export const nodeById = new Map(
  architectureNodes.map((node) => [node.id, node]),
)

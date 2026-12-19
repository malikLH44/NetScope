type PlaceholderPageProps = {
  title: string
  description: string
}

function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="view">
      <div className="view-main canvas">
        <div className="view-chip">
          <h1>{title}</h1>
          <p>{description}</p>
          <span className="chip-state mono">Not implemented · no data source</span>
        </div>
      </div>
    </div>
  )
}

export default PlaceholderPage
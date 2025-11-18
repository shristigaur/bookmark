export default function TagFilter({ allTags, activeTags, onToggle, onlyFavorites, onToggleFavorite }) {
  return (
    <div className="tag-filter">
      <div className="chips">
        {allTags.length === 0 && <span className="muted">No tags yet</span>}
        {allTags.map(t => {
          const active = activeTags.includes(t)
          return (
            <button
              key={t}
              className={`chip ${active ? 'active' : ''}`}
              onClick={() => onToggle(t)}
              type="button"
            >
              #{t}
            </button>
          )
        })}
      </div>
      <div className="toggles">
        <label className="toggle">
          <input type="checkbox" checked={onlyFavorites} onChange={e => onToggleFavorite(e.target.checked)} />
          Favorites only
        </label>
      </div>
    </div>
  )
}

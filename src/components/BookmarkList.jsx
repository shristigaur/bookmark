import BookmarkItem from './BookmarkItem'

export default function BookmarkList({ items, onUpdate, onDelete, onToggleFavorite }) {
  if (items.length === 0) return <p className="muted center">No bookmarks match your filters</p>
  return (
    <ul className="bookmark-list">
      {items.map(b => (
        <BookmarkItem key={b.id} item={b} onUpdate={onUpdate} onDelete={onDelete} onToggleFavorite={onToggleFavorite} />
      ))}
    </ul>
  )
}

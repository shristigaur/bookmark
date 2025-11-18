import { useState } from 'react'
import BookmarkForm from './BookmarkForm'

export default function BookmarkItem({ item, onUpdate, onDelete, onToggleFavorite }) {
  const [editing, setEditing] = useState(false)

  if (editing) {
    return (
      <li className="bookmark-item editing">
        <BookmarkForm
          initial={item}
          onSubmit={data => {
            onUpdate({ ...item, ...data })
            setEditing(false)
          }}
          onCancel={() => setEditing(false)}
        />
      </li>
    )
  }

  return (
    <li className="bookmark-item">
      <div className="top">
        <a href={item.url} target="_blank" rel="noreferrer" className="title">{item.title}</a>
        <div className="actions">
          <button className={`icon ${item.favorite ? 'active' : ''}`} title="Toggle favorite" onClick={() => onToggleFavorite(item.id)}>
            ★
          </button>
          <button className="icon" title="Edit" onClick={() => setEditing(true)}>✎</button>
          <button className="icon danger" title="Delete" onClick={() => onDelete(item.id)}>🗑</button>
        </div>
      </div>
      <div className="meta">
        <span className="url">{item.url}</span>
        {item.description && <span className="desc">{item.description}</span>}
      </div>
      <div className="tags">
        {(item.tags || []).map(t => (
          <span key={t} className="tag">#{t}</span>
        ))}
        {(!item.tags || item.tags.length === 0) && <span className="muted">No tags</span>}
      </div>
    </li>
  )
}

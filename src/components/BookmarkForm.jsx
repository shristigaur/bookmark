import { useEffect, useMemo, useState } from 'react'
import { parseTags, isValidUrl, toTagString } from '../utils/bookmarks'

export default function BookmarkForm({ onSubmit, initial, onCancel }) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [url, setUrl] = useState(initial?.url ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [tagsText, setTagsText] = useState(toTagString(initial?.tags ?? []))

  useEffect(() => {
    setTitle(initial?.title ?? '')
    setUrl(initial?.url ?? '')
    setDescription(initial?.description ?? '')
    setTagsText(toTagString(initial?.tags ?? []))
  }, [initial])

  const tags = useMemo(() => parseTags(tagsText), [tagsText])
  const valid = title.trim() && isValidUrl(url)

  const handleSubmit = e => {
    e.preventDefault()
    if (!valid) return
    onSubmit({ title: title.trim(), url: url.trim(), description: description.trim(), tags })
  }

  return (
    <form className="bookmark-form" onSubmit={handleSubmit}>
      <div className="row">
        <label>
          Title
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., MDN Web Docs" required />
        </label>
      </div>
      <div className="row">
        <label>
          URL
          <input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://developer.mozilla.org" required />
        </label>
      </div>
      <div className="row">
        <label>
          Description
          <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Short note (optional)" rows={2} />
        </label>
      </div>
      <div className="row">
        <label>
          Tags
          <input value={tagsText} onChange={e => setTagsText(e.target.value)} placeholder="react, docs, css" />
        </label>
      </div>
      <div className="actions">
        <button type="submit" disabled={!valid}>{initial ? 'Update' : 'Add'} Bookmark</button>
        {onCancel && (
          <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  )
}

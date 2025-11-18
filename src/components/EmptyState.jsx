export default function EmptyState() {
  return (
    <div className="empty">
      <p className="big">No bookmarks yet</p>
      <p>Add your first developer resource using the form above.</p>
      <ul className="hints">
        <li>Use tags like: react, javascript, api, docs, css</li>
        <li>Click the star to favorite important links</li>
        <li>Use the search box to find by title, URL, description, or tag</li>
      </ul>
    </div>
  )
}

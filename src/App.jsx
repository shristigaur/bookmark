import { useMemo, useState } from 'react'
import './App.css'
import Header from './components/Header'
import BookmarkForm from './components/BookmarkForm'
import TagFilter from './components/TagFilter'
import BookmarkList from './components/BookmarkList'
import EmptyState from './components/EmptyState'
import { useLocalStorage } from './hooks/useLocalStorage'
import { collectAllTags, filterBookmarks } from './utils/bookmarks'
import { uid } from './utils/id'

export default function App() {
  const [bookmarks, setBookmarks] = useLocalStorage('dev-bookmarks:v1', [])
  const [query, setQuery] = useState('')
  const [activeTags, setActiveTags] = useState([])
  const [onlyFavorites, setOnlyFavorites] = useState(false)

  const addBookmark = data => {
    setBookmarks(prev => [{ id: uid('bm'), favorite: false, createdAt: Date.now(), ...data }, ...prev])
  }
  const updateBookmark = updated => {
    setBookmarks(prev => prev.map(b => (b.id === updated.id ? { ...b, ...updated } : b)))
  }
  const deleteBookmark = id => {
    setBookmarks(prev => prev.filter(b => b.id !== id))
  }
  const toggleFavorite = id => {
    setBookmarks(prev => prev.map(b => (b.id === id ? { ...b, favorite: !b.favorite } : b)))
  }

  const allTags = useMemo(() => collectAllTags(bookmarks), [bookmarks])
  const filtered = useMemo(
    () =>
      filterBookmarks(bookmarks, {
        q: query,
        tags: activeTags,
        onlyFavorites,
      }).sort((a, b) => Number(b.favorite) - Number(a.favorite) || b.createdAt - a.createdAt),
    [bookmarks, query, activeTags, onlyFavorites]
  )

  const toggleTag = t => {
    setActiveTags(prev => (prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]))
  }

  const clearFilters = () => {
    setQuery('')
    setActiveTags([])
    setOnlyFavorites(false)
  }

  return (
    <div className="container">
      <Header />
      <section className="panel">
        <h2>Add Bookmark</h2>
        <BookmarkForm onSubmit={addBookmark} />
      </section>

      <section className="panel">
        <div className="filters">
          <input
            className="search"
            placeholder="Search by title, url, description, or tag"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button className="secondary" onClick={clearFilters} disabled={!query && activeTags.length === 0 && !onlyFavorites}>
            Clear filters
          </button>
        </div>
        <TagFilter
          allTags={allTags}
          activeTags={activeTags}
          onToggle={toggleTag}
          onlyFavorites={onlyFavorites}
          onToggleFavorite={setOnlyFavorites}
        />
      </section>

      <section className="panel">
        <h2>Bookmarks ({filtered.length})</h2>
        {bookmarks.length === 0 ? (
          <EmptyState />
        ) : (
          <BookmarkList items={filtered} onUpdate={updateBookmark} onDelete={deleteBookmark} onToggleFavorite={toggleFavorite} />
        )}
      </section>
    </div>
  )
}

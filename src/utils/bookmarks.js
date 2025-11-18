export function parseTags(input) {
  if (!input) return []
  return input
    .split(',')
    .map(t => t.trim())
    .filter(Boolean)
    .map(t => t.toLowerCase())
}

export function toTagString(tags) {
  return (tags || []).join(', ')
}

export function isValidUrl(url) {
  try {
    const u = new URL(url)
    return Boolean(u.protocol && u.host)
  } catch {
    return false
  }
}

export function filterBookmarks(list, { q = '', tags = [], onlyFavorites = false } = {}) {
  const query = q.trim().toLowerCase()
  const tagsLower = (tags || []).map(t => t.toLowerCase())
  return list.filter(b => {
    if (onlyFavorites && !b.favorite) return false
    const hay = `${b.title} ${b.url} ${(b.description || '')} ${(b.tags || []).join(' ')}`.toLowerCase()
    if (query && !hay.includes(query)) return false
    if (tagsLower.length > 0) {
      const bt = (b.tags || []).map(t => t.toLowerCase())
      const hasAll = tagsLower.every(t => bt.includes(t))
      if (!hasAll) return false
    }
    return true
  })
}

export function collectAllTags(list) {
  const set = new Set()
  list.forEach(b => (b.tags || []).forEach(t => set.add(t.toLowerCase())))
  return Array.from(set).sort()
}

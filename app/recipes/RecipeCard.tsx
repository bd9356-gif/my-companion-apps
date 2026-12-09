// One recipe card in the Recipe Collection (photo, title, description, View Recipe →).
// Shared by the collection sections and the search results.

import Link from 'next/link'

export type RecipeCardData = { slug: string; title: string; description: string; photo: string }

export function RecipeCard({ slug, title, description, photo, onClick }: RecipeCardData & { onClick?: () => void }) {
  return (
    <Link href={`/recipes/${slug}`} onClick={onClick} style={{ textDecoration: 'none' }}>
      <div style={{ backgroundColor: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', cursor: 'pointer' }}>
        <div style={{ height: 220, overflow: 'hidden' }}>
          <img src={photo} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ padding: '16px 18px 20px' }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#2C1810', margin: '0 0 8px', lineHeight: 1.3 }}>{title}</h2>
          <p style={{ fontFamily: 'system-ui, sans-serif', fontSize: 13, color: '#78716C', margin: 0, lineHeight: 1.5 }}>{description}</p>
          <div style={{ marginTop: 14, fontFamily: 'system-ui, sans-serif', fontSize: 13, fontWeight: 600, color: '#C8401A' }}>View Recipe →</div>
        </div>
      </div>
    </Link>
  )
}

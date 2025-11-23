

const galleryImages = [
  { id: 1, src: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&h=600&fit=crop', alt: 'Maldives overwater villas' },
  { id: 2, src: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=600&fit=crop', alt: 'Patagonia mountains' },
  { id: 3, src: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop', alt: 'Bali rice terraces' },
  { id: 4, src: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&h=600&fit=crop', alt: 'Swiss Alps panorama' },
  { id: 5, src: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&h=600&fit=crop', alt: 'Kyoto temple' },
  { id: 6, src: 'https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=800&h=600&fit=crop', alt: 'Sahara desert' },
  { id: 7, src: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=800&h=600&fit=crop', alt: 'Iceland northern lights' },
  { id: 8, src: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=800&h=600&fit=crop', alt: 'New Zealand mountains' },
  { id: 9, src: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&h=600&fit=crop', alt: 'Santorini sunset' },
  { id: 10, src: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=800&h=600&fit=crop', alt: 'Namibia sand dunes' }
]

export default function Gallery() {
  return (
    <main>
      <section className="section is-visible">
        <div className="section-heading">
          <p className="eyebrow">Visual journey</p>
          <h2>Moments captured around the world</h2>
          <p>A glimpse into the extraordinary experiences awaiting you.</p>
        </div>
        <div className="gallery-grid">
          {galleryImages.map((image) => (
            <div key={image.id} className="gallery-item">
              <img src={image.src} alt={image.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

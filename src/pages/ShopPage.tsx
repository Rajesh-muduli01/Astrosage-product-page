import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useCartContext } from '../features/shop/CartContext'

const PRODUCTS = [
  { id: 'p1', name: 'Yellow Sapphire', sub: 'Pukhraj · for Jupiter', price: 8499,  priceStr: '₹8,499', stars: '4.8', reviews: '1,240', badge: 'Certified',  bg: 'radial-gradient(circle at 38% 32%, #f4d06a, #b6913f)' },
  { id: 'p2', name: 'Pearl · Moti',    sub: 'for the Moon',          price: 3299,  priceStr: '₹3,299', stars: '4.7', reviews: '880',   badge: null,         bg: 'radial-gradient(circle at 38% 32%, #fbfbf8, #9aa39a)' },
  { id: 'p3', name: '5 Mukhi Rudraksha',sub:'Nepali · energised',    price: 899,   priceStr: '₹899',   stars: '5.0', reviews: '3,410', badge: 'Bestseller', bg: 'repeating-radial-gradient(circle, #8a5a2a 0 3px, #6e4420 3px 6px)' },
  { id: 'p4', name: 'Amethyst · Jamunia',sub:'for Saturn',           price: 2150,  priceStr: '₹2,150', stars: '4.6', reviews: '540',   badge: null,         bg: 'radial-gradient(circle at 38% 32%, #efe0ee, #7c5478)' },
  { id: 'p5', name: 'Red Coral · Moonga',sub:'for Mars',             price: 4750,  priceStr: '₹4,750', stars: '4.8', reviews: '1,090', badge: null,         bg: 'radial-gradient(circle at 38% 32%, #f6ddd6, #a64f3e)' },
  { id: 'p6', name: 'Shri Yantra · Brass',sub:'prosperity & focus',  price: 1299,  priceStr: '₹1,299', stars: '4.9', reviews: '2,030', badge: null,         bg: 'linear-gradient(135deg, #e7d6ad, #c0a86f)' },
  { id: 'p7', name: 'Sandalwood Mala',  sub: '108 beads',            price: 699,   priceStr: '₹699',   stars: '4.7', reviews: '760',   badge: null,         bg: 'linear-gradient(135deg, #cdb98f, #a08050)' },
  { id: 'p8', name: 'Life Report 2026', sub: '60-page personalised', price: 499,   priceStr: '₹499',   stars: '4.9', reviews: '5,600', badge: 'PDF',        bg: 'radial-gradient(circle, #1a0842, #080618)' },
]
const CATS = ['All', 'Gemstones', 'Rudraksha', 'Yantras', 'Malas', 'Reports', 'Puja Seva']

export default function ShopPage() {
  const [activeCat, setActiveCat] = useState('All')
  const { addItem } = useCartContext()

  function handleAdd(p: typeof PRODUCTS[number]) {
    addItem({
      id: p.id,
      name: p.name,
      subtitle: p.sub,
      description: '',
      price: p.price,
      category: 'gemstone',
      rating: parseFloat(p.stars),
      reviewCount: parseInt(p.reviews.replace(/,/g, '')),
      inStock: true,
      isBestseller: p.badge === 'Bestseller',
      isCertified: p.badge === 'Certified',
      imageStyle: p.bg,
      badge: p.badge ?? undefined,
    })
  }

  return (
    <div className="min-h-screen" style={{ background: '#04020d' }}>
      <Navbar />
      <div className="pt-24">
        <section className="max-w-7xl mx-auto px-8 pt-10 pb-6">
          <div className="text-xs tracking-widest uppercase text-gold-glow/60 mb-5">Home / Shop</div>
          <div className="glass-card rounded-2xl overflow-hidden flex items-center justify-between p-12"
            style={{ background: 'radial-gradient(120% 120% at 85% 10%, #1a0842, #080618 60%)' }}>
            <div className="max-w-lg">
              <div className="section-label mb-4">Lab-certified · energised</div>
              <h1 className="font-serif text-4xl font-semibold text-stellar-white leading-tight mb-4">Gemstones chosen for your chart</h1>
              <p className="text-stellar-silver text-sm leading-relaxed mb-6">Every stone matched to your planetary positions and authenticated with a certificate of origin.</p>
              <button className="btn-gold px-7 py-3.5 rounded-sm text-sm font-semibold">Find my gemstone →</button>
            </div>
            <div className="w-44 h-44 rounded-full flex items-center justify-center text-gold-glow text-5xl"
              style={{ border: '1px solid rgba(232,197,90,0.3)', background: 'radial-gradient(circle, #1a0842, #04020d)' }}>✦</div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-8 py-5">
          <div className="flex gap-3 flex-wrap">
            {CATS.map(c => (
              <button key={c} onClick={() => setActiveCat(c)} className={`px-5 py-2 rounded-full text-sm transition-all ${c===activeCat ? 'btn-gold' : 'btn-outline-gold'}`}>{c}</button>
            ))}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-8 pb-16">
          <div className="grid grid-cols-4 gap-5">
            {PRODUCTS.map(p => (
              <article key={p.name} className="glass-card glass-card-hover rounded-xl overflow-hidden flex flex-col">
                <div className="aspect-square flex items-center justify-center relative"
                  style={{ background: 'linear-gradient(135deg, rgba(20,10,40,0.8), rgba(8,6,24,0.9))' }}>
                  <div className="w-16 h-16 rounded-full" style={{ background: p.bg, boxShadow: 'inset -4px -4px 10px rgba(0,0,0,0.3)' }} />
                  {p.badge && (
                    <span className={`absolute top-3 left-3 text-xs tracking-widest uppercase px-2 py-1 rounded-sm font-semibold ${p.badge==='PDF' ? 'bg-gold-glow text-cosmos-900' : 'bg-cosmos-900 text-gold-glow border border-gold-glow/30'}`}>
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-serif text-base font-semibold text-stellar-white mb-1">{p.name}</h3>
                  <div className="section-label text-xs mb-2">{p.sub}</div>
                  <div className="text-xs text-stellar-mist mb-4">★ {p.stars} · {p.reviews}</div>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="font-serif text-lg font-semibold text-stellar-white">{p.priceStr}</span>
                    <button onClick={() => handleAdd(p)} className="btn-gold text-xs font-semibold px-4 py-2 rounded-sm">Add</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Trust strip */}
        <section className="border-t border-white/6 py-10" style={{ background: 'rgba(8,6,24,0.8)' }}>
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-4 gap-6">
            {[
              ['✦','Lab-certified','Govt-approved authenticity'],
              ['✦','Energised & abhimantrit','Ritually activated before dispatch'],
              ['✦','Free chart consult','Matched to your kundli'],
              ['✦','7-day returns','No-questions guarantee'],
            ].map(([icon,t,d]) => (
              <div key={t} className="flex items-center gap-4">
                <span className="text-gold-glow text-lg shrink-0">{icon}</span>
                <div>
                  <div className="font-semibold text-stellar-white text-sm">{t}</div>
                  <div className="text-xs text-stellar-mist mt-0.5">{d}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </div>
  )
}

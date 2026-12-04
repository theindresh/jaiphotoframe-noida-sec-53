import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Gift } from 'lucide-react'
import ProductCard from '../cards/ProductCard'
import { GIFT_AND_DECOR_PRODUCTS } from '../../constants/studioData'

const TABS = ['All', 'Mugs', 'Mobile Covers', 'Wall Design', 'Gifts']

export default function GiftsAndDecorSection() {
  const [activeTab, setActiveTab] = useState('All')

  const items =
    activeTab === 'All'
      ? GIFT_AND_DECOR_PRODUCTS.slice(0, 8)
      : GIFT_AND_DECOR_PRODUCTS.filter((p) => p.category === activeTab)

  return (
    <section className="py-14 sm:py-18 lg:py-20 bg-[#FAF8F4] border-b border-[#E8D9C5]/80" id="gifts-decor">
      <div className="content-wrapper">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8B5E34] bg-[#FAF0E6] border border-[#E8D9C5] px-3 py-1 rounded-full mb-2.5">
              <Gift size={13} className="text-[#A67C3A]" />
              <span>More Personalized Creations</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-stone-900 leading-tight">
              Photo Mugs, Mobile Covers &amp; Wall Designs
            </h2>
            <p className="text-sm sm:text-base text-stone-600 mt-1.5 max-w-xl">
              Beyond frames—custom printed magic mugs, 3D phone cases, split canvas wall art, nameplates, and LED gift cushions.
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[#8B5E34] text-white shadow-xs'
                    : 'bg-white border border-[#E8D9C5] text-stone-700 hover:border-[#A67C3A] hover:bg-[#FAF5EF]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((item) => (
            <div key={item.id} className="h-full">
              <ProductCard product={item} />
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link
            to={`/collections${activeTab !== 'All' ? `?category=${encodeURIComponent(activeTab)}` : ''}`}
            className="inline-flex items-center gap-2 bg-white hover:bg-[#FAF5EF] border border-[#E8D9C5] hover:border-[#8B5E34] text-stone-800 font-bold px-7 py-3 rounded-full text-sm shadow-xs transition-all active:scale-95"
          >
            <span>Explore Full Catalog ({GIFT_AND_DECOR_PRODUCTS.length + 10}+ Items)</span>
            <ArrowRight size={16} className="text-[#8B5E34]" />
          </Link>
        </div>
      </div>
    </section>
  )
}

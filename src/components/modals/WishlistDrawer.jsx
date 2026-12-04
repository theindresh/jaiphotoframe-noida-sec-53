import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Heart, Trash2, Sparkles, Ruler, ArrowRight } from 'lucide-react'
import { useFrame } from '../../context/useFrame'
import { FEATURED_FRAMES } from '../../constants/studioData'
import { getWishlistInquiryUrl } from '../../utils/whatsapp'
import WhatsAppIcon from '../common/WhatsAppIcon'

export default function WishlistDrawer() {
  const {
    wishlist,
    toggleWishlist,
    clearWishlist,
    wishlistDrawerOpen,
    closeWishlistDrawer,
    openCustomModal,
  } = useFrame()

  const savedItems = FEATURED_FRAMES.filter((item) => Boolean(wishlist[item.id]))

  useEffect(() => {
    if (!wishlistDrawerOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeWishlistDrawer()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [wishlistDrawerOpen, closeWishlistDrawer])

  return (
    <AnimatePresence>
      {wishlistDrawerOpen && (
        <motion.div
          className="fixed inset-0 z-[190] flex justify-end bg-stone-950/60 backdrop-blur-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeWishlistDrawer}
          aria-modal="true"
          role="dialog"
          aria-label="Saved Frames Shortlist"
        >
          <motion.aside
            className="w-full max-w-md bg-[#FAF8F4] h-full shadow-2xl flex flex-col border-l border-[#E8D9C5]"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-5 py-4 bg-white border-b border-[#E8D9C5] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#FAF0E6] border border-[#E8D9C5] flex items-center justify-center text-[#D32F2F]">
                  <Heart size={17} className="fill-[#D32F2F]" />
                </div>
                <div>
                  <h2 className="font-serif font-bold text-lg text-stone-900 leading-tight">
                    Saved Frames ({savedItems.length})
                  </h2>
                  <p className="text-[11px] text-stone-500">
                    Shortlist frames &amp; request one combined quote
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeWishlistDrawer}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close Saved Frames"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {savedItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-4 py-12">
                  <div className="w-16 h-16 rounded-2xl bg-[#FAF0E6] border border-[#E8D9C5] flex items-center justify-center text-[#A67C3A] mb-4">
                    <Heart size={28} />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-stone-900 mb-2">
                    No frames saved yet
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed mb-6 max-w-xs">
                    Tap the heart icon on any frame in our collections to shortlist it here for an instant WhatsApp quote.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2.5 w-full max-w-xs">
                    <Link
                      to="/collections"
                      onClick={closeWishlistDrawer}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#8B5E34] hover:bg-[#724B28] text-white font-bold text-xs px-4 py-3 rounded-xl transition-all"
                    >
                      <span>Browse Collections</span>
                      <ArrowRight size={14} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        closeWishlistDrawer()
                        openCustomModal('Custom Frame')
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-white hover:bg-[#FAF5EF] border border-[#E8D9C5] text-stone-800 font-bold text-xs px-4 py-3 rounded-xl transition-all cursor-pointer"
                    >
                      <Sparkles size={14} className="text-[#A67C3A]" />
                      <span>Custom Frame</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {savedItems.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl border border-[#E8D9C5] p-3.5 flex items-center gap-3.5 shadow-2xs"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-18 h-18 rounded-xl object-cover shrink-0 border border-stone-200"
                      />
                      <div className="flex-1 min-w-0">
                        {item.badge && (
                          <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#8B5E34] bg-[#FAF0E6] px-2 py-0.5 rounded-full mb-1">
                            {item.badge}
                          </span>
                        )}
                        <h3 className="font-serif font-bold text-sm text-stone-900 truncate">
                          {item.name}
                        </h3>
                        <p className="text-xs text-stone-500 flex items-center gap-1 mt-0.5">
                          <Ruler size={11} className="text-[#8B5E34]" />
                          <span>{item.defaultSize}</span>
                          <span>•</span>
                          <span>{item.category}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(item.id)}
                        className="p-2 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        aria-label={`Remove ${item.name} from saved`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {savedItems.length > 0 && (
              <div className="p-5 bg-white border-t border-[#E8D9C5] flex flex-col gap-2.5">
                <a
                  href={getWishlistInquiryUrl(savedItems)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5B] text-white font-bold text-sm shadow-md transition-all active:scale-95"
                >
                  <WhatsAppIcon size={18} variant="badge" />
                  <span>Get Quote for {savedItems.length} Saved Frame{savedItems.length > 1 ? 's' : ''}</span>
                </a>
                <button
                  type="button"
                  onClick={clearWishlist}
                  className="text-xs font-semibold text-stone-500 hover:text-stone-800 py-1.5 transition-colors cursor-pointer"
                >
                  Clear All Saved Frames
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

import { useState, useEffect, useMemo } from 'react'
import { FrameContext } from './frameContextDef'

const WISHLIST_STORAGE_KEY = 'jpf_wishlist_v1'
const THEME_STORAGE_KEY = 'jpf_theme_v1'

export function FrameProvider({ children }) {
  // Theme state ('teak' | 'emerald' | 'midnight')
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY)
      return saved === 'emerald' || saved === 'midnight' ? saved : 'teak'
    } catch {
      return 'teak'
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage errors
    }
  }, [theme])

  // Wishlist state (persisted in localStorage)
  const [wishlist, setWishlist] = useState(() => {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY)
      return raw ? JSON.parse(raw) : {}
    } catch {
      return {}
    }
  })
  const [wishlistDrawerOpen, setWishlistDrawerOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist))
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist])
  
  // Customizer Modal State
  const [customModalOpen, setCustomModalOpen] = useState(false)
  const [customOccasion, setCustomOccasion] = useState('Family')
  const [customFrameType, setCustomFrameType] = useState('Classic Teak Wood')
  const [customSize, setCustomSize] = useState('12 x 18 inch')
  const [customMatte, setCustomMatte] = useState('Warm Off-White')
  const [customNote, setCustomNote] = useState('')

  // Lightbox Modal State
  const [lightboxItem, setLightboxItem] = useState(null)

  const toggleWishlist = (id) => {
    setWishlist(prev => {
      const next = { ...prev }
      if (next[id]) {
        delete next[id]
      } else {
        next[id] = true
      }
      return next
    })
  }

  const clearWishlist = () => setWishlist({})

  const wishlistCount = useMemo(
    () => Object.values(wishlist).filter(Boolean).length,
    [wishlist]
  )

  const openWishlistDrawer = () => setWishlistDrawerOpen(true)
  const closeWishlistDrawer = () => setWishlistDrawerOpen(false)

  const openCustomModal = (initialOccasion = 'Family') => {
    setCustomOccasion(initialOccasion)
    setCustomModalOpen(true)
  }

  const closeCustomModal = () => {
    setCustomModalOpen(false)
  }

  const openLightbox = (item) => {
    setLightboxItem(item)
  }

  const closeLightbox = () => {
    setLightboxItem(null)
  }

  const value = {
    theme,
    setTheme,
    wishlist,
    wishlistCount,
    toggleWishlist,
    clearWishlist,
    wishlistDrawerOpen,
    openWishlistDrawer,
    closeWishlistDrawer,
    customModalOpen,
    openCustomModal,
    closeCustomModal,
    customOccasion,
    setCustomOccasion,
    customFrameType,
    setCustomFrameType,
    customSize,
    setCustomSize,
    customMatte,
    setCustomMatte,
    customNote,
    setCustomNote,
    lightboxItem,
    openLightbox,
    closeLightbox,
  }

  return (
    <FrameContext.Provider value={value}>
      {children}
    </FrameContext.Provider>
  )
}

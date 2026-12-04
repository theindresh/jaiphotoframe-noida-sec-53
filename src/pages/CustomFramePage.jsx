import { useState, useEffect, useMemo, useRef } from 'react'
import {
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Palette,
  Upload,
  RotateCcw,
  Minus,
  Plus,
  Zap,
  Truck,
  Store,
  LayoutGrid,
  Image as ImageIcon,
  Camera,
  Coffee,
  Smartphone,
  Download,
  Maximize2,
  AlertTriangle,
  Tag,
} from 'lucide-react'
import { getCustomOrderWhatsAppUrl } from '../utils/whatsapp'
import { downloadDesignMockup } from '../utils/mockupDownload'
import { Mug3DPreview, Cover3DPreview } from '../components/studio/Product3DPreviews'
import WhatsAppIcon from '../components/common/WhatsAppIcon'

const SAMPLE_PHOTO =
  'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80'

const COLLAGE_SAMPLE_PHOTOS = [
  'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
]

const COLLAGE_LAYOUTS = [
  { id: '2-split', label: '2-Photo Split', slots: 2, surcharge: 150 },
  { id: '3-story', label: '3-Photo Story', slots: 3, surcharge: 150 },
  { id: '4-grid', label: '4-Photo Grid', slots: 4, surcharge: 250 },
  { id: '6-family', label: '6-Photo Family', slots: 6, surcharge: 350 },
]

const COLLAGE_GAPS = [
  { id: 'Tight', className: 'gap-1' },
  { id: 'Classic', className: 'gap-2' },
  { id: 'Gallery', className: 'gap-3' },
]

const MUG_TYPES = [
  { id: 'Magic Color-Changing Mug', price: [349, 449], bg: 'bg-stone-900', text: 'text-amber-200' },
  { id: 'Classic White Ceramic Mug', price: [249, 299], bg: 'bg-white', text: 'text-stone-800' },
  { id: 'Couple Heart-Handle Mug (Set of 2)', price: [549, 699], bg: 'bg-rose-50', text: 'text-rose-900' },
]

const PHONE_MODELS = [
  'iPhone 15 / 16 Series',
  'iPhone 13 / 14 Series',
  'Samsung Galaxy S23 / S24',
  'OnePlus 11 / 12 / Nord',
  'Vivo / Oppo / Realme',
  'Xiaomi / Redmi Note Series',
]

const CASE_TYPES = [
  { id: '3D Matte Hard Case', price: [299, 349], border: 'border-stone-800' },
  { id: 'Tempered Glass Back Case', price: [399, 499], border: 'border-amber-700' },
]

const SIZE_BASE_PRICES = {
  '8 x 12 inch': [450, 650],
  '12 x 18 inch': [750, 1050],
  '16 x 24 inch': [1250, 1650],
  '20 x 30 inch': [1850, 2400],
  '24 x 36 inch (Large)': [2600, 3400],
}

// Relative width/height in pixels for Room Scale Visualizer (Sofa = 220px wide ~ 72 inches)
const ROOM_SCALE_DIMS = {
  '8 x 12 inch': { w: 42, h: 56 },
  '12 x 18 inch': { w: 58, h: 78 },
  '16 x 24 inch': { w: 76, h: 100 },
  '20 x 30 inch': { w: 94, h: 122 },
  '24 x 36 inch (Large)': { w: 112, h: 144 },
}

const FRAME_ADDON = {
  'Classic Teak Wood': 0,
  'Ornate Gold Border': 250,
  'Sleek Matte Black': 100,
  'LED Illuminated Box': 550,
  'Distressed Walnut': 180,
}

const FRAME_HEX = {
  'Classic Teak Wood': '#422414',
  'Ornate Gold Border': '#8B5E34',
  'Sleek Matte Black': '#1C1A18',
  'LED Illuminated Box': '#2C1A11',
  'Distressed Walnut': '#5A3A28',
}

const GLASS_ADDON = {
  'Crystal Clear Glass': 0,
  'Anti-Glare Matte Glass': 200,
  'Unbreakable Acrylic': 150,
}

const WALL_THEMES = [
  { id: 'cream', label: 'Cream Wall', bg: 'bg-[#F4EFE6]', hex: '#F4EFE6' },
  { id: 'warm', label: 'Warm Beige', bg: 'bg-[#E5D5C3]', hex: '#E5D5C3' },
  { id: 'charcoal', label: 'Dark Wall', bg: 'bg-[#262320]', hex: '#262320' },
]

function getBulkDiscountPercent(qty) {
  if (qty >= 50) return 20
  if (qty >= 25) return 15
  if (qty >= 10) return 10
  return 0
}

function getResolutionStatus(dims, size) {
  if (!dims) return null
  const minSide = Math.min(dims.width, dims.height)
  const isLargeFrame = size.includes('20 x 30') || size.includes('24 x 36')
  if (minSide >= 1400) {
    return { level: 'high', label: `HD Print Ready (${dims.width}×${dims.height}px)` }
  }
  if (minSide >= 800 && !isLargeFrame) {
    return { level: 'medium', label: `Good up to 16×24" (${dims.width}×${dims.height}px)` }
  }
  return {
    level: 'low',
    label: `Low-Res (${dims.width}×${dims.height}px) — Best for 8×12", Mug or Cover`,
  }
}

export default function CustomFramePage() {
  const [designMode, setDesignMode] = useState('single') // 'single' | 'collage' | 'mug' | 'cover'
  const [previewTab, setPreviewTab] = useState('closeup') // 'closeup' | 'roomscale'
  const [occasion, setOccasion] = useState('Family')
  const [frameType, setFrameType] = useState('Classic Teak Wood')
  const [size, setSize] = useState('12 x 18 inch')
  const [matte, setMatte] = useState('Warm Off-White')
  const [glassFinish, setGlassFinish] = useState('Crystal Clear Glass')
  const [orientation, setOrientation] = useState('Landscape')
  const [customNote, setCustomNote] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [deliveryMode, setDeliveryMode] = useState('Studio Pickup (Sector 53)')
  const [express24h, setExpress24h] = useState(false)
  const [wallTheme, setWallTheme] = useState('cream')

  // Mug & Mobile Cover states
  const [mugType, setMugType] = useState(MUG_TYPES[0].id)
  const [phoneModel, setPhoneModel] = useState(PHONE_MODELS[0])
  const [caseType, setCaseType] = useState(CASE_TYPES[0].id)

  // Single photo upload & resolution state
  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState(null)
  const [uploadedFileName, setUploadedFileName] = useState('')
  const [photoDims, setPhotoDims] = useState(null)
  const [downloadingMockup, setDownloadingMockup] = useState(false)

  // Collage designer state
  const [collageLayoutId, setCollageLayoutId] = useState('4-grid')
  const [collageGap, setCollageGap] = useState('Classic')
  const [collagePhotos, setCollagePhotos] = useState({})
  const slotInputRefs = useRef({})

  const activeLayout =
    COLLAGE_LAYOUTS.find((l) => l.id === collageLayoutId) || COLLAGE_LAYOUTS[2]
  const activeGapClass =
    COLLAGE_GAPS.find((g) => g.id === collageGap)?.className || 'gap-2'

  useEffect(() => {
    return () => {
      if (uploadedPhotoUrl) URL.revokeObjectURL(uploadedPhotoUrl)
    }
  }, [uploadedPhotoUrl])

  useEffect(() => {
    return () => {
      Object.values(collagePhotos).forEach((url) => {
        if (url) URL.revokeObjectURL(url)
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const inspectImageDimensions = (url) => {
    const img = new Image()
    img.onload = () => {
      setPhotoDims({ width: img.naturalWidth, height: img.naturalHeight })
    }
    img.src = url
  }

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (uploadedPhotoUrl) URL.revokeObjectURL(uploadedPhotoUrl)
    const nextUrl = URL.createObjectURL(file)
    setUploadedPhotoUrl(nextUrl)
    setUploadedFileName(file.name)
    inspectImageDimensions(nextUrl)
  }

  const handleResetPhoto = () => {
    if (uploadedPhotoUrl) URL.revokeObjectURL(uploadedPhotoUrl)
    setUploadedPhotoUrl(null)
    setUploadedFileName('')
    setPhotoDims(null)
  }

  const handleCollageSlotUpload = (slotIndex, file) => {
    if (!file) return
    const nextUrl = URL.createObjectURL(file)
    setCollagePhotos((prev) => {
      if (prev[slotIndex]) URL.revokeObjectURL(prev[slotIndex])
      return { ...prev, [slotIndex]: nextUrl }
    })
  }

  const handleMultiCollageUpload = (e) => {
    const files = Array.from(e.target.files || []).slice(0, activeLayout.slots)
    if (files.length === 0) return
    setCollagePhotos((prev) => {
      const next = { ...prev }
      files.forEach((file, idx) => {
        if (next[idx]) URL.revokeObjectURL(next[idx])
        next[idx] = URL.createObjectURL(file)
      })
      return next
    })
  }

  const handleResetCollage = () => {
    Object.values(collagePhotos).forEach((url) => {
      if (url) URL.revokeObjectURL(url)
    })
    setCollagePhotos({})
  }

  const uploadedCollageCount = useMemo(
    () =>
      Array.from({ length: activeLayout.slots }).filter((_, i) => Boolean(collagePhotos[i]))
        .length,
    [collagePhotos, activeLayout.slots]
  )

  const bulkDiscountPercent = getBulkDiscountPercent(quantity)

  const estimatedRange = useMemo(() => {
    let unitMin = 0
    let unitMax = 0
    const expressExtra = express24h ? 200 : 0

    if (designMode === 'mug') {
      const m = MUG_TYPES.find((item) => item.id === mugType) || MUG_TYPES[0]
      unitMin = m.price[0] + expressExtra
      unitMax = m.price[1] + expressExtra
    } else if (designMode === 'cover') {
      const c = CASE_TYPES.find((item) => item.id === caseType) || CASE_TYPES[0]
      unitMin = c.price[0] + expressExtra
      unitMax = c.price[1] + expressExtra
    } else {
      const [baseMin, baseMax] = SIZE_BASE_PRICES[size] || [750, 1050]
      const frameExtra = FRAME_ADDON[frameType] || 0
      const glassExtra = GLASS_ADDON[glassFinish] || 0
      const collageExtra = designMode === 'collage' ? activeLayout.surcharge : 0
      unitMin = baseMin + frameExtra + glassExtra + collageExtra + expressExtra
      unitMax = baseMax + frameExtra + glassExtra + collageExtra + expressExtra
    }

    const factor = 1 - bulkDiscountPercent / 100
    const totalMin = Math.round(unitMin * quantity * factor)
    const totalMax = Math.round(unitMax * quantity * factor)
    return `₹${totalMin.toLocaleString('en-IN')} – ₹${totalMax.toLocaleString('en-IN')}`
  }, [
    designMode,
    mugType,
    caseType,
    size,
    frameType,
    glassFinish,
    express24h,
    quantity,
    activeLayout.surcharge,
    bulkDiscountPercent,
  ])

  const occasionsList = ['Family', 'Couple', 'Wedding', 'Baby', 'Portrait', 'Collage', 'Anniversary']
  const frameTypesList = [
    'Classic Teak Wood',
    'Ornate Gold Border',
    'Sleek Matte Black',
    'LED Illuminated Box',
    'Distressed Walnut',
  ]
  const sizesList = ['8 x 12 inch', '12 x 18 inch', '16 x 24 inch', '20 x 30 inch', '24 x 36 inch (Large)']
  const mattesList = ['Warm Off-White', 'Classic Pure White', 'Regal Charcoal Black', 'Antique Gold Accent']
  const glassList = ['Crystal Clear Glass', 'Anti-Glare Matte Glass', 'Unbreakable Acrylic']
  const orientationsList = ['Landscape', 'Portrait', 'Square']

  const whatsAppUrl = getCustomOrderWhatsAppUrl({
    occasion,
    frameType,
    size,
    matte,
    glassFinish,
    orientation,
    quantity,
    deliveryMode,
    express24h,
    estimatedPrice: estimatedRange,
    hasUploadedPhoto: Boolean(uploadedPhotoUrl),
    designMode,
    collageLayout: activeLayout.label,
    collageGap,
    uploadedCount: uploadedCollageCount,
    mugType,
    phoneModel,
    caseType,
    bulkDiscountPercent,
    customNote: customNote.trim(),
  })

  const aspectClass =
    orientation === 'Portrait'
      ? 'aspect-[3/4]'
      : orientation === 'Square'
      ? 'aspect-square'
      : 'aspect-[4/3]'

  const currentWall = WALL_THEMES.find((w) => w.id === wallTheme) || WALL_THEMES[0]
  const resolutionStatus = getResolutionStatus(photoDims, size)
  const scaleDims = ROOM_SCALE_DIMS[size] || ROOM_SCALE_DIMS['12 x 18 inch']

  const frameStyleClasses = frameType.includes('Gold')
    ? 'bg-[#8B5E34] border-[6px] border-[#C49A53]'
    : frameType.includes('Black')
    ? 'bg-[#1C1A18] border-[6px] border-[#2B160B]'
    : frameType.includes('LED')
    ? 'bg-[#2C1A11] border-[6px] border-[#DFC493] ring-4 ring-[#F5C563]/45'
    : frameType.includes('Walnut')
    ? 'bg-[#5A3A28] border-[6px] border-[#3A2418]'
    : 'bg-[#422414] border-[6px] border-[#2B160B]'

  const matteStyleClasses = matte.includes('Black')
    ? 'bg-[#1F1E1D] text-[#FAF8F4]'
    : matte.includes('Gold')
    ? 'bg-[#F8F1E3] text-[#1F1F1F] ring-2 ring-[#C49A53]/60'
    : matte.includes('Pure White')
    ? 'bg-white text-[#1F1F1F]'
    : 'bg-[#FAF8F4] text-[#1F1F1F]'

  const handleDownloadMockup = async () => {
    setDownloadingMockup(true)
    try {
      const images =
        designMode === 'collage'
          ? Array.from({ length: activeLayout.slots }).map(
              (_, i) => collagePhotos[i] || COLLAGE_SAMPLE_PHOTOS[i % COLLAGE_SAMPLE_PHOTOS.length]
            )
          : [uploadedPhotoUrl || SAMPLE_PHOTO]

      await downloadDesignMockup({
        designMode,
        wallColor: currentWall.hex,
        frameColor:
          designMode === 'mug'
            ? mugType.includes('Magic')
              ? '#1C1A18'
              : '#FFFFFF'
            : designMode === 'cover'
            ? '#1C1A18'
            : FRAME_HEX[frameType] || '#422414',
        matteColor: matte.includes('Black') ? '#1F1E1D' : '#FAF8F4',
        textColor:
          designMode === 'mug'
            ? mugType.includes('Magic')
              ? '#FDE68A'
              : '#1F1F1F'
            : matte.includes('Black')
            ? '#FAF8F4'
            : '#1F1F1F',
        inscription: customNote,
        imageUrls: images,
        collageLayoutId,
      })
    } finally {
      setDownloadingMockup(false)
    }
  }

  const renderCollagePreview = () => {
    const gridClasses =
      collageLayoutId === '2-split'
        ? 'grid-cols-2 grid-rows-1 h-44'
        : collageLayoutId === '3-story'
        ? 'grid-cols-2 grid-rows-2 h-48'
        : collageLayoutId === '4-grid'
        ? 'grid-cols-2 grid-rows-2 h-48'
        : 'grid-cols-3 grid-rows-2 h-44'

    return (
      <div className={`grid ${gridClasses} ${activeGapClass} w-full`}>
        {Array.from({ length: activeLayout.slots }).map((_, idx) => {
          const isLead3Story = collageLayoutId === '3-story' && idx === 0
          const photoSrc = collagePhotos[idx] || COLLAGE_SAMPLE_PHOTOS[idx % COLLAGE_SAMPLE_PHOTOS.length]
          const isCustom = Boolean(collagePhotos[idx])
          return (
            <button
              key={idx}
              type="button"
              onClick={() => slotInputRefs.current[idx]?.click()}
              className={`group relative overflow-hidden rounded-xs bg-stone-200 cursor-pointer focus:outline-hidden ${
                isLead3Story ? 'row-span-2' : ''
              }`}
              title={`Click to upload Photo ${idx + 1}`}
            >
              <img
                src={photoSrc}
                alt={`Collage slot ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity ${
                  isCustom
                    ? 'bg-black/45 opacity-0 group-hover:opacity-100'
                    : 'bg-black/30 opacity-90 group-hover:bg-black/50'
                }`}
              >
                <Camera size={14} className="text-white mb-0.5" />
                <span className="text-[10px] font-bold text-white px-1.5">
                  {isCustom ? `Change #${idx + 1}` : `+ Photo ${idx + 1}`}
                </span>
              </div>
            </button>
          )
        })}
      </div>
    )
  }

  const renderMugPreview = () => (
    <Mug3DPreview
      photoUrl={uploadedPhotoUrl || SAMPLE_PHOTO}
      mugType={mugType}
      customNote={customNote}
    />
  )

  const renderMobileCoverPreview = () => (
    <Cover3DPreview
      photoUrl={uploadedPhotoUrl || SAMPLE_PHOTO}
      caseType={caseType}
      customNote={customNote}
    />
  )

  const isFrameMode = designMode === 'single' || designMode === 'collage'

  return (
    <div className="pb-20 bg-[#FAF8F4] min-h-screen">
      {/* Header Banner */}
      <div className="bg-gradient-to-b from-[#F3ECE2] to-[#FAF8F4] py-12 sm:py-14 border-b border-[#E8D9C5]">
        <div className="content-wrapper text-center max-w-3xl">
          <div className="inline-flex items-center gap-1.5 bg-[#FAF0E6] text-[#8B5E34] border border-[#E8D9C5] px-3.5 py-1.5 rounded-full text-xs font-bold mb-4 shadow-2xs">
            <Sparkles size={14} className="text-[#A67C3A]" />
            <span>Interactive 3D Studio Workshop • Noida Sector 53</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif text-stone-900 mb-3">
            Custom Frame, Collage &amp; Gift Studio
          </h1>
          <p className="text-base text-stone-600 leading-relaxed max-w-xl mx-auto">
            Design a photo frame, multi-photo collage, 3D rotating magic mug, or custom mobile cover. Upload your photo, preview live, and order on WhatsApp.
          </p>

          {/* Guided Stepper Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6 text-xs font-bold text-stone-700">
            {[
              '1. Pick Product',
              '2. Upload Photo',
              '3. Customize Finish',
              '4. 3D Preview & Order',
            ].map((step) => (
              <span
                key={step}
                className="px-3 py-1.5 rounded-full bg-white/90 border border-[#E8D9C5] shadow-2xs"
              >
                {step}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="content-wrapper mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-10 items-start">
          {/* Left: Interactive Configurator */}
          <div className="bg-white rounded-3xl border border-[#E8D9C5] p-6 sm:p-8 shadow-sm flex flex-col gap-6">
            {/* 4-Way Mode Switcher */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-[#FAF8F4] border border-[#E8D9C5]">
              {[
                { id: 'single', label: 'Single Frame', icon: ImageIcon },
                { id: 'collage', label: 'Collage', icon: LayoutGrid },
                { id: 'mug', label: 'Photo Mug', icon: Coffee },
                { id: 'cover', label: 'Mobile Cover', icon: Smartphone },
              ].map((m) => {
                const Icon = m.icon
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setDesignMode(m.id)
                      if (m.id === 'collage') setOccasion('Collage')
                      if (m.id !== 'single' && m.id !== 'collage') setPreviewTab('closeup')
                    }}
                    className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      designMode === m.id
                        ? 'bg-[#8B5E34] text-white shadow-sm'
                        : 'text-stone-700 hover:bg-white'
                    }`}
                  >
                    <Icon size={15} />
                    <span>{m.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Mobile Quick Jump to Preview */}
            <div className="flex lg:hidden justify-end -mt-2">
              <a
                href="#live-preview-panel"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8B5E34] bg-[#FAF0E6] border border-[#E8D9C5] px-3.5 py-1.5 rounded-full"
              >
                <span>Jump to Live 3D Preview ↓</span>
              </a>
            </div>

            {/* Photo Upload / Collage Section */}
            {designMode !== 'collage' ? (
              <div className="bg-[#FAF8F4] border border-dashed border-[#C49A53] rounded-2xl p-4 flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8B5E34]">
                      Preview With Your Own Photo (Optional)
                    </p>
                    <p className="text-xs text-stone-600 mt-0.5">
                      {uploadedFileName
                        ? `Selected: ${uploadedFileName}`
                        : 'Upload any photo from your phone or PC to preview it live.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <label className="inline-flex items-center gap-1.5 bg-[#8B5E34] hover:bg-[#724B28] text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer transition-all shadow-xs active:scale-95">
                      <Upload size={14} />
                      <span>{uploadedPhotoUrl ? 'Change Photo' : 'Upload Photo'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </label>
                    {uploadedPhotoUrl && (
                      <button
                        type="button"
                        onClick={handleResetPhoto}
                        className="inline-flex items-center gap-1 bg-white hover:bg-stone-100 border border-stone-200 text-stone-700 text-xs font-bold px-3 py-2.5 rounded-xl cursor-pointer transition-all"
                      >
                        <RotateCcw size={13} />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Photo Resolution Quality Badge */}
                {resolutionStatus && (
                  <div
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg w-fit ${
                      resolutionStatus.level === 'high'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : resolutionStatus.level === 'medium'
                        ? 'bg-amber-50 text-amber-800 border border-amber-200'
                        : 'bg-rose-50 text-rose-800 border border-rose-200'
                    }`}
                  >
                    {resolutionStatus.level === 'high' ? (
                      <CheckCircle2 size={14} />
                    ) : (
                      <AlertTriangle size={14} />
                    )}
                    <span>{resolutionStatus.label}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-[#FAF8F4] border border-[#E8D9C5] rounded-2xl p-4 sm:p-5 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8B5E34]">
                      Design Your Collage Grid ({activeLayout.slots} Photos)
                    </p>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Pick a layout and upload photos into each slot (or click slots on the preview).
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 bg-[#8B5E34] hover:bg-[#724B28] text-white text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer transition-all shadow-xs active:scale-95">
                      <Upload size={13} />
                      <span>Upload Multiple</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleMultiCollageUpload}
                        className="hidden"
                      />
                    </label>
                    {uploadedCollageCount > 0 && (
                      <button
                        type="button"
                        onClick={handleResetCollage}
                        className="inline-flex items-center gap-1 bg-white hover:bg-stone-100 border border-stone-200 text-stone-700 text-xs font-bold px-3 py-2 rounded-xl cursor-pointer"
                      >
                        <RotateCcw size={13} />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {COLLAGE_LAYOUTS.map((layout) => (
                    <button
                      key={layout.id}
                      type="button"
                      onClick={() => setCollageLayoutId(layout.id)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        collageLayoutId === layout.id
                          ? 'bg-[#8B5E34] text-white border-[#8B5E34] shadow-xs'
                          : 'bg-white text-stone-700 border-stone-200 hover:border-[#A67C3A]'
                      }`}
                    >
                      {layout.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {Array.from({ length: activeLayout.slots }).map((_, idx) => {
                    const hasPhoto = Boolean(collagePhotos[idx])
                    return (
                      <div key={idx}>
                        <input
                          ref={(el) => {
                            slotInputRefs.current[idx] = el
                          }}
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleCollageSlotUpload(idx, e.target.files?.[0])}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => slotInputRefs.current[idx]?.click()}
                          className={`w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            hasPhoto
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                              : 'bg-white border-dashed border-stone-300 text-stone-700 hover:border-[#8B5E34]'
                          }`}
                        >
                          <Camera size={13} />
                          <span>{hasPhoto ? `Photo ${idx + 1} ✓` : `Add Photo ${idx + 1}`}</span>
                        </button>
                      </div>
                    )
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-xs font-bold text-stone-700">Matte Spacing:</span>
                  <div className="flex items-center gap-1.5">
                    {COLLAGE_GAPS.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setCollageGap(g.id)}
                        className={`px-3 py-1 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                          collageGap === g.id
                            ? 'bg-[#8B5E34] text-white border-[#8B5E34]'
                            : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-100'
                        }`}
                      >
                        {g.id}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Mode-Specific Controls */}
            {designMode === 'mug' && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2.5">
                  Select Ceramic Mug Style
                </label>
                <div className="flex flex-wrap gap-2">
                  {MUG_TYPES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMugType(m.id)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        mugType === m.id
                          ? 'bg-[#8B5E34] text-white shadow-xs'
                          : 'bg-stone-50 border border-stone-200 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      {m.id}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {designMode === 'cover' && (
              <>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2.5">
                    Select Smartphone Brand / Model
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {PHONE_MODELS.map((pm) => (
                      <button
                        key={pm}
                        type="button"
                        onClick={() => setPhoneModel(pm)}
                        className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          phoneModel === pm
                            ? 'bg-[#8B5E34] text-white shadow-xs'
                            : 'bg-stone-50 border border-stone-200 text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        {pm}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2.5">
                    Case Finish
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {CASE_TYPES.map((ct) => (
                      <button
                        key={ct.id}
                        type="button"
                        onClick={() => setCaseType(ct.id)}
                        className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                          caseType === ct.id
                            ? 'bg-[#8B5E34] text-white shadow-xs'
                            : 'bg-stone-50 border border-stone-200 text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        {ct.id}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Occasion (shared) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2.5">
                Select Occasion
              </label>
              <div className="flex flex-wrap gap-2">
                {occasionsList.map((occ) => (
                  <button
                    key={occ}
                    type="button"
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      occasion === occ
                        ? 'bg-[#8B5E34] text-white shadow-xs'
                        : 'bg-stone-50 border border-stone-200 text-stone-700 hover:bg-stone-100'
                    }`}
                    onClick={() => setOccasion(occ)}
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </div>

            {/* Frame-only options */}
            {isFrameMode && (
              <>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2.5">
                    Frame Moulding Style
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {frameTypesList.map((style) => (
                      <button
                        key={style}
                        type="button"
                        className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                          frameType === style
                            ? 'bg-[#8B5E34] text-white shadow-xs'
                            : 'bg-stone-50 border border-stone-200 text-stone-700 hover:bg-stone-100'
                        }`}
                        onClick={() => setFrameType(style)}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`grid grid-cols-1 ${designMode === 'single' ? 'sm:grid-cols-2' : ''} gap-5`}>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2.5">
                      Frame Dimensions
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {sizesList.map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                            size === sz
                              ? 'bg-[#8B5E34] text-white shadow-xs'
                              : 'bg-stone-50 border border-stone-200 text-stone-700 hover:bg-stone-100'
                          }`}
                          onClick={() => setSize(sz)}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  {designMode === 'single' && (
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2.5">
                        Photo Orientation
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {orientationsList.map((ori) => (
                          <button
                            key={ori}
                            type="button"
                            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                              orientation === ori
                                ? 'bg-[#8B5E34] text-white shadow-xs'
                                : 'bg-stone-50 border border-stone-200 text-stone-700 hover:bg-stone-100'
                            }`}
                            onClick={() => setOrientation(ori)}
                          >
                            {ori}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2.5">
                    Museum Matting Background
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {mattesList.map((m) => (
                      <button
                        key={m}
                        type="button"
                        className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                          matte === m
                            ? 'bg-[#8B5E34] text-white shadow-xs'
                            : 'bg-stone-50 border border-stone-200 text-stone-700 hover:bg-stone-100'
                        }`}
                        onClick={() => setMatte(m)}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2.5">
                    Glass / Front Protection
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {glassList.map((g) => (
                      <button
                        key={g}
                        type="button"
                        className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                          glassFinish === g
                            ? 'bg-[#8B5E34] text-white shadow-xs'
                            : 'bg-stone-50 border border-stone-200 text-stone-700 hover:bg-stone-100'
                        }`}
                        onClick={() => setGlassFinish(g)}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Inscription (Optional) */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700">
                  Custom Inscription / Name / Quote <span className="text-stone-400 font-semibold normal-case">(Optional)</span>
                </label>
                {customNote && (
                  <button
                    type="button"
                    onClick={() => setCustomNote('')}
                    className="text-[11px] font-semibold text-stone-500 hover:text-stone-800 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-[#8B5E34] focus:outline-hidden text-sm bg-stone-50"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Leave blank for photo-only, or type a name / quote..."
              />
            </div>

            {/* Quantity + Bulk Tier Presets & Delivery */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E8D9C5]/60">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                  Quantity &amp; Bulk Gift Tiers
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center rounded-xl border border-stone-200 bg-stone-50 p-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-10 text-center text-sm font-bold text-stone-900">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(200, q + 1))}
                      className="w-8 h-8 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  {[10, 25, 50].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setQuantity(preset)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                        quantity === preset
                          ? 'bg-[#8B5E34] text-white border-[#8B5E34]'
                          : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      {preset}+
                    </button>
                  ))}
                </div>
                {bulkDiscountPercent > 0 && (
                  <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                    <Tag size={12} />
                    <span>{bulkDiscountPercent}% Bulk / Return-Gift Discount Applied!</span>
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                  Delivery / Pickup
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMode('Studio Pickup (Sector 53)')}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      deliveryMode.includes('Pickup')
                        ? 'bg-[#8B5E34] text-white border-[#8B5E34]'
                        : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    <Store size={13} />
                    <span>Pickup</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMode('Home Delivery (Noida / NCR)')}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      deliveryMode.includes('Delivery')
                        ? 'bg-[#8B5E34] text-white border-[#8B5E34]'
                        : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    <Truck size={13} />
                    <span>Delivery</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Express 24h Toggle */}
            <label className="flex items-center justify-between gap-3 bg-[#FAF5EF] border border-[#E8D9C5] rounded-2xl p-4 cursor-pointer">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#A67C3A]/15 text-[#8B5E34] flex items-center justify-center shrink-0">
                  <Zap size={16} />
                </div>
                <div>
                  <span className="text-sm font-bold text-stone-900 block">
                    Express 24-Hour Turnaround
                  </span>
                  <span className="text-xs text-stone-500">
                    Priority workshop crafting (+₹200) for urgent gifts
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={express24h}
                onChange={(e) => setExpress24h(e.target.checked)}
                className="w-5 h-5 accent-[#8B5E34] cursor-pointer"
              />
            </label>

            {/* Estimated Price & Submit CTA */}
            <div className="bg-stone-900 text-white rounded-2xl p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-stone-400 font-bold block">
                    Estimated Price Range {bulkDiscountPercent > 0 ? `(${bulkDiscountPercent}% Off)` : ''}
                  </span>
                  <div className="text-2xl font-bold font-serif text-[#DFC493] mt-0.5">
                    {estimatedRange}
                  </div>
                </div>
                <span className="text-[11px] text-stone-300 text-right max-w-[170px]">
                  Final price confirmed on WhatsApp after photo check
                </span>
              </div>

              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2.5 w-full py-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5B] text-white font-bold text-base shadow-md transition-all active:scale-95"
              >
                <WhatsAppIcon size={22} variant="badge" />
                <span>Order &amp; Confirm Quote on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right: Live Preview + Room Scale + Download Mockup */}
          <div id="live-preview-panel" className="flex flex-col gap-6 lg:sticky lg:top-24">
            <div className="bg-white rounded-3xl border border-[#E8D9C5] p-6 shadow-sm text-center">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h3 className="text-base font-bold text-stone-900 font-serif">
                  {designMode === 'collage'
                    ? 'Live Collage Wall Preview'
                    : designMode === 'mug'
                    ? '3D Interactive Mug Preview'
                    : designMode === 'cover'
                    ? '3D Mobile Cover Preview'
                    : 'Live Wall & Frame Preview'}
                </h3>

                {isFrameMode && (
                  <div className="inline-flex rounded-full bg-stone-100 p-0.5 border border-stone-200">
                    <button
                      type="button"
                      onClick={() => setPreviewTab('closeup')}
                      className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                        previewTab === 'closeup'
                          ? 'bg-[#8B5E34] text-white'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      Close-Up
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewTab('roomscale')}
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                        previewTab === 'roomscale'
                          ? 'bg-[#8B5E34] text-white'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      <Maximize2 size={10} />
                      <span>Room Scale</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Wall Swatches */}
              <div className="flex items-center justify-center gap-1.5 mb-4">
                {WALL_THEMES.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setWallTheme(w.id)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
                      wallTheme === w.id
                        ? 'bg-[#8B5E34] text-white border-[#8B5E34]'
                        : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>

              {/* Wall Canvas */}
              <div className={`${currentWall.bg} rounded-2xl p-5 sm:p-6 transition-colors duration-300 border border-[#E8D9C5]/70`}>
                {designMode === 'mug' ? (
                  renderMugPreview()
                ) : designMode === 'cover' ? (
                  renderMobileCoverPreview()
                ) : previewTab === 'roomscale' ? (
                  /* Room Scale Visualizer above a 3-Seater Sofa */
                  <div className="flex flex-col items-center justify-end pt-3 pb-1 min-h-[250px]">
                    <div
                      style={{ width: `${scaleDims.w}px`, height: `${scaleDims.h}px` }}
                      className={`p-1.5 rounded-md shadow-xl transition-all duration-300 ${frameStyleClasses} mb-5 flex items-center justify-center`}
                    >
                      <div className={`w-full h-full p-1 rounded-xs ${matteStyleClasses} overflow-hidden`}>
                        <img
                          src={uploadedPhotoUrl || SAMPLE_PHOTO}
                          alt="Room scale frame"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Minimalist Sofa Silhouette */}
                    <div className="w-56 flex flex-col items-center">
                      <div className="w-52 h-11 bg-[#C8B9A6] rounded-t-xl border border-stone-400/40 flex justify-around px-2 pt-2">
                        <div className="w-14 h-8 bg-[#D8CBB8] rounded-md" />
                        <div className="w-14 h-8 bg-[#D8CBB8] rounded-md" />
                        <div className="w-14 h-8 bg-[#D8CBB8] rounded-md" />
                      </div>
                      <div className="w-56 h-5 bg-[#B3A18B] rounded-md shadow-md" />
                      <div className="w-48 flex justify-between px-2">
                        <span className="w-2 h-2.5 bg-stone-700 rounded-b-xs" />
                        <span className="w-2 h-2.5 bg-stone-700 rounded-b-xs" />
                      </div>
                    </div>
                    <p className="mt-3 text-[11px] font-bold text-stone-600 bg-white/80 px-2.5 py-0.5 rounded-full">
                      {size} above standard 6ft sofa
                    </p>
                  </div>
                ) : (
                  <div className={`p-3.5 rounded-xl shadow-2xl max-w-[300px] mx-auto transition-all duration-300 ${frameStyleClasses}`}>
                    <div className={`p-3 rounded-md transition-colors duration-300 ${matteStyleClasses}`}>
                      {designMode === 'single' ? (
                        <div className={`w-full ${aspectClass} overflow-hidden rounded-xs bg-stone-200 shadow-inner relative`}>
                          <img
                            src={uploadedPhotoUrl || SAMPLE_PHOTO}
                            alt="Live frame preview"
                            className="w-full h-full object-cover"
                          />
                          {glassFinish.includes('Anti-Glare') && (
                            <div className="absolute inset-0 bg-white/5 pointer-events-none" />
                          )}
                        </div>
                      ) : (
                        renderCollagePreview()
                      )}

                      {customNote.trim() && (
                        <div className="mt-2.5 text-xs font-bold text-center break-words">
                          {customNote}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Download Mockup Button */}
              <button
                type="button"
                onClick={handleDownloadMockup}
                disabled={downloadingMockup}
                className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#FAF5EF] hover:bg-[#F3ECE2] border border-[#E8D9C5] text-[#8B5E34] text-xs font-bold transition-all cursor-pointer active:scale-95 disabled:opacity-60"
              >
                <Download size={14} />
                <span>{downloadingMockup ? 'Generating PNG...' : 'Download Mockup PNG'}</span>
              </button>

              <div className="mt-3 text-xs text-stone-500 leading-relaxed">
                {designMode === 'collage' ? (
                  <>
                    <strong className="text-stone-800">{activeLayout.label}</strong> •{' '}
                    <strong className="text-stone-800">{frameType}</strong> •{' '}
                    <strong className="text-stone-800">{size}</strong>
                    <span className="block mt-1 text-[11px] text-[#8B5E34] font-semibold">
                      Tip: Click any photo slot above to upload or swap a picture
                    </span>
                  </>
                ) : designMode === 'mug' ? (
                  <>
                    <strong className="text-stone-800">{mugType}</strong> •{' '}
                    <strong className="text-stone-800">11 oz Ceramic</strong>
                  </>
                ) : designMode === 'cover' ? (
                  <>
                    <strong className="text-stone-800">{phoneModel}</strong> •{' '}
                    <strong className="text-stone-800">{caseType}</strong>
                  </>
                ) : (
                  <>
                    <strong className="text-stone-800">{occasion}</strong> •{' '}
                    <strong className="text-stone-800">{frameType}</strong> •{' '}
                    <strong className="text-stone-800">{size}</strong> •{' '}
                    <strong className="text-stone-800">{glassFinish}</strong>
                  </>
                )}
              </div>
            </div>

            {/* Studio Guarantee */}
            <div className="bg-[#FAF5EF] rounded-3xl border border-[#EBDCCB] p-6">
              <h4 className="text-base font-bold text-stone-900 mb-4 font-serif">
                Why Order Custom From Us?
              </h4>
              <ul className="flex flex-col gap-3 text-sm text-stone-700">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={18} className="text-[#8B5E34] shrink-0" />
                  <span>Museum-grade acrylic &amp; non-reflective glass</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck size={18} className="text-[#8B5E34] shrink-0" />
                  <span>Moisture-resistant backing for 20+ years durability</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock size={18} className="text-[#8B5E34] shrink-0" />
                  <span>Express 24-hour turnaround available in Noida</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Palette size={18} className="text-[#8B5E34] shrink-0" />
                  <span>Free photo color-correction &amp; crop assistance</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

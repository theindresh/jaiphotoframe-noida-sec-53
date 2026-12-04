import { STUDIO_INFO } from '../constants/studioData'

/**
 * Generate a direct WhatsApp deep link with encoded message
 * @param {string} message - The text to send
 * @returns {string} WhatsApp URL
 */
export const makeWhatsAppUrl = (message) => {
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/**
 * Generate a custom quote inquiry message
 */
export const getCustomOrderWhatsAppUrl = ({
  occasion,
  frameType,
  size,
  matte,
  customNote,
  glassFinish,
  orientation,
  quantity,
  deliveryMode,
  express24h,
  estimatedPrice,
  hasUploadedPhoto,
  designMode,
  collageLayout,
  collageGap,
  uploadedCount,
  mugType,
  phoneModel,
  caseType,
  bulkDiscountPercent,
}) => {
  const titleMap = {
    collage: 'I want to order a Custom Collage Photo Frame:',
    mug: 'I want to order a Custom Photo Mug:',
    cover: 'I want to order a Custom Photo Mobile Cover:',
    single: 'I want to order a Custom Photo Frame:',
  }
  const lines = [
    'Namaste Jai Photo Frame! 🙏',
    titleMap[designMode] || titleMap.single,
    `• Occasion: ${occasion}`,
  ]

  if (designMode === 'mug') {
    lines.push(`• Mug Style: ${mugType || 'Magic Color-Changing Mug'}`)
  } else if (designMode === 'cover') {
    lines.push(`• Phone Model: ${phoneModel || 'Custom Model'}`)
    lines.push(`• Case Type: ${caseType || '3D Matte Hard Case'}`)
  } else {
    lines.push(`• Frame Style: ${frameType}`)
    lines.push(`• Size: ${size}`)
    lines.push(`• Matting: ${matte}`)
    if (designMode === 'collage' && collageLayout) {
      lines.push(`• Collage Layout: ${collageLayout} (Spacing: ${collageGap || 'Classic'})`)
    } else if (orientation) {
      lines.push(`• Orientation: ${orientation}`)
    }
    if (glassFinish) lines.push(`• Glass: ${glassFinish}`)
  }

  if (quantity && quantity > 1) {
    lines.push(
      `• Quantity: ${quantity} pcs${bulkDiscountPercent ? ` (${bulkDiscountPercent}% Bulk Discount Applied)` : ''}`
    )
  }
  if (deliveryMode) lines.push(`• Delivery: ${deliveryMode}`)
  if (express24h) lines.push('• Urgency: Express 24h Turnaround Requested')
  if (estimatedPrice) lines.push(`• Estimated Range Shown: ${estimatedPrice}`)
  if (customNote && customNote.trim()) {
    lines.push(`• Inscription/Note: "${customNote.trim()}"`)
  }
  if (designMode === 'collage' && uploadedCount > 0) {
    lines.push(`📸 I designed my collage with ${uploadedCount} uploaded photo(s) on your website and will send them here in chat.`)
  } else if (hasUploadedPhoto) {
    lines.push('📸 I have previewed my photo on your website and will attach it here in chat.')
  }
  lines.push('Please share final quotation and delivery timeline. Thank you!')
  return makeWhatsAppUrl(lines.join('\n'))
}

/**
 * Generate a product inquiry message
 */
export const getProductInquiryUrl = (productName) => {
  const msg = `Hello Jai Photo Frame! I am interested in "${productName}". Please tell me the price, dimensions and framing options.`
  return makeWhatsAppUrl(msg)
}

/**
 * Generate a gallery photo inquiry message
 */
export const getGalleryInquiryUrl = (title, category) => {
  const msg = `Hello Jai Photo Frame! I saw the "${title}" (${category} Frame) in your gallery and want to order similar framing.`
  return makeWhatsAppUrl(msg)
}

/**
 * Generate a shortlisted/saved frames inquiry message
 */
export const getWishlistInquiryUrl = (items) => {
  const list = items
    .map((item, idx) => `${idx + 1}. ${item.name} (${item.defaultSize}${item.category ? ` • ${item.category}` : ''})`)
    .join('\n')
  const msg = `Namaste Jai Photo Frame! 🙏\nI shortlisted these ${items.length} frame(s) on your website:\n${list}\n\nPlease share prices, wood finish options, and delivery timeline in Noida. Thank you!`
  return makeWhatsAppUrl(msg)
}

/**
 * Generate a contact / bulk order inquiry message
 */
export const getContactInquiryUrl = ({ name, phone, inquiryType, message }) => {
  const lines = [
    'Namaste Jai Photo Frame! 🙏',
    `• Name: ${name}`,
    phone ? `• Phone: ${phone}` : null,
    `• Inquiry Type: ${inquiryType}`,
    `• Details: ${message}`,
  ].filter(Boolean)
  return makeWhatsAppUrl(lines.join('\n'))
}

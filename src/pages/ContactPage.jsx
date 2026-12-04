import { useState } from 'react'
import { Phone, Clock, Sparkles, Send, Check, Copy } from 'lucide-react'
import StudioLocationSection from '../components/home/StudioLocationSection'
import ContactCtaBanner from '../components/home/ContactCtaBanner'
import { STUDIO_INFO } from '../constants/studioData'
import { makeWhatsAppUrl, getContactInquiryUrl } from '../utils/whatsapp'
import WhatsAppIcon from '../components/common/WhatsAppIcon'

const INQUIRY_TYPES = [
  'Custom Photo Frame',
  'Photo Print + Framing',
  'Bulk / Corporate / Return Gifts',
  'Old Photo Restoration',
]

export default function ContactPage() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0])
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and requirement details.')
      return
    }
    setError('')
    const url = getContactInquiryUrl({
      name: name.trim(),
      phone: phone.trim(),
      inquiryType,
      message: message.trim(),
    })
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.phone1)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Ignore clipboard errors
    }
  }

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      {/* Header Banner */}
      <div className="bg-gradient-to-b from-[#F3ECE2] to-[#FAF8F4] py-14 border-b border-[#E8D9C5]">
        <div className="content-wrapper text-center max-w-3xl">
          <div className="inline-flex items-center gap-1.5 bg-[#FAF0E6] text-[#8B5E34] border border-[#E8D9C5] px-3.5 py-1.5 rounded-full text-xs font-bold mb-4 shadow-2xs">
            <Sparkles size={14} className="text-[#A67C3A]" />
            <span>Connect &amp; Visit • Noida Sector 53</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif text-stone-900 mb-3">
            Contact &amp; Visit Our Studio
          </h1>
          <p className="text-base text-stone-600 leading-relaxed max-w-xl mx-auto">
            Located in Noida Sector 53, Near Shiv Mandir. Walk in anytime to view physical frame samples, or contact us directly on WhatsApp for instant inquiries.
          </p>
        </div>
      </div>

      {/* Quick Contact Cards */}
      <div className="content-wrapper mt-12 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-2xl border border-[#E8D9C5] text-center shadow-xs hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-full bg-[#FAF5EF] text-[#8B5E34] border border-[#E8D9C5] flex items-center justify-center mx-auto mb-3.5">
              <Phone size={20} />
            </div>
            <h4 className="text-base font-bold mb-1 text-stone-900">Direct Phone</h4>
            <p className="text-xs text-stone-500 mb-3">Speak with our framing specialists</p>
            <a href={`tel:${STUDIO_INFO.phone1}`} className="font-bold text-[#8B5E34] hover:underline text-sm">
              {STUDIO_INFO.phone1}
            </a>
            <button
              type="button"
              onClick={handleCopyPhone}
              className="mt-2 mx-auto inline-flex items-center gap-1 text-[11px] font-semibold text-stone-500 hover:text-[#8B5E34] cursor-pointer"
            >
              {copied ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
              <span>{copied ? 'Copied!' : 'Copy number'}</span>
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-2xl border border-[#E8D9C5] text-center shadow-xs hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-full bg-[#FAF5EF] text-[#25D366] border border-[#E8D9C5] flex items-center justify-center mx-auto mb-3.5">
              <WhatsAppIcon size={22} variant="official" />
            </div>
            <h4 className="text-base font-bold mb-1 text-stone-900">WhatsApp Chat</h4>
            <p className="text-xs text-stone-500 mb-3">Send photos for quotation</p>
            <a
              href={makeWhatsAppUrl("Namaste! I would like to inquire about frames.")}
              target="_blank"
              rel="noreferrer"
              className="font-bold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1.5 text-sm"
            >
              <WhatsAppIcon size={16} variant="official" />
              <span>Chat on WhatsApp →</span>
            </a>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-6 rounded-2xl border border-[#E8D9C5] text-center shadow-xs hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-full bg-[#FAF5EF] text-[#8B5E34] border border-[#E8D9C5] flex items-center justify-center mx-auto mb-3.5">
              <Clock size={20} />
            </div>
            <h4 className="text-base font-bold mb-1 text-stone-900">Studio Timings</h4>
            <p className="text-xs text-stone-500 mb-2">All 7 days open</p>
            <span className="font-bold text-xs text-stone-900">{STUDIO_INFO.operatingHours}</span>
          </div>
        </div>
      </div>

      {/* Quick Inquiry & Bulk Order Form */}
      <div className="content-wrapper mt-10 mb-14">
        <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-[#E8D9C5] p-6 sm:p-8 shadow-sm">
          <div className="text-center mb-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mb-1.5">
              Request a Callback or Bulk Quote
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              Fill in your requirement below and send it straight to our studio WhatsApp for a fast response.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-[#8B5E34] focus:outline-hidden text-sm bg-stone-50"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 98XXXXXXXX"
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-[#8B5E34] focus:outline-hidden text-sm bg-stone-50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                Requirement Type
              </label>
              <div className="flex flex-wrap gap-2">
                {INQUIRY_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setInquiryType(type)}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      inquiryType === type
                        ? 'bg-[#8B5E34] text-white shadow-xs'
                        : 'bg-stone-50 border border-stone-200 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Message / Size / Quantity *
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="e.g. Need 15 wedding return-gift frames in 8x12 size by Sunday..."
                className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-[#8B5E34] focus:outline-hidden text-sm bg-stone-50 resize-none"
              />
            </div>

            {error && (
              <p className="text-xs font-semibold text-red-600">{error}</p>
            )}

            <button
              type="submit"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5B] text-white font-bold text-sm shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <Send size={16} />
              <span>Send Inquiry on WhatsApp</span>
            </button>
          </form>
        </div>
      </div>

      <StudioLocationSection />
      <ContactCtaBanner />
    </div>
  )
}

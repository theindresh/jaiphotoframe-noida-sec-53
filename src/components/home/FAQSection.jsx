import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

const FAQS = [
  {
    q: 'Do you print the photo as well, or only frame existing prints?',
    a: 'We do both! Send us your digital photo on WhatsApp in high resolution—we handle color-correction, archival lustre/gloss printing, matting, and custom framing under one roof.',
  },
  {
    q: 'How fast can I get my custom photo frame in Noida Sector 53?',
    a: 'Standard custom orders are ready within 24–48 hours. Need an urgent birthday, anniversary, or farewell gift? Ask for our Express Same-Day / 24h Workshop service.',
  },
  {
    q: 'What glass and protection options are available?',
    a: 'We offer Crystal Clear Glass for vivid colors, Anti-Glare Matte Glass for sunlit rooms, and Unbreakable Acrylic for large wall frames, kids’ rooms, and outstation shipping.',
  },
  {
    q: 'Can you restore or re-frame old, faded, or damaged family photos?',
    a: 'Yes! Bring your old print or send a clear scan/photo. Our studio team can clean up scratches, enhance faded tones, and preserve the memory in a moisture-sealed teak wood frame.',
  },
  {
    q: 'Do you accept bulk orders for weddings, corporate events, or return gifts?',
    a: 'Absolutely. We craft bulk personalised frames, certificates, mementos, and wedding return gifts at special studio rates with custom name/logo engraving.',
  },
  {
    q: 'Do you deliver across Noida, Greater Noida, and Delhi NCR?',
    a: 'Yes, you can pick up directly from our studio near Shiv Mandir, Noida Sector 53, or opt for safe bubble-wrapped doorstep delivery across Noida, Greater Noida, Indirapuram, and Delhi NCR.',
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="py-14 sm:py-18 lg:py-20 bg-white border-b border-[#E8D9C5]/80" id="faq">
      <div className="content-wrapper max-w-4xl">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8B5E34] bg-[#FAF0E6] border border-[#E8D9C5] px-3.5 py-1.5 rounded-full mb-3">
            <HelpCircle size={14} className="text-[#A67C3A]" />
            <span>Common Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-stone-900">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-stone-600 mt-2 max-w-xl mx-auto">
            Everything you need to know about printing, framing timelines, glass types, and delivery in Noida.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.q}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-[#FAF8F4] border-[#C49A53]/70 shadow-2xs'
                    : 'bg-white border-[#E8D9C5] hover:border-[#C49A53]/50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif font-bold text-base sm:text-lg text-stone-900">
                    {item.q}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-[#8B5E34] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-stone-600 leading-relaxed border-t border-[#E8D9C5]/50 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

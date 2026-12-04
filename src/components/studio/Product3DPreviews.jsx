import { useState, useRef } from 'react'
import { RotateCw, Flame, Snowflake } from 'lucide-react'

const MUG_SLICES = 9

export function Mug3DPreview({ photoUrl, mugType, customNote }) {
  const [angle, setAngle] = useState(-12) // -70 to +70 degrees
  const [isHot, setIsHot] = useState(true)
  const draggingRef = useRef(false)
  const startXRef = useRef(0)
  const startAngleRef = useRef(0)

  const isMagic = mugType.includes('Magic')
  const isCouple = mugType.includes('Couple')

  const ceramicBody = isMagic
    ? 'from-stone-800 via-stone-950 to-stone-900 text-amber-200'
    : isCouple
    ? 'from-rose-50 via-white to-rose-100 text-rose-900'
    : 'from-stone-100 via-white to-stone-200 text-stone-800'

  const handleColor = isMagic
    ? 'border-stone-900'
    : isCouple
    ? 'border-rose-400'
    : 'border-stone-100'

  const handlePointerDown = (e) => {
    draggingRef.current = true
    startXRef.current = e.clientX
    startAngleRef.current = angle
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return
    const dx = e.clientX - startXRef.current
    const next = Math.max(-70, Math.min(70, startAngleRef.current + dx * 0.55))
    setAngle(Math.round(next))
  }

  const handlePointerUp = () => {
    draggingRef.current = false
  }

  // Handle shifts horizontally and scales as the mug rotates
  const handleOffset = Math.sin((angle * Math.PI) / 180) * 18
  const handleScaleX = Math.max(0.45, Math.cos((angle * Math.PI) / 180))
  const showHandleOnLeft = angle > 42

  // Photo wrap horizontal pan based on rotation angle
  const wrapShiftPercent = 50 - (angle / 70) * 32

  return (
    <div className="flex flex-col items-center gap-3 select-none">
      {/* Magic Mug Heat-Reveal Toggle */}
      {isMagic && (
        <div className="inline-flex items-center gap-1.5 bg-white/90 border border-[#E8D9C5] rounded-full p-1 shadow-2xs">
          <button
            type="button"
            onClick={() => setIsHot(false)}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
              !isHot ? 'bg-stone-900 text-white' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Snowflake size={12} />
            <span>Cold (Hidden)</span>
          </button>
          <button
            type="button"
            onClick={() => setIsHot(true)}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
              isHot ? 'bg-[#8B5E34] text-white' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Flame size={12} />
            <span>Hot Tea Reveal ☕</span>
          </button>
        </div>
      )}

      {/* Interactive 3D Mug Stage */}
      <div
        className="relative w-full flex flex-col items-center justify-center py-4 cursor-grab active:cursor-grabbing touch-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        title="Drag left or right to rotate 3D mug"
      >
        <div
          className="relative flex items-center justify-center"
          style={{ perspective: '900px' }}
        >
          {/* Left Handle (when rotated far right) */}
          {showHandleOnLeft && (
            <div
              className={`w-10 h-24 -mr-3 rounded-l-full border-[9px] ${handleColor} shadow-md transition-all duration-150`}
            />
          )}

          {/* Cylindrical Mug Body */}
          <div
            className={`relative w-44 sm:w-48 h-52 rounded-b-[2rem] rounded-t-xl bg-gradient-to-r ${ceramicBody} shadow-[0_22px_36px_-12px_rgba(0,0,0,0.4)] overflow-hidden transition-transform duration-100`}
            style={{
              transform: `rotateY(${angle * 0.22}deg)`,
            }}
          >
            {/* 3D Top Rim & Coffee Interior */}
            <div className="relative h-6 w-full bg-gradient-to-b from-black/15 to-transparent flex items-center justify-center border-b border-black/10">
              <div className="w-[90%] h-3.5 rounded-full bg-gradient-to-b from-[#3E2312] to-[#5D361E] border border-white/40 shadow-inner" />
            </div>

            {/* Curved Photo Wrap Strips */}
            <div
              className={`relative mx-auto mt-2.5 w-[88%] h-32 rounded-lg overflow-hidden transition-opacity duration-500 ${
                isMagic && !isHot ? 'opacity-10' : 'opacity-100'
              }`}
            >
              <div className="flex w-full h-full">
                {Array.from({ length: MUG_SLICES }).map((_, idx) => {
                  const slicePos = (idx / (MUG_SLICES - 1)) * 100
                  const distFromCenter = Math.abs(idx - (MUG_SLICES - 1) / 2) / ((MUG_SLICES - 1) / 2)
                  const shadeOpacity = distFromCenter * 0.28
                  return (
                    <div
                      key={idx}
                      className="flex-1 h-full relative overflow-hidden"
                      style={{
                        backgroundImage: `url("${photoUrl}")`,
                        backgroundSize: '220% 100%',
                        backgroundPosition: `${wrapShiftPercent + (slicePos - 50) * 0.45}% 50%`,
                      }}
                    >
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{ backgroundColor: `rgba(0,0,0,${shadeOpacity})` }}
                      />
                    </div>
                  )
                })}
              </div>

              {/* Specular Gloss Highlight */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(0,0,0,0.22) 0%, rgba(255,255,255,0.28) 32%, rgba(255,255,255,0.02) 55%, rgba(0,0,0,0.28) 100%)',
                }}
              />
            </div>

            {/* Optional Inscription */}
            {customNote.trim() && (
              <p
                className={`mt-2 px-3 text-[11px] font-bold text-center truncate transition-opacity duration-500 ${
                  isMagic && !isHot ? 'opacity-15' : 'opacity-100'
                }`}
              >
                {customNote}
              </p>
            )}

            {/* Cylindrical Ambient Overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, rgba(0,0,0,0.16) 0%, rgba(255,255,255,0.12) 30%, transparent 60%, rgba(0,0,0,0.2) 100%)',
              }}
            />
          </div>

          {/* Right Handle */}
          {!showHandleOnLeft && (
            <div
              className={`w-11 h-24 -ml-2.5 rounded-r-full border-[9px] ${handleColor} shadow-md transition-transform duration-100`}
              style={{
                transform: `translateX(${handleOffset}px) scaleX(${handleScaleX})`,
              }}
            />
          )}
        </div>

        {/* Floor Shadow */}
        <div className="w-44 h-4 bg-black/15 rounded-full blur-sm -mt-1 pointer-events-none" />
      </div>

      {/* Rotation Controls */}
      <div className="w-full max-w-[270px] flex flex-col gap-2">
        <div className="flex items-center justify-between text-[11px] font-bold text-stone-600">
          <span className="inline-flex items-center gap-1">
            <RotateCw size={12} className="text-[#8B5E34]" />
            <span>Drag Mug or Slide to Rotate</span>
          </span>
          <span>{angle}°</span>
        </div>
        <input
          type="range"
          min={-70}
          max={70}
          value={angle}
          onChange={(e) => setAngle(Number(e.target.value))}
          className="w-full accent-[#8B5E34] cursor-pointer"
          aria-label="Rotate 3D mug"
        />
        <div className="flex items-center justify-center gap-1.5">
          {[
            { label: 'Left Wrap', val: -45 },
            { label: 'Front', val: 0 },
            { label: 'Handle Side', val: 45 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setAngle(preset.val)}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all cursor-pointer ${
                Math.abs(angle - preset.val) <= 8
                  ? 'bg-[#8B5E34] text-white border-[#8B5E34]'
                  : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Cover3DPreview({ photoUrl, caseType, customNote }) {
  const [tiltY, setTiltY] = useState(-14)
  const draggingRef = useRef(false)
  const startXRef = useRef(0)
  const startTiltRef = useRef(0)

  const isGlass = caseType.includes('Glass')

  const handlePointerDown = (e) => {
    draggingRef.current = true
    startXRef.current = e.clientX
    startTiltRef.current = tiltY
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return
    const dx = e.clientX - startXRef.current
    const next = Math.max(-40, Math.min(40, startTiltRef.current + dx * 0.45))
    setTiltY(Math.round(next))
  }

  const handlePointerUp = () => {
    draggingRef.current = false
  }

  return (
    <div className="flex flex-col items-center gap-3 select-none">
      <div
        className="w-full flex items-center justify-center py-3 cursor-grab active:cursor-grabbing touch-none"
        style={{ perspective: '900px' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        title="Drag left or right to tilt 3D phone case"
      >
        <div
          className={`w-44 h-80 rounded-[2rem] border-[6px] ${
            isGlass ? 'border-amber-700' : 'border-stone-800'
          } bg-stone-900 shadow-[0_24px_38px_-12px_rgba(0,0,0,0.45)] overflow-hidden relative transition-transform duration-100`}
          style={{
            transform: `rotateY(${tiltY}deg) rotateX(4deg)`,
          }}
        >
          <img
            src={photoUrl}
            alt="Custom 3D mobile cover preview"
            className="w-full h-full object-cover"
          />

          {/* Glossy Glass Reflection */}
          {isGlass && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(125deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.04) 40%, transparent 65%)',
              }}
            />
          )}

          {/* Camera Island Cutout */}
          <div className="absolute top-3.5 left-3.5 w-14 h-16 rounded-2xl bg-stone-950 border border-stone-700 p-1.5 grid grid-cols-2 gap-1 shadow-md">
            <span className="w-4 h-4 rounded-full bg-stone-800 border border-stone-600" />
            <span className="w-4 h-4 rounded-full bg-stone-800 border border-stone-600" />
            <span className="w-4 h-4 rounded-full bg-stone-800 border border-stone-600" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-200/80 self-center justify-self-center" />
          </div>

          {customNote.trim() && (
            <div className="absolute bottom-3 inset-x-3 bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold py-1 px-2 rounded-lg text-center truncate">
              {customNote}
            </div>
          )}
        </div>
      </div>

      {/* Tilt Controls */}
      <div className="flex items-center justify-center gap-1.5">
        {[
          { label: 'Tilt Left', val: -26 },
          { label: 'Front', val: 0 },
          { label: 'Tilt Right', val: 26 },
        ].map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => setTiltY(preset.val)}
            className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all cursor-pointer ${
              Math.abs(tiltY - preset.val) <= 8
                ? 'bg-[#8B5E34] text-white border-[#8B5E34]'
                : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  )
}

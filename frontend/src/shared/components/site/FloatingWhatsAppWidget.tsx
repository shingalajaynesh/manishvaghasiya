import React, { useState } from 'react'
import { MessageFilled, WhatsAppOutlined, CloseOutlined } from '@ant-design/icons'

interface FloatingWhatsAppWidgetProps {
  phoneNumber?: string
  defaultMessage?: string
}

export const FloatingWhatsAppWidget: React.FC<FloatingWhatsAppWidgetProps> = ({
  phoneNumber = '919825123456',
  defaultMessage = 'નમસ્તે મનીષ સર, મને તમારા પુસ્તક "જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો" વિશે પૂછપરછ કરવી છે.',
}) => {
  const [isOpen, setIsOpen] = useState(false)

  const handleOpenWhatsApp = (customMsg?: string) => {
    const text = encodeURIComponent(customMsg || defaultMessage)
    const url = `https://wa.me/${phoneNumber}?text=${text}`
    window.open(url, '_blank')
    setIsOpen(false)
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Popover Bubble */}
      {isOpen && (
        <div className="mb-3 w-72 sm:w-80 rounded-2xl bg-white p-4 shadow-2xl border border-emerald-100 transition-all transform animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm">
                <WhatsAppOutlined className="text-lg" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800 m-0">મનીષ વાઘાણિયા સપોર્ટ</p>
                <p className="text-[10px] text-emerald-600 m-0 font-medium">Online • Instant Reply</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-slate-600 text-xs p-1"
            >
              <CloseOutlined />
            </button>
          </div>

          <p className="text-xs text-slate-600 mb-3 leading-relaxed">
            નમસ્તે! પુસ્તક ખરીદવા, પીડીએફ ડાઉનલોડ અથવા માર્ગદર્શન સેમિનાર અંગે વોટ્સએપ પર સીધો સંપર્ક કરો.
          </p>

          <div className="space-y-1.5 mb-3">
            <button
              onClick={() => handleOpenWhatsApp('નમસ્તે, મારે "જીવન જીતવું છે તો પરિવારથી શરૂઆત કરો" પુસ્તક ખરીદવું છે.')}
              className="w-full text-left rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-medium text-emerald-800 hover:bg-emerald-100 transition"
            >
              📚 પુસ્તક ખરીદવા માટે મદદ
            </button>
            <button
              onClick={() => handleOpenWhatsApp('નમસ્તે, મને પીડીએફ ડાઉનલોડ કરવામાં સહાય જોઈએ છે.')}
              className="w-full text-left rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px] font-medium text-slate-700 hover:bg-slate-100 transition"
            >
              📥 PDF ડાઉનલોડ અંગે સહાય
            </button>
          </div>

          <button
            onClick={() => handleOpenWhatsApp()}
            className="w-full rounded-xl bg-emerald-600 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition flex items-center justify-center gap-2 shadow-md"
          >
            <WhatsAppOutlined className="text-sm" />
            <span>Start WhatsApp Chat</span>
          </button>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#20ba5a] transition duration-300 transform hover:scale-105 focus:outline-none"
        aria-label="Contact on WhatsApp"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white"></span>
        </span>
        <WhatsAppOutlined className="text-3xl" />
      </button>
    </div>
  )
}

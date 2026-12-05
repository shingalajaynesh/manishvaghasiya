import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { isAdEligibleRoute } from '../../lib/adEligibility'
import { ADSENSE_CLIENT, ADSENSE_ENABLED, getAdSlotId, loadAdSenseScript, type AdPlacement } from '../../lib/adsense'

interface AdContainerProps {
  placement: AdPlacement
  format?: 'auto' | 'fluid' | 'rectangle'
  responsive?: boolean
  className?: string
}

/**
 * One AdSense unit. Renders nothing (no empty box) when the route isn't
 * ad-eligible or the slot ID isn't configured yet.
 */
export function AdContainer({ placement, format = 'auto', responsive = true, className = '' }: AdContainerProps) {
  const location = useLocation()
  const slotId = getAdSlotId(placement)
  const eligible = ADSENSE_ENABLED && isAdEligibleRoute(location.pathname) && Boolean(slotId)
  const pushedRef = useRef(false)

  useEffect(() => {
    if (!eligible || pushedRef.current) return
    loadAdSenseScript()
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] }
      w.adsbygoogle = w.adsbygoogle || []
      w.adsbygoogle.push({})
      pushedRef.current = true
    } catch (err) {
      console.debug('AdSense unit not filled:', err)
    }
  }, [eligible])

  if (!eligible) return null

  return (
    <aside aria-label="Advertisement" className={`my-8 overflow-hidden text-center ${className}`}>
      <span className="mb-1 block text-[10px] uppercase tracking-wider text-slate-400">Advertisement</span>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', width: '100%', minHeight: 100 }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slotId!}
        data-ad-format={format}
        data-full-width-responsive={responsive ? 'true' : 'false'}
      />
    </aside>
  )
}

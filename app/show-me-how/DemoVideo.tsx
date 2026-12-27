'use client'

// The Chef Jen demonstration video player. Never autoplays.
// Default: tapping play opens the full-screen player — also inside Facebook's in-app
// browser, which would otherwise play it small inside the page.
// `inline`: plays right in the page (no full screen), with the normal controls.
// GA4: demo_video_play the first time it starts, demo_video_complete at the end.

import { useEffect, useRef, useState } from 'react'
import { trackEvent } from '@/lib/community'

// When the video finishes, leave the full-screen player (iPhone or desktop) so the
// visitor lands back on the page with the closing message and buttons.
// iPhones can ignore an exit request made the instant the video ends, so it is
// asked again just after, and also triggered a moment before the very end.
type IOSVideo = HTMLVideoElement & { webkitDisplayingFullscreen?: boolean; webkitExitFullscreen?: () => void; webkitEnterFullscreen?: () => void }
function exitFullScreen(v: IOSVideo) {
  try {
    if (v.webkitExitFullscreen && v.webkitDisplayingFullscreen !== false) v.webkitExitFullscreen()
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
  } catch {}
}
function backToPage(v: IOSVideo) {
  exitFullScreen(v)
  setTimeout(() => exitFullScreen(v), 150)
  setTimeout(() => exitFullScreen(v), 600)
}

function enterFullScreen(v: IOSVideo) {
  try {
    if (v.webkitEnterFullscreen && !v.webkitDisplayingFullscreen) { v.webkitEnterFullscreen(); return }
    if (!document.fullscreenElement && v.requestFullscreen && window.matchMedia('(max-width: 820px)').matches) v.requestFullscreen().catch(() => {})
  } catch {}
}

// December 27 (home page How It Works): optional extras, all off by default so the existing pages
// behave exactly as before —
//   pageView={false}  don't send demo_page_view (a page with several videos sends none per video)
//   resetOnEnd        when the video ends, show its opening picture and play button again
//   clip              a CSS clip-path for the video (e.g. to trim the black corners around a phone)
//   playTop           where the green play button sits, from the top (e.g. '66%'); centered if not given
// Whatever the page, starting one video pauses any other Chef Jen video that is playing.
const PLAY_EVENT = 'chefjen-demo-video-play'

export default function DemoVideo({ src, poster, width, height, name, inline = false, pageView = true, resetOnEnd = false, clip, playTop }: { src: string; poster: string; width: number; height: number; name: string; inline?: boolean; pageView?: boolean; resetOnEnd?: boolean; clip?: string; playTop?: string }) {
  const sent = useRef({ play: false, end: false })
  const ref = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  useEffect(() => { if (pageView) trackEvent('demo_page_view', { page_path: window.location.pathname }) }, [pageView])
  // one video at a time: another video starting pauses this one
  useEffect(() => {
    const onOther = (e: Event) => {
      const v = ref.current
      if (v && (e as CustomEvent).detail !== v && !v.paused) v.pause()
    }
    window.addEventListener(PLAY_EVENT, onOther)
    return () => window.removeEventListener(PLAY_EVENT, onOther)
  }, [])
  // resetOnEnd: closing the full-screen player (Done / swipe down) also goes back to the opening
  // picture and the green play button, wherever the video was
  useEffect(() => {
    if (!resetOnEnd) return
    const v = ref.current as IOSVideo | null
    if (!v) return
    const reset = () => {
      v.pause()
      delete v.dataset.leaving
      setStarted(false)
      v.load()
    }
    const onIOSClose = () => reset()
    const onFullscreenChange = () => { if (!document.fullscreenElement && v.dataset.wasFull) { delete v.dataset.wasFull; reset() } else if (document.fullscreenElement === v) v.dataset.wasFull = '1' }
    v.addEventListener('webkitendfullscreen', onIOSClose)
    document.addEventListener('fullscreenchange', onFullscreenChange)
    return () => {
      v.removeEventListener('webkitendfullscreen', onIOSClose)
      document.removeEventListener('fullscreenchange', onFullscreenChange)
    }
  }, [resetOnEnd])

  // Our own big play button: the tap itself opens full screen, which Facebook's browser allows.
  const start = () => {
    const v = ref.current as IOSVideo | null
    if (!v) return
    setStarted(true)
    v.play().catch(() => {})
    if (!inline) enterFullScreen(v)
  }

  return (
    <div style={{ position: 'relative' }}>
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={width}
      height={height}
      controls={started}
      playsInline={inline}
      preload="metadata"
      onPlay={(e) => {
        window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: e.currentTarget }))
        // Started from the player's own controls (e.g. after the first play): go full screen too.
        const v = e.currentTarget as IOSVideo
        if (!inline && v.webkitDisplayingFullscreen === false) enterFullScreen(v)
        if (!sent.current.play) { sent.current.play = true; trackEvent('demo_video_play', { video: name, transport_type: 'beacon' }) }
      }}
      onEnded={(e) => {
        if (!sent.current.end) { sent.current.end = true; trackEvent('demo_video_complete', { video: name, transport_type: 'beacon' }) }
        if (!inline) backToPage(e.currentTarget)
        if (resetOnEnd) {
          // back to the opening picture and the play button (load() shows the poster again)
          const v = e.currentTarget
          setTimeout(() => { delete v.dataset.leaving; setStarted(false); v.load() }, 700)
        }
      }}
      onTimeUpdate={(e) => {
        if (inline) return
        const v = e.currentTarget
        if (v.duration && v.currentTime >= v.duration - 0.25 && !v.dataset.leaving) {
          v.dataset.leaving = '1'
          backToPage(v)
        }
      }}
      onSeeking={(e) => { if (e.currentTarget.currentTime < e.currentTarget.duration - 1) delete e.currentTarget.dataset.leaving }}
      // inline: the box is exactly the video's shape, so 'cover' never crops the video; it only
      // lets an opening image of a slightly different shape fill the box (edges trimmed).
      style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: `${width} / ${height}`, objectFit: inline ? 'cover' : undefined, borderRadius: 16,
        ...(clip ? { clipPath: clip, backgroundColor: 'transparent' } : { backgroundColor: '#F5F0EA', boxShadow: '0 4px 24px rgba(44,24,16,0.12)' }) }}
    />
    {/* resetOnEnd: after playing, phones don't always show the video's opening picture again, so the
        picture is laid over the video whenever it isn't playing (same shape and corners) */}
    {resetOnEnd && !started && (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={poster} alt="" aria-hidden="true" width={width} height={height}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: 16, pointerEvents: 'none',
          ...(clip ? { clipPath: clip } : {}) }} />
    )}
    {!started && (
      <button
        type="button"
        onClick={start}
        aria-label={inline ? 'Play the video' : 'Play the video full screen'}
        style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', border: 'none', cursor: 'pointer', borderRadius: 16 }}
      >
        <span style={{ ...(playTop ? { position: 'absolute', top: playTop, left: '50%', transform: 'translate(-50%, -50%)' } : {}), display: 'flex', alignItems: 'center', justifyContent: 'center', width: 64, height: 64, boxSizing: 'border-box', borderRadius: 999, backgroundColor: '#4CAF50', border: '2px solid rgba(255,255,255,0.9)', boxShadow: '0 4px 14px rgba(0,0,0,0.35)' }}>
          <svg width="26" height="26" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#FFFFFF" /></svg>
        </span>
      </button>
    )}
    </div>
  )
}

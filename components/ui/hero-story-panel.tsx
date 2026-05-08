'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { TypeWritter } from '@/components/ui/typing-writter'
import { ShimmerLoader } from '@/components/ui/shimmer-loader'
import { RandomizedTextEffect } from '@/components/ui/text-randomized'
import {
  Phone,
  MessageSquare,
  Zap,
  BarChart2,
  CheckCircle2,
  Share2,
  Mic,
  FileText,
  Send,
} from 'lucide-react'

const TASKS = [
  {
    id: 'voice',
    icon: Phone,
    label: 'Cloud Voice',
    sub: 'Routing inbound call → Ethan Cooper',
    delay: 0,
    duration: 2600,
  },
  {
    id: 'sms',
    icon: MessageSquare,
    label: 'Omnichannel Inbox',
    sub: 'SMS thread synced · 3 new messages',
    delay: 200,
    duration: 3200,
  },
  {
    id: 'ai',
    icon: Zap,
    label: 'AI Reception',
    sub: 'Auto-reply drafted · awaiting send',
    delay: 100,
    duration: 2400,
  },
  {
    id: 'crm',
    icon: BarChart2,
    label: 'CRM Sync',
    sub: 'Deal updated · HubSpot ↔ Twiching',
    delay: 400,
    duration: 2900,
  },
  {
    id: 'voicemail',
    icon: Share2,
    label: 'Voicemail Share',
    sub: 'Link generated · shared to team inbox',
    delay: 300,
    duration: 2700,
  },
]

const CARD2_TASKS = [
  {
    id: 'recording',
    icon: Mic,
    label: 'Call Recording',
    sub: 'Recording saved · 4m 12s',
  },
  {
    id: 'transcript',
    icon: FileText,
    label: 'Transcript',
    sub: 'AI transcript ready · 94% accuracy',
  },
  {
    id: 'sendvm',
    icon: Send,
    label: 'Sending Voicemail',
    sub: 'Delivered to team inbox · 2s ago',
  },
]

const TAGLINE =
  'Twiching combines cloud calling, AI reception, omnichannel inboxes, CRM sync, and live analytics into one modern workspace.'

type Status = 'idle' | 'running' | 'done'

export function HeroStoryPanel() {
  const panelRef = useRef<HTMLDivElement>(null)
  const card1Ref = useRef<HTMLDivElement>(null)
  const card2Ref = useRef<HTMLDivElement>(null)

  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const [cycleKey, setCycleKey] = useState(0)

  const [statuses, setStatuses] = useState<Status[]>(
    TASKS.map(() => 'idle')
  )

  const [showTagline, setShowTagline] = useState(false)

  const [showCard2, setShowCard2] = useState(false)

  const [card2Statuses, setCard2Statuses] = useState<Status[]>(
    CARD2_TASKS.map(() => 'idle')
  )

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  const runCard2 = useCallback(() => {
    setCard2Statuses(CARD2_TASKS.map(() => 'idle'))

    CARD2_TASKS.forEach((_, i) => {
      const t1 = setTimeout(() => {
        setCard2Statuses(prev => {
          const s = [...prev]
          s[i] = 'running'
          return s
        })

        const t2 = setTimeout(() => {
          setCard2Statuses(prev => {
            const s = [...prev]
            s[i] = 'done'
            return s
          })
        }, 1800 + i * 200)

        timers.current.push(t2)
      }, i * 700 + 300)

      timers.current.push(t1)
    })
  }, [])

  const run = useCallback(() => {
    clearTimers()

    setCycleKey(prev => prev + 1)

    setStatuses(TASKS.map(() => 'idle'))
    setShowTagline(false)
    setShowCard2(false)

    setCard2Statuses(CARD2_TASKS.map(() => 'idle'))

    TASKS.forEach((task, i) => {
      const t1 = setTimeout(() => {
        setStatuses(prev => {
          const s = [...prev]
          s[i] = 'running'
          return s
        })

        const t2 = setTimeout(() => {
          setStatuses(prev => {
            const s = [...prev]
            s[i] = 'done'
            return s
          })
        }, task.duration)

        timers.current.push(t2)
      }, task.delay + 600)

      timers.current.push(t1)
    })

    // const maxDone =
    //   Math.max(...TASKS.map(t => t.delay + t.duration)) + 600

    // const t3 = setTimeout(() => {
    //   setShowTagline(true)
    // }, maxDone + 300)

    // const t4 = setTimeout(() => {
    //   setShowCard2(true)
    //   runCard2()
    // }, maxDone + 1800)

    // const t5 = setTimeout(() => {
    //   run()
    // }, maxDone + 1800 + 4200)

    // timers.current.push(t3, t4, t5)
    const maxDone =
  Math.max(...TASKS.map(t => t.delay + t.duration)) + 600

const taglineStart = maxDone + 500

const taglineTypingDuration = TAGLINE.length * 16

const holdAfterTagline = 1800

const card2Start =
  taglineStart +
  taglineTypingDuration +
  holdAfterTagline

const cycleRestart =
  card2Start + 4200

const t3 = setTimeout(() => {
  setShowTagline(true)
}, taglineStart)

const t4 = setTimeout(() => {
  setShowCard2(true)
  runCard2()
}, card2Start)

const t5 = setTimeout(() => {
  run()
}, cycleRestart)

timers.current.push(t3, t4, t5)
  }, [runCard2])

  useEffect(() => {
    gsap.fromTo(
      panelRef.current,
      {
        opacity: 0,
        y: 28,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: 'power3.out',
        delay: 0.5,
      }
    )

    run()

    return () => clearTimers()
  }, [run])

  useEffect(() => {
    if (showCard2 && card1Ref.current && card2Ref.current) {
      gsap.to(card1Ref.current, {
        opacity: 0,
        y: -16,
        duration: 0.4,
        ease: 'power2.in',
      })

      gsap.fromTo(
        card2Ref.current,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power3.out',
          delay: 0.3,
        }
      )
    }

    if (!showCard2 && card1Ref.current && card2Ref.current) {
      gsap.set(card1Ref.current, { opacity: 1, y: 0 })
      gsap.set(card2Ref.current, { opacity: 0, y: 20 })
    }
  }, [showCard2])

  return (
    <div
      ref={panelRef}
      className="relative flex flex-1 items-center justify-center opacity-0 lg:justify-end"
    >
      {/* CARD 1 */}

      <div
        ref={card1Ref}
        className="absolute w-full max-w-[400px] overflow-hidden rounded-2xl border border-white/10 bg-black/20 backdrop-blur-lg"
      >
        {/* HEADER */}

        <div className="flex items-center gap-2 border-b border-white/8 px-5 py-3.5">
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />

          <span className="text-[11px] font-mono font-medium uppercase tracking-widest text-white/45">
            twiching.live
          </span>

          <span className="ml-auto rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-mono text-accent">
            agent · active
          </span>
        </div>

        {/* PROMPT */}

        <div className="border-b border-white/6 px-5 pt-4 pb-3.5">
          <p className="mb-1.5 text-[10px] font-mono uppercase tracking-widest text-white/35">
            Request
          </p>

          {/* Ghost reserves width so card never resizes while typing */}
          <div className="relative">
            <span className="invisible select-none text-[13px] font-mono font-medium" aria-hidden>
              Handle everything, simultaneously.
            </span>
            <TypeWritter
              key={`prompt-${cycleKey}`}
              text="Handle everything, simultaneously."
              charDelay={44}
              className="absolute inset-0 text-[13px] font-mono font-medium text-white"
            />
          </div>
        </div>

        {/* TASKS */}

        <div className="flex flex-col gap-2.5 px-5 py-3">
          {TASKS.map((task, i) => {
            const status = statuses[i]
            const Icon = task.icon

            return (
              <div key={task.id} className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <div
                    className={[
                      'flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg transition-all duration-500',

                      status === 'done'
                        ? 'bg-accent text-white shadow-[0_0_10px_rgba(26,188,217,0.35)]'
                        : '',

                      status === 'running'
                        ? 'bg-accent/12 text-accent'
                        : '',

                      status === 'idle'
                        ? 'bg-white/5 text-white/25'
                        : '',
                    ].join(' ')}
                  >
                    {status === 'done' ? (
                      <CheckCircle2
                        className="h-4 w-4"
                        strokeWidth={2}
                      />
                    ) : (
                      <Icon
                        className={[
                          'h-4 w-4 transition-all duration-500',

                          status === 'running'
                            ? 'animate-pulse'
                            : '',
                        ].join(' ')}
                        strokeWidth={2}
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p
                      className={[
                        'text-[13px] font-medium leading-tight transition-colors duration-500',

                        status === 'done'
                          ? 'text-accent'
                          : status === 'running'
                          ? 'text-white'
                          : 'text-white/25',
                      ].join(' ')}
                    >
                      {task.label}
                    </p>

                    <p
                      className={[
                        'truncate text-[11px] font-mono transition-colors duration-500',

                        status !== 'idle'
                          ? 'text-white/45'
                          : 'text-white/18',
                      ].join(' ')}
                    >
                      {task.sub}
                    </p>
                  </div>

                  <span
                    className={[
                      'flex-shrink-0 rounded-full px-2 py-0.5 text-[10px] font-mono transition-all duration-500',

                      status === 'done'
                        ? 'bg-accent/10 text-accent'
                        : '',

                      status === 'running'
                        ? 'bg-amber-500/10 text-amber-400'
                        : '',

                      status === 'idle'
                        ? 'bg-white/5 text-white/20'
                        : '',
                    ].join(' ')}
                  >
                    {status === 'done'
                      ? 'done'
                      : status === 'running'
                      ? 'running'
                      : 'queued'}
                  </span>
                </div>

                {status === 'running' && (
                  <ShimmerLoader
                    height="2px"
                    className="ml-11"
                    rounded="rounded-full"
                  />
                )}

                {status === 'done' && (
                  <div className="ml-11 h-[2px] rounded-full bg-accent/20" />
                )}

                {status === 'idle' && (
                  <div className="ml-11 h-[2px] rounded-full bg-white/5" />
                )}
              </div>
            )
          })}
        </div>

        {/* TAGLINE — ghost reserves full height the moment it mounts */}

        {showTagline && (
          <div className="border-t border-white/8 px-5 py-4">
            <div className="relative">
              <span
                className="invisible block select-none text-[11.5px] font-mono leading-relaxed"
                aria-hidden
              >
                {TAGLINE}
              </span>
              <TypeWritter
                key={`tagline-${cycleKey}`}
                text={TAGLINE}
                charDelay={16}
                className="absolute inset-0 text-[11.5px] font-mono leading-relaxed text-white/50"
              />
            </div>
          </div>
        )}
      </div>

      {/* CARD 2 */}

      <div
        ref={card2Ref}
        className={[
          'absolute w-full max-w-[400px] overflow-hidden rounded-2xl border border-white/10 bg-black/20 backdrop-blur-lg transition-none',

          !showCard2 ? 'pointer-events-none' : '',
        ].join(' ')}
        style={{ opacity: 0 }}
      >
        {/* HEADER */}

        <div className="flex items-center gap-2 border-b border-white/8 px-5 py-3.5">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />

          <span className="text-[11px] font-mono font-medium uppercase tracking-widest text-white/45">
            post-call · processing
          </span>

          <span className="ml-auto rounded-full bg-green-400/10 px-2 py-0.5 text-[10px] font-mono text-green-400">
            auto · on
          </span>
        </div>

        {/* TITLE */}

        <div className="border-b border-white/6 px-5 pt-4 pb-3.5">
          <p className="mb-1.5 text-[10px] font-mono uppercase tracking-widest text-white/35">
            Next steps
          </p>

          {showCard2 && (
            <RandomizedTextEffect
              key={`card2-title-${cycleKey}`}
              text="Capturing every detail automatically."
              duration={1000}
              className="text-[13px] font-mono font-medium text-white"
            />
          )}
        </div>

        {/* TASKS */}

        <div className="flex flex-col gap-2.5 px-5 py-3">
          {CARD2_TASKS.map((task, i) => {
            const status = card2Statuses[i]
            const Icon = task.icon

            return (
              <div key={task.id} className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <div
                    className={[
                      'flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg transition-all duration-500',

                      status === 'done'
                        ? 'bg-accent text-white shadow-[0_0_10px_rgba(26,188,217,0.35)]'
                        : '',

                      status === 'running'
                        ? 'bg-accent/12 text-accent'
                        : '',

                      status === 'idle'
                        ? 'bg-white/5 text-white/25'
                        : '',
                    ].join(' ')}
                  >
                    {status === 'done' ? (
                      <CheckCircle2
                        className="h-4 w-4"
                        strokeWidth={2}
                      />
                    ) : (
                      <Icon
                        className={[
                          'h-4 w-4 transition-all duration-500',

                          status === 'running'
                            ? 'animate-pulse'
                            : '',
                        ].join(' ')}
                        strokeWidth={2}
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p
                      className={[
                        'text-[13px] font-medium leading-tight transition-colors duration-500',

                        status === 'done'
                          ? 'text-accent'
                          : status === 'running'
                          ? 'text-white'
                          : 'text-white/25',
                      ].join(' ')}
                    >
                      {showCard2 ? (
                        <RandomizedTextEffect
                          key={`label-${task.id}-${cycleKey}`}
                          text={task.label}
                          duration={600}
                        />
                      ) : (
                        task.label
                      )}
                    </p>

                    <p
                      className={[
                        'truncate text-[11px] font-mono transition-colors duration-500',

                        status !== 'idle'
                          ? 'text-white/45'
                          : 'text-white/18',
                      ].join(' ')}
                    >
                      {task.sub}
                    </p>
                  </div>

                  <span
                    className={[
                      'flex-shrink-0 rounded-full px-2 py-0.5 text-[10px] font-mono transition-all duration-500',

                      status === 'done'
                        ? 'bg-accent/10 text-accent'
                        : '',

                      status === 'running'
                        ? 'bg-amber-500/10 text-amber-400'
                        : '',

                      status === 'idle'
                        ? 'bg-white/5 text-white/20'
                        : '',
                    ].join(' ')}
                  >
                    {status === 'done'
                      ? 'done'
                      : status === 'running'
                      ? 'running'
                      : 'queued'}
                  </span>
                </div>

                {status === 'running' && (
                  <ShimmerLoader
                    height="2px"
                    className="ml-11"
                    rounded="rounded-full"
                  />
                )}

                {status === 'done' && (
                  <div className="ml-11 h-[2px] rounded-full bg-accent/20" />
                )}

                {status === 'idle' && (
                  <div className="ml-11 h-[2px] rounded-full bg-white/5" />
                )}
              </div>
            )
          })}
        </div>

        {/* FOOTER */}

        <div className="border-t border-white/8 px-5 py-4">
          <p className="text-[11px] font-mono leading-relaxed text-white/35">
            All post-call actions completed automatically — no
            manual steps required.
          </p>
        </div>
      </div>
    </div>
  )
}

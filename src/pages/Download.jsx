import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Heart,
  Laptop,
  Share,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import Sumo from '../components/mascot/Sumo'
import FloatingDecor from '../components/decor/FloatingDecor'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Pill from '../components/ui/Pill'
import { SUMO } from '../lib/character'
import { APK_URL, APP_URL, RELEASES_URL } from '../lib/appInfo'
import { canInstall, onInstallChange, promptInstall } from '../lib/pwa'

const LOGO = `${import.meta.env.BASE_URL}icons/icon-192.png`

function detectDevice() {
  const ua = navigator.userAgent || ''
  const touchMac = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1
  if (/iPad|iPhone|iPod/.test(ua) || touchMac) return 'ios'
  if (/Android/i.test(ua)) return 'android'
  return 'desktop'
}

const DEVICES = [
  {
    id: 'android',
    icon: Smartphone,
    eyebrow: 'Android',
    title: 'Download for Android (APK)',
    text: 'The full SUMO app as an installable file. Works on Android 6 and newer.',
    steps: [
      'Tap “Download for Android (APK)” below. The file is named sumo.apk.',
      'Open the downloaded file from your notifications or Downloads folder.',
      'If Android asks, allow your browser to install unknown apps for this one time.',
      'Tap Install, then open SUMO. It opens your SUMO app, ready to use.',
    ],
  },
  {
    id: 'ios',
    icon: Share,
    eyebrow: 'iPhone and iPad',
    title: 'Install on iPhone / iPad',
    text: 'Apple does not allow APK files. Instead, add SUMO to your home screen from Safari — it then works like any other app.',
    steps: [
      'Open this page in Safari.',
      'Tap the Share button (the square with the arrow).',
      'Scroll down and tap “Add to Home Screen”.',
      'Tap “Add”. The SUMO icon appears on your home screen.',
    ],
  },
  {
    id: 'desktop',
    icon: Laptop,
    eyebrow: 'Windows, Mac and Linux',
    title: 'Install on Windows / Desktop',
    text: 'Install SUMO as a desktop app from Chrome or Edge. It opens in its own window, without the browser tabs.',
    steps: [
      'Open the SUMO app in Chrome or Edge.',
      'Click the install icon in the address bar, or open the browser menu and choose “Install SUMO” (Edge: Apps → Install this site as an app).',
      'Click Install. SUMO gets its own icon and window.',
    ],
  },
]

export default function DownloadPage() {
  const [device, setDevice] = useState('android')
  const [installReady, setInstallReady] = useState(false)

  useEffect(() => {
    setDevice(detectDevice())
    setInstallReady(canInstall())
    return onInstallChange(() => setInstallReady(canInstall()))
  }, [])

  const handleInstall = async () => {
    await promptInstall()
  }

  const primaryFor = (id) => device === id

  return (
    <div className="relative overflow-x-clip">
      {/* ---------------- HERO ---------------- */}
      <section className="relative px-5 pb-10 pt-10 sm:px-8 sm:pb-14 sm:pt-14">
        <FloatingDecor variant="hero" />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative z-10 text-center lg:text-left">
            <div className="flex justify-center lg:justify-start">
              <Pill icon={Download} tone="pink">
                get {SUMO.name} on your device
              </Pill>
            </div>

            <div className="mt-5 flex items-center justify-center gap-3 lg:justify-start">
              <img
                src={LOGO}
                alt={`${SUMO.appName} app icon`}
                width={64}
                height={64}
                className="h-16 w-16 rounded-2xl shadow-soft"
              />
              <div className="text-left leading-none">
                <p className="font-display text-[28px] font-extrabold tracking-tight text-ink dark:text-white">
                  {SUMO.appName.toLowerCase()}
                  <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-[#FF9DC0] align-super" />
                </p>
                <p className="mt-1.5 text-[10.5px] font-bold uppercase tracking-[0.18em] text-ink/45 dark:text-white/45">
                  {SUMO.tagline}
                </p>
              </div>
            </div>

            <h1 className="mt-4 font-display text-[2.35rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl dark:text-white">
              Take {SUMO.name} with you.
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-[16px] font-semibold leading-relaxed text-ink/65 lg:mx-0 dark:text-white/65">
              Install the app on your phone or computer. No account, no app store, no technical
              setup. Pick your device below.
            </p>

            <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start">
              {device === 'android' ? (
                <Button href={APK_URL} size="lg" icon={Download} rel="noopener">
                  Download for Android (APK)
                </Button>
              ) : null}

              {device === 'ios' ? (
                <Button href="#iphone" size="lg" icon={Smartphone}>
                  Install on iPhone / iPad
                </Button>
              ) : null}

              {device === 'desktop' ? (
                installReady ? (
                  <Button size="lg" icon={Download} onClick={handleInstall}>
                    Install on Windows / Desktop
                  </Button>
                ) : (
                  <Button href="#desktop" size="lg" icon={Laptop}>
                    Install on Windows / Desktop
                  </Button>
                )
              ) : null}

              {device !== 'android' ? (
                <Button href={APK_URL} size="lg" variant="soft" icon={Download} rel="noopener">
                  Download for Android (APK)
                </Button>
              ) : (
                <Button href="#android" size="lg" variant="soft" iconRight={Sparkles}>
                  More ways to install
                </Button>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11.5px] font-bold text-ink/45 lg:justify-start dark:text-white/45">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={13} /> Free, always
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Heart size={13} /> Your data stays on your device
              </span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full min-w-0 max-w-[20rem]"
          >
            <div className="absolute -inset-3 rounded-[2.75rem] bg-gradient-to-br from-pink/60 via-lavender/50 to-peach/40 blur-2xl dark:from-[#5B3A5E]/55 dark:via-[#423A68]/55 dark:to-[#5A3A3A]/35" />
            <Sumo
              expression="excited"
              size={320}
              className="relative h-auto w-full"
              title={`${SUMO.name}, happy to see you`}
            />
          </motion.div>
        </div>
      </section>

      {/* ---------------- INSTALL OPTIONS ---------------- */}
      <section className="relative px-5 py-10 sm:px-8 sm:py-14">
        <div className="mx-auto w-full max-w-6xl">
          <div className="text-center">
            <p className="font-hand text-xl text-ink/50 dark:text-white/55">pick your device</p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-ink sm:text-3xl dark:text-white">
              Three simple ways to install
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[14px] font-semibold text-ink/55 dark:text-white/55">
              We picked the easiest one for your device. You can still choose another.
            </p>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {DEVICES.map((item, index) => {
              const recommended = primaryFor(item.id)
              return (
                <motion.div
                  key={item.id}
                  id={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                  className="scroll-mt-24"
                >
                  <Card
                    padded={false}
                    className={`flex h-full flex-col overflow-hidden ${
                      recommended ? 'ring-2 ring-[#FFB3CE] dark:ring-[#C9A7EB]/60' : ''
                    }`}
                  >
                    <div
                      className={`h-24 bg-gradient-to-br ${
                        item.id === 'android'
                          ? 'from-peach/70 to-pink/40'
                          : item.id === 'ios'
                            ? 'from-lavender/70 to-pink/40'
                            : 'from-[#FFE9B8]/80 to-lavender/50'
                      }`}
                    />
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="-mt-12 flex items-center justify-between">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/80 bg-white/90 text-plum shadow-sm dark:border-white/15 dark:bg-[#3A2D46] dark:text-white">
                          <item.icon size={22} strokeWidth={2.2} />
                        </span>
                        {recommended ? (
                          <span className="rounded-full border border-white/80 bg-white/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-plum shadow-sm dark:border-white/15 dark:bg-white/15 dark:text-white">
                            Recommended for you
                          </span>
                        ) : null}
                      </div>

                      <p className="mt-4 font-hand text-lg text-ink/45 dark:text-white/50">
                        {item.eyebrow}
                      </p>
                      <h3 className="mt-0.5 font-display text-xl font-bold text-ink dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] font-semibold leading-relaxed text-ink/60 dark:text-white/60">
                        {item.text}
                      </p>

                      <ol className="mt-4 space-y-2.5">
                        {item.steps.map((step, stepIndex) => (
                          <li key={step} className="flex gap-2.5 text-[13px] font-semibold leading-relaxed text-ink/65 dark:text-white/65">
                            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lavender/60 font-display text-[11px] font-extrabold text-plum dark:bg-white/15 dark:text-white">
                              {stepIndex + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>

                      <div className="mt-6 flex flex-col gap-2.5 pt-1">
                        {item.id === 'android' ? (
                          <>
                            <Button href={APK_URL} size="md" icon={Download} rel="noopener">
                              Download for Android (APK)
                            </Button>
                            <p className="text-center text-[11.5px] font-bold text-ink/40 dark:text-white/40">
                              File: sumo.apk · Android 6 and newer · from GitHub Releases
                            </p>
                          </>
                        ) : null}

                        {item.id === 'ios' ? (
                          <Button href={APP_URL} size="md" variant="soft" iconRight={Sparkles} rel="noopener">
                            Open SUMO in Safari
                          </Button>
                        ) : null}

                        {item.id === 'desktop' ? (
                          <>
                            {installReady ? (
                              <Button size="md" icon={Download} onClick={handleInstall}>
                                Install on Windows / Desktop
                              </Button>
                            ) : (
                              <Button href={APP_URL} size="md" icon={Laptop} rel="noopener">
                                Open SUMO to install
                              </Button>
                            )}
                            <p className="text-center text-[11.5px] font-bold text-ink/40 dark:text-white/40">
                              The install button appears automatically in Chrome or Edge.
                            </p>
                          </>
                        ) : null}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 rounded-3xl border border-white/70 bg-white/60 px-5 py-4 text-center sm:flex-row sm:text-left dark:border-white/10 dark:bg-white/[0.06]">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={18} className="shrink-0 text-[#6FA383]" />
              <p className="text-[13px] font-semibold leading-relaxed text-ink/60 dark:text-white/60">
                Already installed? Everything works offline after the first visit, and your diary
                and check-ins stay on this device.
              </p>
            </div>
            <Link
              to="/"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/80 bg-white/80 px-4 py-2 text-[12.5px] font-extrabold text-ink/70 transition hover:bg-white hover:text-ink dark:border-white/15 dark:bg-white/10 dark:text-white/75 dark:hover:text-white"
            >
              <ArrowLeft size={14} />
              Back to SUMO
            </Link>
          </div>

          <p className="mt-5 text-center text-[11.5px] font-semibold text-ink/40 dark:text-white/40">
            Version 1.0.0 ·{' '}
            <a
              href={RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-ink/20 underline-offset-2 hover:text-ink dark:hover:text-white"
            >
              All releases
            </a>
          </p>
        </div>
      </section>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { ArrowLeft, Home } from 'lucide-react'
import Sumo from '../components/mascot/Sumo'
import Button from '../components/ui/Button'
import FloatingDecor from '../components/decor/FloatingDecor'

export default function NotFound() {
  return (
    <div className="relative flex min-h-[calc(100dvh_-_74px)] items-center overflow-hidden px-5 py-16 sm:px-8">
      <FloatingDecor variant="page" />
      <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
        <Sumo expression="thinking" size={210} floating />
        <p className="mt-4 font-hand text-2xl text-ink/50 dark:text-white/50">hmm. this room isn&apos;t here.</p>
        <h1 className="mt-1 font-display text-3xl font-extrabold leading-tight text-ink dark:text-white">
          I checked everywhere, even behind the couch.
        </h1>
        <p className="mt-3 max-w-sm text-[14px] font-semibold leading-relaxed text-ink/55 dark:text-white/55">
          The page you were looking for doesn&apos;t exist — but you don&apos;t have to leave. There are
          four perfectly soft rooms waiting.
        </p>
        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
          <Button as={Link} to="/" size="md" icon={Home}>
            Back home
          </Button>
          <Button as={Link} to="/talk" size="md" variant="soft" icon={ArrowLeft}>
            Talk to Sumo instead
          </Button>
        </div>
      </div>
    </div>
  )
}

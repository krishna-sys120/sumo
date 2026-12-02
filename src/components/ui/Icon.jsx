import {
  Cloud,
  CloudFog,
  Droplets,
  Ear,
  HelpCircle,
  HeartHandshake,
  Lamp,
  Layers,
  Leaf,
  Lock,
  Moon,
  PartyPopper,
  Sparkles,
  Sun,
  Waves,
  Wind,
  Zap,
} from 'lucide-react'

/** Small curated icon map so data files can reference icons by name. */
const MAP = {
  Cloud,
  CloudFog,
  Droplets,
  Ear,
  HelpCircle,
  HeartHandshake,
  Lamp,
  Layers,
  Leaf,
  Lock,
  Moon,
  PartyPopper,
  Sparkles,
  Sun,
  Waves,
  Wind,
  Zap,
}

export default function Icon({ name, ...props }) {
  const Component = MAP[name] || Sparkles
  return <Component {...props} />
}

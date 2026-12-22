/**
 * Copy, options and tiny datasets used across SUMO.
 * Keeping them in one place keeps the experience consistent.
 */

import { SUMO } from './character'

export const moods = [
  {
    id: 'crying',
    label: "I'm crying.",
    note: 'tears need no permit',
    icon: 'Droplets',
    sumo: 'concerned',
    tint: 'pink',
  },
  {
    id: 'empty',
    label: 'I feel empty.',
    note: 'a quiet kind of heavy',
    icon: 'CloudFog',
    sumo: 'sleepy',
    tint: 'lavender',
  },
  {
    id: 'overwhelmed',
    label: "I'm overwhelmed.",
    note: 'too many tabs open',
    icon: 'Waves',
    sumo: 'concerned',
    tint: 'peach',
  },
  {
    id: 'anxious',
    label: "I'm anxious.",
    note: 'brain doing laps',
    icon: 'Wind',
    sumo: 'thinking',
    tint: 'lavender',
  },
  {
    id: 'lonely',
    label: "I'm lonely.",
    note: 'even in a full room',
    icon: 'Moon',
    sumo: 'comforting',
    tint: 'pink',
  },
  {
    id: 'unsure',
    label: "I don't know what I'm feeling.",
    note: 'that is an answer too',
    icon: 'Sparkles',
    sumo: 'thinking',
    tint: 'cream',
  },
  {
    id: 'okay',
    label: "I'm actually okay.",
    note: 'just checking in',
    icon: 'Sun',
    sumo: 'happy',
    tint: 'peach',
  },
]

export const causes = [
  { id: 'happened', label: 'Something happened.', note: 'a specific thing', icon: 'Zap' },
  { id: 'nothing', label: 'Nothing happened, I just feel sad.', note: 'feelings do that', icon: 'Cloud' },
  { id: 'too-many', label: 'Too many things are happening.', note: 'a pile, not a moment', icon: 'Layers' },
  { id: 'private', label: "I don't want to talk about it.", note: 'your call, always', icon: 'Lock' },
  { id: 'unknown', label: "I genuinely don't know.", note: 'you can still be here', icon: 'HelpCircle' },
]

export const needs = [
  { id: 'listen', label: 'Just listen to me.', note: 'no fixing, just presence', icon: 'Ear', sumo: 'comforting' },
  { id: 'comfort', label: 'Make me feel better.', note: 'softness, please', icon: 'HeartHandshake', sumo: 'comforting' },
  { id: 'distract', label: 'Distract me.', note: 'a little break from my head', icon: 'PartyPopper', sumo: 'excited' },
  { id: 'calm', label: 'Help me calm down.', note: 'slow things down', icon: 'Leaf', sumo: 'sleepy' },
  { id: 'advice', label: 'Give me some gentle advice.', note: 'kind, not preachy', icon: 'Lamp', sumo: 'thinking' },
]

export const causeLabel = (id) => causes.find((c) => c.id === id)?.label ?? ''
export const needLabel = (id) => needs.find((n) => n.id === id)?.label ?? ''
export const moodById = (id) => moods.find((m) => m.id === id) ?? null

/** Follow-up copy that changes based on what was picked in step 1. */
export const causeIntro = {
  crying: 'Tears usually arrive with company. Did something happen, or is it one of those days?',
  empty: 'Empty can be so loud. Do you have a sense of where it came from?',
  overwhelmed: 'When everything is happening at once, it helps to name the pile. What is it like?',
  anxious: 'Anxious brains love a reason. Do you know what set yours off?',
  lonely: 'Loneliness can show up even when nothing “happened”. Do you know what brought it?',
  unsure: 'Not knowing is allowed. Does anything feel close to a reason?',
  okay: 'Love that for you. What has today been like?',
}

export const needIntro = {
  crying: "Okay. I'm not going to rush you out of this. What would feel kind right now?",
  empty: "We can go very slow. What would make the next ten minutes gentler?",
  overwhelmed: "Let's shrink the world for a minute. What would help most?",
  anxious: "Let's give your body something to do. What sounds doable?",
  lonely: "You're not alone on this screen. What do you need from me?",
  unsure: 'We can just sit here. What sounds least exhausting?',
  okay: 'Lovely. What would make today even a little softer?',
}

/** Recommendation shown at the end of the check-in. */
export const needPath = {
  listen: {
    title: 'We can just talk.',
    body: "I'll keep my advice in my pocket and listen properly. Say anything, even the messy version.",
    primary: { label: `Talk to ${SUMO.name}`, to: '/talk' },
    secondary: { label: 'Open Calm Corner', to: '/calm' },
  },
  comfort: {
    title: 'Comfort, coming up.',
    body: "No toxic positivity here — just warm words, a soft place to land, and a little company.",
    primary: { label: `Talk to ${SUMO.name}`, to: '/talk' },
    secondary: { label: 'Pick a comfort card', to: '/calm#comfort' },
  },
  distract: {
    title: "Let's gently distract you.",
    body: 'A doodle, a tiny game, a silly little card. Nothing that asks much of you.',
    primary: { label: 'Distract me, Sumo', to: '/calm#distractions' },
    secondary: { label: `Talk to ${SUMO.name}`, to: '/talk' },
  },
  calm: {
    title: "Let's slow your breathing.",
    body: 'A soft bubble that expands and contracts with you. No counting required — just follow the glow.',
    primary: { label: 'Open Calm Corner', to: '/calm' },
    secondary: { label: 'Quiet space', to: '/calm#quiet' },
  },
  advice: {
    title: 'Gentle advice, no lectures.',
    body: "We'll untangle it together, one small honest thought at a time.",
    primary: { label: `Talk to ${SUMO.name}`, to: '/talk' },
    secondary: { label: `${SUMO.name}'s Calm Corner`, to: '/calm' },
  },
}

export const comfortCards = [
  'You are not behind. There is no schedule for being a person.',
  'If today only gets 40% done, 40% is still a day you survived.',
  "You're allowed to be a work in progress and a masterpiece at the same time.",
  'Crying is just your heart doing a little laundry.',
  "The fact that you're still trying counts for more than you think.",
  'You do not have to explain your tears to anyone. Not even to yourself.',
  'Some days the bravest thing is getting out of bed. That counts.',
  'You are allowed to rest before you are finished.',
  'Nothing about you is too much. Some people just have small arms.',
  'Your feelings are not a problem to be solved today. They can just be.',
  'You are the kind of person who checks on others. Be that for yourself too.',
  'You came back to this app. That means a part of you wants to feel better. Listen to her.',
  "It won't always feel like this. It won't be instant either. Both are true.",
  'You are allowed to outgrow things quietly, without announcements.',
  'Whatever you did today, it was enough. Truly.',
  'If nobody told you today: I am glad you are here.',
]

export const journalPrompts = [
  'What made today difficult?',
  'What do you wish someone understood?',
  'What would you tell your younger self?',
  'What is one little thing that made you smile?',
  'What are you carrying that is not yours?',
  'What would "gentle" look like for you tomorrow?',
  'What do you need to hear right now?',
]

export const diaryMoods = [
  { id: 'light', label: 'Light', dot: '#FFC98F', chip: 'bg-peach/70' },
  { id: 'okay', label: 'Okay', dot: '#9BD8B0', chip: 'bg-[#CFEBD9]/80' },
  { id: 'tender', label: 'Tender', dot: '#FF9FC4', chip: 'bg-pink/80' },
  { id: 'heavy', label: 'Heavy', dot: '#A99ADA', chip: 'bg-lavender/80' },
  { id: 'anxious', label: 'Anxious', dot: '#8FC7E8', chip: 'bg-[#CFE6F5]/80' },
  { id: 'numb', label: 'Numb', dot: '#B9AEBE', chip: 'bg-ink/10' },
  { id: 'grateful', label: 'Grateful', dot: '#F4A26B', chip: 'bg-[#FFD9BF]/80' },
]

export const diaryMood = (id) => diaryMoods.find((m) => m.id === id) ?? diaryMoods[1]

export const groundingSteps = [
  {
    n: 5,
    sense: 'see',
    title: '5 things you can see',
    hint: 'The chipped mug. The light on the wall. A crumb on your sleeve. Anything counts.',
  },
  {
    n: 4,
    sense: 'feel',
    title: '4 things you can feel',
    hint: 'Room air on your arms. Your feet inside socks. The edge of your chair.',
  },
  {
    n: 3,
    sense: 'hear',
    title: '3 things you can hear',
    hint: 'A fan. Distant traffic. Your own breathing. That counts too.',
  },
  {
    n: 2,
    sense: 'smell',
    title: '2 things you can smell',
    hint: "Fabric, soap, rain, nothing at all — 'no smell' is a real answer.",
  },
  {
    n: 1,
    sense: 'taste',
    title: '1 thing you can taste',
    hint: 'Toothpaste. Tea. The inside of your cheek. Welcome back.',
  },
]

export const memoryPrompts = [
  'A day when you laughed until you could not breathe.',
  'The last time you felt completely safe.',
  'A tiny kindness a stranger once did for you.',
  'A food that tastes like being cared for.',
  'Someone who believed in you before you did.',
  'A place you go to in your head when things are loud.',
  'A song that used to belong to a good summer.',
]

export const gratitudePrompts = [
  'Something soft you touched today.',
  'A person who was gentle with you.',
  'A body part that worked hard for you.',
  'Something in your room that you like.',
  'A small thing that went right.',
]

export const winEmojis = ['🌱', '💗', '✨', '🫧', '🍓', '☁️', '🌼', '🧸', '📚', '🫖']

export const comfortPrompts = [
  'You showed up as yourself today and that is a whole thing.',
  "You're doing better than you think.",
]

export const whispers = {
  '/': [
    'Psst. You do not have to earn rest today.',
    'I kept a spot on the couch for you.',
    'Tiny reminder: you can start again at 4pm.',
  ],
  '/check-in': [
    "No wrong answers here. I'm just listening.",
    'You can skip anything that feels too big.',
  ],
  '/talk': [
    'Type it messy. I can handle messy.',
    'You can also just say “hi” and we will figure it out.',
  ],
  '/calm': [
    'The bubble is not a test. Go at your own pace.',
    'Fun fact: your nervous system loves a long exhale.',
  ],
  '/diary': [
    'Nobody reads this but you. Not even me, really.',
    'You can write one sentence. That is a diary entry.',
  ],
  '/wins': [
    'Getting water counts as a win. I am serious.',
    'Little wins are still wins. Especially the boring ones.',
  ],
}

export const helplines = [
  {
    region: 'India',
    name: 'Tele-MANAS',
    detail: 'Free, 24/7 government mental-health support, many Indian languages',
    contact: '14416',
  },
  {
    region: 'India',
    name: 'KIRAN Helpline',
    detail: 'Free 24/7 mental-health support',
    contact: '1800-599-0019',
  },
  {
    region: 'India',
    name: 'AASRA',
    detail: '24/7 crisis support',
    contact: '+91 98204 66726',
  },
  {
    region: 'US',
    name: '988 Suicide & Crisis Lifeline',
    detail: 'Call or text 988, 24/7',
    contact: '988',
  },
  {
    region: 'UK / Ireland',
    name: 'Samaritans',
    detail: 'Free, 24/7 listening',
    contact: '116 123',
  },
  {
    region: 'Anywhere',
    name: 'Local emergency services',
    detail: 'If you are in immediate danger, call now',
    contact: '112 (India) · 911 (US) · 999 (UK)',
  },
]

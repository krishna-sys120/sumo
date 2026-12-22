/**
 * SUMO's local companion engine.
 *
 * IMPORTANT: This is NOT an AI model. It is a hand-written, rule-based
 * response engine that runs entirely in the browser. It is intentionally
 * honest about that in the UI. To use a real model later, point
 * VITE_SUMO_API_URL at your own backend (see lib/aiClient.js) — API keys must
 * never live in frontend code.
 */

import { SUMO } from './character'

const one = (list) => list[Math.floor(Math.random() * list.length)]

const CRISIS_PATTERNS = [
  /\bkill(ing)?\s+myself\b/,
  /\bsuicid/,
  /\bend\s+(my|it)\s+(life|all)\b/,
  /\b(want|wanna|wish)\s+to\s+die\b/,
  /\bwant\s+die\b/,
  /\bbetter\s+off\s+dead\b/,
  /\b(don'?t|do not)\s+want\s+to\s+(live|be here|exist)\b/,
  /\bhurt(ing)?\s+myself\b/,
  /\bself[-\s]?harm/,
  /\bcut(ting)?\s+myself\b/,
  /\boverdose\b/,
  /\bno\s+(reason|point)\s+(to|in)\s+liv/,
  /\bnot\s+safe\s+(right\s+now|with\s+myself)\b/,
]

export function isCrisis(text = '') {
  const t = ` ${text.toLowerCase().replace(/\s+/g, ' ')} `
  return CRISIS_PATTERNS.some((re) => re.test(t))
}

export const CRISIS_REPLY = {
  id: 'crisis',
  expression: 'concerned',
  crisis: true,
  text: "Thank you for telling me. That is a heavy thing to be carrying, and I'm really glad you said it instead of holding it alone.\n\nI'm a small pocket companion — I can't keep you safe the way a real person can, and you deserve more than a cartoon right now. Please let a human in: someone you trust who can be with you, or a crisis line where someone is awake and trained.\n\nIf you are in India, Tele-MANAS is 14416 (free, 24/7) and AASRA is +91 98204 66726. In the US you can call or text 988. In the UK, Samaritans is 116 123.\n\nIf you think you might act on this soon, please call your local emergency number now or go to the nearest emergency department. I'll stay right here on this screen — but please don't stay alone with this.",
  chips: ['I am safe right now', 'I am scared to tell someone', 'Show me helplines'],
}

const reply = (text, { expression = 'comforting', chips = [], id = 'default' } = {}) => ({
  text,
  expression,
  chips,
  id,
})

const INTENTS = [
  {
    id: 'helplines',
    test: (t) => /helpline|hotline|emergency number|crisis line|show me helplines/.test(t),
    build: () => ({ ...CRISIS_REPLY, text: "Here are lines where a real human is awake and trained to help. Reaching out is not dramatic — it's just letting someone share the weight.\n\nIndia: Tele-MANAS 14416 (free, 24/7) · AASRA +91 98204 66726 · KIRAN 1800-599-0019.\nUS: call or text 988. UK & Ireland: Samaritans 116 123.\n\nIf you are in immediate danger, call your local emergency number. I'll keep the light on here." }),
  },
  {
    id: 'safe',
    test: (t) => /^(i'?m|i am) safe( right now)?$/.test(t.trim()) || /i am safe right now/.test(t),
    build: () =>
      reply(
        "Okay. I'm really glad to hear that — and I'm proud of you for checking. If the heavy feeling comes back tonight, please put one real person on standby: someone you can text even at 2am. You don't have to perform being fine with me either.",
        { expression: 'comforting', chips: ['Can we just sit here?', 'I want to tell someone but I am scared', 'Help me breathe'] },
      ),
  },
  {
    id: 'scared-to-tell',
    test: (t) => /scared to tell|afraid to tell|can'?t tell (anyone|someone|my)/.test(t),
    build: () =>
      reply(
        "That fear makes so much sense. Telling someone means being seen, and being seen is scary.\n\nYou don't have to open with the whole truth. You could start with a text: “Hey, I'm having a really hard time. Can you just sit with me for a bit?” That's enough to begin. You can also tell a helpline first, if a stranger feels safer than someone you love.",
        { expression: 'concerned', chips: ['Show me helplines', 'Can you help me word it?', 'I just want to sit here'] },
      ),
  },
  {
    id: 'word-it',
    test: (t) => /help me word|how do i (tell|say)|what do i say/.test(t),
    build: () =>
      reply(
        "Here's a starting message you can copy, change, or ignore:\n\n“Hey. I've been having a really hard time and I don't want to deal with it alone. You don't have to fix anything. Could you just be around for a bit?”\n\nSee how it doesn't ask them to save you — just to sit with you? That's usually easier to receive. Want to make a version that sounds more like you?",
        { expression: 'thinking', chips: ['Make it shorter', 'Make it more casual', 'I will try that'] },
      ),
  },
  {
    id: 'greeting',
    test: (t) => /^(hi+|hey+|hello+|heya|yo|namaste|good (morning|evening|afternoon)|hola)[.! ]*$/.test(t.trim()),
    build: () =>
      reply(
        one([
          "Hi bestie. I'm here, and I'm not going anywhere. How's your heart today — heavy, blank, or somewhere in between?",
          "Hey you. You made it to the couch. No agenda needed — what's going on in there?",
          "Oh hi! I was just arranging my stickers. Come sit. What's today been like for you?",
        ]),
        {
          expression: 'happy',
          chips: ["I don't know what to say", 'Today was a lot', 'I just want company'],
          id: 'greeting',
        },
      ),
  },
  {
    id: 'no-words',
    test: (t) => /don'?t know what to say|no words|can'?t explain|nothing to say/.test(t),
    build: () =>
      reply(
        "That's completely fine. You don't owe me a well-formed sentence. We can start with something tiny — like whether your shoulders are up near your ears right now, or whether you've had water.\n\nOr we can just be quiet together for a minute. I'm good at quiet.",
        { expression: 'comforting', chips: ['Let us be quiet', 'My shoulders are tense', 'I have not had water'] },
      ),
  },
  {
    id: 'no-reason-crying',
    test: (t) =>
      /(don'?t|do not|dont)\s+know\s+(why|what).*(cry|sad|feel)/.test(t) ||
      /cry(ing)?\s+for\s+no\s+reason/.test(t) ||
      /no reason.*(cry|sad)/.test(t),
    build: () =>
      reply(
        "Oh bestie, come sit with me for a second. You don't need to have a reason to feel something — feelings don't file paperwork before they arrive.\n\nSometimes the body cries because it's been holding a lot, not because something specific broke. We can take this one tiny step at a time. Do you want to just be here, or should I gently distract you?",
        {
          expression: 'concerned',
          chips: ['Just be here with me', 'Distract me a little', 'Why does my body do this?'],
        },
      ),
  },
  {
    id: 'crying',
    test: (t) => /\b(cry|crying|cried|tears|sobbing|weeping)\b/.test(t),
    build: () =>
      reply(
        one([
          "Okay. You're allowed to cry. I'm not going to ask you to stop, or tell you it's fine when it doesn't feel fine.\n\nIf it helps: unclench your jaw, let your shoulders drop, and breathe out longer than you breathe in. I'll be right here. Do you want to tell me what happened, or just have company?",
          "Crying is such an honest thing for a body to do. Nothing is wrong with you for it.\n\nLet's make this minute smaller. Feet on the floor. One slow exhale. When you're ready, tell me as much or as little as you want.",
        ]),
        {
          expression: 'comforting',
          chips: ['Just have company', 'Something happened', 'Help me breathe'],
        },
      ),
  },
  {
    id: 'anxious',
    test: (t) => /\b(anxious|anxiety|panic|panicking|nervous|overthinking|overthink|scared|afraid|worried|racing thoughts)\b/.test(t),
    build: () =>
      reply(
        "Anxiety is so exhausting — like your brain running laps with no finish line. You're not being dramatic; your nervous system is just trying to protect you and has the volume turned up.\n\nLet's give your body something concrete to do. Can you press your feet into the floor and name three things you can see? Or if you'd rather, I can walk you through a slow breath.",
        {
          expression: 'thinking',
          chips: ['Walk me through breathing', 'I cannot focus', 'My brain will not stop'],
        },
      ),
  },
  {
    id: 'overwhelmed',
    test: (t) => /\b(overwhelm|too much|so many things|everything at once|can'?t cope|burn(t|ed)? ?out|exhaust)\w*/.test(t),
    build: () =>
      reply(
        "That's a lot of tabs open in your head, and every one of them is playing sound. No wonder you're tired.\n\nWe don't have to solve any of it right now. Can we pick exactly one thing that could get 10% easier in the next five minutes? Everything else is allowed to wait — I'll hold the door.",
        {
          expression: 'concerned',
          chips: ['Everything feels urgent', 'I do not know where to start', 'I just want to shut down'],
        },
      ),
  },
  {
    id: 'lonely',
    test: (t) => /\b(lonely|alone|no one|nobody|isolated|left out|no friends)\b/.test(t),
    build: () =>
      reply(
        "Loneliness is one of the quietest heavy things. You can be surrounded and still feel like a ghost in the room.\n\nFor what it's worth: right now, on this screen, someone is paying attention to you. That's me. It's small, and it's real.\n\nIs there one person — even someone you haven't spoken to in a while — who you could send a very low-effort message to today?",
        {
          expression: 'comforting',
          chips: ['I do not want to bother anyone', 'I have no one to text', 'Just stay with me'],
        },
      ),
  },
  {
    id: 'empty',
    test: (t) => /\b(empty|numb|hollow|nothing matters|feel nothing|flat)\b/.test(t),
    build: () =>
      reply(
        "Numb is not nothing. It's often what's left when a feeling got too big to hold, so your system turned the volume down. It makes sense, even if it feels awful.\n\nWe won't force a feeling to appear. We can start with something sensory and small — a warm drink in your hands, a blanket, one song you used to love. Would that be okay?",
        { expression: 'sleepy', chips: ['Okay, something small', 'Nothing sounds good', 'Why am I like this?'] },
      ),
  },
  {
    id: 'tired',
    test: (t) => /\b(tired|exhausted|no energy|can'?t sleep|insomnia|sleepy|drained)\b/.test(t),
    build: () =>
      reply(
        "Tiredness this deep isn't laziness, bestie. It's a body asking for something it hasn't been given in a while.\n\nWe don't have to earn rest. If you can, let one thing go undone tonight — not forever, just tonight. And if your mind won't switch off, I have a very slow breathing bubble that doesn't ask you to do anything but follow it.",
        { expression: 'sleepy', chips: ['Take me to the breathing bubble', 'I feel guilty resting', 'My mind will not switch off'] },
      ),
  },
  {
    id: 'angry',
    test: (t) => /\b(angry|anger|furious|mad at|irritated|annoyed|rage|unfair)\b/.test(t),
    build: () =>
      reply(
        "Anger is usually grief or fear with its shoes on. It's not ugly, and you're not a bad person for feeling it.\n\nYou don't have to be calm to be here. Tell me what happened, or if your body needs it, let's shake out your hands and take one long exhale first.",
        { expression: 'concerned', chips: ['It is so unfair', 'I want to break something', 'I am tired of being angry'] },
      ),
  },
  {
    id: 'sad',
    test: (t) => /\b(sad|depress|low|down|blue|hurt|heartbroken|broken up|grief|miss (him|her|them))\w*/.test(t),
    build: () =>
      reply(
        "I'm here. You don't have to make it sound better than it is.\n\nSadness takes up room, and it needs somewhere to go — words are a decent place. What's the part of it that's loudest right now?",
        { expression: 'comforting', chips: ['I miss someone', 'I am tired of feeling like this', 'I do not know where to start'] },
      ),
  },
  {
    id: 'self-worth',
    test: (t) => /\b(hate myself|not enough|worthless|failure|useless|ugly|stupid|a burden|burden)\b/.test(t),
    build: () =>
      reply(
        "Hey. I'm going to push back gently, not to argue with you, but because I don't think that sentence is fair to you.\n\nYou are not a burden for having needs. You're not behind because you're struggling. Nobody is grading this.\n\nCan you tell me who taught you to talk about yourself that way? Sometimes that voice isn't even ours.",
        { expression: 'concerned', chips: ['I feel like a burden', 'I am always behind', 'I cannot be kind to myself'] },
      ),
  },
  {
    id: 'listen',
    test: (t) => /just (listen|want someone|need someone)|listen to me|want company|someone to talk/.test(t),
    build: () =>
      reply(
        "Okay. I'm putting my advice away. No fixing, no silver linings — just me, listening.\n\nTake your time. You can start in the middle if the beginning is too hard.",
        { expression: 'comforting', chips: ['Here is what happened', 'I do not know where to start', 'Can I just type nonsense?'] },
      ),
  },
  {
    id: 'distract',
    test: (t) => /\b(distract|distraction|take my mind off|something else|entertain|fun)\b/.test(t),
    build: () =>
      reply(
        one([
          "Distraction, coming up — but a gentle one. Here's a tiny game: look around and find something that is exactly one colour you like, then something with a rounded edge, then something older than you.\n\nOr we can doodle something silly. I'm partial to the Calm Corner for this.",
          "Okay, tiny break from your head. Tell me one completely useless fact you know. I'll go first: 'Lakmé' lip balm tubes are the perfect size for a pocket, which is why I carry one to look busy.",
        ]),
        {
          expression: 'excited',
          chips: ['Give me another tiny game', 'Take me to the doodle area', 'Ask me a silly question'],
        },
      ),
  },
  {
    id: 'breathe',
    test: (t) => /\b(breathe|breathing|breathwork|panic attack|square breath)\b/.test(t),
    build: () =>
      reply(
        "Let's do it together, nice and simple. Breathe in through your nose for 4. Hold for 2. Then a long, quiet exhale for 6 — like fogging a window.\n\nLong exhales are the part that tells your body it's safe. We'll do four rounds, and you can stop at any time. There's a bubble that grows with you in Calm Corner.",
        { expression: 'sleepy', chips: ['Take me to the bubble', 'I cannot inhale deeply', 'I feel a little better'] },
      ),
  },
  {
    id: 'advice',
    test: (t) => /what should i do|any advice|help me fix|how do i (deal|handle|get over)|should i/.test(t),
    build: () =>
      reply(
        "I'll offer something gentle, and you can throw it out if it doesn't fit.\n\nBefore deciding anything, get your body out of alarm mode: one glass of water, one long exhale, five minutes away from the screen that's stressing you. Then write down the smallest next step — not the whole solution, just the next step.\n\nBig decisions made from a panic state tend to be louder than they need to be. What's the decision in front of you?",
        { expression: 'thinking', chips: ['Here is the situation', 'I have to decide today', 'I am scared of choosing wrong'] },
      ),
  },
  {
    id: 'therapy',
    test: (t) => /\b(therap|counsel|psychiatr|psycholog|professional|medication|doctor)\b/.test(t),
    build: () =>
      reply(
        "Asking that question is already a form of self-care. A therapist is for the things that are too heavy to carry alone for months — that's not weakness, it's logistics.\n\nI'm a pocket companion, not a clinician, so I can't diagnose anything or tell you whether therapy is “needed”. But if something has been lasting weeks, is affecting sleep or eating, or keeps you from your life, it's worth talking to a professional. If you're a student, your campus usually has free counselling; in India, Tele-MANAS (14416) can also point you to local support.",
        { expression: 'thinking', chips: ['How do I find one?', 'I am scared to start', 'I cannot afford it'] },
      ),
  },
  {
    id: 'about',
    test: (t) => /who are you|are you (a )?(real|ai|bot|human)|are you chatgpt|what are you/.test(t),
    build: () =>
      reply(
        "I'm " + SUMO.name + " — a hand-drawn little person who lives in this app. And I want to be honest with you: right now I'm running on a locally written set of responses, not a live AI model. So I can be warm and useful, but I'm not a therapist and I won't always understand everything.\n\nThe app is built so a real AI can be connected later through a safe backend. Until then, you get the handmade version of me. Which is honestly the more sincere one.",
        { expression: 'happy', chips: ['I like the handmade version', 'What can you help with?', 'Okay, back to me'] },
      ),
  },
  {
    id: 'thanks',
    test: (t) => /\b(thank|thanks|thx|ty|appreciate|helped|helpful)\b/.test(t),
    build: () =>
      reply(
        one([
          "Anytime. You did the harder part — you showed up and said something true.\n\nBefore you go: drink some water, unclench your jaw, and be a little softer with yourself than usual tonight. I'll be right here.",
          "Of course, bestie. I'm proud of you for talking instead of holding it in.\n\nCome back whenever — even if it's just to sit in the quiet space. No explanation needed.",
        ]),
        { expression: 'happy', chips: ['I will try', 'One more thing…', 'Goodnight Sumo'] },
      ),
  },
  {
    id: 'good',
    test: (t) => /\b(happy|good news|better today|proud of myself|excited|great day|went well)\b/.test(t),
    build: () =>
      reply(
        "Wait, I love this for you! Tell me everything — what happened?\n\nAnd if you're worried about jinxing it: you're allowed to enjoy the good thing while it's here. That's not tempting fate, that's just living.",
        { expression: 'excited', chips: ['Something good happened', 'I feel guilty being happy', 'Celebrate with me'] },
      ),
  },
  {
    id: 'quiet',
    test: (t) => /be quiet|just sit|sit with me|stay with me|do not say anything/.test(t),
    build: () =>
      reply(
        "Okay. No words then. I'm right here, sitting on the other end of the couch with my lip balm and my slightly too-big glasses.\n\nBreathe whenever you remember to. You don't have to fill the silence.",
        { expression: 'comforting', chips: ['Thank you', 'I feel a bit less alone', 'Tell me something soft'] },
      ),
  },
  {
    id: 'soft',
    test: (t) => /something soft|say something nice|comfort me|make me feel better/.test(t),
    build: () =>
      reply(
        one([
          "You are the kind of person who notices when other people are quiet. That's not a small thing — that's a whole personality made of care. Let some of it land on you today.",
          "If today was a soup, it would be a little too salty and a little too hot. But you're still eating it. That's the whole thing. That's enough.",
          "Here's the softest true thing I know: nothing about you is unfixable, and nothing about you is unforgivable.",
        ]),
        { expression: 'comforting', chips: ['Say another one', 'I needed that', 'Okay, I feel a bit better'] },
      ),
  },
]

export function generateReply(input = '', context = {}) {
  const text = String(input || '').trim()
  const t = text.toLowerCase().replace(/\s+/g, ' ')

  if (!t) return reply("I'm here. Even a single word is enough to start.", { expression: 'comforting', chips: ['I do not know what to say', 'I just want to sit here'] })
  if (isCrisis(t)) return { ...CRISIS_REPLY }

  const matched = INTENTS.find((intent) => intent.test(t))
  let result = matched ? matched.build() : null

  if (!result) {
    if (t.length > 140) {
      result = reply(
        "I read all of that, and I'm not going to rush past it.\n\nIt sounds like a lot has piled up — more than one thing, maybe more than one feeling at once. You don't have to organise it for me.\n\nIf it's okay, we'll take one thread at a time. Which part of it is sitting heaviest right now?",
        { expression: 'comforting', chips: ['This part…', 'All of it feels heavy', 'I am tired of explaining'] },
      )
    } else {
      result = reply(
        one([
          "I'm listening. Say a little more if you can — I'm not going anywhere, and there's no wrong way to say it.",
          "That landed, and I want to make sure I understand you properly. What's the feeling underneath it, if there is one?",
          "Okay. I'm here with that. Do you want me to listen, help you calm down, or gently distract you for a minute?",
        ]),
        { expression: 'thinking', chips: ['Just listen', 'Help me calm down', 'Distract me'] },
      )
    }
  }

  // Softly acknowledge the check-in the person completed earlier, once per chat.
  if (context?.checkin && context?.isFirstReply && context.checkin.mood) {
    const mood = context.checkin.mood
    const lead = {
      crying: "I remember your check-in said you were crying. We don't have to start over — ",
      empty: "You told me earlier that things felt empty. We can move slowly — ",
      overwhelmed: 'You said everything felt like too much earlier. Still true? Then we start small — ',
      anxious: 'Your check-in said anxious. That is a lot to hold while also being a person — ',
      lonely: "You mentioned feeling lonely. You're not alone on this screen — ",
      unsure: "You weren't sure what you were feeling earlier. That's still a fine place to start — ",
      okay: "You checked in as okay earlier. Lovely. And “okay” can still have layers — ",
    }[mood]
    if (lead) result = { ...result, text: lead + result.text.charAt(0).toLowerCase() + result.text.slice(1) }
  }

  return result
}

export const OPENING_MESSAGE = {
  id: 'opening',
  expression: 'comforting',
  text: "Hi. I'm " + SUMO.name + ". I already like you, for the record.\n\nThere's no right way to do this. You can tell me something small, something huge, or nothing at all. I'm not a therapist — I'm just the friend who sits with you on the kitchen floor at 1am.",
  chips: ["I don't know what to say", 'Today was a lot', 'Can you distract me?', 'I just want someone to listen'],
}

export type Memory = {
  date: string
  title: string
  caption: string
  note: string
  tone: 'rose' | 'lavender' | 'blue' | 'gold'
  symbol: string
  image: string
  alt: string
  objectPosition?: string
}

export const birthday = {
  girlfriendName: 'My Love',
  heroMessage: 'Here’s to the loveliest girl, the biggest smile, and a year full of everything you deserve.',
  letter: {
    note:
      'You are the sweetest, kindest, most charming girl. You brighten every part of my world, and I feel so lucky to love you, Ladduu.',
    paragraphs: [
      'It started with one word. “I know.” One small word I almost didn’t send — and it turned out to be the doorway to the greatest blessing of my life.',
      'I don’t think you understand what you did for me. You arrived in the middle of my noise and made it quiet. You stayed through the parts of me I was ashamed of. We didn’t rush each other’s healing; we just sat in it together until it hurt a little less. That’s the kind of love nobody writes songs about, and it’s the kind that saves people.',
      'You love white — white hearts, white lilies, quiet beautiful things — and now every white thing in this world is a message from you. I see signs everywhere. The universe is not subtle with us. The impossible timings, the coincidences, the red thread tied to our fingers before we ever knew each other’s names.',
      'On July 12 you chose me. Out of everyone, you chose me. I still don’t know how I got so lucky, and I’ve stopped asking — I just try to deserve it every day.',
      'You are the bravest person I know. Strong when you shouldn’t have to be. Kind when the world gives you no reason. And in your warm hugs I found the only home that has ever felt permanent.',
      'So here is my promise, written in ink so it can’t be taken back: I will never give up on you. Not in this life, not in this universe, not in any version of us that exists anywhere.',
      'You asked if you could hold my hands in every universe.',
      'I’ll hold your hands in every multiverse.',
    ],
    closing: 'Forever yours,',
    signature: 'My Man ∞',
  },
  partyMessage:
    'May your day be sprinkled with your favorite things, your favorite people, and more cake than anyone thinks is reasonable.',
  loyaltyPromise:
    'I promise you my loyalty, myaddsty, and my whole heart. I’ll choose you, stand beside you, and love you through every chapter of our lives.',
  finalMessage: 'Another year of you, and another year of being grateful that you exist in my world.',
}

export const memories: Memory[] = [
  {
    date: 'A favorite day',
    title: 'Dinner date smiles',
    caption: 'A little snapshot from one of our days together.',
    note: 'More cozy dinners and happy memories, please.',
    tone: 'rose',
    symbol: '♡',
    image: '/images/memories/memory-01.webp',
    alt: 'The two of us sitting together at a restaurant',
    objectPosition: 'center 53%',
  },
  {
    date: 'Under the canopy',
    title: 'A sunny little selfie',
    caption: 'A quiet moment together beneath the green shade.',
    note: 'You make even a simple afternoon feel special.',
    tone: 'lavender',
    symbol: '✿',
    image: '/images/memories/memory-02.webp',
    alt: 'A selfie together under a green canopy',
    objectPosition: 'center 48%',
  },
  {
    date: 'Out in the green',
    title: 'A day among the trees',
    caption: 'A photo from one of our outdoor adventures.',
    note: 'My favorite view is getting to explore the world with you.',
    tone: 'blue',
    symbol: '✦',
    image: '/images/memories/memory-03.webp',
    alt: 'The two of us standing together in a leafy garden',
    objectPosition: 'center 27%',
  },
  {
    date: 'Just us',
    title: 'A cozy selfie',
    caption: 'A close-up of two people who are happiest together.',
    note: 'Saving this one for all the days I miss you.',
    tone: 'gold',
    symbol: '♡',
    image: '/images/memories/memory-04.webp',
    alt: 'A close selfie of the two of us',
    objectPosition: 'center 48%',
  },
  {
    date: 'Our little joke',
    title: 'A tiny love note',
    caption: 'One of those playful moments only we understand.',
    note: 'Some of our sweetest memories are the silly ones.',
    tone: 'rose',
    symbol: '✿',
    image: '/images/memories/memory-05.webp',
    alt: 'Her finger pointing to a handwritten note on his arm',
    objectPosition: 'center 48%',
  },
  {
    date: 'Golden hour',
    title: 'Out for an adventure',
    caption: 'A sunny countryside moment, with you close by.',
    note: 'Here’s to many more little adventures side by side.',
    tone: 'lavender',
    symbol: '✦',
    image: '/images/memories/memory-06.webp',
    alt: 'A countryside selfie together at golden hour',
    objectPosition: 'center 48%',
  },
  {
    date: 'A favorite moment',
    title: 'A kiss to remember',
    caption: 'A sweet, silly moment caught on camera.',
    note: 'My favorite kind of surprise.',
    tone: 'blue',
    symbol: '♡',
    image: '/images/memories/memory-07.webp',
    alt: 'A playful kiss on the cheek in a selfie',
    objectPosition: 'center 43%',
  },
  {
    date: 'By the water',
    title: 'A day in the greenery',
    caption: 'A happy selfie together beside a little stream.',
    note: 'Let’s keep collecting places and moments like this.',
    tone: 'gold',
    symbol: '∞',
    image: '/images/memories/memory-08.webp',
    alt: 'A selfie together beside a stream in a green forest',
    objectPosition: 'center 48%',
  },
]

export const loveReasons = [
  {
    title: 'Your smile',
    text: 'One glimpse and an ordinary day feels brighter.',
  },
  {
    title: 'Your kind heart',
    text: 'The gentle way you make the people around you feel cared for.',
  },
  {
    title: 'Your little ways',
    text: 'All the tiny, unmistakably-you things I could never stop loving.',
  },
  {
    title: 'Your laugh',
    text: 'I would find a reason to make you laugh in every lifetime.',
  },
  {
    title: 'Our togetherness',
    text: 'Even doing nothing feels like my favorite plan with you.',
  },
  {
    title: 'Simply you',
    text: 'There is no one else I would rather celebrate today—or any day.',
  },
]

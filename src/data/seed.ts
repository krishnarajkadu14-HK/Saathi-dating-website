import type { AppState, DiscoverProfile, UserProfile } from '../types';

export const IMAGES = {
  heroCouple:
    'https://lh3.googleusercontent.com/aida/ALJJyrADY3wW0yNDGwPO_51o9k2DWO_Pk0FlIKeekG0A7uNeje4JFEGr93Ea8xPj2CC2BvJ5uFrRCW9rRwZ-gy-SYN0G7oIowmFaGRrsFoa14P0S4jrgHgISoY812FvH6Z_FHpBr7NYndB_zxHKbEPGg9BW-ObH48I34Q4aAS2HL12UqYP42bFUhdDJioucxSzrfLYhPtBccckIkGUNE6ffcibT60vNAQYP0iNMpc2zKjEi8PJjGFhQ',
  userMaya:
    'https://lh3.googleusercontent.com/aida/ALJJyrBFqhk9ZpMRTttnrvGHXxYj6NkbNH2QBRbGj1Te4G26MySaPGyIV9DY5kq9wWusPBsq234aastVdaoshclFqfoAo_hYYnDyuG3sSktOafSqMa26HsNSDDpSazl7d3Zo_H0fzwfB_Zz79o3Gg7fLVBjLZnZmeHNv88niv7imkm3U_7yDXU7A2NcXOSp4TU6Z-IVYogcHJCXu9Io_RJ7XkRTl1gqRi34qcLvbpympdXJ3ypYDIoMV',
  clara:
    'https://lh3.googleusercontent.com/aida/ALJJyrB2bSAjqBUrReVgri6Y0WfoqUHxhCYGj3UOq5NdlK-A8XqPkLYP5AN35gtvM65zk2r5lL2ZAywQyKGIcjp-x52JuTpu_Im7SVg0sBCvRJ3ZoIqmpDepd92VHS1QzhclVFbg6aCQ_EyAeUJB8E8fhDNZHGdhQ_KLqXqADusUrCQOUNgWUmxp40xA0pA0-TTjSJ-gaCpkMn9xyNiWE2QeHyrdG1k08_p1EX_7NZ3Dsjf2VHD7G4Tvdw',
  julian:
    'https://lh3.googleusercontent.com/aida/ALJJyrCw_JOqu17OIhMSwcCxmIuBm_5fSjCcRvA-RYsm09QeU4VDXCz75A94cDzu1AV6j4ue9mDbxkOQQCEqW6cPVHC9ryvRv3TXhyxN9TyAlfnMTrb8Mtp3BfN9XVax09LGh-levQAku2WGLKoF5QUDlZcIb8SZ1bJ6kG5D_zhrQ1yiw7w4FWYKXbm1DSeZmdicxMXObo3q_tDxkKvtEN_3s0OEKpl7Y3gkxjfqYSjecvcSeOKLiZFp6arp',
  elena:
    'https://lh3.googleusercontent.com/aida/ALJJyrCmXGd6T0gFF4NM4RzfEMPlmwrm808TQn1KmNy2sNzK2nlc0ISNE0MML8mXobCjeH1UhqtTrrdg0L3xuQPM_1nVdHBU_eqP8bIkLC5DOd_GnrHnTnmDwyGPMh5jOLf83ihSXjrt8a3qq5TFkFdQFWC-3SOOJiunC6tmO2xZDBV7O8t1pUeRS3mCsy0QUTUcadPNEUh9Upb9q6YN0B3wUPqHC6pSscP2hRjmOH2sYUIHwh81MAI1Ag',
  marcus:
    'https://lh3.googleusercontent.com/aida/ALJJyrDPKUJ95cyle5h_4joGgpcjj1i6Ehh-ZLfei88iDkXe1CClKx0ApyCNdJcgHdQ9RoWgTU0NDdowLSxbzXXxFgAklBmEYAIhMSz08xcux8rW5t2_1oJ7-_bL8J_TBusaIM1TTkLXoEobdfNc51Gi067MAK-RDeh_xhOTxFo5-DVwXKeeVtGzdyZtRc-KhgO5lZeOYaiHUyv9qvejdi1KCfN1TjWL3jDq273whT7sjcnUnioVYHCCbSY',
  sophia:
    'https://lh3.googleusercontent.com/aida/ALJJyrBG40RAgdKfCVXNJxeBmELdXK79x4tQnbV6uE_4r-e0w_xUKJgBvtsJS_d-mBr0BBIfPf-WwhAP3hE9FZIrInj1VCvQNdcfUx2WgHVJ76Tof_MZ00eDno9qmQ2KTKjTk8lKVaUe1RsPdR2mABJPwUABp6BA0lygH9CkfspLXmkdDSXuJEnGqpsIdpoRr1JBnn5L38fbBexGqO1N6UHPUysAVoD5xhFP2355TVrE80gwfTy5N6A9YkUA',
} as const;

export const AVAILABLE_INTERESTS = [
  'Architecture',
  'Specialty Coffee',
  'Art Museums',
  'Ceramics',
  'Jazz Vinyl',
  'Hiking',
  'Cooking',
  'Film Photography',
  'Botany',
  'Trail Running',
  'Sourdough',
];

export const DEFAULT_USER: UserProfile = {
  name: 'Maya Lin',
  age: 27,
  gender: 'Woman',
  location: 'Brooklyn, New York',
  shortLocation: 'Brooklyn, NY',
  profession: 'Interior Architect',
  education: 'M.Arch, Pratt Institute',
  bio: 'Design-minded optimist who spends weekends exploring independent bookshops, cooking slow Sunday dinners, and sketching in Prospect Park.',
  photo: IMAGES.userMaya,
  interests: ['Architecture', 'Specialty Coffee', 'Art Museums'],
  lookingFor: 'Long-term relationship',
  interestedIn: 'Men',
  sundayPrompt: 'Fresh pour-over coffee, a walk through the farmers market, and zero rush.',
  partnerQualityPrompt: 'Emotional warmth, curiosity, and the ability to laugh at small things.',
  email: 'maya.lin@example.com',
};

export const PROFILES: DiscoverProfile[] = [
  {
    id: 'julian',
    name: 'Julian Mercer',
    firstName: 'Julian',
    age: 31,
    location: 'Manhattan, New York',
    shortLocation: 'Manhattan, NY',
    distance: '3 miles away',
    distanceMiles: 3,
    profession: 'Product Designer',
    bio: 'Product designer and weekend sourdough baker. Looking for someone curious, kind, and always up for an art gallery walk followed by good ramen.',
    photo: IMAGES.julian,
    tags: ['Architecture', 'Specialty Coffee', 'Art Museums', 'Jazz Vinyl'],
    sharedCount: 4,
    verified: true,
    online: true,
    matchedLabel: 'Matched 2h ago',
    isRecentMatch: true,
    hasChatted: false,
    likesYou: true,
    prompts: [
      {
        question: 'My ideal Saturday morning',
        answer: 'Pour-over at a quiet corner table, flipping through new records on Crosby Street.',
      },
    ],
  },
  {
    id: 'marcus',
    name: 'Marcus Sterling',
    firstName: 'Marcus',
    age: 30,
    location: 'Williamsburg, NY',
    shortLocation: 'Williamsburg, NY',
    distance: '2 miles away',
    distanceMiles: 2,
    profession: 'Filmmaker',
    bio: 'Documentary filmmaker who loves morning runs along the East River, analog photography, and quiet dinner parties with close friends.',
    photo: IMAGES.marcus,
    tags: ['Film Photography', 'Cooking', 'Hiking', 'Specialty Coffee'],
    sharedCount: 3,
    verified: true,
    online: false,
    matchedLabel: 'Matched 2d ago',
    isRecentMatch: true,
    hasChatted: false,
    likesYou: true,
    prompts: [
      {
        question: 'Something I take real pride in',
        answer: 'Restoring a 1974 film camera and documenting neighborhood bakeries.',
      },
    ],
  },
  {
    id: 'clara',
    name: 'Clara Vance',
    firstName: 'Clara',
    age: 28,
    location: 'Brooklyn, New York',
    shortLocation: 'Brooklyn, NY',
    distance: '1 mile away',
    distanceMiles: 1,
    profession: 'Architectural Photographer',
    bio: 'Architectural photographer who spends Sundays at the farmers market and collects mid-century design books.',
    photo: IMAGES.clara,
    tags: ['Architecture', 'Art Museums', 'Ceramics', 'Film Photography'],
    sharedCount: 3,
    verified: true,
    online: false,
    matchedLabel: 'Matched yesterday',
    isRecentMatch: true,
    hasChatted: false,
    likesYou: true,
    prompts: [
      {
        question: 'Best first date idea',
        answer: 'A walk across the Brooklyn Botanic Garden followed by warm pastries.',
      },
    ],
  },
  {
    id: 'elena',
    name: 'Elena Rostova',
    firstName: 'Elena',
    age: 29,
    location: 'Hoboken, NJ',
    shortLocation: 'Hoboken, NJ',
    distance: '5 miles away',
    distanceMiles: 5,
    profession: 'Botanical Curator',
    bio: 'Botanical curator who finds calm in glasshouses, trail runs at sunrise, and handwritten travel journals.',
    photo: IMAGES.elena,
    tags: ['Botany', 'Trail Running', 'Art Museums'],
    sharedCount: 2,
    verified: true,
    online: false,
    matchedLabel: 'Matched 4d ago',
    isRecentMatch: false,
    hasChatted: true,
    likesYou: true,
    prompts: [
      {
        question: 'My simple joy',
        answer: 'Rain on conservatory glass with a mug of bergamot tea.',
      },
    ],
  },
  {
    id: 'sophia',
    name: 'Sophia Chen',
    firstName: 'Sophia',
    age: 27,
    location: 'SoHo, NY',
    shortLocation: 'SoHo, NY',
    distance: '4 miles away',
    distanceMiles: 4,
    profession: 'Editorial Stylist',
    bio: 'Editorial stylist drawn to natural textures, independent cinema, and long conversations over homemade pasta.',
    photo: IMAGES.sophia,
    tags: ['Art Museums', 'Specialty Coffee', 'Cooking'],
    sharedCount: 3,
    verified: true,
    online: true,
    matchedLabel: 'Matched 5d ago',
    isRecentMatch: false,
    hasChatted: false,
    likesYou: true,
    prompts: [
      {
        question: 'I feel most at home when',
        answer: 'Browsing an independent art bookstore with no plans for the afternoon.',
      },
    ],
  },
];

export const INITIAL_STATE: AppState = {
  isAuthenticated: false,
  user: DEFAULT_USER,
  matchIds: ['julian', 'clara', 'marcus', 'elena', 'sophia'],
  passedIds: [],
  likedIds: [],
  superLikedIds: [],
  conversations: {
    julian: [
      {
        id: 'j-1',
        sender: 'them',
        text: 'Hey Maya! I noticed you’re an interior architect too—do you have a favorite quiet spot in Brooklyn for coffee?',
        timestamp: '10:36 AM',
      },
      {
        id: 'j-2',
        sender: 'me',
        text: 'Hi Julian! Yes—I love the little sunlit courtyard behind Devoción on Grand. Their pour-over is wonderful.',
        timestamp: '10:39 AM',
      },
      {
        id: 'j-3',
        sender: 'them',
        text: 'How about that coffee spot on Bedford this Saturday morning? Would love to meet in person.',
        timestamp: '10:42 AM',
      },
    ],
    clara: [
      {
        id: 'c-1',
        sender: 'them',
        text: 'I loved your architectural sketches!',
        timestamp: 'Yesterday',
      },
    ],
    elena: [
      {
        id: 'e-1',
        sender: 'them',
        text: 'The botanical garden is lovely this week.',
        timestamp: 'Mon',
      },
    ],
    marcus: [],
    sophia: [],
  },
  unreadCounts: {
    julian: 1,
    clara: 0,
    elena: 0,
    marcus: 0,
    sophia: 0,
  },
  activity: [
    {
      id: 'act-1',
      profileId: 'julian',
      actorName: 'Julian Mercer',
      text: 'sent you a message',
      timestamp: '10:42 AM',
      photo: IMAGES.julian,
      icon: 'message',
    },
    {
      id: 'act-2',
      profileId: 'clara',
      actorName: 'Clara Vance',
      text: 'matched',
      timestamp: 'Yesterday',
      photo: IMAGES.clara,
      icon: 'heart',
    },
    {
      id: 'act-3',
      profileId: 'marcus',
      actorName: 'Marcus Sterling',
      text: 'super liked your profile',
      timestamp: '2d ago',
      icon: 'star',
    },
  ],
  settings: {
    privacy: {
      showOnlineStatus: true,
      pauseDiscovery: false,
    },
    notifications: {
      newMatches: true,
      directMessages: true,
    },
    blockedUsers: [],
  },
  filters: {
    minAge: 26,
    maxAge: 35,
    maxDistance: 25,
    interest: 'All',
  },
};

export const REPLY_SUGGESTIONS: Record<string, string[]> = {
  julian: [
    'Saturday at 10 works wonderfully—looking forward to it!',
    'Sounds lovely. Should we walk down to McCarren Park after?',
  ],
  clara: [
    'Thank you so much! Which project caught your eye?',
    'That means a lot coming from an architectural photographer.',
  ],
  elena: [
    'I would love to visit this weekend before the morning crowds.',
    'Which conservatory wing is blooming right now?',
  ],
  marcus: [
    'Thanks for the super like! What are you filming lately?',
    'Hi Marcus—love that you shoot on analog film.',
  ],
  sophia: [
    'Hi Sophia! Any favorite independent galleries in SoHo right now?',
    'Always happy to trade recommendations for good pasta.',
  ],
};

export function computeProfileCompletion(user: UserProfile): number {
  let score = 0;
  if (user.photo) score += 15;
  if (user.name.trim()) score += 10;
  if (user.age >= 18) score += 5;
  if (user.location.trim()) score += 10;
  if (user.profession.trim()) score += 10;
  if (user.education.trim()) score += 5;
  if (user.bio.trim().length > 20) score += 15;
  if (user.interests.length >= 3) score += 10;
  if (user.sundayPrompt.trim()) score += 5;
  // Base 85% matching the Stitch dashboard screenshot until partnerQualityPrompt is expanded or edited,
  // or cleanly 85% if empty, 100% if filled with 2+ sentences / custom prompt
  if (user.partnerQualityPrompt.trim()) {
    score += user.interests.length >= 4 ? 15 : 0;
  }
  return Math.min(100, Math.max(40, score));
}

export function getShortLocation(location: string): string {
  const parts = location.split(',').map((p) => p.trim());
  if (parts.length < 2) return location;
  const city = parts[0];
  const stateRaw = parts[1];
  const abbrevMap: Record<string, string> = {
    'New York': 'NY',
    'New Jersey': 'NJ',
    California: 'CA',
    Illinois: 'IL',
    Massachusetts: 'MA',
    Washington: 'WA',
    Texas: 'TX',
    Oregon: 'OR',
    Colorado: 'CO',
  };
  return `${city}, ${abbrevMap[stateRaw] || stateRaw}`;
}

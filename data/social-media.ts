export interface SocialUser {
  name: string;
  username: string;
  avatar: string;
}

export interface SocialComment {
  id: string;
  username: string;
  avatar: string;
  text: string;
  timeAgo: string;
  likes: number;
}

export interface SocialPost {
  id: string;
  username: string;
  avatar: string;
  verified: boolean;
  timeAgo: string;
  type: "image" | "video" | "text";
  image?: string;
  videoThumbnail?: string;
  videoSrc?: string;
  text?: string;
  caption: string;
  likeCount: number;
  comments: SocialComment[];
}

export interface SocialStory {
  id: string;
  username: string;
  type: "image" | "video";
  src: string;
  avatar: string;
  title: string;
  description: string;
  duration: number;
  isRead: boolean;
}

export interface SuggestedPerson {
  id: string;
  name: string;
  username: string;
  meta: string;
  avatar: string;
}

export const currentUser: SocialUser = {
  name: "Toby Belhome",
  username: "toby",
  avatar: "/avatars/toby.jpg",
};

export const likerAvatars = ["/avatars/sofia.jpg", "/avatars/jackson.jpg"];

export const postsData: SocialPost[] = [
  {
    id: "1",
    username: "crunchtech",
    avatar: "/avatars/jackson.jpg",
    verified: true,
    timeAgo: "8m ago",
    type: "image",
    image: "/images/social/office.jpg",
    likeCount: 1243,
    caption:
      "Our new office in the hills is finally finished. Big windows, lots of wood and a tree we refused to cut down 🌳",
    comments: [
      {
        id: "c3",
        username: "mike_wilson",
        avatar: "/avatars/toby.jpg",
        text: "Where is this place?",
        timeAgo: "5m ago",
        likes: 3,
      },
      {
        id: "c2",
        username: "jane_smith",
        avatar: "/avatars/hally.jpg",
        text: "This house looks beautiful",
        timeAgo: "2m ago",
        likes: 12,
      },
      {
        id: "c1",
        username: "john_doe",
        avatar: "/avatars/jackson.jpg",
        text: "Amazing design! 🔥",
        timeAgo: "30s ago",
        likes: 5,
      },
    ],
  },
  {
    id: "2",
    username: "thoughts_daily",
    avatar: "/avatars/sofia.jpg",
    verified: false,
    timeAgo: "15m ago",
    type: "text",
    text: "Success comes by taking small steps every day. Every step you take today lays the foundation for tomorrow. Never give up! 💪✨",
    likeCount: 892,
    caption: "",
    comments: [
      {
        id: "c5",
        username: "dream_chaser",
        avatar: "/avatars/hally.jpg",
        text: "Exactly what I needed 🙏",
        timeAgo: "12m ago",
        likes: 15,
      },
      {
        id: "c4",
        username: "motivator",
        avatar: "/avatars/toby.jpg",
        text: "So inspiring!",
        timeAgo: "10m ago",
        likes: 8,
      },
    ],
  },
  {
    id: "3",
    username: "travel_vibes",
    avatar: "/avatars/hally.jpg",
    verified: true,
    timeAgo: "1h ago",
    type: "video",
    videoThumbnail: "/images/social/alps.jpg",
    likeCount: 3421,
    caption:
      "An amazing sunset in the Alps 🏔️ I will never forget this moment!",
    comments: [
      {
        id: "c8",
        username: "nature_fan",
        avatar: "/avatars/sofia.jpg",
        text: "Wonderful!",
        timeAgo: "55m ago",
        likes: 11,
      },
      {
        id: "c7",
        username: "photo_lover",
        avatar: "/avatars/jackson.jpg",
        text: "Which camera did you use?",
        timeAgo: "45m ago",
        likes: 7,
      },
      {
        id: "c6",
        username: "wanderlust",
        avatar: "/avatars/toby.jpg",
        text: "My dream place! 😍",
        timeAgo: "30m ago",
        likes: 24,
      },
    ],
  },
  {
    id: "4",
    username: "foodie_paradise",
    avatar: "/avatars/toby.jpg",
    verified: false,
    timeAgo: "2h ago",
    type: "image",
    image: "/images/social/pizza.jpg",
    likeCount: 2156,
    caption: "Homemade Italian pizza 🍕 Recipe in the comments!",
    comments: [
      {
        id: "c9",
        username: "hungry_human",
        avatar: "/avatars/sofia.jpg",
        text: "Recipe please! 🤤",
        timeAgo: "1h ago",
        likes: 32,
      },
      {
        id: "c10",
        username: "cook_master",
        avatar: "/avatars/jackson.jpg",
        text: "How did the dough turn out so good?",
        timeAgo: "58m ago",
        likes: 18,
      },
    ],
  },
  {
    id: "5",
    username: "dev_community",
    avatar: "/avatars/jackson.jpg",
    verified: true,
    timeAgo: "3h ago",
    type: "text",
    text: "🚀 Tips for beginners:\n\n1. Write code every day\n2. Work on projects\n3. Engage with the community\n4. Never stop learning\n\n#coding #developer #tips",
    likeCount: 4521,
    caption: "",
    comments: [
      {
        id: "c12",
        username: "senior_dev",
        avatar: "/avatars/hally.jpg",
        text: "5th tip: Don't be afraid to make mistakes!",
        timeAgo: "2h 30m ago",
        likes: 67,
      },
      {
        id: "c11",
        username: "junior_dev",
        avatar: "/avatars/toby.jpg",
        text: "Saved this! Thanks 🙏",
        timeAgo: "2h ago",
        likes: 45,
      },
    ],
  },
];

export const olderPostsData: SocialPost[] = [
  {
    id: "6",
    username: "urban_lens",
    avatar: "/avatars/sofia.jpg",
    verified: false,
    timeAgo: "5h ago",
    type: "image",
    image: "/images/social/skyline.jpg",
    likeCount: 1876,
    caption:
      "City lights from the 40th floor. Worth every step of the climb 🌆",
    comments: [
      {
        id: "c13",
        username: "night_owl",
        avatar: "/avatars/jackson.jpg",
        text: "That skyline is unreal",
        timeAgo: "4h ago",
        likes: 9,
      },
    ],
  },
  {
    id: "7",
    username: "green_thumb",
    avatar: "/avatars/hally.jpg",
    verified: false,
    timeAgo: "8h ago",
    type: "text",
    text: "Repotted all 23 houseplants today. My back hurts but the monstera finally has room to grow 🪴",
    likeCount: 642,
    caption: "",
    comments: [
      {
        id: "c14",
        username: "plant_mom",
        avatar: "/avatars/sofia.jpg",
        text: "23?! Respect 🙌",
        timeAgo: "7h ago",
        likes: 21,
      },
      {
        id: "c15",
        username: "leafy_life",
        avatar: "/avatars/toby.jpg",
        text: "Which soil mix do you use?",
        timeAgo: "6h ago",
        likes: 4,
      },
    ],
  },
];

export const reels: SocialStory[] = [
  {
    id: "1",
    username: "Elon Musk",
    type: "image",
    src: "/images/social/story-neon.jpg",
    avatar: "/avatars/jackson.jpg",
    title: "Product Reveal Teaser",
    description: "Short intro teaser for the new Grok feature.",
    duration: 7,
    isRead: false,
  },
  {
    id: "2",
    username: "Olivia Carter",
    type: "image",
    src: "/images/social/story-valley.jpg",
    avatar: "/avatars/hally.jpg",
    title: "Sunset in the Valley",
    description: "Captured during a quick evening hike.",
    duration: 4,
    isRead: false,
  },
  {
    id: "3",
    username: "Azumi Tanaka",
    type: "image",
    src: "/images/social/story-mountain.jpg",
    avatar: "/avatars/sofia.jpg",
    title: "Mountain Escape",
    description: "Planning the next outdoor adventure.",
    duration: 6,
    isRead: true,
  },
  {
    id: "4",
    username: "Xander Ellis",
    type: "image",
    src: "/images/social/alps.jpg",
    avatar: "/avatars/toby.jpg",
    title: "Minimal Mood",
    description: "Exploring simplicity and quiet tones.",
    duration: 5,
    isRead: true,
  },
  {
    id: "5",
    username: "Theo Black",
    type: "image",
    src: "/images/social/office.jpg",
    avatar: "/avatars/jackson.jpg",
    title: "Studio Session",
    description: "Behind-the-scenes footage from today's shoot.",
    duration: 9,
    isRead: true,
  },
  {
    id: "6",
    username: "David Gilbert",
    type: "image",
    src: "/images/social/skyline.jpg",
    avatar: "/avatars/toby.jpg",
    title: "City in Motion",
    description: "Timelapse of the downtown streets.",
    duration: 8,
    isRead: true,
  },
  {
    id: "7",
    username: "Gerard Way",
    type: "image",
    src: "/images/social/story-neon.jpg",
    avatar: "/avatars/jackson.jpg",
    title: "Night Drive",
    description: "Late ride through neon-lit roads.",
    duration: 10,
    isRead: true,
  },
  {
    id: "8",
    username: "Asuna Yuuki",
    type: "image",
    src: "/images/social/story-waves.jpg",
    avatar: "/avatars/sofia.jpg",
    title: "Weekend Waves",
    description: "Slow-motion ocean clips from the coast.",
    duration: 6,
    isRead: true,
  },
];

export const suggestedPeople: SuggestedPerson[] = [
  {
    id: "1",
    name: "Azunyan Senpai",
    username: "@nyancat221b",
    meta: "Followed by Mary",
    avatar: "/avatars/hally.jpg",
  },
  {
    id: "2",
    name: "Oarack Babama",
    username: "@oarackbabama",
    meta: "New to the app",
    avatar: "/avatars/jackson.jpg",
  },
  {
    id: "3",
    name: "David Gilmore",
    username: "@davidgilmore",
    meta: "Followed by Gerard",
    avatar: "/avatars/toby.jpg",
  },
  {
    id: "4",
    name: "Gerard Way",
    username: "@gerardway",
    meta: "Follows you",
    avatar: "/avatars/jackson.jpg",
  },
  {
    id: "5",
    name: "Mary Suez",
    username: "@marysuez821",
    meta: "12 mutual friends",
    avatar: "/avatars/sofia.jpg",
  },
  {
    id: "6",
    name: "Edgar Wright",
    username: "@edgarwright",
    meta: "Followed by Frank",
    avatar: "/avatars/toby.jpg",
  },
];

export const trendingArtists: SuggestedPerson[] = [
  {
    id: "1",
    name: "Saylor Twift",
    username: "@saylortwiftofficial",
    meta: "98.2M followers",
    avatar: "/avatars/hally.jpg",
  },
  {
    id: "2",
    name: "Frank Iero",
    username: "@frankieroofficial",
    meta: "3.1M followers",
    avatar: "/avatars/jackson.jpg",
  },
  {
    id: "3",
    name: "Charlie XXX",
    username: "@charliexxx",
    meta: "7.4M followers",
    avatar: "/avatars/sofia.jpg",
  },
  {
    id: "4",
    name: "Star Warz",
    username: "@starwarzofficial",
    meta: "1.8M followers",
    avatar: "/avatars/toby.jpg",
  },
];

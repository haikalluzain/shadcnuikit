export type OnlineStatus = "success" | "warning" | "danger";

export interface ChatSocialLink {
  name?: string;
  url?: string;
}

export interface ChatMediaItem {
  type?: "image" | "pdf" | "excel" | "file";
  path?: string;
}

export interface ChatUser {
  id: number;
  name: string;
  avatar?: string;
  about?: string;
  phone?: string;
  email?: string;
  country?: string;
  website?: string;
  online_status?: OnlineStatus;
  last_seen?: string;
  medias?: ChatMediaItem[];
  social_links?: ChatSocialLink[];
}

export interface ChatMessageData {
  file_name?: string;
  size?: string;
  path?: string;
  cover?: string;
  duration?: string;
  images?: string[];
}

export interface ChatMessage {
  id: number;
  content?: string;
  type: "text" | "video" | "sound" | "image" | "file";
  read?: boolean;
  own_message?: boolean;
  user_id?: number;
  time?: string;
  data?: ChatMessageData;
}

export interface ChatItem {
  id: number;
  type?: "personal" | "group";
  name?: string;
  image?: string;
  date?: string;
  last_message?: string;
  status?: string;
  is_archive?: boolean;
  user_id?: number;
  user?: ChatUser;
  members?: number[];
  users?: ChatUser[];
  medias?: ChatMediaItem[];
  messages?: ChatMessage[];
}

export function generateAvatarFallback(name?: string): string {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0] ?? "")
    .join("")
    .toUpperCase();
}

export const initialChats: ChatItem[] = [
  {
    "id": 1,
    "date": "04:58 PM",
    "last_message": "Great! Looking forward to it. See you later!",
    "status": "sent",
    "is_archive": false,
    "messages": [
      {
        "id": 1,
        "content": "Sorry :( send you as soon as possible.",
        "type": "text",
        "read": true,
        "own_message": true
      },
      {
        "id": 2,
        "content": "I know how important this file is to you. You can trust me ;) I know how important this file is to you. You can trust me ;) know how important this file is to you. You can trust me ;)",
        "type": "text",
        "read": true,
        "own_message": false
      },
      {
        "id": 3,
        "type": "file",
        "data": {
          "file_name": "resume.pdf",
          "size": "10KB"
        },
        "read": false,
        "own_message": false
      },
      {
        "id": 4,
        "content": "I know how important this file is to you. You can trust me ;)  me ;)",
        "type": "text",
        "read": true,
        "own_message": true
      },
      {
        "id": 5,
        "content": "I know how important this file is to you. You can trust me ;) I know how important this file is to you. You can trust me ;) know how important this file is to you. You can trust me ;)",
        "type": "text",
        "read": true,
        "own_message": false
      },
      {
        "id": 6,
        "content": "I know how important this file is to you. You can trust me ;) I know how important this file is to you. You can trust me ;) know how important this file is to you. You can trust me ;)",
        "type": "text",
        "read": true,
        "own_message": false
      },
      {
        "id": 7,
        "content": "I know how important this file is to you. You can trust me ;) I know how important this file is to you. You can trust me ;) know how important this file is to you. You can trust me ;)",
        "type": "text",
        "read": false,
        "own_message": true
      },
      {
        "id": 8,
        "content": "I know how important this file is to you. You can trust me ;) I know how important this file is to you. You can trust me ;) know how important this file is to you. You can trust me ;)",
        "type": "text",
        "read": false,
        "own_message": false
      },
      {
        "id": 9,
        "type": "video",
        "data": {
          "cover": "/images/social/skyline.jpg",
          "duration": "2:42"
        },
        "read": false,
        "own_message": false
      },
      {
        "id": 10,
        "type": "file",
        "data": {
          "file_name": "important_documents.pdf",
          "size": "50KB"
        },
        "read": false,
        "own_message": true
      },
      {
        "id": 11,
        "type": "sound",
        "data": {
          "duration": "0:18"
        },
        "read": false,
        "own_message": true
      },
      {
        "id": 12,
        "type": "video",
        "data": {
          "cover": "/images/social/office.jpg",
          "duration": "5:42"
        },
        "read": false,
        "own_message": true
      },
      {
        "id": 13,
        "type": "image",
        "data": {
          "images": [
            "/images/social/story-valley.jpg",
            "/images/social/skyline.jpg",
            "/images/social/pizza.jpg",
            "/images/social/alps.jpg",
            "/images/social/skyline.jpg",
            "/images/social/office.jpg"
          ]
        },
        "read": false,
        "own_message": true
      }
    ],
    "user_id": 1,
    "medias": [
      {
        "type": "image",
        "path": "/images/social/office.jpg"
      },
      {
        "type": "pdf",
        "path": "/path/file.pdf"
      },
      {
        "type": "excel",
        "path": "/path/file.excel"
      },
      {
        "type": "file",
        "path": "/path/file.txt"
      }
    ],
    "user": {
      "id": 1,
      "name": "Jacquenetta Slowgrave",
      "avatar": "/avatars/hally.jpg",
      "email": "jslowgrave0@naver.com",
      "phone": "536-159-0405",
      "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
      "last_seen": "Online",
      "online_status": "success",
      "website": "https://laborasyon.com",
      "social_links": [
        {
          "name": "Facebook",
          "url": "https://www.facebook.com/"
        },
        {
          "name": "X",
          "url": "https://www.x.com/"
        },
        {
          "name": "Linkedin",
          "url": "https://www.linkedin.com/"
        },
        {
          "name": "Instagram",
          "url": "https://www.instagram.com/"
        },
        {
          "name": "Dribbble",
          "url": "https://www.dribbble.com/"
        }
      ],
      "country": "China"
    }
  },
  {
    "id": 2,
    "date": "04:28 PM",
    "last_message": "Sounds perfect! I've been wanting to try that place. See you there!",
    "status": "read",
    "is_archive": true,
    "messages": [
      {
        "id": 1,
        "content": "Sorry :( send you as soon as possible.",
        "type": "text",
        "read": true,
        "own_message": true
      },
      {
        "id": 2,
        "content": "I know how important this file is to you. You can trust me ;) I know how important this file is to you. You can trust me ;) know how important this file is to you. You can trust me ;)",
        "type": "text",
        "read": true,
        "own_message": false
      },
      {
        "id": 3,
        "content": "I know how important this file is to you. You can trust me ;)  me ;)",
        "type": "text",
        "read": false,
        "own_message": true
      },
      {
        "id": 4,
        "type": "image",
        "data": {
          "images": [
            "/images/social/skyline.jpg",
            "/images/social/alps.jpg"
          ]
        },
        "read": false,
        "own_message": true
      }
    ],
    "user_id": 2,
    "user": {
      "id": 2,
      "name": "Nickola Peever",
      "avatar": "/avatars/toby.jpg",
      "email": "npeever1@ihg.com",
      "phone": "973-760-6954",
      "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
      "last_seen": "Online",
      "online_status": "success",
      "website": "https://laborasyon.com",
      "social_links": [
        {
          "name": "Facebook",
          "url": "https://www.facebook.com/"
        },
        {
          "name": "X",
          "url": "https://www.x.com/"
        },
        {
          "name": "Linkedin",
          "url": "https://www.linkedin.com/"
        },
        {
          "name": "Instagram",
          "url": "https://www.instagram.com/"
        },
        {
          "name": "Dribbble",
          "url": "https://www.dribbble.com/"
        }
      ],
      "country": "Thailand"
    }
  },
  {
    "id": 12,
    "date": "03:45 PM",
    "last_message": "Drive safe!",
    "status": "read",
    "messages": [
      {
        "id": 1,
        "content": "Sorry :( send you as soon as possible.",
        "type": "text",
        "read": true,
        "own_message": true
      },
      {
        "id": 2,
        "content": "I know how important this file is to you. You can trust me ;) I know how important this file is to you. You can trust me ;) know how important this file is to you. You can trust me ;)",
        "type": "text",
        "read": true,
        "own_message": false
      },
      {
        "id": 3,
        "content": "I know how important this file is to you. You can trust me ;)  me ;)",
        "type": "text",
        "read": true,
        "own_message": true
      },
      {
        "id": 4,
        "type": "image",
        "data": {
          "images": [
            "/images/social/skyline.jpg",
            "/images/social/alps.jpg"
          ]
        },
        "read": true,
        "own_message": true
      }
    ],
    "user_id": 12,
    "user": {
      "id": 12,
      "name": "Lawton Broadbury",
      "avatar": "/avatars/toby.jpg",
      "email": "lbroadburyb@gizmodo.com",
      "phone": "540-993-8480",
      "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
      "last_seen": "Online",
      "online_status": "success",
      "website": "https://laborasyon.com",
      "social_links": [
        {
          "name": "Facebook",
          "url": "https://www.facebook.com/"
        },
        {
          "name": "X",
          "url": "https://www.x.com/"
        },
        {
          "name": "Linkedin",
          "url": "https://www.linkedin.com/"
        },
        {
          "name": "Instagram",
          "url": "https://www.instagram.com/"
        },
        {
          "name": "Dribbble",
          "url": "https://www.dribbble.com/"
        }
      ],
      "country": "Portugal"
    }
  },
  {
    "id": 8,
    "date": "02:10 PM",
    "last_message": "If it takes long you can mail",
    "status": "forwarded",
    "messages": [
      {
        "id": 1,
        "content": "I know how important this file is to you. You can trust me ;) I know how important this file is to you. You can trust me ;) know how important this file is to you. You can trust me ;)",
        "type": "text",
        "read": true,
        "own_message": false
      }
    ],
    "user_id": 8,
    "user": {
      "id": 8,
      "name": "Bab Cleaton",
      "avatar": "/avatars/sofia.jpg",
      "email": "bcleaton7@google.es",
      "phone": "605-196-5520",
      "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
      "last_seen": "Online",
      "online_status": "success",
      "website": "https://laborasyon.com",
      "social_links": [
        {
          "name": "Facebook",
          "url": "https://www.facebook.com/"
        },
        {
          "name": "X",
          "url": "https://www.x.com/"
        },
        {
          "name": "Linkedin",
          "url": "https://www.linkedin.com/"
        },
        {
          "name": "Instagram",
          "url": "https://www.instagram.com/"
        },
        {
          "name": "Dribbble",
          "url": "https://www.dribbble.com/"
        }
      ],
      "country": "Indonesia"
    }
  },
  {
    "id": 14,
    "type": "group",
    "name": "Design Team",
    "user_id": 2,
    "members": [
      2,
      4,
      5,
      7,
      9
    ],
    "date": "09:40 AM",
    "last_message": "Nickola: The new mockups are ready 🎨",
    "messages": [
      {
        "id": 1,
        "content": "Morning team! Standup in 10 minutes.",
        "type": "text",
        "read": true,
        "own_message": false,
        "user_id": 4
      },
      {
        "id": 2,
        "content": "On my way 👋",
        "type": "text",
        "read": true,
        "own_message": true
      },
      {
        "id": 3,
        "content": "Can someone review the onboarding flow today?",
        "type": "text",
        "read": true,
        "own_message": false,
        "user_id": 5
      },
      {
        "id": 4,
        "content": "Sure, send it over after lunch.",
        "type": "text",
        "read": true,
        "own_message": true
      },
      {
        "id": 5,
        "content": "The new mockups are ready 🎨",
        "type": "text",
        "read": false,
        "own_message": false,
        "user_id": 2
      }
    ],
    "user": {
      "id": 2,
      "name": "Nickola Peever",
      "avatar": "/avatars/toby.jpg",
      "email": "npeever1@ihg.com",
      "phone": "973-760-6954",
      "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
      "last_seen": "Online",
      "online_status": "success",
      "website": "https://laborasyon.com",
      "social_links": [
        {
          "name": "Facebook",
          "url": "https://www.facebook.com/"
        },
        {
          "name": "X",
          "url": "https://www.x.com/"
        },
        {
          "name": "Linkedin",
          "url": "https://www.linkedin.com/"
        },
        {
          "name": "Instagram",
          "url": "https://www.instagram.com/"
        },
        {
          "name": "Dribbble",
          "url": "https://www.dribbble.com/"
        }
      ],
      "country": "Thailand"
    },
    "users": [
      {
        "id": 2,
        "name": "Nickola Peever",
        "avatar": "/avatars/toby.jpg",
        "email": "npeever1@ihg.com",
        "phone": "973-760-6954",
        "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
        "last_seen": "Online",
        "online_status": "success",
        "website": "https://laborasyon.com",
        "social_links": [
          {
            "name": "Facebook",
            "url": "https://www.facebook.com/"
          },
          {
            "name": "X",
            "url": "https://www.x.com/"
          },
          {
            "name": "Linkedin",
            "url": "https://www.linkedin.com/"
          },
          {
            "name": "Instagram",
            "url": "https://www.instagram.com/"
          },
          {
            "name": "Dribbble",
            "url": "https://www.dribbble.com/"
          }
        ],
        "country": "Thailand"
      },
      {
        "id": 4,
        "name": "Ossie Peasey",
        "avatar": "/avatars/sofia.jpg",
        "email": "opeasey3@360.cn",
        "phone": "780-756-0264",
        "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
        "last_seen": "Last seen Nov 11",
        "website": "https://laborasyon.com",
        "social_links": [
          {
            "name": "Facebook",
            "url": "https://www.facebook.com/"
          },
          {
            "name": "X",
            "url": "https://www.x.com/"
          },
          {
            "name": "Linkedin",
            "url": "https://www.linkedin.com/"
          },
          {
            "name": "Instagram",
            "url": "https://www.instagram.com/"
          },
          {
            "name": "Dribbble",
            "url": "https://www.dribbble.com/"
          }
        ],
        "country": "Peru"
      },
      {
        "id": 5,
        "name": "Hall Negri",
        "avatar": "/avatars/hally.jpg",
        "email": "hnegri4@feedburner.com",
        "phone": "811-584-3641",
        "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
        "last_seen": "Last seen 2 days ago",
        "website": "https://laborasyon.com",
        "social_links": [
          {
            "name": "Facebook",
            "url": "https://www.facebook.com/"
          },
          {
            "name": "X",
            "url": "https://www.x.com/"
          },
          {
            "name": "Linkedin",
            "url": "https://www.linkedin.com/"
          },
          {
            "name": "Instagram",
            "url": "https://www.instagram.com/"
          },
          {
            "name": "Dribbble",
            "url": "https://www.dribbble.com/"
          }
        ],
        "country": "Indonesia"
      },
      {
        "id": 7,
        "name": "Gil Wilfing",
        "avatar": "/avatars/jackson.jpg",
        "email": "gwilfing6@jimdo.com",
        "phone": "881-882-3271",
        "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
        "last_seen": "Last seen 1 hour ago",
        "website": "https://laborasyon.com",
        "social_links": [
          {
            "name": "Facebook",
            "url": "https://www.facebook.com/"
          },
          {
            "name": "X",
            "url": "https://www.x.com/"
          },
          {
            "name": "Linkedin",
            "url": "https://www.linkedin.com/"
          },
          {
            "name": "Instagram",
            "url": "https://www.instagram.com/"
          },
          {
            "name": "Dribbble",
            "url": "https://www.dribbble.com/"
          }
        ],
        "country": "Russia"
      },
      {
        "id": 9,
        "name": "Janith Satch",
        "avatar": "/avatars/hally.jpg",
        "email": "jsatch8@instagram.com",
        "phone": "444-972-5747",
        "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
        "last_seen": "Last seen 5 hours ago",
        "website": "https://laborasyon.com",
        "social_links": [
          {
            "name": "Facebook",
            "url": "https://www.facebook.com/"
          },
          {
            "name": "X",
            "url": "https://www.x.com/"
          },
          {
            "name": "Linkedin",
            "url": "https://www.linkedin.com/"
          },
          {
            "name": "Instagram",
            "url": "https://www.instagram.com/"
          },
          {
            "name": "Dribbble",
            "url": "https://www.dribbble.com/"
          }
        ],
        "country": "France"
      }
    ]
  },
  {
    "id": 3,
    "date": "Yesterday",
    "last_message": "How about 7 PM at the new Italian place downtown?",
    "status": "read",
    "is_archive": true,
    "messages": [
      {
        "id": 1,
        "content": "Sorry :( send you as soon as possible.",
        "type": "text",
        "read": true,
        "own_message": true
      }
    ],
    "user_id": 3,
    "user": {
      "id": 3,
      "name": "Farand Hume",
      "email": "fhume2@privacy.gov.au",
      "phone": "555-379-7534",
      "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
      "last_seen": "Last seen yesterday",
      "website": "https://laborasyon.com",
      "social_links": [
        {
          "name": "Facebook",
          "url": "https://www.facebook.com/"
        },
        {
          "name": "X",
          "url": "https://www.x.com/"
        },
        {
          "name": "Linkedin",
          "url": "https://www.linkedin.com/"
        },
        {
          "name": "Instagram",
          "url": "https://www.instagram.com/"
        },
        {
          "name": "Dribbble",
          "url": "https://www.dribbble.com/"
        }
      ],
      "country": "Honduras"
    }
  },
  {
    "id": 15,
    "type": "group",
    "name": "Weekend Trip 🏕️",
    "user_id": 6,
    "members": [
      1,
      6,
      8,
      10
    ],
    "date": "Yesterday",
    "status": "read",
    "last_message": "You: I'll bring the tent",
    "messages": [
      {
        "id": 1,
        "content": "Who's in for this weekend?",
        "type": "text",
        "read": true,
        "own_message": false,
        "user_id": 6
      },
      {
        "id": 2,
        "content": "Count me in! 🙌",
        "type": "text",
        "read": true,
        "own_message": false,
        "user_id": 1
      },
      {
        "id": 3,
        "content": "I'll bring the tent",
        "type": "text",
        "read": true,
        "own_message": true
      }
    ],
    "user": {
      "id": 6,
      "name": "Elyssa Segot",
      "avatar": "/avatars/toby.jpg",
      "email": "esegot5@boston.com",
      "phone": "627-740-4954",
      "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
      "last_seen": "Last seen 3 hours ago",
      "website": "https://laborasyon.com",
      "social_links": [
        {
          "name": "Facebook",
          "url": "https://www.facebook.com/"
        },
        {
          "name": "X",
          "url": "https://www.x.com/"
        },
        {
          "name": "Linkedin",
          "url": "https://www.linkedin.com/"
        },
        {
          "name": "Instagram",
          "url": "https://www.instagram.com/"
        },
        {
          "name": "Dribbble",
          "url": "https://www.dribbble.com/"
        }
      ],
      "country": "Mongolia"
    },
    "users": [
      {
        "id": 1,
        "name": "Jacquenetta Slowgrave",
        "avatar": "/avatars/hally.jpg",
        "email": "jslowgrave0@naver.com",
        "phone": "536-159-0405",
        "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
        "last_seen": "Online",
        "online_status": "success",
        "website": "https://laborasyon.com",
        "social_links": [
          {
            "name": "Facebook",
            "url": "https://www.facebook.com/"
          },
          {
            "name": "X",
            "url": "https://www.x.com/"
          },
          {
            "name": "Linkedin",
            "url": "https://www.linkedin.com/"
          },
          {
            "name": "Instagram",
            "url": "https://www.instagram.com/"
          },
          {
            "name": "Dribbble",
            "url": "https://www.dribbble.com/"
          }
        ],
        "country": "China"
      },
      {
        "id": 6,
        "name": "Elyssa Segot",
        "avatar": "/avatars/toby.jpg",
        "email": "esegot5@boston.com",
        "phone": "627-740-4954",
        "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
        "last_seen": "Last seen 3 hours ago",
        "website": "https://laborasyon.com",
        "social_links": [
          {
            "name": "Facebook",
            "url": "https://www.facebook.com/"
          },
          {
            "name": "X",
            "url": "https://www.x.com/"
          },
          {
            "name": "Linkedin",
            "url": "https://www.linkedin.com/"
          },
          {
            "name": "Instagram",
            "url": "https://www.instagram.com/"
          },
          {
            "name": "Dribbble",
            "url": "https://www.dribbble.com/"
          }
        ],
        "country": "Mongolia"
      },
      {
        "id": 8,
        "name": "Bab Cleaton",
        "avatar": "/avatars/sofia.jpg",
        "email": "bcleaton7@google.es",
        "phone": "605-196-5520",
        "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
        "last_seen": "Online",
        "online_status": "success",
        "website": "https://laborasyon.com",
        "social_links": [
          {
            "name": "Facebook",
            "url": "https://www.facebook.com/"
          },
          {
            "name": "X",
            "url": "https://www.x.com/"
          },
          {
            "name": "Linkedin",
            "url": "https://www.linkedin.com/"
          },
          {
            "name": "Instagram",
            "url": "https://www.instagram.com/"
          },
          {
            "name": "Dribbble",
            "url": "https://www.dribbble.com/"
          }
        ],
        "country": "Indonesia"
      },
      {
        "id": 10,
        "name": "Biron Alison",
        "avatar": "/avatars/toby.jpg",
        "email": "balison9@house.gov",
        "phone": "782-997-2630",
        "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
        "last_seen": "Last seen yesterday",
        "website": "https://laborasyon.com",
        "social_links": [
          {
            "name": "Facebook",
            "url": "https://www.facebook.com/"
          },
          {
            "name": "X",
            "url": "https://www.x.com/"
          },
          {
            "name": "Linkedin",
            "url": "https://www.linkedin.com/"
          },
          {
            "name": "Instagram",
            "url": "https://www.instagram.com/"
          },
          {
            "name": "Dribbble",
            "url": "https://www.dribbble.com/"
          }
        ],
        "country": "South Africa"
      }
    ]
  },
  {
    "id": 6,
    "date": "Yesterday",
    "last_message": "She just told me today.",
    "status": "read",
    "messages": [
      {
        "id": 1,
        "content": "😂 🤣",
        "type": "text",
        "read": true,
        "own_message": true
      }
    ],
    "user_id": 6,
    "user": {
      "id": 6,
      "name": "Elyssa Segot",
      "avatar": "/avatars/toby.jpg",
      "email": "esegot5@boston.com",
      "phone": "627-740-4954",
      "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
      "last_seen": "Last seen 3 hours ago",
      "website": "https://laborasyon.com",
      "social_links": [
        {
          "name": "Facebook",
          "url": "https://www.facebook.com/"
        },
        {
          "name": "X",
          "url": "https://www.x.com/"
        },
        {
          "name": "Linkedin",
          "url": "https://www.linkedin.com/"
        },
        {
          "name": "Instagram",
          "url": "https://www.instagram.com/"
        },
        {
          "name": "Dribbble",
          "url": "https://www.dribbble.com/"
        }
      ],
      "country": "Mongolia"
    }
  },
  {
    "id": 11,
    "date": "Yesterday",
    "last_message": "Thanks, I appreciate it! ",
    "status": "sent",
    "messages": [
      {
        "id": 1,
        "content": "Sorry :( send you as soon as possible.",
        "type": "text",
        "read": true,
        "own_message": true
      },
      {
        "id": 2,
        "content": "I know how important this file is to you. You can trust me ;) I know how important this file is to you. You can trust me ;) know how important this file is to you. You can trust me ;)",
        "type": "text",
        "read": true,
        "own_message": false
      },
      {
        "id": 3,
        "content": "I know how important this file is to you. You can trust me ;)  me ;)",
        "type": "text",
        "read": false,
        "own_message": true
      },
      {
        "id": 4,
        "type": "image",
        "data": {
          "images": [
            "/images/social/alps.jpg",
            "/images/social/office.jpg"
          ]
        },
        "read": false,
        "own_message": true
      }
    ],
    "user_id": 11,
    "user": {
      "id": 11,
      "name": "Baily Younie",
      "avatar": "/avatars/hally.jpg",
      "email": "byouniea@blogspot.com",
      "phone": "478-840-0708",
      "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
      "last_seen": "Last seen 2 hours ago",
      "website": "https://laborasyon.com",
      "social_links": [
        {
          "name": "Facebook",
          "url": "https://www.facebook.com/"
        },
        {
          "name": "X",
          "url": "https://www.x.com/"
        },
        {
          "name": "Linkedin",
          "url": "https://www.linkedin.com/"
        },
        {
          "name": "Instagram",
          "url": "https://www.instagram.com/"
        },
        {
          "name": "Dribbble",
          "url": "https://www.dribbble.com/"
        }
      ],
      "country": "China"
    }
  },
  {
    "id": 7,
    "date": "Sun",
    "last_message": "See you in 5 minutes!",
    "status": "sent",
    "messages": [
      {
        "id": 1,
        "content": "I know how important this file is to you. You can trust me ;)  me ;)",
        "type": "text",
        "read": true,
        "own_message": true
      }
    ],
    "user_id": 7,
    "user": {
      "id": 7,
      "name": "Gil Wilfing",
      "avatar": "/avatars/jackson.jpg",
      "email": "gwilfing6@jimdo.com",
      "phone": "881-882-3271",
      "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
      "last_seen": "Last seen 1 hour ago",
      "website": "https://laborasyon.com",
      "social_links": [
        {
          "name": "Facebook",
          "url": "https://www.facebook.com/"
        },
        {
          "name": "X",
          "url": "https://www.x.com/"
        },
        {
          "name": "Linkedin",
          "url": "https://www.linkedin.com/"
        },
        {
          "name": "Instagram",
          "url": "https://www.instagram.com/"
        },
        {
          "name": "Dribbble",
          "url": "https://www.dribbble.com/"
        }
      ],
      "country": "Russia"
    }
  },
  {
    "id": 9,
    "date": "Sun",
    "last_message": "Absolutely! It’s amazing to see her so happy and passionate about it.",
    "status": "read",
    "messages": [
      {
        "id": 1,
        "content": "Sorry :( send you as soon as possible.",
        "type": "text",
        "read": true,
        "own_message": true
      },
      {
        "id": 2,
        "content": "I know how important this file is to you. You can trust me ;) I know how important this file is to you. You can trust me ;) know how important this file is to you. You can trust me ;)",
        "type": "text",
        "read": true,
        "own_message": false
      },
      {
        "id": 3,
        "content": "I know how important this file is to you. You can trust me ;)  me ;)",
        "type": "text",
        "read": false,
        "own_message": true
      },
      {
        "id": 4,
        "type": "image",
        "data": {
          "images": [
            "/images/social/skyline.jpg",
            "/images/social/alps.jpg"
          ]
        },
        "read": false,
        "own_message": true
      }
    ],
    "user_id": 9,
    "user": {
      "id": 9,
      "name": "Janith Satch",
      "avatar": "/avatars/hally.jpg",
      "email": "jsatch8@instagram.com",
      "phone": "444-972-5747",
      "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
      "last_seen": "Last seen 5 hours ago",
      "website": "https://laborasyon.com",
      "social_links": [
        {
          "name": "Facebook",
          "url": "https://www.facebook.com/"
        },
        {
          "name": "X",
          "url": "https://www.x.com/"
        },
        {
          "name": "Linkedin",
          "url": "https://www.linkedin.com/"
        },
        {
          "name": "Instagram",
          "url": "https://www.instagram.com/"
        },
        {
          "name": "Dribbble",
          "url": "https://www.dribbble.com/"
        }
      ],
      "country": "France"
    }
  },
  {
    "id": 10,
    "date": "Sun",
    "last_message": "Yeah, she mentioned it last week.",
    "status": "read",
    "messages": [
      {
        "id": 1,
        "type": "image",
        "data": {
          "images": [
            "/images/social/skyline.jpg",
            "/images/social/alps.jpg"
          ]
        },
        "read": true,
        "own_message": true
      }
    ],
    "user_id": 10,
    "user": {
      "id": 10,
      "name": "Biron Alison",
      "avatar": "/avatars/toby.jpg",
      "email": "balison9@house.gov",
      "phone": "782-997-2630",
      "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
      "last_seen": "Last seen yesterday",
      "website": "https://laborasyon.com",
      "social_links": [
        {
          "name": "Facebook",
          "url": "https://www.facebook.com/"
        },
        {
          "name": "X",
          "url": "https://www.x.com/"
        },
        {
          "name": "Linkedin",
          "url": "https://www.linkedin.com/"
        },
        {
          "name": "Instagram",
          "url": "https://www.instagram.com/"
        },
        {
          "name": "Dribbble",
          "url": "https://www.dribbble.com/"
        }
      ],
      "country": "South Africa"
    }
  },
  {
    "id": 5,
    "date": "Sat",
    "last_message": "No worries at all! I’ll grab a table and wait for you. Drive safe!",
    "status": "forwarded",
    "messages": [
      {
        "id": 1,
        "content": "I know how important this file is to you. You can trust me ;)  me ;)",
        "type": "text",
        "read": true,
        "own_message": true
      }
    ],
    "user_id": 5,
    "user": {
      "id": 5,
      "name": "Hall Negri",
      "avatar": "/avatars/hally.jpg",
      "email": "hnegri4@feedburner.com",
      "phone": "811-584-3641",
      "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
      "last_seen": "Last seen 2 days ago",
      "website": "https://laborasyon.com",
      "social_links": [
        {
          "name": "Facebook",
          "url": "https://www.facebook.com/"
        },
        {
          "name": "X",
          "url": "https://www.x.com/"
        },
        {
          "name": "Linkedin",
          "url": "https://www.linkedin.com/"
        },
        {
          "name": "Instagram",
          "url": "https://www.instagram.com/"
        },
        {
          "name": "Dribbble",
          "url": "https://www.dribbble.com/"
        }
      ],
      "country": "Indonesia"
    }
  },
  {
    "id": 13,
    "date": "Nov 14",
    "last_message": "I might be 10 minutes late. Sorry!",
    "status": "read",
    "messages": [
      {
        "id": 1,
        "content": "Sorry :( send you as soon as possible.",
        "type": "text",
        "read": true,
        "own_message": true
      },
      {
        "id": 2,
        "content": "I know how important this file is to you. You can trust me ;) I know how important this file is to you. You can trust me ;) know how important this file is to you. You can trust me ;)",
        "type": "text",
        "read": true,
        "own_message": false
      },
      {
        "id": 3,
        "content": "I know how important this file is to you. You can trust me ;)  me ;)",
        "type": "text",
        "read": true,
        "own_message": true
      },
      {
        "id": 4,
        "type": "image",
        "data": {
          "images": [
            "/images/social/pizza.jpg",
            "/images/social/office.jpg"
          ]
        },
        "read": true,
        "own_message": true
      }
    ],
    "user_id": 13,
    "user": {
      "id": 13,
      "name": "Ealasaid Bohlje",
      "email": "ebohljec@google.pl",
      "phone": "934-572-7769",
      "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
      "last_seen": "Last seen Nov 14",
      "website": "https://laborasyon.com",
      "social_links": [
        {
          "name": "Facebook",
          "url": "https://www.facebook.com/"
        },
        {
          "name": "X",
          "url": "https://www.x.com/"
        },
        {
          "name": "Linkedin",
          "url": "https://www.linkedin.com/"
        },
        {
          "name": "Instagram",
          "url": "https://www.instagram.com/"
        },
        {
          "name": "Dribbble",
          "url": "https://www.dribbble.com/"
        }
      ],
      "country": "Guatemala"
    }
  },
  {
    "id": 4,
    "date": "Nov 11",
    "last_message": "Hey Bonnie, yes, definitely! What time should we meet?",
    "status": "sent",
    "messages": [
      {
        "id": 1,
        "type": "image",
        "data": {
          "images": [
            "/images/social/alps.jpg",
            "/images/social/office.jpg"
          ]
        },
        "read": true,
        "own_message": true
      }
    ],
    "user_id": 4,
    "user": {
      "id": 4,
      "name": "Ossie Peasey",
      "avatar": "/avatars/sofia.jpg",
      "email": "opeasey3@360.cn",
      "phone": "780-756-0264",
      "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
      "last_seen": "Last seen Nov 11",
      "website": "https://laborasyon.com",
      "social_links": [
        {
          "name": "Facebook",
          "url": "https://www.facebook.com/"
        },
        {
          "name": "X",
          "url": "https://www.x.com/"
        },
        {
          "name": "Linkedin",
          "url": "https://www.linkedin.com/"
        },
        {
          "name": "Instagram",
          "url": "https://www.instagram.com/"
        },
        {
          "name": "Dribbble",
          "url": "https://www.dribbble.com/"
        }
      ],
      "country": "Peru"
    }
  }
];

export const initialContacts: ChatUser[] = [
  {
    "id": 1,
    "name": "Jacquenetta Slowgrave",
    "avatar": "/avatars/hally.jpg",
    "email": "jslowgrave0@naver.com",
    "phone": "536-159-0405",
    "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
    "last_seen": "Online",
    "online_status": "success",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      },
      {
        "name": "Dribbble",
        "url": "https://www.dribbble.com/"
      }
    ],
    "country": "China"
  },
  {
    "id": 2,
    "name": "Nickola Peever",
    "avatar": "/avatars/toby.jpg",
    "email": "npeever1@ihg.com",
    "phone": "973-760-6954",
    "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
    "last_seen": "Online",
    "online_status": "success",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      },
      {
        "name": "Dribbble",
        "url": "https://www.dribbble.com/"
      }
    ],
    "country": "Thailand"
  },
  {
    "id": 3,
    "name": "Farand Hume",
    "email": "fhume2@privacy.gov.au",
    "phone": "555-379-7534",
    "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
    "last_seen": "Last seen yesterday",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      },
      {
        "name": "Dribbble",
        "url": "https://www.dribbble.com/"
      }
    ],
    "country": "Honduras"
  },
  {
    "id": 4,
    "name": "Ossie Peasey",
    "avatar": "/avatars/sofia.jpg",
    "email": "opeasey3@360.cn",
    "phone": "780-756-0264",
    "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
    "last_seen": "Last seen Nov 11",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      },
      {
        "name": "Dribbble",
        "url": "https://www.dribbble.com/"
      }
    ],
    "country": "Peru"
  },
  {
    "id": 5,
    "name": "Hall Negri",
    "avatar": "/avatars/hally.jpg",
    "email": "hnegri4@feedburner.com",
    "phone": "811-584-3641",
    "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
    "last_seen": "Last seen 2 days ago",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      },
      {
        "name": "Dribbble",
        "url": "https://www.dribbble.com/"
      }
    ],
    "country": "Indonesia"
  },
  {
    "id": 6,
    "name": "Elyssa Segot",
    "avatar": "/avatars/toby.jpg",
    "email": "esegot5@boston.com",
    "phone": "627-740-4954",
    "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
    "last_seen": "Last seen 3 hours ago",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      },
      {
        "name": "Dribbble",
        "url": "https://www.dribbble.com/"
      }
    ],
    "country": "Mongolia"
  },
  {
    "id": 7,
    "name": "Gil Wilfing",
    "avatar": "/avatars/jackson.jpg",
    "email": "gwilfing6@jimdo.com",
    "phone": "881-882-3271",
    "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
    "last_seen": "Last seen 1 hour ago",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      },
      {
        "name": "Dribbble",
        "url": "https://www.dribbble.com/"
      }
    ],
    "country": "Russia"
  },
  {
    "id": 8,
    "name": "Bab Cleaton",
    "avatar": "/avatars/sofia.jpg",
    "email": "bcleaton7@google.es",
    "phone": "605-196-5520",
    "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
    "last_seen": "Online",
    "online_status": "success",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      },
      {
        "name": "Dribbble",
        "url": "https://www.dribbble.com/"
      }
    ],
    "country": "Indonesia"
  },
  {
    "id": 9,
    "name": "Janith Satch",
    "avatar": "/avatars/hally.jpg",
    "email": "jsatch8@instagram.com",
    "phone": "444-972-5747",
    "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
    "last_seen": "Last seen 5 hours ago",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      },
      {
        "name": "Dribbble",
        "url": "https://www.dribbble.com/"
      }
    ],
    "country": "France"
  },
  {
    "id": 10,
    "name": "Biron Alison",
    "avatar": "/avatars/toby.jpg",
    "email": "balison9@house.gov",
    "phone": "782-997-2630",
    "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
    "last_seen": "Last seen yesterday",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      },
      {
        "name": "Dribbble",
        "url": "https://www.dribbble.com/"
      }
    ],
    "country": "South Africa"
  },
  {
    "id": 11,
    "name": "Baily Younie",
    "avatar": "/avatars/hally.jpg",
    "email": "byouniea@blogspot.com",
    "phone": "478-840-0708",
    "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
    "last_seen": "Last seen 2 hours ago",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      },
      {
        "name": "Dribbble",
        "url": "https://www.dribbble.com/"
      }
    ],
    "country": "China"
  },
  {
    "id": 12,
    "name": "Lawton Broadbury",
    "avatar": "/avatars/toby.jpg",
    "email": "lbroadburyb@gizmodo.com",
    "phone": "540-993-8480",
    "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
    "last_seen": "Online",
    "online_status": "success",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      },
      {
        "name": "Dribbble",
        "url": "https://www.dribbble.com/"
      }
    ],
    "country": "Portugal"
  },
  {
    "id": 13,
    "name": "Ealasaid Bohlje",
    "email": "ebohljec@google.pl",
    "phone": "934-572-7769",
    "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
    "last_seen": "Last seen Nov 14",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      },
      {
        "name": "Dribbble",
        "url": "https://www.dribbble.com/"
      }
    ],
    "country": "Guatemala"
  },
  {
    "id": 14,
    "name": "Meggi Sharple",
    "avatar": "/avatars/sofia.jpg",
    "email": "msharpled@surveymonkey.com",
    "phone": "690-702-4333",
    "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
    "last_seen": "Online",
    "online_status": "success",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      },
      {
        "name": "Dribbble",
        "url": "https://www.dribbble.com/"
      }
    ],
    "country": "Mexico"
  },
  {
    "id": 15,
    "name": "Tann Chaston",
    "avatar": "/avatars/hally.jpg",
    "email": "tchastone@google.fr",
    "phone": "359-172-3295",
    "about": "I love reading, traveling and discovering new things. You need to be happy in life.",
    "last_seen": "Last seen 2 minutes ago",
    "online_status": "success",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      },
      {
        "name": "Dribbble",
        "url": "https://www.dribbble.com/"
      }
    ],
    "country": "Russia"
  },
  {
    "id": 16,
    "name": "Selin Aydın",
    "avatar": "/avatars/sofia.jpg",
    "email": "selin.aydin@example.com",
    "phone": "212-555-0146",
    "about": "Product designer. Coffee first, pixels later.",
    "last_seen": "Last seen 5 minutes ago",
    "online_status": "success",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      }
    ],
    "country": "Turkey"
  },
  {
    "id": 17,
    "name": "Marcus Webb",
    "avatar": "/avatars/hally.jpg",
    "email": "marcus.webb@example.com",
    "phone": "415-555-0187",
    "about": "Backend engineer and weekend cyclist.",
    "last_seen": "Last seen 1 hour ago",
    "online_status": "warning",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      }
    ],
    "country": "United States"
  },
  {
    "id": 18,
    "name": "Yuki Tanaka",
    "avatar": "/avatars/toby.jpg",
    "email": "yuki.tanaka@example.com",
    "phone": "813-555-0122",
    "about": "Illustrator. Always sketching something.",
    "last_seen": "Last seen 3 hours ago",
    "online_status": "danger",
    "website": "https://laborasyon.com",
    "social_links": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/"
      },
      {
        "name": "X",
        "url": "https://www.x.com/"
      },
      {
        "name": "Linkedin",
        "url": "https://www.linkedin.com/"
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/"
      }
    ],
    "country": "Japan"
  }
];

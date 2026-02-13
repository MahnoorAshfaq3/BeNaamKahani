// categories 
export const categories = [
  "mental-health",
  "student-life",
  "relationships",
  "social-issues",
  "career",
  "family",
  "love",
  "self-growth",
];

// Category Labels
export const categoryLabels = {
  "mental-health": "Mental Health",
  "student-life": "Student Life",
  "relationships": "Relationships",
  "social-issues": "Social Issues",
  "career": "Career",
  "family": "Family",
  "love": "Love",
  "self-growth": "Self Growth",
};

// Category Colors

export const categoryColors = {
  "mental-health": "bg-indigo-100 text-indigo-700",
  "student-life": "bg-green-100 text-green-700",
  "relationships": "bg-pink-100 text-pink-700",
  "social-issues": "bg-yellow-100 text-yellow-700",
  "career": "bg-blue-100 text-blue-700",
  "family": "bg-purple-100 text-purple-700",
  "love": "bg-red-100 text-red-700",
  "self-growth": "bg-teal-100 text-teal-700",
};

// Category Images
export const categoryImages = {
  "mental-health":
    "https://images.unsplash.com/photo-1516307365426-bea591f05011?w=800&q=80",
  "student-life":
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80", 
  "relationships":
    "https://images.unsplash.com/photo-1516589091380-5d8e87df6999?w=800&q=80",
  "social-issues":
    "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80",
  "career":
    "https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=800&q=80",
  "family":
    "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&q=80",
  "love":
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&q=80",
  "self-growth":
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=80",
};


// Initial Stories Data
export const stories = [
  {
    id: "1",
    title: "Finally Heard",
    excerpt: "I finally opened up about my anxiety and felt understood.",
    content:
      "I've been struggling with anxiety for years, and yesterday I finally opened up to someone about it. They didn't judge me. They just listened. For the first time in so long, I felt understood. To anyone reading this: your feelings are valid, and there are people who care.",
    category: "mental-health",
    likes: 247,
    createdAt: new Date("2025-02-06"),
    readTime: 2,
  },
  {
    id: "2",
    title: "Lost but Trying",
    excerpt: "Failed my first college exam, but I won't give up.",
    content:
      "Failed my first college exam today. Everyone around me seems to have it figured out, but I feel so lost. I came from a small town with big dreams, and now I question if I even belong here. But I won't give up. Tomorrow is a new day.",
    category: "student-life",
    likes: 189,
    createdAt: new Date("2025-02-05"),
    readTime: 2,
  },
  {
    id: "3",
    title: "Silent Goodbye",
    excerpt: "My best friend stopped talking to me without explanation.",
    content:
      "My best friend of 10 years stopped talking to me without any explanation. The silence hurts more than any words could. I keep replaying our last conversation, wondering what I did wrong. Some nights, I still reach for my phone to text them.",
    category: "relationships",
    likes: 312,
    createdAt: new Date("2025-02-04"),
    readTime: 2,
  },
  {
    id: "4",
    title: "Silent Witness",
    excerpt: "I saw bullying today and didn't speak up.",
    content:
      "I witnessed someone being bullied on the train today and didn't speak up. The guilt is eating me alive. I was scared, but that's not an excuse. Next time, I'll be braver. We all should be.",
    category: "social-issues",
    likes: 156,
    createdAt: new Date("2025-02-03"),
    readTime: 1,
  },
  {
    id: "5",
    title: "Finally Accepted",
    excerpt: "After years of rejections, I got a job offer!",
    content:
      "After 3 years of applying to jobs and getting rejected, I finally got an offer today. To anyone still trying: don't give up. Every rejection is just redirection. Your opportunity is coming.",
    category: "career",
    likes: 428,
    createdAt: new Date("2025-02-02"),
    readTime: 1,
  },
  {
    id: "6",
    title: "Family Tensions",
    excerpt: "My parents don't understand my career choices.",
    content:
      "My parents don't understand my career choices, and it creates tension every time we meet. I love them, but I wish they could see that success looks different for everyone. I'm happy, even if it's not the path they envisioned for me.",
    category: "family",
    likes: 201,
    createdAt: new Date("2025-02-01"),
    readTime: 2,
  },
  {
    id: "7",
    title: "Heavy Days",
    excerpt: "Some days the world feels too heavy, and that's okay.",
    content:
      "Some days I wake up and the world feels too heavy. I've learned it's okay to not be okay. I'm taking it one day at a time, one breath at a time. Healing isn't linear, and that's perfectly fine.",
    category: "mental-health",
    likes: 534,
    createdAt: new Date("2025-01-31"),
    readTime: 1,
  },
  {
    id: "8",
    title: "First-Gen Pressure",
    excerpt: "I'm the first in my family to go to university.",
    content:
      "I'm the first in my family to go to university. The pressure is immense, but so is the pride. Every late night studying, every sacrifice—it's all for them. For us. I will make it.",
    category: "student-life",
    likes: 367,
    createdAt: new Date("2025-01-30"),
    readTime: 1,
  },
  {
    id: 9,
    title: "Broken Silence",
    category: "mental-health",
    excerpt: "I never talked about my anxiety before…",
    content: "I never talked about my anxiety before. It was my secret battle. But today, I shared it with a friend, and it felt like a weight lifted off my chest. To anyone struggling: you don't have to carry it alone.",
    likes: 367,
    createdAt: new Date("2026-01-20"),
  },
  {
    id: 10,
    title: "Unsaid Love",
    category: "love",
    excerpt: "I loved someone who never knew…",
    content: "For years, I loved someone who never knew. I kept it to myself, afraid of ruining our friendship. Now, I wonder what could have been. But I'm grateful for the love I felt, even if it was unspoken.",
    likes: 215,
    createdAt: new Date("2026-01-22"),
  },
  {
    id: 11,
    title: "Family Pressure",
    category: "family",
    excerpt: "They wanted me to choose stability over dreams…",
    content: "Fulfilling my family's expectations has always been a struggle. They wanted me to choose stability over dreams, but I chose to follow my passion. It's been a tough road, but I'm proud of where I am today.",
    likes: 189,
    createdAt: new Date("2026-01-25"),
  },
  {
    id: 12,
    title: "Lonely but Strong",
    category: "self-growth",
    excerpt: "Being alone taught me resilience…",
    content: "Fully embracing solitude has been one of the hardest yet most rewarding journeys. Being alone taught me resilience and self-love. I've learned to be my own best friend, and that's a powerful thing.",
    likes: 432,
    createdAt: new Date("2026-01-28"),
  },
];
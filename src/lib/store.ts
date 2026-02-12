import { } from 'react';

// --- Types ---

export interface Post {
  id: string;
  title: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
  canonicalUrl: string;
  openGraphTitle: string;
  openGraphDescription: string;
  openGraphImage: string;
  twitterCard: 'summary' | 'summary_large_image';
  robotsMeta: 'index, follow' | 'noindex, nofollow';
  schemaJson: string;
  content: any; // Tiptap JSON
  featuredImage: string;
  categoryId: string;
  tags: string[];
  status: 'draft' | 'published' | 'scheduled';
  publishDate: string;
  authorId: string;
  readingTime: string;
  createdAt: string;
  updatedAt: string;
}

export interface ThemeSettings {
  bodyFont: string;
  headingFont: string;
  baseFontSize: number;
  headingScale: number;
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
  containerWidth: string;
  paragraphSpacing: string;
  lineHeight: string;
  darkModeEnabled: boolean;
}

export interface Media {
  id: string;
  fileUrl: string;
  fileName: string;
  uploadedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface User {
  id: string;
  email: string;
  role: 'admin' | 'user';
  name: string;
}

// --- Default Data ---

const defaultTheme: ThemeSettings = {
  bodyFont: 'Inter, sans-serif',
  headingFont: 'Inter, sans-serif',
  baseFontSize: 16,
  headingScale: 1.2,
  primaryColor: '#9146ff',
  secondaryColor: '#18181b',
  backgroundColor: '#0e0e10',
  textColor: '#efeff1',
  containerWidth: 'max-w-4xl',
  paragraphSpacing: '1.5rem',
  lineHeight: '1.6',
  darkModeEnabled: true,
};

// --- Storage Helper ---

const STORAGE_KEYS = {
  POSTS: 'cms_posts',
  THEME: 'cms_theme',
  MEDIA: 'cms_media',
  CATEGORIES: 'cms_categories',
  USER: 'cms_user', // Mock auth
};

export const db = {
  // Posts
  getPosts: (): Post[] => {
    const data = localStorage.getItem(STORAGE_KEYS.POSTS);
    return data ? JSON.parse(data) : [];
  },
  savePost: (post: Post) => {
    const posts = db.getPosts();
    const index = posts.findIndex(p => p.id === post.id);
    if (index >= 0) {
      posts[index] = { ...post, updatedAt: new Date().toISOString() };
    } else {
      posts.push({ ...post, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    }
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
  },
  deletePost: (id: string) => {
    const posts = db.getPosts().filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
  },
  getPostBySlug: (slug: string): Post | undefined => {
    return db.getPosts().find(p => p.slug === slug);
  },

  // Theme
  getTheme: (): ThemeSettings => {
    const data = localStorage.getItem(STORAGE_KEYS.THEME);
    return data ? JSON.parse(data) : defaultTheme;
  },
  saveTheme: (settings: ThemeSettings) => {
    localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(settings));
    // Apply CSS variables immediately
    applyTheme(settings);
  },

  // Media
  getMedia: (): Media[] => {
    const data = localStorage.getItem(STORAGE_KEYS.MEDIA);
    return data ? JSON.parse(data) : [];
  },
  saveMedia: (media: Media) => {
    const list = db.getMedia();
    list.unshift(media);
    localStorage.setItem(STORAGE_KEYS.MEDIA, JSON.stringify(list));
  },
  deleteMedia: (id: string) => {
    const list = db.getMedia().filter(m => m.id !== id);
    localStorage.setItem(STORAGE_KEYS.MEDIA, JSON.stringify(list));
  },

  // Auth (Mock)
  login: (email: string, password: string): User | null => {
    // Hardcoded for demo
    if (email === 'admin@example.com' && password === 'password') {
      const user: User = { id: '1', email, role: 'admin', name: 'Admin User' };
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      return user;
    }
    return null;
  },
  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.USER);
  },
  getUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  }
};

// --- Theme Application Helper ---

export function applyTheme(theme: ThemeSettings) {
  const root = document.documentElement;
  root.style.setProperty('--font-body', theme.bodyFont);
  root.style.setProperty('--font-heading', theme.headingFont);
  root.style.setProperty('--base-font-size', `${theme.baseFontSize}px`);
  root.style.setProperty('--color-primary', theme.primaryColor);
  root.style.setProperty('--color-bg', theme.backgroundColor);
  root.style.setProperty('--color-text', theme.textColor);
  root.style.setProperty('--line-height', theme.lineHeight);
  
  if (theme.darkModeEnabled) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

// Initialize Theme on load
if (typeof window !== 'undefined') {
    applyTheme(db.getTheme());
}

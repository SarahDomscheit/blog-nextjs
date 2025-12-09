# Next.js Blog Application

A modern, responsive blog application built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## Features

- ✅ **Server-Side Rendering (SSR)** - Fast page loads with Next.js App Router
- ✅ **Blog Post Listing** - Browse all blog posts on the homepage
- ✅ **Dynamic Routing** - Individual pages for each blog post
- ✅ **Like Functionality** - Interactive like button (Client Component)
- ✅ **Persistent Layout** - Global Navbar and Footer across all pages
- ✅ **Responsive Design** - Mobile-first design with Tailwind CSS
- ✅ **TypeScript** - Type-safe code throughout the application
- ✅ **External API Integration** - Fetches data from JSONPlaceholder API

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS

## 📁 Project Structure

```
blog-nextjs/
├── app/
│   ├── blogPosts/
│   │   ├── [id]/
│   │   │   └── page.tsx          # Blog post detail page
│   │   └── LikeButton.tsx         # Client component for likes
│   ├── components/
│   │   ├── Navbar.tsx             # Global navigation bar
│   │   └── Footer.tsx             # Global footer
│   ├── fetchBlogPosts.tsx         # API fetch functions
│   ├── layout.tsx                 # Root layout with Navbar & Footer
│   ├── page.tsx                   # Homepage (blog list)
│   ├── loading.tsx                # Loading state
│   └── globals.css                # Global styles
├── public/                        # Static assets
├── README.md
├── package.json
└── tsconfig.json
```

## Pages & Routes

### Homepage (`/`)

- Displays a list of all blog posts
- Each post shows title, excerpt, and post ID
- Click on any post to view full details

### Blog Post Detail (`/blogPosts/[id]`)

- Shows full content of a single blog post
- Includes a Like button
- Back navigation to homepage

## Components

### Server Components

- **Homepage** - Fetches and displays all blog posts
- **Blog Post Page** - Fetches and displays individual post
- **Navbar** - Global navigation
- **Footer** - Copyright and links

### Client Components

- **LikeButton** - Interactive like functionality with state management

## User Stories

### 1. Blog Post Listing (Homepage)

> **As a user**, I want to see a list of blog posts so that I can read the latest content.

**Acceptance Criteria:**

- Homepage displays all blog posts
- Each post shows title and preview
- Posts link to detail pages

### 2. Blog Post Detail Page

> **As a user**, I want to view the full content of a blog post so I can read the entire article.

**Acceptance Criteria:**

- Detail page shows full post content
- URL includes post ID (`/blogPosts/[id]`)
- Navigation back to homepage

### 3. Like Button

> **As a user**, I want to like a blog post so I can show my appreciation.

**Acceptance Criteria:**

- Button displays current like count
- Clicking increments the counter
- Visual feedback shows liked state

### 4. Global Layout

> **As a user**, I want a consistent navigation experience across all pages.

**Acceptance Criteria:**

- Navbar on every page
- Footer on every page
- Navigation link to homepage

---

**This is a learning project for understanding Next.js, TypeScript, and Tailwind CSS**

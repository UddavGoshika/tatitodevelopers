# HOW TO CONNECT SUPER ADMIN DASHBOARD TO YOUR ACTUAL WEBSITE
# ============================================================
# Copy-paste this entire file as a prompt to Claude when you
# want to connect the admin dashboard to your real estate site.
# ============================================================


## PROMPT TO GIVE CLAUDE (copy from here):

"""
I have a Super Admin Dashboard (Express.js + MongoDB backend on port 4000)
that manages my real estate website's pages, components, settings, forms,
and media. I need to connect my actual React + Vite + TypeScript + Tailwind
real estate website to this admin backend so that:

1. Pages render dynamically from MongoDB (not hardcoded)
2. Site settings (colors, fonts, logo, contact) load from API
3. Contact forms submit to the admin's submissions API
4. Media URLs come from the admin's media library

My admin API is running at: http://localhost:4000 (dev) or https://admin.mysite.com (prod)

My admin API endpoints:
  GET  /api/pages          → returns all pages with components array
  GET  /api/pages/:id      → returns single page
  GET  /api/settings       → returns site-wide settings (colors, fonts, social)
  GET  /api/forms          → returns form configs
  POST /api/submissions    → submit a form entry
  GET  /api/media          → returns all uploaded media

The page data structure looks like this:
{
  id: "home",
  title: "Home",
  slug: "/",
  components: [
    {
      id: "hero-1",
      type: "HeroSection",
      label: "Hero Banner",
      visible: true,
      order: 0,
      props: {
        heading: "Find Your Dream Property",
        subheading: "Premium Real Estate",
        ctaText: "Explore Properties",
        bgColor: "#1a1a2e",
        bgImage: "/uploads/hero.jpg"
      }
    },
    {
      id: "about-1",
      type: "AboutSection",
      visible: true,
      order: 1,
      props: { heading: "About Us", body: "...", bgColor: "#fff" }
    }
    // ... more components
  ]
}

The component types that exist are:
HeroSection, AboutSection, ProjectsGrid, ProjectTabs, Gallery,
Testimonials, FAQ, ContactSection, StatsSection, Navbar, Footer,
DeveloperTeam, FloatingCTA, Spacer, TextBlock, ImageBlock, CTABanner

The settings data looks like:
{
  siteName: "Real Estate Co.",
  primaryColor: "#1a1a2e",
  secondaryColor: "#e8c97a",
  fontHeading: "Syne",
  fontBody: "DM Sans",
  contactEmail: "info@site.com",
  phone: "+91 99999 99999",
  socialLinks: { facebook: "...", instagram: "...", whatsapp: "..." },
  logo: "/uploads/logo.png"
}

Please do the following to my real estate site:

1. Create a `src/hooks/useSiteData.ts` hook that fetches pages and
   settings from the admin API using React Query or useEffect+fetch.
   Cache the results. Add a loading and error state.

2. Create a `src/components/DynamicPage.tsx` component that:
   - Takes a page ID or slug as prop
   - Fetches that page's component list from the API
   - Maps each component type string to the actual React component
   - Renders them in order, passing props from the JSON
   - Skips components where visible === false

3. Create a `src/registry/ComponentRegistry.ts` that maps:
   "HeroSection" → import Hero from '../components/hero'
   "AboutSection" → import About from '../components/about'
   "ProjectsGrid" → import Projects from '../components/projects'
   etc. for ALL components listed above

4. Update `src/app/App.tsx` routing to:
   - Fetch all visible pages from API on mount
   - Generate routes dynamically from the pages list
   - Use DynamicPage component to render each page

5. Update the Contact form (`contact.tsx`) and
   BookSiteVisitModal (`BookSiteVisitModal.tsx`) to:
   - Fetch form config from GET /api/forms/contact-form
   - Render fields dynamically from the config
   - Submit to POST /api/submissions with { formId, data: {...} }

6. Create a `src/context/SiteSettingsContext.tsx` that:
   - Fetches settings from /api/settings on app load
   - Provides primaryColor, secondaryColor, fontHeading,
     fontBody, siteName, logo, phone, socialLinks to all components
   - Updates CSS variables on the document root when settings load

7. Add `.env` variable `VITE_ADMIN_API_URL=http://localhost:4000`
   and use this in all API fetch calls.

My current file structure is:
[paste your src/ tree here]

My current hero.tsx, about.tsx, contact.tsx components are:
[paste your component code here]

Please implement all 7 steps above and show me the complete code
for each new/modified file.
"""


## WHAT GETS CONNECTED (Summary Table):
# ─────────────────────────────────────────────────────────────
# Admin Feature          →  What changes on your real site
# ─────────────────────────────────────────────────────────────
# Page Manager           →  Pages auto-generate from DB
# Visual Page Builder    →  Component order/visibility/props load live
# Site Settings colors   →  CSS variables update site-wide colors/fonts
# Media Library          →  Images/videos served from admin uploads
# Form Builder           →  Form fields render from DB config
# Form Submissions       →  Submissions saved to admin dashboard inbox
# SEO Manager            →  <title> and <meta> tags update per page
# ─────────────────────────────────────────────────────────────


## ADD THESE TO YOUR REAL SITE'S .env:
# VITE_ADMIN_API_URL=http://localhost:4000
# (in production: VITE_ADMIN_API_URL=https://your-admin-server.com)


## PRODUCTION DEPLOYMENT CHECKLIST:
# ─────────────────────────────────────────────────────────────
# Admin Dashboard:
#   1. Deploy Express server to: Railway / Render / VPS / Hostinger VPS
#   2. Set all .env variables on the server
#   3. Set CORS CLIENT_URL to your live site URL
#   4. Use PM2 to keep server running: pm2 start server/index.js
#
# Your Real Estate Site:
#   5. Set VITE_ADMIN_API_URL=https://your-admin-server.com in .env
#   6. Rebuild: npm run build
#   7. Deploy built /dist folder to Hostinger / Vercel / Netlify
#
# MongoDB Atlas:
#   8. Whitelist your server's IP in Atlas Network Access
#   9. Use strong password, never commit .env to git
# ─────────────────────────────────────────────────────────────

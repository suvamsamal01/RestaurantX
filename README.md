# RestaurantX 🍽️
> A Premium, Glassmorphic Restaurant Landing Page built with **HTML5, Vanilla CSS/Tailwind CSS v4, and JavaScript** compiled using **Vite**.

RestaurantX is a modern, production-ready fine dining portal designed with a mobile-first philosophy, interactive glassmorphic dark/light UI, live-filtering culinary menu, automated custom scroll observers, statistics counter increments, custom glow cursor trailing, customer testimonial carousels, full gallery lightboxes, and a validated booking form interface.

---

## ✨ Premium Features

- **Modern Glassmorphism UI**: Dynamic frosted blur cards, borders, shadows, and gradients.
- **Light/Dark Syncing**: Custom layout colors that respect client local storage settings.
- **Responsive Navigation**: Adaptive header navbar with a mobile hamburger navigation panel drawer.
- **Interactive Culinary Menu**: Live search bar, category filtering tab triggers, price sorting, rating sorting, and range slider inputs.
- **Gourmet Cart Mocking**: "Add to Cart" and "Favorite" SVG triggers tied with sliding toaster alerts.
- **Validated Reservations Desk**: Phone/email checking regex, past-date calendar blocker, and reservation success popup modals.
- **Atmospheric Photo Gallery**: Hover-zoom effects and modal lightboxes (zoom, ESC closure, caption).
- **Stat Count Animation**: Numerical counters animating incrementally from 0 to targets when entering the view.
- **Autoplay Review Carousel**: Smooth transitions, touch swipe triggers, dot and button controls.
- **SEO & Accessibility**: Complete HTML5 semantic markup, descriptive ARIA accessibility labels, robots.txt sitemaps, open graph previews, fast Lighthouse score loadings.
- **Extra Perks**: Interactive glow cursor followers, footer clocks indicating business hours status, floating WhatsApp triggers, sticky shortcuts, and scroll-to-top buttons.

---

## 📁 Folder Structure

```
resaurantX/
├── public/                # Static assets copied directly to build folder
│   ├── assets/
│   │   └── images/        # Culinary dish pictures, avatars, and icons
│   ├── favicon.ico
│   ├── robots.txt         # Search engine crawler instructions
│   └── sitemap.xml        # Sitemap for indexing
├── src/                   # Source files for compilation
│   ├── css/
│   │   └── style.css      # Core stylesheet with Tailwind imports & custom variables
│   └── js/
│   │   └── main.js        # Module handling togglers, carousels, lists, and forms
├── index.html             # Entry HTML page
├── vite.config.js         # Vite bundler configurations
├── package.json           # Node project descriptors & dependencies
├── README.md              # Installation guide & overview
└── LICENSE                # MIT License terms
```

---

## 🛠️ Local Development & Installation

Ensure you have **Node.js** (v18+) installed.

1. **Clone the repository**:
   ```bash
   git clone https://github.com/username/restaurantx.git
   cd restaurantx
   ```

2. **Install project dependencies**:
   ```bash
   npm install
   ```

3. **Start local development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Compile Production Bundle**:
   ```bash
   npm run build
   ```
   This compiles assets, optimizes images, minifies code, and outputs a deployment-ready folder inside `/dist/`.

---

## 🚀 Deployment Guide

### Deployment to Netlify (Recommended)
1. **Drag and Drop**: Run `npm run build` locally and upload the generated `/dist/` folder directly to [Netlify Drop](https://app.netlify.com/drop).
2. **Git Integration**:
   - Push code to a GitHub repository.
   - Link the repo in your Netlify panel.
   - Build Settings:
     - **Build Command**: `npm run build`
     - **Publish Directory**: `dist`
   - Click **Deploy Site**.

### Deployment to GitHub Pages
1. Push your code to GitHub.
2. Go to repository **Settings > Pages**.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. Select or write a Vite deployment action configuration, or compile manually and publish to a `gh-pages` branch.



---

## 👨‍💻 Author

**Suvam Samal**

- 🎓 B.Tech CSE, Centurion University
- 💻 GitHub: https://github.com/suvamsamal01

---

## ⭐ Support

If you like this project, please give it a ⭐ on GitHub!

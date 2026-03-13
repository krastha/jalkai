# Jalkai — Premium Indian Slow-Fashion Website

A fully custom Next.js website for **Jalkai**, a luxury Indian slow-fashion brand. Built with editorial aesthetics, artisan-inspired design, and a beginner-friendly admin dashboard.

---

## 📁 Folder Structure

```
jalkai/
├── pages/
│   ├── _app.js              # App wrapper, global CSS
│   ├── _document.js         # Custom HTML head, font preloads
│   ├── index.js             # Home page
│   ├── collections.js       # Collections grid with filter
│   ├── about.js             # About / Our Story page
│   ├── contact.js           # Contact page
│   ├── 404.js               # Custom 404 page
│   ├── product/
│   │   └── [slug].js        # Individual product detail page
│   └── admin/
│       └── index.js         # Admin dashboard (password protected)
│
├── components/
│   ├── Layout.js            # Page wrapper with Navbar + Footer
│   ├── Navbar.js            # Sticky navigation bar
│   ├── Footer.js            # Site footer
│   └── ProductCard.js       # Reusable product card
│
├── lib/
│   └── products.js          # Product data, helpers, constants
│
├── styles/
│   └── globals.css          # Global styles, animations, scrollbar
│
├── public/
│   └── images/              # Static images (optional)
│
├── tailwind.config.js       # Tailwind theme with brand colors/fonts
├── next.config.js           # Next.js configuration
├── vercel.json              # Vercel deployment config
└── package.json
```

---

## 🚀 Getting Started (Local Development)

### 1. Install dependencies
```bash
cd jalkai
npm install
```

### 2. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Admin panel
Go to [http://localhost:3000/admin](http://localhost:3000/admin)

Default password: `jalkai2024`

> **Important:** Change the password in `pages/admin/index.js` before deploying!
> Find: `const ADMIN_PASSWORD = 'jalkai2024';` and replace with your own.

---

## 🌐 Deploying to Vercel (Recommended — Free)

### Option A: One-click via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from the project folder
cd jalkai
vercel

# Follow the prompts:
# - Link to your Vercel account
# - Project name: jalkai
# - Framework: Next.js (auto-detected)
# - Deploy!
```

Your site will be live at `https://jalkai.vercel.app` (or a custom domain).

### Option B: GitHub + Vercel (auto-deploy on push)

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Vercel auto-detects Next.js — click **Deploy**
5. Every future `git push` will auto-deploy!

### Custom Domain on Vercel
1. Vercel Dashboard → Your Project → Settings → Domains
2. Add `jalkai.in` or your domain
3. Update your domain's DNS records as instructed by Vercel

---

## 🏠 Deploying to Hostinger

### Option A: Hostinger with Node.js hosting

1. Build the project:
```bash
npm run build
```

2. Upload these folders/files to your Hostinger server:
   - `.next/`
   - `public/`
   - `pages/`
   - `components/`
   - `lib/`
   - `styles/`
   - `package.json`
   - `next.config.js`

3. In Hostinger's Node.js manager, set:
   - **Startup file:** `node_modules/.bin/next`
   - **Arguments:** `start`

4. Run `npm install` on the server via SSH

### Option B: Export as static site (simpler for Hostinger shared hosting)

Add to `next.config.js`:
```js
output: 'export'
```

Then run:
```bash
npm run build
```

Upload the `out/` folder to `public_html/` on Hostinger.

> Note: Static export disables some dynamic features. For full functionality, use Vercel.

---

## 🖥️ Admin Dashboard Guide

### Accessing the Admin
- URL: `yoursite.com/admin`
- Default password: `jalkai2024`
- **Change the password before going live!**

### Adding a Product
1. Go to `/admin` and log in
2. Click **"Add Product"**
3. Fill in:
   - **Product Name** (required)
   - **Price** in ₹ (required)
   - **Image URL** — paste a direct image link (required)
   - Short description — shown on product cards
   - Full description — shown on product detail page
   - Fabric details
   - Sustainability note
   - Collection name (e.g. "Roots Collection")
   - Category (Dresses, Sets, Tops, etc.)
4. Click **"Add Product"** — done!

### Editing a Product
1. Find the product in the list
2. Click the **pencil icon** ✏️
3. Make your changes
4. Click **"Save Changes"**

### Deleting a Product
1. Click the **trash icon** 🗑️ on the product
2. Confirm the deletion

### Resetting to Defaults
- Click **"Reset to Default"** to restore the original 6 demo products.

> **Note:** Products are currently stored in browser `localStorage`. For permanent cloud storage across devices, upgrade to Sanity CMS (see below).

---

## 📦 Adding Products via Code (Permanent)

To add products permanently (without needing the admin on every device), edit `lib/products.js`:

```js
export const DEFAULT_PRODUCTS = [
  // ... existing products ...
  {
    id: '7',                           // Unique ID
    name: 'Your Product Name',
    slug: 'your-product-slug',         // URL: /product/your-product-slug
    price: 5500,                       // In ₹, number
    category: 'Dresses',               // Dresses | Sets | Tops | Bottoms
    collection: 'New Collection',
    shortDesc: 'One-line teaser shown on cards.',
    description: `Full story of the garment.\n\nCan span multiple paragraphs.`,
    fabric: 'Fabric details here',
    sustainability: 'How it was made sustainably',
    image: 'https://your-image-url.com/image.jpg',
    gallery: [
      'https://your-image-url.com/image1.jpg',
      'https://your-image-url.com/image2.jpg',
    ],
  },
];
```

---

## 🎨 Customisation Guide

### Brand Colors
Edit `tailwind.config.js` → `theme.extend.colors`:
```js
cream: '#FAF7F2',    // Page background
sand: '#E8DECE',     // Subtle sections
warm-tan: '#C9AD8E', // Accents, borders
soft-brown: '#8B6F47', // Primary brand color
dark-brown: '#4A3728',
charcoal: '#2C2418',  // Text, dark sections
```

### Fonts
Fonts are loaded from Google Fonts in `pages/_document.js`.
Current fonts:
- **Cormorant Garamond** — headings, product names, editorial text
- **Jost** — body text, navigation, labels

### Instagram Links
Edit `lib/products.js`:
```js
export const INSTAGRAM_URL = 'https://www.instagram.com/jalkai.in/';
export const INSTAGRAM_DM = 'https://ig.me/m/jalkai.in';
```

---

## 📸 Using Your Own Images

Replace Unsplash URLs with your own product photos:

1. **Recommended:** Upload to [Cloudinary](https://cloudinary.com) (free tier)
2. Use direct image URLs in the admin panel or `products.js`
3. For best results, use **portrait-ratio images** (3:4 ratio, e.g. 900×1200px)

---

## 🔧 Upgrading to Sanity CMS (Optional)

For permanent product management across devices:

```bash
npm install next-sanity @sanity/image-url
npx sanity init
```

Replace `lib/products.js` data with Sanity queries — full guide at [sanity.io/docs](https://www.sanity.io/docs).

---

## 📱 SEO

Each page has custom `<title>` and `<meta description>` tags.
To customise for each product, edit the `<Head>` sections in:
- `pages/product/[slug].js`
- `pages/collections.js`
- `pages/about.js`

---

## 🛡️ Security Note

The admin panel uses a simple password stored in the client code. For production, consider:
- Moving the password check to an API route
- Using NextAuth.js for proper authentication
- Or protecting `/admin` via Vercel's password protection feature

---

## 📞 Support

For questions about customisation, deployment, or adding features, contact via Instagram: **@jalkai.in**

# Jysk Website - Setup Instructions

## ⚠️ Important: Node.js Required

This project requires Node.js to run. Node.js is currently not installed on your system.

## Installation Steps

### 1. Install Node.js

Choose one of these methods:

#### Option A: Using Homebrew (Recommended for macOS)
```bash
# Install Homebrew if not already installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node
```

#### Option B: Download from Official Website
Visit [nodejs.org](https://nodejs.org/) and download the LTS version for macOS.

### 2. Verify Installation

After installing Node.js, verify it's working:

```bash
node --version
npm --version
```

### 3. Install Project Dependencies

Navigate to the project directory and install dependencies:

```bash
cd ~/jysk-website
npm install
```

This will install all required packages including:
- React 18
- React Router DOM
- TypeScript
- Vite
- Testing libraries

### 4. Start the Development Server

```bash
npm run dev
```

The website will be available at: **http://localhost:5173**

## Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint

# Run tests
npm run test
```

## Project Features

✅ **Forside** - Welcome page with category overview
✅ **5 Kategorier** - Soveværelse, Stue, Køkken, Badeværelse, Kontor
✅ **Produktvisning** - Product cards with images, names, and prices
✅ **Responsivt Design** - Works on mobile, tablet, and desktop
✅ **Jysk Styling** - Blue and white Scandinavian design
✅ **React Router** - Client-side navigation without page reloads
✅ **Error Handling** - Image fallbacks and 404 page
✅ **TypeScript** - Full type safety

## Browser Support

The website works in all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Troubleshooting

### Port Already in Use
If port 5173 is already in use, Vite will automatically try the next available port.

### Dependencies Installation Fails
Try clearing npm cache:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
Make sure you're using Node.js version 16 or higher:
```bash
node --version
```

## Next Steps

1. Install Node.js using one of the methods above
2. Run `npm install` in the jysk-website directory
3. Run `npm run dev` to start the development server
4. Open http://localhost:5173 in your browser
5. Explore the website and test all features!

## Project Structure

```
jysk-website/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Header.tsx
│   │   ├── Navigation.tsx
│   │   ├── ProductCard.tsx
│   │   └── ProductGrid.tsx
│   ├── pages/          # Page components
│   │   ├── HomePage.tsx
│   │   ├── CategoryPage.tsx
│   │   └── NotFoundPage.tsx
│   ├── data/           # Mock data
│   │   ├── categories.ts
│   │   └── products.ts
│   ├── types/          # TypeScript interfaces
│   │   └── index.ts
│   ├── styles/         # Global styles
│   │   └── index.css
│   ├── App.tsx         # Root component
│   └── main.tsx        # Entry point
├── index.html          # HTML template
├── package.json        # Dependencies
├── tsconfig.json       # TypeScript config
└── vite.config.ts      # Vite config
```

## Support

If you encounter any issues, please check:
1. Node.js is installed and in your PATH
2. You're in the correct directory (~/jysk-website)
3. Dependencies are installed (node_modules folder exists)
4. No other process is using port 5173

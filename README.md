# Logosum - Premium Streaming Platform

A modern, responsive streaming platform built with React, TypeScript, and TailwindCSS. This application features a pixel-perfect implementation of the provided Figma design, showcasing a TV linking flow and a movie streaming home page.

![Logosum Logo](./public/logo.svg)

## 🎯 Project Overview

Logosum is a streaming platform that allows users to:
- Link their TV devices using QR codes or manual codes
- Browse a curated collection of movies and shows
- View featured content with detailed information
- Experience a premium, Netflix-like user interface

## 🚀 Features

### Link TV Flow
- **QR Code Scanning**: Visual QR code generation for quick TV linking
- **Manual Code Entry**: 14-digit code system for alternative linking
- **Real-time Status Updates**: Loading, success, and error states
- **Responsive Design**: Works seamlessly across all device sizes

### Home Page
- **Featured Banner**: Large hero section showcasing featured content
- **Movie Grid**: Responsive grid layout for browsing content
- **Interactive Cards**: Hover effects with play and info actions
- **Navigation**: Clean header with category navigation
- **Search Functionality**: Quick access to search feature

## 🛠️ Tech Stack

- **Framework**: React 18.2.0
- **Language**: TypeScript 5.3.3
- **Styling**: TailwindCSS 3.3.6
- **Build Tool**: Vite 5.0.8
- **Routing**: React Router DOM 6.20.0
- **Testing**: Vitest 1.0.4 + Testing Library
- **Code Quality**: ESLint + TypeScript strict mode

## 📁 Project Structure

```
logosum-app/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Logo.tsx        # Brand logo component
│   │   ├── Header.tsx      # Navigation header
│   │   ├── QRCode.tsx      # QR code generator
│   │   ├── FeaturedBanner.tsx  # Hero banner
│   │   ├── MovieCard.tsx   # Movie card component
│   │   ├── MovieRow.tsx    # Movie grid layout
│   │   └── __tests__/      # Component tests
│   ├── pages/              # Page components
│   │   ├── Home.tsx        # Main home page
│   │   └── LinkTV.tsx      # TV linking page
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts        # Shared types
│   ├── utils/              # Utility functions
│   │   ├── api.ts          # Mock API calls
│   │   └── __tests__/      # Utility tests
│   ├── test/               # Test configuration
│   │   └── setup.ts        # Test setup file
│   ├── App.tsx             # Main application component
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── tailwind.config.js     # TailwindCSS configuration
├── vite.config.ts         # Vite configuration
├── vitest.config.ts       # Vitest configuration
└── README.md              # This file
```

## 🎨 Design Implementation

### Visual Fidelity
The application achieves **pixel-perfect accuracy** with the Figma design through:
- Exact color matching using custom Tailwind theme
- Precise spacing and typography scales
- Accurate component dimensions and proportions
- Faithful recreation of all UI states (initial, loading, success, error)

### Responsive Design
- Mobile-first approach with breakpoints at: 640px, 768px, 1024px, 1280px
- Flexible grid layouts that adapt to screen size
- Touch-friendly interactions on mobile devices
- Optimized images with lazy loading

## 🧪 Testing

### Test Coverage
The application includes comprehensive unit tests covering:

#### Component Tests
- ✅ Logo rendering and size variations
- ✅ MovieCard display and interactions
- ✅ Header navigation functionality
- ✅ All UI states and transitions

#### Utility Tests
- ✅ API authentication (positive and negative scenarios)
- ✅ Data fetching and error handling
- ✅ TV linking flow validation
- ✅ Code generation and verification

### Running Tests

```bash
# Run all tests
npm test

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

### Test Results
All tests follow best practices:
- **Positive scenarios**: Valid inputs and expected behavior
- **Negative scenarios**: Invalid inputs and error handling
- **Edge cases**: Empty values, boundary conditions
- **Integration**: Component interaction and data flow

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ (recommended)
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/logosum-app.git
cd logosum-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The application will open at `http://localhost:5000`

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm test             # Run tests
npm run test:ui      # Run tests with UI
npm run test:coverage # Generate coverage report
```

## 🔧 Configuration

### Environment Variables
No environment variables required for this demo. All data is mocked locally.

### Build Configuration
- **Target**: ES2020
- **Module**: ESNext
- **Output**: Optimized production bundle
- **Code Splitting**: Automatic by Vite

## 📡 Mock API

The application uses local mock APIs for demonstration:

### Authentication
```typescript
// Valid credentials for testing
Email: test@logosum.tv
Password: password123
```

### TV Linking
```typescript
// Valid TV code for testing
Code: QER-87T-OOI-87Q-PO
```

### Movies Data
Mock data includes 6 movies with complete metadata:
- Titles, descriptions, ratings
- Genre classifications
- Poster and banner images
- Release dates and durations

## 🎯 Code Quality

### Best Practices
- ✅ **TypeScript Strict Mode**: Full type safety
- ✅ **Component Composition**: Reusable, single-responsibility components
- ✅ **DRY Principle**: No code duplication
- ✅ **Semantic HTML**: Accessible markup
- ✅ **CSS Architecture**: Utility-first with Tailwind
- ✅ **Performance**: Lazy loading, code splitting, optimized builds

### Naming Conventions
- **Components**: PascalCase (e.g., `MovieCard.tsx`)
- **Utilities**: camelCase (e.g., `api.ts`)
- **Types**: PascalCase interfaces (e.g., `Movie`)
- **CSS Classes**: kebab-case utility classes
- **Files**: Descriptive, purpose-driven names

### Git Commit Standards
Commits follow conventional commit format:
- `feat:` New features
- `fix:` Bug fixes
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test additions or modifications
- `chore:` Build process or auxiliary tool changes

## 🔒 Security Considerations

- No sensitive data stored in code
- API keys and secrets use environment variables (when needed)
- Input validation on all user inputs
- XSS protection through React's built-in escaping
- HTTPS recommended for production deployment

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Deployment Options
The application can be deployed to:
- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop `dist` folder
- **GitHub Pages**: Via `gh-pages` package
- **AWS S3**: Static website hosting
- **Docker**: Containerized deployment

### Performance Optimization
- Code splitting by route
- Image optimization and lazy loading
- Tree shaking for smaller bundles
- Minification and compression
- CDN integration for static assets

## 📊 Performance Metrics

Target performance benchmarks:
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **Total Bundle Size**: < 300KB (gzipped)

## 🐛 Known Issues & Limitations

1. **Mock Data**: Uses local mock data instead of real API
2. **Authentication**: Simplified auth for demo purposes
3. **Video Playback**: Not implemented (out of scope)
4. **Search**: UI only, no actual search functionality

## 🔮 Future Enhancements

- [ ] Real backend API integration
- [ ] User authentication with JWT
- [ ] Video player implementation
- [ ] Advanced search and filtering
- [ ] Watchlist and favorites
- [ ] User profiles and preferences
- [ ] Multi-language support
- [ ] Progressive Web App (PWA) features

## 📝 License

This project is created as an assessment for Bakkaz Information and Technology.

## 🤝 Contributing

This is an assessment project. Contributions are not currently accepted.

## 📧 Contact

For questions about this assessment, please contact:
- **Developer**: Eugene
- **Email**: [EMAIL_ADDRESS]
- **GitHub**: www.github.com/onlyeugene

## 🙏 Acknowledgments

- Design inspiration from modern streaming platforms
- Figma design provided by Bakkaz Information and Technology
- Movie data sourced from TMDB (The Movie Database)
- Icons from Heroicons

---

**Built with ❤️ using React, TypeScript, and TailwindCSS**
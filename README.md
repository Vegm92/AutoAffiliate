# AutoAffiliate Review Site

A modern React 18 + TypeScript application for generating AI-powered affiliate product reviews using Anthropic AI.

## Features

- ⚡ **Built with Vite** - Fast development and building
- 🎨 **Tailwind CSS** - Modern, utility-first styling
- 🤖 **Anthropic AI Integration** - AI-generated product reviews
- 🔍 **SEO Optimized** - React Helmet for meta tags and SEO
- 📱 **Responsive Design** - Mobile-first approach
- 🎯 **TypeScript** - Full type safety
- 🚀 **React Router** - Client-side routing

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **AI**: Anthropic AI SDK
- **Routing**: React Router v6
- **SEO**: React Helmet Async
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm, yarn, or pnpm
- Anthropic API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd automated-affiliate
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Anthropic API key:
   ```
   VITE_ANTHROPIC_API_KEY=your_anthropic_api_key_here
   ```

4. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   
   The application will be available at `http://localhost:3000`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── layout/         # Layout components (Header, Footer)
├── pages/              # Page components
│   ├── HomePage.tsx    # Landing page
│   ├── ReviewsPage.tsx # Product reviews listing
│   └── AboutPage.tsx   # About page
├── lib/                # Utility libraries
│   └── anthropic.ts    # Anthropic AI integration
├── App.tsx             # Main app component
├── main.tsx            # App entry point
└── index.css           # Global styles
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## AI Integration

The application uses Anthropic's Claude AI to generate product reviews. Key features:

- **Single Product Reviews**: Detailed analysis of individual products
- **Comparative Reviews**: Side-by-side comparison of multiple products
- **Data-Driven**: Reviews based on product specifications and features
- **Unbiased**: AI-generated content free from human bias

### API Functions

- `generateProductReview()` - Generate detailed review for a single product
- `generateComparativeReview()` - Create comparison between multiple products

## SEO Optimization

- React Helmet Async for dynamic meta tags
- Proper HTML semantic structure
- Open Graph meta tags
- Twitter Card meta tags
- Structured data ready for implementation

## Deployment

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment.

### Deployment Options

- **Vercel**: Connect your GitHub repo for automatic deployments
- **Netlify**: Drag and drop the `dist/` folder or connect Git
- **AWS S3**: Upload the `dist/` folder to an S3 bucket
- **Traditional hosting**: Upload to any web server

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_ANTHROPIC_API_KEY` | Your Anthropic API key | Yes |
| `VITE_APP_TITLE` | Application title | No |
| `VITE_APP_DESCRIPTION` | Application description | No |

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please open an issue in the GitHub repository or contact the development team.
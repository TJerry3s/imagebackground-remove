# Image Background Remover

A modern web application for removing image backgrounds using AI-powered third-party APIs.

## Features

- 🎨 **Automatic Background Removal** - Remove backgrounds from any image instantly
- 📤 **Drag & Drop Upload** - Easy file upload with drag and drop support
- 🖼️ **Image Preview** - Preview your images before and after processing
- 📥 **One-Click Download** - Download processed images with a single click
- 🔒 **Secure API Integration** - API keys stored securely on the server
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **APIs**: remove.bg, Clipdrop
- **Icons**: Lucide React

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

4. Add your API keys to `.env.local`:
```env
REMOVE_BG_API_KEY=your_remove_bg_api_key_here
CLIPDROP_API_KEY=your_clipdrop_api_key_here
```

### Getting API Keys

- **remove.bg**: Get your free API key at [https://www.remove.bg/api](https://www.remove.bg/api)
- **Clipdrop**: Get your free API key at [https://clipdrop.co/apis](https://clipdrop.co/apis)

## Usage

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## How to Use

1. **Upload an Image**
   - Drag and drop an image onto the upload area, or
   - Click to browse and select a file

2. **Process**
   - Click the "Remove Background" button
   - Wait for the AI to process your image (usually 3-5 seconds)

3. **Download**
   - Preview the result
   - Click "Download Image" to save your processed image
   - Compare with the original using "Show Comparison"

## Supported Formats

- JPEG (.jpg, .jpeg)
- PNG (.png)
- WebP (.webp)

Maximum file size: 10MB

## Project Structure

```
src/
├── app/                      # Next.js app directory
│   ├── api/                  # API routes
│   │   └── remove-background/
│   │       └── route.ts      # Background removal endpoint
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home page
│   └── globals.css           # Global styles
├── components/               # React components
│   ├── FileUploader/         # File upload component
│   ├── ProcessingStatus/     # Processing status component
│   ├── ResultDisplay/        # Result display component
│   ├── ErrorMessage/         # Error message component
│   ├── Header/               # Header component
│   └── Footer/               # Footer component
├── lib/                      # Utility libraries
│   ├── api/                  # API clients
│   │   ├── removebg.ts       # remove.bg client
│   │   ├── clipdrop.ts       # Clipdrop client
│   │   └── types.ts          # API types
│   └── validation/           # Validation utilities
│       └── fileValidation.ts # File validation
├── types/                    # TypeScript types
│   └── index.ts              # Type definitions
└── config/                   # Configuration
    └── constants.ts          # App constants
```

## License

MIT License - see LICENSE file for details.

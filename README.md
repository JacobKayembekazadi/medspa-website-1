# Home of Paradise Spa Website

A beautiful, modern spa website built with React, Vite, and Tailwind CSS. Features responsive design, dark mode support, and conversion-optimized layout.

## Features

- 🌸 Elegant spa-themed design with rose and stone color palette
- 📱 Fully responsive layout
- 🌙 Dark mode support
- ⚡ Fast loading with Vite
- 🎨 Beautiful animations and hover effects
- 💼 Business-focused with clear CTAs
- ♿ Accessible design with semantic HTML
- 🔍 SEO optimized

## Services Featured

- Pregnancy Massage
- Lymphatic Drainage
- Medical Massage
- Sultan Massage
- Anti-Cellulite Treatment
- Sports Massage
- Couples Massage
- Honey Massage
- Hot Stone Massage

Plus various finishing touches like peeling treatments and Turkish bath.

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository or download the files
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global styles and Tailwind imports
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── tailwind.config.js   # Tailwind CSS configuration
├── vite.config.js       # Vite configuration
└── postcss.config.js    # PostCSS configuration
```

## Customization

### Colors
The color scheme uses rose and stone palettes. You can modify these in `tailwind.config.js`.

### Content
All content is directly in the `App.jsx` file. Update the following arrays to modify services:
- `treatments` - Main massage services
- `afterMassagePackages` - Add-on services

### Contact Information
Update the contact details in the `ContactSection` component.

## Technologies Used

- **React** - Frontend framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **ESLint** - Code linting

## Browser Support

Modern browsers including:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for Home of Paradise Spa. All rights reserved.

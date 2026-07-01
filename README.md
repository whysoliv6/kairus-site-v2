# Jax Orion - Portfolio Website

A modern, responsive portfolio website for a web designer and developer. Built with HTML5, CSS3, and vanilla JavaScript.

## Features

- ✨ Modern, clean design with smooth animations
- 📱 Fully responsive for all devices
- 🎯 Interactive components (modals, accordions, smooth scrolling)
- 🚀 Fast performance with optimized assets
- ♿ Accessible markup and semantic HTML
- 🎨 Custom design tokens and CSS variables
- 📊 Showcase sections for services, projects, and testimonials

## Sections

1. **Hero** - Introduction with call-to-action and project showcase
2. **Services** - Service offerings with descriptions
3. **Projects** - Featured portfolio projects
4. **Testimonials** - Client reviews and feedback
5. **Process** - Step-by-step workflow
6. **Pricing** - Service pricing tiers
7. **Toolkit** - Technologies and tools used
8. **FAQ** - Frequently asked questions
9. **Newsletter** - Email subscription
10. **Footer** - Contact information and links

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies required!

### Installation

1. Clone the repository:
```bash
git clone https://github.com/whysoliv6/kairus-site-v2.git
cd kairus-site-v2
```

2. Open `index.html` in your browser or use a local server:
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if you have http-server installed)
http-server
```

3. Visit `http://localhost:8000` in your browser

## Project Structure

```
kairus-site-v2/
├── index.html           # Main HTML file
├── styles/
│   └── main.css        # All styles (responsive design)
├── js/
│   └── script.js       # Interactive functionality
├── README.md           # This file
└── .gitignore          # Git ignore rules
```

## Features Explained

### Smooth Scrolling Navigation
- Click navigation links to smoothly scroll to sections
- Active link indicator based on scroll position

### Interactive Modals
- "Get Started" buttons open a booking form modal
- Close by clicking outside or pressing Escape

### FAQ Accordion
- Click to expand/collapse answers
- Only one question open at a time

### Responsive Design
- Mobile-first approach
- Breakpoints at 810px and 480px
- Optimized images and fonts

### Animations
- Fade-in animations on scroll
- Hover effects on cards and buttons
- Smooth transitions throughout

### Form Handling
- Newsletter subscription
- Project inquiry form
- Toast notifications for feedback

## Design System

### Colors
- Background: `rgb(235, 236, 237)` (#ebeced)
- Text: `rgb(0, 0, 0)` (#000)
- Secondary Text: `rgb(112, 112, 112)`
- Accent Green: `rgb(6, 179, 0)`
- Button Gradient: Linear gradient from `rgb(50, 50, 50)` to `rgb(20, 20, 20)`

### Typography
- Primary Font: Geist (Google Fonts)
- Fallback: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif
- Font Sizes: Responsive using clamp()

### Spacing
- Desktop gap: 100px
- Mobile gap: 50px
- Consistent padding and margins

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: All modern versions

## Performance

- Lazy loading for images
- CSS animations using GPU acceleration
- Minimal JavaScript for core functionality
- Optimized images from Framer CDN

## Customization

### Change Colors
Edit the CSS variables in `styles/main.css`:
```css
:root {
  --color-bg: rgb(235, 236, 237);
  --color-white: rgb(255, 255, 255);
  /* ... other colors */
}
```

### Add New Sections
1. Add HTML to `index.html`
2. Add CSS styles to `styles/main.css`
3. Add interactivity to `js/script.js` if needed

### Modify Content
Update text, images, and links directly in `index.html`

## API Integration

### Form Submissions
Currently, form submissions are logged to console. To send emails:

1. Use a service like Formspree, EmailJS, or Netlify Forms
2. Update the form action or JavaScript handlers

Example with Formspree:
```html
<form action="https://formspree.io/f/YOUR_ID" method="POST">
```

## Deployment

### Static Hosting (Recommended)
- **Netlify**: Connect GitHub repo, automatic deploys
- **Vercel**: Similar to Netlify with built-in analytics
- **GitHub Pages**: Free hosting for static sites
- **AWS S3**: Scalable cloud storage

### Steps:
1. Push code to GitHub
2. Connect repository to hosting platform
3. Configure build settings (if needed - none required for this project)
4. Deploy!

## License

This project is open source and available under the MIT License.

## Contact

For inquiries about this template or portfolio services:
- Email: hello@jaxorion.com
- Website: www.jaxorion.com

## Credits

- Design inspired by modern portfolio best practices
- Icons from Material Design
- Images from Framer CDN
- Fonts from Google Fonts

---

Made with ❤️ by Jax Orion

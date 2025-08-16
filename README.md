# Modern Front-End Developer Portfolio

A professional, modern portfolio website built with pure HTML5, CSS3, and Vanilla JavaScript. This single-page application showcases modern web development techniques while maintaining excellent performance and accessibility standards.

## 🚀 Features

### Core Functionality

- **Responsive Design**: Fully responsive layout using CSS Grid and Flexbox
- **Dark/Light Theme**: Toggle between dark and light modes with smooth transitions
- **Smooth Animations**: CSS keyframes and Intersection Observer API for scroll-triggered animations
- **Performance Optimized**: Hardware-accelerated animations, lazy loading, and efficient vanilla JavaScript
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation, and screen reader support

### Sections

1. **Hero Section**: Compelling introduction with animated elements
2. **About Section**: Background, skills grid, and development philosophy
3. **Projects Section**: Showcase of 4-6 projects with hover effects and animations
4. **Contact Section**: Functional contact form with validation

### Technical Highlights

- **CSS Custom Properties**: Theme management with CSS variables
- **Intersection Observer**: Performance-optimized scroll animations
- **LocalStorage**: Theme preference persistence
- **Progressive Enhancement**: Works without JavaScript
- **Service Worker**: Offline functionality and caching

## 🛠️ Technology Stack

- **HTML5**: Semantic markup with proper accessibility
- **CSS3**: Grid, Flexbox, Custom Properties, Animations
- **Vanilla JavaScript (ES6+)**: No frameworks or libraries
- **Service Worker**: Offline functionality and caching

## 📁 Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Complete CSS with BEM methodology
├── js/
│   └── main.js         # Vanilla JavaScript functionality
├── sw.js              # Service Worker for caching
├── assets/            # Images and other assets
└── README.md          # This file
```

## 🎨 Design Features

### Color Scheme

- **Light Theme**: Clean whites and blues with subtle shadows
- **Dark Theme**: Deep blues and grays with proper contrast
- **Accent Colors**: Orange accent for highlights and CTAs

### Typography

- **Primary Font**: Inter (Google Fonts) - Modern, readable sans-serif
- **Monospace Font**: JetBrains Mono - For code snippets and technical content
- **Responsive Typography**: Scales appropriately across devices

### Animations

- **Fade-in Effects**: Smooth entrance animations for sections
- **Hover Interactions**: Subtle transforms and color changes
- **Scroll Animations**: Intersection Observer for performance
- **Theme Transitions**: Smooth color transitions between themes

## 🚀 Getting Started

### Prerequisites

- A modern web browser
- A local web server (for development)

### Installation

1. **Clone or download** the project files
2. **Navigate** to the project directory
3. **Start a local server** (recommended for development):

   ```bash
   # Using Python 3
   python -m http.server 8000

   # Using Node.js (if you have http-server installed)
   npx http-server

   # Using PHP
   php -S localhost:8000
   ```

4. **Open** `http://localhost:8000` in your browser

### Customization

#### Personal Information

Edit `index.html` to update:

- Name and title in the hero section
- About section content
- Project details and links
- Contact information

#### Styling

Modify `css/styles.css` to customize:

- Color scheme in CSS custom properties
- Typography and spacing
- Animation timings and effects
- Layout and responsive breakpoints

#### Functionality

Update `js/main.js` to modify:

- Theme management behavior
- Animation triggers and timing
- Form validation rules
- Navigation highlighting

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints at:

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

## ♿ Accessibility Features

- **Semantic HTML**: Proper heading hierarchy and landmarks
- **ARIA Labels**: Screen reader support for interactive elements
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Management**: Visible focus indicators
- **Color Contrast**: WCAG AA compliant color ratios
- **Reduced Motion**: Respects user's motion preferences

## 🔧 Performance Optimizations

- **CSS Animations**: Hardware-accelerated transforms and opacity
- **Intersection Observer**: Efficient scroll-based animations
- **Service Worker**: Caching for offline functionality
- **Optimized Images**: Proper alt tags and lazy loading
- **Minimal HTTP Requests**: Single CSS and JS file
- **Font Loading**: Preconnect and display swap for Google Fonts

## 🌐 Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **CSS Grid**: Supported in all modern browsers
- **Intersection Observer**: Supported in all modern browsers
- **CSS Custom Properties**: Supported in all modern browsers
- **Service Workers**: Supported in all modern browsers

## 📝 Customization Guide

### Adding New Projects

1. **Duplicate** an existing project card in `index.html`
2. **Update** the content:
   ```html
   <article class="project-card" data-aos="fade-up" data-aos-delay="500">
   	<div class="project-card__image">
   		<!-- Add your project image or placeholder -->
   	</div>
   	<div class="project-card__content">
   		<h3 class="project-card__title">Your Project Title</h3>
   		<p class="project-card__description">Project description...</p>
   		<div class="project-card__tech">
   			<span class="tech-tag">Technology</span>
   		</div>
   		<div class="project-card__actions">
   			<a href="#" class="btn btn--small btn--primary">Live Demo</a>
   			<a href="#" class="btn btn--small btn--secondary">GitHub</a>
   		</div>
   	</div>
   </article>
   ```

### Modifying Colors

Update the CSS custom properties in `css/styles.css`:

```css
:root {
	--color-primary: #your-primary-color;
	--color-accent: #your-accent-color;
	/* ... other colors */
}
```

### Adding New Sections

1. **Add** the HTML structure in `index.html`
2. **Style** the section in `css/styles.css`
3. **Add** navigation link if needed
4. **Include** animations using `data-aos` attributes

## 🐛 Troubleshooting

### Common Issues

1. **Animations not working**: Check if JavaScript is enabled
2. **Theme not persisting**: Ensure localStorage is available
3. **Mobile menu not working**: Check for JavaScript errors
4. **Form not submitting**: Verify form validation and network connectivity

### Debug Mode

Open browser developer tools and check:

- **Console**: For JavaScript errors
- **Network**: For failed resource loading
- **Application**: For localStorage and service worker status

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help customizing the portfolio, please open an issue on GitHub.

---

**Built with ❤️ using HTML, CSS, and Vanilla JavaScript**

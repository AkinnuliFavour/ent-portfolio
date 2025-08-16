// ===== THEME MANAGEMENT =====
class ThemeManager {
	constructor() {
		this.themeToggle = document.querySelector(".theme-toggle");
		this.currentTheme =
			localStorage.getItem("theme") || this.getPreferredTheme();
		this.init();
	}

	getPreferredTheme() {
		return window.matchMedia("(prefers-color-scheme: dark)").matches
			? "dark"
			: "light";
	}

	init() {
		this.setTheme(this.currentTheme);
		this.bindEvents();
	}

	setTheme(theme) {
		document.documentElement.setAttribute("data-theme", theme);
		localStorage.setItem("theme", theme);
		this.currentTheme = theme;
	}

	toggleTheme() {
		const newTheme = this.currentTheme === "light" ? "dark" : "light";
		this.setTheme(newTheme);
	}

	bindEvents() {
		if (this.themeToggle) {
			this.themeToggle.addEventListener("click", () => this.toggleTheme());
		}

		// Listen for system theme changes
		window
			.matchMedia("(prefers-color-scheme: dark)")
			.addEventListener("change", (e) => {
				if (!localStorage.getItem("theme")) {
					this.setTheme(e.matches ? "dark" : "light");
				}
			});
	}
}

// ===== SMOOTH SCROLLING =====
class SmoothScroller {
	constructor() {
		this.navLinks = document.querySelectorAll('a[href^="#"]');
		this.init();
	}

	init() {
		this.bindEvents();
	}

	bindEvents() {
		this.navLinks.forEach((link) => {
			link.addEventListener("click", (e) => {
				e.preventDefault();
				const targetId = link.getAttribute("href");
				const targetElement = document.querySelector(targetId);

				if (targetElement) {
					const headerHeight = document.querySelector(".nav").offsetHeight;
					const targetPosition = targetElement.offsetTop - headerHeight;

					window.scrollTo({
						top: targetPosition,
						behavior: "smooth",
					});

					// Close mobile menu if open
					const mobileMenu = document.querySelector(".nav__menu");
					const hamburger = document.querySelector(".nav__hamburger");
					if (
						mobileMenu &&
						mobileMenu.classList.contains("nav__menu--active")
					) {
						mobileMenu.classList.remove("nav__menu--active");
						hamburger.classList.remove("nav__hamburger--active");
					}
				}
			});
		});
	}
}

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
class AnimationObserver {
	constructor() {
		this.animatedElements = document.querySelectorAll("[data-aos]");
		this.projectCards = document.querySelectorAll(".project-card");
		this.init();
	}

	init() {
		this.setupIntersectionObserver();
		this.setupProjectCardsObserver();
	}

	setupIntersectionObserver() {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const element = entry.target;
						const animationType = element.getAttribute("data-aos");
						const delay = element.getAttribute("data-aos-delay") || 0;

						setTimeout(() => {
							element.style.animation = `${animationType} 0.8s ease-out forwards`;
							element.style.opacity = "1";
							element.style.transform = "translateY(0)";
						}, delay);

						observer.unobserve(element);
					}
				});
			},
			{
				threshold: 0.1,
				rootMargin: "0px 0px -50px 0px",
			}
		);

		this.animatedElements.forEach((element) => {
			observer.observe(element);
		});
	}

	setupProjectCardsObserver() {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry, index) => {
					if (entry.isIntersecting) {
						const card = entry.target;
						setTimeout(() => {
							card.classList.add("project-card--visible");
						}, index * 100); // Staggered animation
						observer.unobserve(card);
					}
				});
			},
			{
				threshold: 0.1,
				rootMargin: "0px 0px -50px 0px",
			}
		);

		this.projectCards.forEach((card) => {
			observer.observe(card);
		});
	}
}

// ===== MOBILE NAVIGATION =====
class MobileNavigation {
	constructor() {
		this.hamburger = document.querySelector(".nav__hamburger");
		this.mobileMenu = document.querySelector(".nav__menu");
		this.init();
	}

	init() {
		this.bindEvents();
	}

	bindEvents() {
		if (this.hamburger) {
			this.hamburger.addEventListener("click", () => this.toggleMenu());
		}

		// Close menu when clicking outside
		document.addEventListener("click", (e) => {
			if (
				!e.target.closest(".nav") &&
				this.mobileMenu.classList.contains("nav__menu--active")
			) {
				this.closeMenu();
			}
		});

		// Close menu on escape key
		document.addEventListener("keydown", (e) => {
			if (
				e.key === "Escape" &&
				this.mobileMenu.classList.contains("nav__menu--active")
			) {
				this.closeMenu();
			}
		});
	}

	toggleMenu() {
		this.mobileMenu.classList.toggle("nav__menu--active");
		this.hamburger.classList.toggle("nav__hamburger--active");
	}

	closeMenu() {
		this.mobileMenu.classList.remove("nav__menu--active");
		this.hamburger.classList.remove("nav__hamburger--active");
	}
}

// ===== CONTACT FORM =====
class ContactForm {
	constructor() {
		this.form = document.getElementById("contactForm");
		this.submitBtn = document.getElementById("submitBtn");
		this.formStatus = document.getElementById("formStatus");
		this.init();
	}

	init() {
		this.bindEvents();
	}

	bindEvents() {
		if (this.form) {
			this.form.addEventListener("submit", (e) => this.handleSubmit(e));

			// Real-time validation
			const inputs = this.form.querySelectorAll("input, textarea");
			inputs.forEach((input) => {
				input.addEventListener("blur", () => this.validateField(input));
				input.addEventListener("input", () => this.clearFieldError(input));
			});
		}
	}

	validateField(field) {
		const value = field.value.trim();
		const errorElement = document.getElementById(`${field.id}-error`);

		if (!errorElement) return;

		let isValid = true;
		let errorMessage = "";

		// Required field validation
		if (field.hasAttribute("required") && !value) {
			isValid = false;
			errorMessage = "This field is required";
		}

		// Email validation
		if (field.type === "email" && value) {
			const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
			if (!emailRegex.test(value)) {
				isValid = false;
				errorMessage = "Please enter a valid email address";
			}
		}

		// Update error display
		if (!isValid) {
			errorElement.textContent = errorMessage;
			field.setAttribute("aria-invalid", "true");
		} else {
			this.clearFieldError(field);
		}

		return isValid;
	}

	clearFieldError(field) {
		const errorElement = document.getElementById(`${field.id}-error`);
		if (errorElement) {
			errorElement.textContent = "";
		}
		field.removeAttribute("aria-invalid");
	}

	validateForm() {
		const fields = this.form.querySelectorAll(
			"input[required], textarea[required]"
		);
		let isValid = true;

		fields.forEach((field) => {
			if (!this.validateField(field)) {
				isValid = false;
			}
		});

		return isValid;
	}

	async handleSubmit(e) {
		e.preventDefault();

		if (!this.validateForm()) {
			this.showStatus("Please fix the errors above.", "error");
			return;
		}

		this.setLoading(true);

		try {
			// Simulate form submission (replace with actual endpoint)
			await this.simulateSubmission();
			this.showStatus(
				"Thank you! Your message has been sent successfully.",
				"success"
			);
			this.form.reset();
		} catch (error) {
			this.showStatus(
				"Sorry, there was an error sending your message. Please try again.",
				"error"
			);
		} finally {
			this.setLoading(false);
		}
	}

	simulateSubmission() {
		return new Promise((resolve) => {
			setTimeout(resolve, 2000);
		});
	}

	setLoading(loading) {
		if (loading) {
			this.submitBtn.classList.add("btn--loading");
			this.submitBtn.disabled = true;
		} else {
			this.submitBtn.classList.remove("btn--loading");
			this.submitBtn.disabled = false;
		}
	}

	showStatus(message, type) {
		if (this.formStatus) {
			this.formStatus.textContent = message;
			this.formStatus.className = `form-status form-status--${type}`;
			this.formStatus.setAttribute("role", "status");
			this.formStatus.setAttribute("aria-live", "polite");
		}
	}
}

// ===== NAVIGATION HIGHLIGHTING =====
class NavigationHighlighter {
	constructor() {
		this.sections = document.querySelectorAll("section[id]");
		this.navLinks = document.querySelectorAll(".nav__link");
		this.init();
	}

	init() {
		this.bindEvents();
	}

	bindEvents() {
		window.addEventListener("scroll", () => this.highlightCurrentSection());
	}

	highlightCurrentSection() {
		const scrollPosition = window.scrollY + 100;

		this.sections.forEach((section) => {
			const sectionTop = section.offsetTop;
			const sectionHeight = section.offsetHeight;
			const sectionId = section.getAttribute("id");
			const navLink = document.querySelector(
				`.nav__link[href="#${sectionId}"]`
			);

			if (
				scrollPosition >= sectionTop &&
				scrollPosition < sectionTop + sectionHeight
			) {
				this.navLinks.forEach((link) =>
					link.classList.remove("nav__link--active")
				);
				if (navLink) {
					navLink.classList.add("nav__link--active");
				}
			}
		});
	}
}

// ===== PERFORMANCE OPTIMIZATIONS =====
class PerformanceOptimizer {
	constructor() {
		this.init();
	}

	init() {
		this.setupLazyLoading();
		this.optimizeAnimations();
	}

	setupLazyLoading() {
		// Add loading="lazy" to images if not already present
		const images = document.querySelectorAll("img:not([loading])");
		images.forEach((img) => {
			img.setAttribute("loading", "lazy");
		});
	}

	optimizeAnimations() {
		// Add will-change property to elements that will animate
		const animatedElements = document.querySelectorAll(
			".project-card, .skill-category"
		);
		animatedElements.forEach((element) => {
			element.style.willChange = "transform, opacity";
		});
	}
}

// ===== UTILITY FUNCTIONS =====
class Utils {
	static debounce(func, wait) {
		let timeout;
		return function executedFunction(...args) {
			const later = () => {
				clearTimeout(timeout);
				func(...args);
			};
			clearTimeout(timeout);
			timeout = setTimeout(later, wait);
		};
	}

	static throttle(func, limit) {
		let inThrottle;
		return function () {
			const args = arguments;
			const context = this;
			if (!inThrottle) {
				func.apply(context, args);
				inThrottle = true;
				setTimeout(() => (inThrottle = false), limit);
			}
		};
	}
}

// ===== MAIN APPLICATION =====
class PortfolioApp {
	constructor() {
		this.components = {};
		this.init();
	}

	init() {
		// Initialize all components
		this.components.themeManager = new ThemeManager();
		this.components.smoothScroller = new SmoothScroller();
		this.components.animationObserver = new AnimationObserver();
		this.components.mobileNavigation = new MobileNavigation();
		this.components.contactForm = new ContactForm();
		this.components.navigationHighlighter = new NavigationHighlighter();
		this.components.performanceOptimizer = new PerformanceOptimizer();

		// Add global event listeners
		this.setupGlobalEvents();

		console.log("Portfolio initialized successfully!");
	}

	setupGlobalEvents() {
		// Handle window resize with debouncing
		const handleResize = Utils.debounce(() => {
			// Recalculate any layout-dependent values
			this.components.navigationHighlighter.highlightCurrentSection();
		}, 250);

		window.addEventListener("resize", handleResize);

		// Handle scroll with throttling for performance
		const handleScroll = Utils.throttle(() => {
			this.components.navigationHighlighter.highlightCurrentSection();
		}, 16); // ~60fps

		window.addEventListener("scroll", handleScroll);

		// Handle page visibility changes
		document.addEventListener("visibilitychange", () => {
			if (document.hidden) {
				// Page is hidden, pause any animations if needed
			} else {
				// Page is visible again
				this.components.navigationHighlighter.highlightCurrentSection();
			}
		});
	}
}

// ===== INITIALIZATION =====
document.addEventListener("DOMContentLoaded", () => {
	// Check if the page is fully loaded
	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", () => {
			new PortfolioApp();
		});
	} else {
		new PortfolioApp();
	}
});

// ===== SERVICE WORKER REGISTRATION (OPTIONAL) =====
if ("serviceWorker" in navigator) {
	window.addEventListener("load", () => {
		navigator.serviceWorker
			.register("/sw.js")
			.then((registration) => {
				console.log("SW registered: ", registration);
			})
			.catch((registrationError) => {
				console.log("SW registration failed: ", registrationError);
			});
	});
}

// ===== CALCULATOR FUNCTIONALITY =====
class Calculator {
	constructor() {
		this.previousOperandElement = document.getElementById("previous-operand");
		this.currentOperandElement = document.getElementById("current-operand");
		this.clear();
	}

	clear() {
		this.currentOperand = "0";
		this.previousOperand = "";
		this.operation = undefined;
	}

	delete() {
		if (this.currentOperand === "0") return;
		this.currentOperand = this.currentOperand.toString().slice(0, -1);
		if (this.currentOperand === "") this.currentOperand = "0";
	}

	appendNumber(number) {
		if (number === "." && this.currentOperand.includes(".")) return;
		if (this.currentOperand === "0" && number !== ".") {
			this.currentOperand = number.toString();
		} else {
			this.currentOperand = this.currentOperand.toString() + number.toString();
		}
	}

	chooseOperation(operation) {
		if (this.currentOperand === "0") return;
		if (this.previousOperand !== "") {
			this.compute();
		}
		this.operation = operation;
		this.previousOperand = this.currentOperand;
		this.currentOperand = "0";
	}

	compute() {
		let computation;
		const prev = parseFloat(this.previousOperand);
		const current = parseFloat(this.currentOperand);
		if (isNaN(prev) || isNaN(current)) return;

		switch (this.operation) {
			case "+":
				computation = prev + current;
				break;
			case "-":
				computation = prev - current;
				break;
			case "×":
				computation = prev * current;
				break;
			case "÷":
				if (current === 0) {
					alert("Cannot divide by zero!");
					return;
				}
				computation = prev / current;
				break;
			default:
				return;
		}

		this.currentOperand = computation;
		this.operation = undefined;
		this.previousOperand = "";
	}

	getDisplayNumber(number) {
		const stringNumber = number.toString();
		const integerDigits = parseFloat(stringNumber.split(".")[0]);
		const decimalDigits = stringNumber.split(".")[1];
		let integerDisplay;

		if (isNaN(integerDigits)) {
			integerDisplay = "";
		} else {
			integerDisplay = integerDigits.toLocaleString("en", {
				maximumFractionDigits: 0,
			});
		}

		if (decimalDigits != null) {
			return `${integerDisplay}.${decimalDigits}`;
		} else {
			return integerDisplay;
		}
	}

	updateDisplay() {
		this.currentOperandElement.innerText = this.getDisplayNumber(
			this.currentOperand
		);
		if (this.operation != null) {
			this.previousOperandElement.innerText = `${this.getDisplayNumber(
				this.previousOperand
			)} ${this.operation}`;
		} else {
			this.previousOperandElement.innerText = "";
		}
	}
}

// ===== CALCULATOR MODAL MANAGEMENT =====
function showCalculator() {
	const modal = document.getElementById("calculator-modal");
	modal.classList.add("calculator-modal--visible");
	modal.setAttribute("aria-hidden", "false");
	document.body.style.overflow = "hidden";

	// Focus management
	const closeButton = modal.querySelector(".calculator-modal__close");
	setTimeout(() => closeButton.focus(), 100);
}

function hideCalculator() {
	const modal = document.getElementById("calculator-modal");
	modal.classList.remove("calculator-modal--visible");
	modal.setAttribute("aria-hidden", "true");
	document.body.style.overflow = "";

	// Reset calculator
	if (calculator) {
		calculator.clear();
		calculator.updateDisplay();
	}
}

// ===== GLOBAL CALCULATOR INSTANCE =====
let calculator;

// Initialize calculator when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
	calculator = new Calculator();

	// Add keyboard support for calculator
	document.addEventListener("keydown", (e) => {
		const modal = document.getElementById("calculator-modal");
		if (!modal.classList.contains("calculator-modal--visible")) return;

		switch (e.key) {
			case "Escape":
				hideCalculator();
				break;
			case "Enter":
			case "=":
				e.preventDefault();
				calculator.compute();
				calculator.updateDisplay();
				break;
			case "Backspace":
				e.preventDefault();
				calculator.delete();
				calculator.updateDisplay();
				break;
			case "Delete":
				e.preventDefault();
				calculator.clear();
				calculator.updateDisplay();
				break;
			case "+":
			case "-":
			case "*":
			case "/":
				e.preventDefault();
				const operation = e.key === "*" ? "×" : e.key === "/" ? "÷" : e.key;
				calculator.chooseOperation(operation);
				calculator.updateDisplay();
				break;
			case "0":
			case "1":
			case "2":
			case "3":
			case "4":
			case "5":
			case "6":
			case "7":
			case "8":
			case "9":
			case ".":
				e.preventDefault();
				calculator.appendNumber(e.key);
				calculator.updateDisplay();
				break;
		}
	});
});

// ===== GRADE CALCULATOR FUNCTIONALITY =====
function calculateGrade() {
	const percentageInput = document.getElementById("percentage-score");
	const percentage = parseFloat(percentageInput.value);
	const errorElement = document.getElementById("percentage-error");
	const resultElement = document.getElementById("grade-result");

	// Clear previous error
	errorElement.textContent = "";
	percentageInput.removeAttribute("aria-invalid");

	// Validation
	if (!percentageInput.value.trim()) {
		errorElement.textContent = "Please enter a percentage score";
		percentageInput.setAttribute("aria-invalid", "true");
		return;
	}

	if (isNaN(percentage)) {
		errorElement.textContent = "Please enter a valid number";
		percentageInput.setAttribute("aria-invalid", "true");
		return;
	}

	if (percentage < 0 || percentage > 100) {
		errorElement.textContent = "Percentage must be between 0 and 100";
		percentageInput.setAttribute("aria-invalid", "true");
		return;
	}

	// Calculate grade
	let grade, range, description;

	if (percentage >= 90) {
		grade = "A";
		range = "90-100%";
		description = "Excellent performance! Outstanding achievement.";
	} else if (percentage >= 80) {
		grade = "B";
		range = "80-89%";
		description = "Good performance! Above average achievement.";
	} else if (percentage >= 70) {
		grade = "C";
		range = "70-79%";
		description = "Average performance. Meets basic requirements.";
	} else if (percentage >= 60) {
		grade = "D";
		range = "60-69%";
		description = "Below average performance. Needs improvement.";
	} else if (percentage >= 50) {
		grade = "E";
		range = "50-59%";
		description = "Poor performance. Significant improvement needed.";
	} else {
		grade = "F";
		range = "0-49%";
		description = "Fail. Does not meet minimum requirements.";
	}

	// Update display
	document.getElementById("grade-letter").textContent = grade;
	document.getElementById("grade-percentage").textContent = range;
	document.getElementById("grade-description").textContent = description;

	// Update grade color
	const gradeElement = document.getElementById("grade-letter");
	gradeElement.className = `grade-calculator__grade grade-calculator__grade--${grade.toLowerCase()}`;

	// Show result with animation
	resultElement.style.display = "block";
	resultElement.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// ===== GRADE CALCULATOR MODAL MANAGEMENT =====
function showGradeCalculator() {
	const modal = document.getElementById("grade-calculator-modal");
	modal.classList.add("grade-calculator-modal--visible");
	modal.setAttribute("aria-hidden", "false");
	document.body.style.overflow = "hidden";

	// Focus management
	const input = modal.querySelector("#percentage-score");
	setTimeout(() => input.focus(), 100);
}

function hideGradeCalculator() {
	const modal = document.getElementById("grade-calculator-modal");
	modal.classList.remove("grade-calculator-modal--visible");
	modal.setAttribute("aria-hidden", "true");
	document.body.style.overflow = "";

	// Reset form
	const form = modal.querySelector(".grade-calculator__form");
	const result = document.getElementById("grade-result");
	const input = document.getElementById("percentage-score");
	const error = document.getElementById("percentage-error");

	form.reset();
	result.style.display = "none";
	error.textContent = "";
	input.removeAttribute("aria-invalid");
}

// Add keyboard support for grade calculator
document.addEventListener("keydown", (e) => {
	const modal = document.getElementById("grade-calculator-modal");
	if (!modal.classList.contains("grade-calculator-modal--visible")) return;

	switch (e.key) {
		case "Escape":
			hideGradeCalculator();
			break;
		case "Enter":
			e.preventDefault();
			calculateGrade();
			break;
	}
});

// ===== BLOG FUNCTIONALITY =====
// Blog posts data
const blogPosts = {
	"css-future-2025": {
		title: "The Future of CSS: What's Coming in 2025",
		date: "March 15, 2025",
		category: "Web Development",
		tags: ["CSS", "Web Development", "Frontend"],
		content: `
			<h2>Introduction</h2>
			<p>CSS continues to evolve at an impressive pace, bringing new features that make web development more powerful and efficient. In this post, we'll explore the most exciting CSS features coming in 2025 and how they'll change the way we build websites.</p>
			
			<h2>Container Queries</h2>
			<p>Container queries are one of the most anticipated CSS features. Unlike media queries that respond to viewport size, container queries allow elements to respond to their container's size. This opens up new possibilities for component-based design.</p>
			
			<pre><code>.card {
  container-type: inline-size;
}

@container (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 1fr 2fr;
  }
}</code></pre>
			
			<h2>Cascade Layers</h2>
			<p>Cascade layers provide a way to control the specificity and cascade order of CSS rules. This is particularly useful for large projects where you need to manage styles from different sources.</p>
			
			<pre><code>@layer base, components, utilities;

@layer base {
  h1 { font-size: 2rem; }
}

@layer components {
  .btn { padding: 0.5rem 1rem; }
}</code></pre>
			
			<h2>Subgrid</h2>
			<p>Subgrid allows grid items to participate in their parent's grid layout. This feature will make complex layouts much easier to achieve.</p>
			
			<h2>Conclusion</h2>
			<p>These new CSS features represent a significant step forward in web development. They provide more powerful tools for creating responsive, maintainable, and performant websites. As these features become more widely supported, they'll become essential tools in every frontend developer's toolkit.</p>
			
			<blockquote>
				"The future of CSS is not just about new properties, but about new ways of thinking about layout and design."
			</blockquote>
		`,
	},
	"modern-javascript-es2024": {
		title: "Mastering Modern JavaScript: ES2024 Features",
		date: "March 10, 2025",
		category: "JavaScript",
		tags: ["JavaScript", "ES2024", "Modern JS"],
		content: `
			<h2>Introduction</h2>
			<p>JavaScript continues to evolve with each new ECMAScript release. ES2024 brings several exciting features that will improve code quality, developer experience, and application performance.</p>
			
			<h2>Array Grouping</h2>
			<p>The new <code>Array.prototype.groupBy()</code> method allows you to group array elements by a key function, making data manipulation much cleaner.</p>
			
			<pre><code>const users = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 30 },
  { name: 'Charlie', age: 25 }
];

const grouped = users.groupBy(user => user.age);
// Result: { 25: [...], 30: [...] }</code></pre>
			
			<h2>Promise.withResolvers</h2>
			<p>This new method creates a promise with external resolve and reject functions, useful for scenarios where you need to control promise resolution from outside.</p>
			
			<pre><code>const { promise, resolve, reject } = Promise.withResolvers();

// Use resolve and reject as needed
setTimeout(() => resolve('Success!'), 1000);</code></pre>
			
			<h2>Pipeline Operator</h2>
			<p>The pipeline operator (<code>|></code>) allows for cleaner function composition and data transformation chains.</p>
			
			<pre><code>const result = data
  |> filter(x => x > 0)
  |> map(x => x * 2)
  |> reduce((a, b) => a + b, 0);</code></pre>
			
			<h2>Conclusion</h2>
			<p>ES2024 features focus on improving developer experience and code readability. These additions make JavaScript more expressive and powerful while maintaining backward compatibility.</p>
		`,
	},
	"web-performance-guide": {
		title: "Optimizing Web Performance: A Complete Guide",
		date: "March 5, 2025",
		category: "Performance",
		tags: ["Performance", "Optimization", "Web Development"],
		content: `
			<h2>Why Performance Matters</h2>
			<p>Web performance directly impacts user experience, conversion rates, and SEO rankings. A fast website is not just a nice-to-have—it's essential for success in today's competitive digital landscape.</p>
			
			<h2>Core Web Vitals</h2>
			<p>Google's Core Web Vitals are key metrics that measure user experience:</p>
			<ul>
				<li><strong>Largest Contentful Paint (LCP):</strong> Measures loading performance</li>
				<li><strong>First Input Delay (FID):</strong> Measures interactivity</li>
				<li><strong>Cumulative Layout Shift (CLS):</strong> Measures visual stability</li>
			</ul>
			
			<h2>Optimization Techniques</h2>
			<h3>Code Splitting</h3>
			<p>Split your JavaScript bundles to load only what's needed for each page:</p>
			
			<pre><code>// Dynamic import for code splitting
const LazyComponent = React.lazy(() => import('./LazyComponent'));</code></pre>
			
			<h3>Image Optimization</h3>
			<p>Use modern image formats and responsive images:</p>
			
			<pre><code>&lt;picture&gt;
  &lt;source srcset="image.webp" type="image/webp"&gt;
  &lt;img src="image.jpg" alt="Description"&gt;
&lt;/picture&gt;</code></pre>
			
			<h2>Conclusion</h2>
			<p>Performance optimization is an ongoing process. Regular monitoring and testing ensure your website remains fast and provides an excellent user experience.</p>
		`,
	},
	"accessible-web-applications": {
		title: "Building Accessible Web Applications",
		date: "February 28, 2025",
		category: "Accessibility",
		tags: ["Accessibility", "A11y", "Web Development"],
		content: `
			<h2>The Importance of Accessibility</h2>
			<p>Accessibility is not just about compliance—it's about creating inclusive experiences for all users. Approximately 15% of the world's population lives with some form of disability, making accessibility a crucial aspect of web development.</p>
			
			<h2>Semantic HTML</h2>
			<p>Using semantic HTML elements provides structure and meaning to your content:</p>
			
			<pre><code>&lt;nav role="navigation" aria-label="Main navigation"&gt;
  &lt;ul&gt;
    &lt;li&gt;&lt;a href="#home"&gt;Home&lt;/a&gt;&lt;/li&gt;
    &lt;li&gt;&lt;a href="#about"&gt;About&lt;/a&gt;&lt;/li&gt;
  &lt;/ul&gt;
&lt;/nav&gt;</code></pre>
			
			<h2>ARIA Labels and Roles</h2>
			<p>ARIA (Accessible Rich Internet Applications) provides additional information to assistive technologies:</p>
			
			<pre><code>&lt;button 
  aria-label="Close modal"
  aria-expanded="false"
  aria-controls="modal-content"&gt;
  ×
&lt;/button&gt;</code></pre>
			
			<h2>Keyboard Navigation</h2>
			<p>Ensure all interactive elements are keyboard accessible:</p>
			
			<pre><code>// Handle keyboard events
element.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    handleClick();
  }
});</code></pre>
			
			<h2>Color and Contrast</h2>
			<p>Maintain sufficient color contrast ratios (minimum 4.5:1 for normal text) and don't rely solely on color to convey information.</p>
			
			<h2>Conclusion</h2>
			<p>Building accessible web applications benefits everyone. It improves SEO, expands your audience, and creates better user experiences for all users.</p>
		`,
	},
};

// ===== BLOG MODAL MANAGEMENT =====
function showBlogPost(postId) {
	const modal = document.getElementById("blog-modal");
	const post = blogPosts[postId];

	if (!post) {
		console.error("Blog post not found:", postId);
		return;
	}

	// Update modal content
	document.getElementById("blog-post-title").textContent = post.title;
	document.getElementById("blog-post-date").textContent = post.date;
	document.getElementById("blog-post-category").textContent = post.category;
	document.getElementById("blog-post-body").innerHTML = post.content;

	// Update tags
	const tagsContainer = document.querySelector(".blog-post__tags");
	tagsContainer.innerHTML = post.tags
		.map((tag) => `<span class="blog-post__tag">${tag}</span>`)
		.join("");

	// Show modal
	modal.classList.add("blog-modal--visible");
	modal.setAttribute("aria-hidden", "false");
	document.body.style.overflow = "hidden";

	// Scroll to top of modal content
	const content = modal.querySelector(".blog-modal__content");
	content.scrollTop = 0;
}

function hideBlogPost() {
	const modal = document.getElementById("blog-modal");
	modal.classList.remove("blog-modal--visible");
	modal.setAttribute("aria-hidden", "true");
	document.body.style.overflow = "";
}

function shareBlogPost() {
	const title = document.getElementById("blog-post-title").textContent;
	const url = window.location.href;

	if (navigator.share) {
		navigator.share({
			title: title,
			url: url,
		});
	} else {
		// Fallback: copy to clipboard
		navigator.clipboard.writeText(url).then(() => {
			alert("Link copied to clipboard!");
		});
	}
}

// Add keyboard support for blog modal
document.addEventListener("keydown", (e) => {
	const modal = document.getElementById("blog-modal");
	if (!modal.classList.contains("blog-modal--visible")) return;

	if (e.key === "Escape") {
		hideBlogPost();
	}
});

// ===== BLOG CARD ANIMATIONS =====
class BlogAnimationObserver {
	constructor() {
		this.blogCards = document.querySelectorAll(".blog-card");
		this.init();
	}

	init() {
		this.setupBlogCardsObserver();
	}

	setupBlogCardsObserver() {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry, index) => {
					if (entry.isIntersecting) {
						const card = entry.target;
						setTimeout(() => {
							card.classList.add("blog-card--visible");
						}, index * 100); // Staggered animation
						observer.unobserve(card);
					}
				});
			},
			{
				threshold: 0.1,
				rootMargin: "0px 0px -50px 0px",
			}
		);

		this.blogCards.forEach((card) => {
			observer.observe(card);
		});
	}
}

// Initialize blog animations when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
	new BlogAnimationObserver();
});

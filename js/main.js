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

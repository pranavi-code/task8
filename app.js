// TechBlog JavaScript - Complete Blog Application

// Blog posts data
const blogPosts = [
    {
        "id": 1,
        "title": "Getting Started with Bootstrap 5",
        "excerpt": "Learn the fundamentals of Bootstrap 5 and how to create responsive web layouts quickly and efficiently with the latest features and components.",
        "author": "Sarah Johnson",
        "date": "March 15, 2024",
        "imageId": "1",
        "category": "Frontend",
        "readTime": "5 min read",
        "content": "Bootstrap 5 represents a major evolution in the world's most popular CSS framework. With the removal of jQuery dependency and introduction of new utility classes, it offers developers unprecedented flexibility and performance.\n\nIn this comprehensive guide, we'll explore everything you need to know to get started with Bootstrap 5. From installation to advanced customization, you'll learn how to leverage this powerful framework to build modern, responsive websites.\n\nWe'll cover the new CSS Grid integration, improved form controls, and enhanced utility API that makes styling faster than ever. Whether you're a beginner or experienced developer, this guide will help you master Bootstrap 5's core concepts and best practices.\n\nThe framework's new approach to responsive design and component architecture makes it easier than ever to create beautiful, functional websites that work across all devices and screen sizes."
    },
    {
        "id": 2,
        "title": "Modern JavaScript ES6+ Features",
        "excerpt": "Explore the latest JavaScript features including arrow functions, destructuring, modules, and async/await patterns that every developer should know.",
        "author": "Mike Chen",
        "date": "March 12, 2024",
        "imageId": "2",
        "category": "JavaScript",
        "readTime": "8 min read",
        "content": "JavaScript has evolved dramatically with ES6 and beyond, introducing features that have revolutionized how we write code. Arrow functions provide cleaner syntax, destructuring simplifies data extraction, and modules enable better code organization.\n\nAsync/await has transformed asynchronous programming, making it more readable and maintainable. Template literals enhance string manipulation, while classes bring object-oriented programming concepts to JavaScript.\n\nThe spread operator and rest parameters offer elegant solutions for working with arrays and function arguments. Promise chains can now be simplified with async/await, reducing callback hell and improving error handling.\n\nUnderstanding these modern features is crucial for any JavaScript developer looking to write efficient, maintainable code that follows current best practices and industry standards."
    },
    {
        "id": 3,
        "title": "CSS Grid vs Flexbox: When to Use What",
        "excerpt": "Understanding the differences between CSS Grid and Flexbox and choosing the right layout method for your specific project requirements.",
        "author": "Emily Davis",
        "date": "March 10, 2024",
        "imageId": "3",
        "category": "CSS",
        "readTime": "6 min read",
        "content": "CSS Grid and Flexbox are powerful layout systems that complement each other beautifully. Grid excels at two-dimensional layouts, providing precise control over both rows and columns simultaneously. It's perfect for overall page structure, card layouts, and complex grid systems.\n\nFlexbox, on the other hand, is designed for one-dimensional layouts, offering excellent control over distribution and alignment along a single axis. Use Flexbox for navigation bars, button groups, and centering content.\n\nGrid works best when you need to position items in specific grid areas, while Flexbox shines when you want items to grow, shrink, or distribute space automatically.\n\nUnderstanding when to use each tool will dramatically improve your CSS architecture and make your layouts more maintainable and responsive to different screen sizes and content changes."
    },
    {
        "id": 4,
        "title": "Building APIs with Node.js and Express",
        "excerpt": "A comprehensive guide to creating RESTful APIs using Node.js, Express, and modern development practices for scalable backend applications.",
        "author": "Alex Rodriguez",
        "date": "March 8, 2024",
        "imageId": "4",
        "category": "Backend",
        "readTime": "10 min read",
        "content": "Building robust APIs is fundamental to modern web development, and Node.js with Express provides an excellent foundation. This guide covers everything from setting up your development environment to deploying production-ready APIs.\n\nWe'll explore RESTful design principles, middleware implementation, error handling strategies, and database integration. Authentication and authorization are crucial aspects we'll cover in detail, including JWT tokens and OAuth integration.\n\nPerformance optimization techniques such as caching, rate limiting, and database query optimization will ensure your APIs can handle production loads.\n\nTesting strategies using Jest and Supertest will help maintain code quality. By the end, you'll have the knowledge to build scalable, secure APIs that can power modern applications."
    },
    {
        "id": 5,
        "title": "React Hooks: A Complete Guide",
        "excerpt": "Master React Hooks including useState, useEffect, useContext, and custom hooks to build modern, functional React applications.",
        "author": "Lisa Park",
        "date": "March 5, 2024",
        "imageId": "5",
        "category": "React",
        "readTime": "12 min read",
        "content": "React Hooks have fundamentally changed how we write React applications, enabling functional components to manage state and side effects. useState provides local state management, while useEffect handles side effects like API calls and subscriptions.\n\nuseContext simplifies state sharing across components, eliminating prop drilling. Custom hooks enable logic reuse and cleaner component architecture.\n\nuseReducer offers more complex state management patterns, while useMemo and useCallback optimize performance by preventing unnecessary re-renders.\n\nUnderstanding the rules of hooks and their dependencies is crucial for avoiding bugs and performance issues. We'll explore practical examples, common patterns, and best practices that will help you write cleaner, more maintainable React code."
    },
    {
        "id": 6,
        "title": "Web Performance Optimization Tips",
        "excerpt": "Practical techniques to improve your website's loading speed and overall performance for better user experience and search rankings.",
        "author": "David Kim",
        "date": "March 1, 2024",
        "imageId": "6",
        "category": "Performance",
        "readTime": "7 min read",
        "content": "Website performance directly impacts user experience, conversion rates, and search engine rankings. This comprehensive guide covers practical optimization techniques that deliver measurable results.\n\nImage optimization through modern formats like WebP and proper sizing can reduce load times significantly. Code splitting and lazy loading ensure users only download what they need.\n\nMinimizing and compressing CSS and JavaScript reduces file sizes, while CDNs improve global delivery speeds. Critical rendering path optimization ensures above-the-fold content loads quickly.\n\nBrowser caching strategies reduce repeat visit load times, and service workers enable offline functionality. We'll also cover Core Web Vitals and how to optimize for Google's performance metrics that affect search rankings."
    }
];

// Team members data
const teamMembers = [
    {
        "name": "Sarah Johnson",
        "role": "Frontend Developer & Writer",
        "bio": "Passionate about modern web technologies and creating beautiful user experiences.",
        "image": "7"
    },
    {
        "name": "Mike Chen",
        "role": "JavaScript Expert",
        "bio": "Specializes in modern JavaScript frameworks and backend development.",
        "image": "8"
    },
    {
        "name": "Emily Davis",
        "role": "CSS & Design Specialist",
        "bio": "Expert in responsive design and modern CSS techniques.",
        "image": "9"
    }
];

// Application state
let currentSection = 'home';
let currentArticle = null;
let searchTerm = '';

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Initializing TechBlog...');
    
    // Small delay to ensure all elements are rendered
    setTimeout(() => {
        initializeApp();
    }, 100);
});

function initializeApp() {
    console.log('Starting app initialization...');
    
    // Initialize all components
    initNavigation();
    initSmoothScrolling();
    initScrollIndicator();
    renderBlogPosts();
    renderTeamMembers();
    initSearch();
    initForms();
    initSocialSharing();
    initScrollEffects();
    
    // Show home section by default
    showSection('home');
    
    console.log('TechBlog initialized successfully!');
}

// Navigation system
function initNavigation() {
    console.log('Initializing navigation...');
    
    // Use event delegation for better reliability
    document.body.addEventListener('click', function(e) {
        // Handle navigation links
        const navLink = e.target.closest('[data-section]');
        if (navLink) {
            e.preventDefault();
            const section = navLink.getAttribute('data-section');
            console.log('Navigation clicked:', section);
            showSection(section);
            updateActiveNavLink(navLink);
            
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    toggle: false
                });
                bsCollapse.hide();
            }
            return;
        }
        
        // Handle category links
        const categoryLink = e.target.closest('[data-category]');
        if (categoryLink) {
            e.preventDefault();
            const category = categoryLink.getAttribute('data-category');
            console.log('Category clicked:', category);
            showSection('home');
            setTimeout(() => filterByCategory(category), 300);
            return;
        }
        
        // Handle Read More buttons
        const readMoreBtn = e.target.closest('.read-more-btn');
        if (readMoreBtn) {
            e.preventDefault();
            const articleId = parseInt(readMoreBtn.getAttribute('data-article-id'));
            console.log('Read More clicked:', articleId);
            showArticle(articleId);
            return;
        }
        
        // Handle Back to Blog button
        if (e.target.closest('#back-to-blog')) {
            e.preventDefault();
            console.log('Back to Blog clicked');
            showSection('home');
            return;
        }
    });
    
    console.log('Navigation initialized');
}

function showSection(sectionName) {
    console.log('Showing section:', sectionName);
    
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(`${sectionName}-section`);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Scroll to top of new section
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
    } else {
        console.error('Section not found:', sectionName);
    }
    
    // Update current section
    currentSection = sectionName;
    
    // Show/hide back to blog button
    const backToBlogBtn = document.getElementById('back-to-blog');
    if (backToBlogBtn) {
        if (sectionName === 'article') {
            backToBlogBtn.style.display = 'block';
        } else {
            backToBlogBtn.style.display = 'none';
        }
    }
    
    // Update page title
    updatePageTitle(sectionName);
}

function updateActiveNavLink(clickedLink) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    
    // Find the nav-link class element
    const targetLink = clickedLink.classList.contains('nav-link') ? clickedLink : clickedLink.closest('.nav-link');
    if (targetLink) {
        targetLink.classList.add('active');
    }
}

function updatePageTitle(section) {
    const titles = {
        'home': 'TechBlog - Modern Web Development',
        'about': 'About - TechBlog',
        'contact': 'Contact - TechBlog',
        'article': currentArticle ? `${currentArticle.title} - TechBlog` : 'Article - TechBlog'
    };
    document.title = titles[section] || 'TechBlog';
}

// Blog posts rendering
function renderBlogPosts(posts = blogPosts) {
    console.log('Rendering blog posts...');
    const blogPostsGrid = document.getElementById('blog-posts-grid');
    
    if (!blogPostsGrid) {
        console.error('Blog posts grid not found');
        return;
    }
    
    blogPostsGrid.innerHTML = '';
    
    posts.forEach((post, index) => {
        const postElement = createBlogPostCard(post);
        blogPostsGrid.appendChild(postElement);
        
        // Add staggered animation
        setTimeout(() => {
            postElement.style.opacity = '0';
            postElement.style.transform = 'translateY(30px)';
            postElement.style.transition = 'all 0.5s ease';
            postElement.offsetHeight; // Trigger reflow
            postElement.style.opacity = '1';
            postElement.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    console.log(`Rendered ${posts.length} blog posts`);
}

function createBlogPostCard(post) {
    const div = document.createElement('div');
    div.className = 'col-lg-4 col-md-6';
    
    div.innerHTML = `
        <div class="card h-100 blog-card shadow-sm">
            <img src="https://picsum.photos/400/250?random=${post.imageId}" class="card-img-top" alt="${post.title}" loading="lazy">
            <div class="card-body d-flex flex-column">
                <div class="d-flex align-items-center mb-2">
                    <span class="badge bg-primary me-2">${post.category}</span>
                    <small class="text-muted">${post.readTime}</small>
                </div>
                <h5 class="card-title fw-bold">${post.title}</h5>
                <p class="card-text flex-grow-1">${post.excerpt}</p>
                <div class="mt-auto">
                    <small class="text-muted d-block mb-3">
                        <i class="bi bi-person-circle"></i> ${post.author} • ${post.date}
                    </small>
                    <button class="btn btn-primary read-more-btn" data-article-id="${post.id}">Read More</button>
                </div>
            </div>
        </div>
    `;
    
    return div;
}

// Article display
function showArticle(articleId) {
    console.log('Showing article:', articleId);
    const article = blogPosts.find(post => post.id === articleId);
    if (!article) {
        console.error('Article not found:', articleId);
        return;
    }
    
    currentArticle = article;
    renderArticle(article);
    showSection('article');
    
    // Render related articles
    setTimeout(() => {
        renderRelatedArticles(article);
    }, 300);
}

function renderArticle(article) {
    const articleContent = document.getElementById('article-content');
    if (!articleContent) {
        console.error('Article content container not found');
        return;
    }
    
    const contentParagraphs = article.content.split('\n\n').map(p => `<p>${p}</p>`).join('');
    
    articleContent.innerHTML = `
        <div class="article-header">
            <img src="https://picsum.photos/800/400?random=${article.imageId}" class="article-image" alt="${article.title}" loading="lazy">
            <div class="article-meta">
                <span class="badge bg-primary fs-6">${article.category}</span>
                <span class="text-muted">${article.readTime}</span>
                <span class="text-muted">${article.date}</span>
            </div>
            <h1 class="display-4 fw-bold mb-4">${article.title}</h1>
            <div class="d-flex align-items-center justify-content-center mb-4">
                <i class="bi bi-person-circle text-primary fs-4 me-2"></i>
                <span class="fw-semibold">${article.author}</span>
            </div>
        </div>
        <div class="article-content">
            ${contentParagraphs}
        </div>
    `;
    
    console.log('Article rendered:', article.title);
}

function renderRelatedArticles(currentArticle) {
    const relatedArticles = blogPosts
        .filter(post => post.id !== currentArticle.id && post.category === currentArticle.category)
        .slice(0, 3);
    
    const relatedContainer = document.getElementById('related-articles');
    if (!relatedContainer) return;
    
    relatedContainer.innerHTML = '';
    
    relatedArticles.forEach(article => {
        const div = document.createElement('div');
        div.className = 'col-md-4';
        
        div.innerHTML = `
            <div class="card h-100">
                <img src="https://picsum.photos/300/200?random=${article.imageId}" class="card-img-top" alt="${article.title}" loading="lazy">
                <div class="card-body">
                    <h6 class="card-title">${article.title}</h6>
                    <small class="text-muted">${article.author} • ${article.readTime}</small>
                    <div class="mt-2">
                        <button class="btn btn-outline-primary btn-sm read-more-btn" data-article-id="${article.id}">Read More</button>
                    </div>
                </div>
            </div>
        `;
        
        relatedContainer.appendChild(div);
    });
}

// Team members rendering
function renderTeamMembers() {
    const teamMembersGrid = document.getElementById('team-members');
    if (!teamMembersGrid) return;
    
    teamMembersGrid.innerHTML = '';
    
    teamMembers.forEach(member => {
        const div = document.createElement('div');
        div.className = 'col-lg-4 col-md-6 mb-4';
        
        div.innerHTML = `
            <div class="card team-card shadow-sm h-100">
                <img src="https://picsum.photos/400/300?random=${member.image}" class="card-img-top" alt="${member.name}" loading="lazy">
                <div class="card-body text-center">
                    <h5 class="card-title fw-bold">${member.name}</h5>
                    <p class="text-primary fw-medium mb-3">${member.role}</p>
                    <p class="card-text">${member.bio}</p>
                </div>
            </div>
        `;
        
        teamMembersGrid.appendChild(div);
    });
}

// Search functionality
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchTerm = e.target.value.toLowerCase();
            performSearch();
        });
        
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                performSearch();
            }
        });
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
}

function performSearch() {
    if (!searchTerm.trim()) {
        renderBlogPosts();
        return;
    }
    
    const filteredPosts = blogPosts.filter(post => {
        return post.title.toLowerCase().includes(searchTerm) ||
               post.excerpt.toLowerCase().includes(searchTerm) ||
               post.author.toLowerCase().includes(searchTerm) ||
               post.category.toLowerCase().includes(searchTerm);
    });
    
    renderBlogPosts(filteredPosts);
    
    if (filteredPosts.length === 0) {
        const blogPostsGrid = document.getElementById('blog-posts-grid');
        if (blogPostsGrid) {
            blogPostsGrid.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="bi bi-search fs-1 text-muted mb-3 d-block"></i>
                    <h4 class="text-muted">No articles found</h4>
                    <p class="text-muted">Try adjusting your search terms.</p>
                    <button class="btn btn-primary" onclick="clearSearch()">Clear Search</button>
                </div>
            `;
        }
    }
}

function clearSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = '';
    }
    searchTerm = '';
    renderBlogPosts();
}

function filterByCategory(category) {
    const filteredPosts = blogPosts.filter(post => post.category === category);
    renderBlogPosts(filteredPosts);
    
    // Update search input to show category filter
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = `Category: ${category}`;
    }
}

// Forms handling
function initForms() {
    initContactForm();
    initNewsletterForms();
}

function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            console.log('Contact form submitted');
            
            if (validateContactForm()) {
                submitContactForm();
            }
        });
    }
}

function validateContactForm() {
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');
    
    let isValid = true;
    
    // Reset validation states
    [firstName, lastName, email, subject, message].forEach(field => {
        if (field) field.classList.remove('is-invalid');
    });
    
    // Validate required fields
    if (!firstName || !firstName.value.trim()) {
        if (firstName) firstName.classList.add('is-invalid');
        isValid = false;
    }
    
    if (!lastName || !lastName.value.trim()) {
        if (lastName) lastName.classList.add('is-invalid');
        isValid = false;
    }
    
    if (!email || !email.value.trim() || !isValidEmail(email.value)) {
        if (email) email.classList.add('is-invalid');
        isValid = false;
    }
    
    if (!subject || !subject.value) {
        if (subject) subject.classList.add('is-invalid');
        isValid = false;
    }
    
    if (!message || !message.value.trim()) {
        if (message) message.classList.add('is-invalid');
        isValid = false;
    }
    
    return isValid;
}

function submitContactForm() {
    const submitBtn = document.querySelector('#contact-form button[type="submit"]');
    if (!submitBtn) return;
    
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        showToast('Thank you for your message! We\'ll get back to you soon.', 'success');
        const form = document.getElementById('contact-form');
        if (form) form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function initNewsletterForms() {
    console.log('Initializing newsletter forms...');
    
    // Use event delegation for newsletter form
    document.body.addEventListener('submit', function(e) {
        if (e.target && e.target.id === 'footer-newsletter-form') {
            e.preventDefault();
            console.log('Newsletter form submitted');
            
            const emailInput = e.target.querySelector('input[type="email"]');
            if (!emailInput) return;
            
            const email = emailInput.value.trim();
            
            if (!email) {
                showToast('Please enter your email address.', 'warning');
                return;
            }
            
            if (!isValidEmail(email)) {
                showToast('Please enter a valid email address.', 'error');
                return;
            }
            
            subscribeNewsletter(email, e.target);
        }
    });
}

function subscribeNewsletter(email, form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    if (!submitBtn) return;
    
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm"></span>';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showToast('Successfully subscribed to our newsletter!', 'success');
        const emailInput = form.querySelector('input[type="email"]');
        if (emailInput) emailInput.value = '';
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// Social sharing
function initSocialSharing() {
    document.body.addEventListener('click', function(e) {
        if (e.target.closest('#share-facebook')) {
            e.preventDefault();
            shareOnFacebook();
        }
        
        if (e.target.closest('#share-twitter')) {
            e.preventDefault();
            shareOnTwitter();
        }
        
        if (e.target.closest('#share-linkedin')) {
            e.preventDefault();
            shareOnLinkedIn();
        }
        
        if (e.target.closest('#copy-link')) {
            e.preventDefault();
            copyArticleLink();
        }
        
        // Social media links in footer
        const socialLink = e.target.closest('.social-links a');
        if (socialLink) {
            e.preventDefault();
            const platform = socialLink.querySelector('i').className.split('-')[1];
            showToast(`Opening ${platform} profile...`, 'info');
        }
    });
}

function shareOnFacebook() {
    if (currentArticle) {
        showToast('Opening Facebook share dialog...', 'info');
    }
}

function shareOnTwitter() {
    if (currentArticle) {
        showToast('Opening Twitter share dialog...', 'info');
    }
}

function shareOnLinkedIn() {
    if (currentArticle) {
        showToast('Opening LinkedIn share dialog...', 'info');
    }
}

function copyArticleLink() {
    if (currentArticle) {
        showToast('Article link copied to clipboard!', 'success');
    }
}

// Scroll effects
function initScrollEffects() {
    initScrollIndicator();
    initNavbarEffects();
    initScrollToTop();
}

function initScrollIndicator() {
    const scrollIndicator = document.createElement('div');
    scrollIndicator.className = 'scroll-indicator';
    document.body.appendChild(scrollIndicator);
    
    window.addEventListener('scroll', () => {
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        scrollIndicator.style.width = Math.min(scrolled, 100) + '%';
    });
}

function initNavbarEffects() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.backdropFilter = 'none';
        }
    });
}

function initScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
    scrollBtn.className = 'btn btn-primary position-fixed';
    scrollBtn.style.cssText = `
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        display: none;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    `;
    
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Smooth scrolling
function initSmoothScrolling() {
    document.body.addEventListener('click', function(e) {
        const smoothLink = e.target.closest('.smooth-scroll');
        if (smoothLink) {
            e.preventDefault();
            const target = smoothLink.getAttribute('href');
            
            if (target && target.startsWith('#')) {
                const element = document.querySelector(target);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }
        }
    });
}

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showToast(message, type = 'info') {
    // Remove existing toasts
    document.querySelectorAll('.custom-toast').forEach(toast => toast.remove());
    
    const toast = document.createElement('div');
    toast.className = `custom-toast alert alert-${getBootstrapAlertClass(type)} alert-dismissible fade show`;
    
    toast.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="bi ${getToastIcon(type)} me-2"></i>
            <span>${message}</span>
            <button type="button" class="btn-close ms-auto" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    toast.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        max-width: 400px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    document.body.appendChild(toast);
    
    // Auto remove
    setTimeout(() => {
        if (toast.parentNode) {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 150);
        }
    }, 5000);
}

function getBootstrapAlertClass(type) {
    const typeMap = {
        'success': 'success',
        'error': 'danger',
        'warning': 'warning',
        'info': 'info'
    };
    return typeMap[type] || 'info';
}

function getToastIcon(type) {
    const iconMap = {
        'success': 'bi-check-circle-fill',
        'error': 'bi-exclamation-triangle-fill',
        'warning': 'bi-exclamation-triangle-fill',
        'info': 'bi-info-circle-fill'
    };
    return iconMap[type] || 'bi-info-circle-fill';
}

// Performance optimizations
window.addEventListener('load', () => {
    // Preload images
    blogPosts.forEach(post => {
        const img = new Image();
        img.src = `https://picsum.photos/400/250?random=${post.imageId}`;
    });
    
    teamMembers.forEach(member => {
        const img = new Image();
        img.src = `https://picsum.photos/400/300?random=${member.image}`;
    });
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('TechBlog Error:', e.error);
});

// Make functions globally available for onclick handlers
window.clearSearch = clearSearch;
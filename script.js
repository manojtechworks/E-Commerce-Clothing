// ==================== THEME TOGGLE SYSTEM ====================
(function() {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    
    // Get saved theme or default to light
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // Apply saved theme
    if (currentTheme === 'dark') {
        html.setAttribute('data-theme', 'dark');
    }
    
    // Theme toggle functionality
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const isDark = html.getAttribute('data-theme') === 'dark';
            
            if (isDark) {
                html.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
            } else {
                html.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
            }
        });
    }
})();

// ==================== HEADER SCROLL EFFECT ====================
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
});


// ==================== MOBILE MENU ====================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });
}

// ==================== ENHANCED SCROLL ANIMATIONS ====================
const scrollObserverOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -80px 0px'
};

const scrollObserver = new IntersectionObserver(function(entries) {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('scroll-revealed');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            scrollObserver.unobserve(entry.target);
        }
    });
}, scrollObserverOptions);

// Observe sections for scroll reveal
document.addEventListener('DOMContentLoaded', function() {
    // Observe all sections
    const sections = document.querySelectorAll('section:not(.hero)');
    sections.forEach(section => {
        scrollObserver.observe(section);
    });
    
    // Observe fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach((el, index) => {
        scrollObserver.observe(el);
    });
    
    // Reveal first section immediately
    if (sections.length > 0) {
        sections[0].classList.add('scroll-revealed');
    }
});

// ==================== CART FUNCTIONALITY ====================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function addToCart(productId, size = 'M', color = 'default') {
    const existingItem = cart.find(item => item.id === productId && item.size === size && item.color === color);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            size: size,
            color: color,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Show notification
    showNotification('Item added to cart!');
}

function removeFromCart(productId, size, color) {
    cart = cart.filter(item => !(item.id === productId && item.size === size && item.color === color));
    localStorage.setItem('cart', JSON.stringify('cart'));
    updateCartCount();
}

// Initialize cart count on page load
updateCartCount();

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ==================== SEARCH FUNCTIONALITY ====================
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = this.value.trim();
            if (query) {
                window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
            }
        }
    });
}

// ==================== FILTER TOGGLE (MOBILE) ====================
const filterToggle = document.getElementById('filterToggle');
const filtersPanel = document.getElementById('filtersPanel');

if (filterToggle && filtersPanel) {
    filterToggle.addEventListener('click', function() {
        filtersPanel.classList.toggle('active');
    });
}

// ==================== PRICE RANGE SLIDER ====================
const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');

if (priceRange && priceValue) {
    priceRange.addEventListener('input', function() {
        priceValue.textContent = this.value;
    });
}

// ==================== PRODUCT FILTERING ====================
function applyFilters() {
    const selectedSizes = Array.from(document.querySelectorAll('.filter-options input[type="checkbox"]:checked'))
        .map(cb => cb.value);
    const selectedColors = Array.from(document.querySelectorAll('.color-option.active'))
        .map(co => co.dataset.color);
    const maxPrice = document.getElementById('priceRange')?.value || 500;
    
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        // In a real app, you'd check product data attributes
        // This is a simplified version
        card.style.display = 'block';
    });
}

const applyFiltersBtn = document.getElementById('applyFilters');
if (applyFiltersBtn) {
    applyFiltersBtn.addEventListener('click', applyFilters);
}

// ==================== COLOR OPTION SELECTION ====================
document.querySelectorAll('.color-option').forEach(option => {
    option.addEventListener('click', function() {
        // Toggle active state for shop filters
        if (this.parentElement.classList.contains('color-options')) {
            this.classList.toggle('active');
        } else {
            // For product detail page
            document.querySelectorAll('.color-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        }
    });
});

// ==================== SIZE SELECTION ====================
document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    });
});

// ==================== SORT FUNCTIONALITY ====================
const sortSelect = document.getElementById('sortSelect');
if (sortSelect) {
    sortSelect.addEventListener('change', function() {
        const sortValue = this.value;
        const productsGrid = document.getElementById('productsGrid');
        const products = Array.from(productsGrid.children);
        
        products.sort((a, b) => {
            const priceA = parseFloat(a.querySelector('.product-price')?.textContent.replace('$', '') || 0);
            const priceB = parseFloat(b.querySelector('.product-price')?.textContent.replace('$', '') || 0);
            
            switch(sortValue) {
                case 'price-low':
                    return priceA - priceB;
                case 'price-high':
                    return priceB - priceA;
                default:
                    return 0;
            }
        });
        
        products.forEach(product => productsGrid.appendChild(product));
    });
}

// ==================== QUANTITY CONTROLS ====================
function updateQuantity(button, change) {
    const input = button.parentElement.querySelector('.qty-input');
    const currentValue = parseInt(input.value);
    const newValue = Math.max(1, currentValue + change);
    input.value = newValue;
    
    // Update cart total
    updateCartItemTotal(button.closest('.cart-item'));
    updateCartSummary();
}

function updateCartItemTotal(item) {
    const price = parseFloat(item.querySelector('.cart-item-price').textContent.replace('$', ''));
    const quantity = parseInt(item.querySelector('.qty-input').value);
    const totalElement = item.querySelector('.cart-item-total');
    
    if (totalElement) {
        totalElement.textContent = `$${(price * quantity).toFixed(2)}`;
    }
}

function updateCartSummary() {
    const cartItems = document.querySelectorAll('.cart-item');
    let subtotal = 0;
    
    cartItems.forEach(item => {
        const price = parseFloat(item.querySelector('.cart-item-price')?.textContent.replace('$', '') || 0);
        const quantity = parseInt(item.querySelector('.qty-input')?.value || 1);
        subtotal += price * quantity;
    });
    
    const shipping = 9.99;
    const tax = subtotal * 0.09;
    const total = subtotal + shipping + tax;
    
    // Update summary if elements exist
    const subtotalEl = document.querySelector('.summary-row span:last-child');
    if (subtotalEl && document.querySelector('.summary-row:first-child')) {
        // Update summary values
    }
}

// ==================== REMOVE ITEM FROM CART ====================
function removeItem(button) {
    const cartItem = button.closest('.cart-item');
    cartItem.style.animation = 'fadeOut 0.3s ease';
    
    setTimeout(() => {
        cartItem.remove();
        updateCartSummary();
    }, 300);
}

// ==================== AI STYLIST FUNCTIONALITY ====================
function openAIStylist() {
    // In a real app, this would open a modal or navigate to AI stylist page
    showNotification('AI Stylist feature coming soon!');
}

// ==================== FORM VALIDATION ====================
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#f44336';
        } else {
            input.style.borderColor = '';
        }
    });
    
    return isValid;
}

// ==================== CHECKOUT FORM HANDLING ====================
const checkoutForm = document.getElementById('checkoutForm');
if (checkoutForm) {
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm(this)) {
            // Process order
            showNotification('Order placed successfully!', 'success');
            // In a real app, you'd send data to a server
        }
    });
}

// ==================== CARD NUMBER FORMATTING ====================
const cardNumberInput = document.getElementById('cardNumber');
if (cardNumberInput) {
    cardNumberInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\s/g, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        e.target.value = formattedValue;
    });
}

// ==================== EXPIRY DATE FORMATTING ====================
const expiryInput = document.getElementById('expiry');
if (expiryInput) {
    expiryInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        e.target.value = value;
    });
}

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== LAZY LOADING IMAGES ====================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==================== PRODUCT CARD INTERACTIONS ====================
document.querySelectorAll('.product-card').forEach(card => {
    const image = card.querySelector('.product-image img');
    
    card.addEventListener('mouseenter', function() {
        if (image) {
            image.style.transform = 'scale(1.1)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        if (image) {
            image.style.transform = 'scale(1)';
        }
    });
});

// ==================== BUY NOW FUNCTIONALITY ====================
function buyNow() {
    const size = document.querySelector('.size-btn.active')?.dataset.size || 'M';
    const color = document.querySelector('.color-btn.active')?.dataset.color || 'default';
    
    // Add to cart and redirect to checkout
    addToCart(1, size, color);
    setTimeout(() => {
        window.location.href = 'checkout.html';
    }, 500);
}

// ==================== WISHLIST FUNCTIONALITY ====================
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification('Removed from wishlist');
    } else {
        wishlist.push(productId);
        showNotification('Added to wishlist');
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

document.querySelectorAll('.btn-icon[aria-label="Wishlist"]').forEach(btn => {
    btn.addEventListener('click', function() {
        const productId = this.closest('.product-card')?.dataset.productId || 1;
        toggleWishlist(productId);
    });
});

// ==================== FAQ ACCORDION ====================
function toggleFaq(button) {
    const faqItem = button.parentElement;
    const answer = faqItem.querySelector('.faq-answer');
    const isOpen = answer.style.display === 'block';
    
    // Close all other FAQs
    document.querySelectorAll('.faq-answer').forEach(a => {
        a.style.display = 'none';
    });
    
    // Toggle current FAQ
    if (!isOpen) {
        answer.style.display = 'block';
        button.style.fontWeight = 'bold';
    } else {
        answer.style.display = 'none';
        button.style.fontWeight = 'normal';
    }
}

// ==================== PAGE TRANSITION ANIMATIONS ====================
window.addEventListener('beforeunload', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s';
});

// ==================== SEARCH SUGGESTIONS (Placeholder) ====================
if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        const query = this.value.trim();
        
        if (query.length > 2) {
            // In a real app, you'd fetch search suggestions
            // This is a placeholder
        }
    });
}

// ==================== ADDITIONAL ANIMATIONS ====================
// Add stagger effect to product cards
document.addEventListener('DOMContentLoaded', function() {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
});

// ==================== ERROR HANDLING ====================
window.addEventListener('error', function(e) {
    console.error('Error:', e.error);
    // In production, you might want to log errors to a service
});

// ==================== ACCESSIBILITY IMPROVEMENTS ====================
// Keyboard navigation for custom elements
document.querySelectorAll('.btn, .nav-link, .icon-btn').forEach(element => {
    element.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        }
    });
});

// Focus management for modals
function trapFocus(modal) {
    const focusableElements = modal.querySelectorAll(
        'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    modal.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    lastElement.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastElement) {
                    firstElement.focus();
                    e.preventDefault();
                }
            }
        }
        if (e.key === 'Escape') {
            closeModal(modal);
        }
    });
}

// ==================== PERFORMANCE OPTIMIZATION ====================
// Debounce function for scroll events
function debounce(func, wait) {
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

// Apply debounce to scroll handler
const debouncedScroll = debounce(() => {
    // Scroll-related operations
}, 100);

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    updateCartCount();
    
    // Set initial states
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => {
        observer.observe(el);
    });
    
    console.log('Fashion website initialized');
});

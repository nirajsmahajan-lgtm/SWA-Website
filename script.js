// Shared Layout Components
const renderNavbar = () => {
    const navbarHTML = `
        <nav class="navbar" id="navbar">
            <div class="navbar-container container">
                <a href="index.html" class="logo" style="display:flex; align-items:center; gap: 12px; text-decoration: none;">
                    <img src="assets/LOGO.png" alt="SWA Icon" style="height: 40px; width: auto; object-fit: contain;">
                    <span>SWA</span>
                </a>
                <ul class="nav-links">
                    <li><a href="index.html">HOME</a></li>
                    <li><a href="shop.html">SHOP</a></li>
                    <li><a href="mood.html">MOOD</a></li>
                    <li><a href="fragrance.html">FRAGRANCE</a></li>
                    <li><a href="gift.html">GIFT SETS</a></li>
                    <li><a href="about.html">ABOUT US</a></li>
                    <li><a href="help.html">HELP</a></li>
                </ul>
                <div class="nav-icons">
                    <a href="#"><i data-lucide="search"></i></a>
                    <a href="profile.html"><i data-lucide="user"></i></a>
                    <a href="cart.html" style="position:relative; display:inline-block;" id="cart-icon-container">
                        <i data-lucide="shopping-cart"></i>
                        <span class="cart-badge" id="cart-badge" style="display:none;">0</span>
                    </a>
                </div>
            </div>
        </nav>
    `;
    const placeholder = document.getElementById('navbar-placeholder');
    if(placeholder) {
        placeholder.innerHTML = navbarHTML;
        if (typeof updateCartCount === 'function') updateCartCount();
    }
};

const renderFooter = () => {
    const footerHTML = `
        <footer class="footer bg-muted">
            <div class="container footer-grid">
                <div class="footer-col" style="display:flex; flex-direction:column; align-items:center; gap: 16px;">
                    <a href="index.html" style="display:flex; flex-direction:column; align-items:center; text-decoration: none;">
                        <img src="assets/LOGO.png" alt="SWA Logo" style="height: 80px; width: auto;">
                        <span style="font-family: var(--font-heading); font-size: 2.5rem; font-weight: 500; letter-spacing: 0.1em; color: var(--color-text-main);">SWA</span>
                    </a>
                </div>
                <div class="footer-col">
                    <h4 class="subtitle" style="margin-bottom:1.5rem;">QUICK LINKS</h4>
                    <ul>
                        <li><a href="#">Seva Home</a></li>
                        <li><a href="shop.html">Shop</a></li>
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="fragrance.html">Fragrances</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Visit Us</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4 class="subtitle" style="margin-bottom:1.5rem;">CUSTOMER CARE</h4>
                    <ul>
                        <li><a href="help.html">Contact Us</a></li>
                        <li><a href="#">Business Inquiry</a></li>
                        <li><a href="#">Cancellation & Return</a></li>
                        <li><a href="help.html">Privacy Policy</a></li>
                        <li><a href="help.html">Terms & Conditions</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4 class="subtitle" style="margin-bottom:1.5rem;">Follow Us</h4>
                    <ul>
                        <li><a href="#">Facebook</a></li>
                        <li><a href="#">Instagram</a></li>
                        <li><a href="#">LinkedIn</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    `;
    const placeholder = document.getElementById('footer-placeholder');
    if(placeholder) placeholder.innerHTML = footerHTML;
};

// Data
const products = [
    { name: "Closet Freshner-White Tea", desc: "Ginger, Rosmery, Musk", price: "₹ 1295.00", img: "assets/b1.png" },
    { name: "Velvet Elegance Jar Candle", desc: "Velvet Rose & Amber", price: "₹ 2180.00", img: "assets/b2.png" },
    { name: "Artisan Wax Melvts Collection", desc: "Assorted", price: "₹ 895.00", img: "assets/b3.png" },
    { name: "Lavender Dreams Candle", desc: "Lavender & Vanilla", price: "₹ 1695.00", img: "assets/b4.png" }
];

const moods = [
    { name: "Relaxing", desc: "Find your inner peace", img: "assets/M1.png" },
    { name: "Energizing", desc: "Revitalize your senses", img: "assets/M2.png" },
    { name: "Romantic", desc: "Set the perfect mood", img: "assets/M3.png" },
    { name: "Focus", desc: "Clear your mind", img: "assets/M4.png" }
];

const allProducts = [
    { name: "Closet Freshner-White Tea", desc: "Ginger, Rosmery, Musk", price: "₹ 1295.00", img: "assets/I1.png" },
    { name: "Velvet Elegance Jar Candle", desc: "Velvet Rose & Amber", price: "₹ 2180.00", img: "assets/I2.png" },
    { name: "Artisan Wax Melvts Collection", desc: "Assorted", price: "₹ 895.00", img: "assets/I3.png" },
    { name: "Lavender Dreams Candle", desc: "Lavender & Vanilla", price: "₹ 1695.00", img: "assets/I4.png" },
    { name: "Oud Wood Intense", desc: "Smoky & Rich", price: "₹ 3100.00", img: "assets/I5.png" },
    { name: "Bergamot & Citrus", desc: "Fresh & Fruity", price: "₹ 1450.00", img: "assets/I6.png" },
    { name: "Sandalwood & Myrrh", desc: "Earthy & Warm", price: "₹ 2600.00", img: "assets/I7.png" },
    { name: "Peony & Blush Suede", desc: "Floral & Soft", price: "₹ 1890.00", img: "assets/I8.png" }
];

const giftSets = [
    { name: "The Signature Collection", desc: "Our top 3 bestsellers", price: "₹ 3500.00", img: "assets/I1.png" },
    { name: "Festive Glow Set", desc: "Limited edition holiday scents", price: "₹ 4200.00", img: "assets/I2.png" },
    { name: "Serenity Spa Kit", desc: "Bath salts & lavender candle", price: "₹ 2800.00", img: "assets/I3.png" },
    { name: "Corporate Elegance", desc: "Customized premium gifting", price: "₹ 5500.00", img: "assets/I4.png" },
    { name: "Mini Discovery Set", desc: "5 mini travel candles", price: "₹ 1500.00", img: "assets/I5.png" },
    { name: "Ultimate Luxury Box", desc: "The complete SWA experience", price: "₹ 8900.00", img: "assets/I6.png" }
];

const renderProducts = (containerId, items) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = items.map(p => {
        const priceNum = parseFloat(p.price.replace(/[^0-9.-]+/g,""));
        return `
        <div class="product-card">
            <a href="product.html">
                <img src="${p.img}" alt="${p.name}">
            </a>
            <button class="bookmark-icon"><i data-lucide="bookmark"></i></button>
            <div class="card-info">
                <a href="product.html" style="display:block; margin-bottom: 1rem;">
                    <h3 class="product-name">${p.name}</h3>
                    <p class="product-desc">${p.desc}<br>Size: Standard</p>
                    <p class="product-price">${p.price}</p>
                </a>
                <button class="btn btn-solid" style="width: 100%; padding: 0.75rem; border-radius: 30px; font-size: 0.8rem;" onclick="addToCart('${p.name}', ${priceNum}, '${p.img}', 1)">ADD TO CART</button>
            </div>
        </div>
        `;
    }).join('');
};

const renderMoods = (containerId, items) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = items.map(m => `
        <div class="mood-card">
            <a href="shop.html">
                <img src="${m.img}" alt="${m.name}">
                <div class="mood-overlay">
                    <h3 class="mood-name">${m.name}</h3>
                    <p class="mood-desc">${m.desc}</p>
                </div>
            </a>
        </div>
    `).join('');
};

// Cart Logic
let cart = JSON.parse(localStorage.getItem('swa_cart')) || [];

const saveCart = () => {
    localStorage.setItem('swa_cart', JSON.stringify(cart));
};

const updateCartCount = () => {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.innerText = total;
        badge.style.display = total > 0 ? 'flex' : 'none';
    }
};

const showToast = (message) => {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 2500);
};

const addToCart = (name, price, img, quantity = 1) => {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.quantity += parseInt(quantity);
    } else {
        cart.push({ name, price, img, quantity: parseInt(quantity) });
    }
    saveCart();
    showToast('Added to Cart');
    updateCartCount();
    const cartIcon = document.getElementById('cart-icon-container');
    if (cartIcon) {
        cartIcon.classList.add('cart-bounce');
        setTimeout(() => cartIcon.classList.remove('cart-bounce'), 300);
    }
    renderCart();
    renderCheckout();
};
const placeOrder = () => {
    if (cart.length === 0) {
        showToast('Your cart is empty.');
        return;
    }
    const order = {
        items: [...cart],
        total: getCartTotal().toFixed(2),
        date: new Date().toISOString()
    };
    localStorage.setItem('swa_last_order', JSON.stringify(order));
    cart = [];
    saveCart();
    updateCartCount();
    window.location.href = 'confirmation.html';
};


const updateQuantity = (name, change) => {
    const item = cart.find(item => item.name === name);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeItem(name);
        } else {
            saveCart();
            updateCartCount();
            renderCart();
            renderCheckout();
        }
    }
};

const removeItem = (name) => {
    cart = cart.filter(item => item.name !== name);
    saveCart();
    updateCartCount();
    renderCart();
    renderCheckout();
};

const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
};

const renderCart = () => {
    const container = document.getElementById('cart-items-container');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding: 48px 0; color: var(--color-text-muted);">Your cart is empty.</p>';
        document.getElementById('cart-subtotal').innerText = '₹ 0.00';
        const btn = document.getElementById('checkout-btn');
        if(btn) btn.style.display = 'none';
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.img}" style="width: 120px; height: 150px; object-fit: cover; border-radius: 8px;">
            <div style="flex: 1;">
                <h3 style="font-family: var(--font-heading); font-size: 1.35rem; margin-bottom: 8px;">${item.name}</h3>
                <p style="color: var(--color-text-muted); font-size: 0.95rem; margin-bottom: 24px; text-transform: uppercase; letter-spacing: 0.05em;">Quantity</p>
                <div class="qty-selector">
                    <button class="qty-btn" onclick="updateQuantity('${item.name}', -1)">−</button>
                    <span class="qty-val">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity('${item.name}', 1)">+</button>
                </div>
            </div>
            <div style="text-align: right; display: flex; flex-direction: column; justify-content: space-between; height: 120px;">
                <p style="font-weight: 600; font-size: 1.2rem;">₹ ${(item.price * item.quantity).toFixed(2)}</p>
                <button class="cart-remove-btn" onclick="removeItem('${item.name}')">
                    <i data-lucide="trash-2" style="width: 16px; height: 16px;"></i> Remove
                </button>
            </div>
        </div>
    `).join('');
    
    document.getElementById('cart-subtotal').innerText = '₹ ' + getCartTotal().toFixed(2);
    const btn = document.getElementById('checkout-btn');
    if(btn) btn.style.display = 'inline-block';
    if (window.lucide) lucide.createIcons();
};

const renderCheckout = () => {
    const container = document.getElementById('checkout-items-container');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<p style="color: var(--color-text-muted);">Your cart is empty.</p>';
        document.getElementById('checkout-subtotal').innerText = '₹ 0.00';
        document.getElementById('checkout-total').innerText = '₹ 0.00';
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="summary-item" style="display: flex; align-items: center; gap: 16px; margin-bottom: 16px;">
            <div style="position: relative;">
                <img src="${item.img}" style="width: 64px; height: 64px; border-radius: 8px; border: 1px solid var(--color-border); object-fit: cover;">
                <span style="position: absolute; top: -8px; right: -8px; background: var(--color-primary); color: white; width: 20px; height: 20px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.7rem;">${item.quantity}</span>
            </div>
            <div style="flex: 1;">
                <p style="font-weight: 500; font-size: 0.9rem;">${item.name}</p>
                <p style="color: var(--color-text-muted); font-size: 0.8rem;">Standard</p>
            </div>
            <div style="font-weight: 500;">₹ ${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `).join('');
    
    const total = getCartTotal().toFixed(2);
    document.getElementById('checkout-subtotal').innerText = '₹ ' + total;
    document.getElementById('checkout-total').innerText = '₹ ' + total;
};

document.addEventListener('DOMContentLoaded', () => {
    renderNavbar();
    renderFooter();
    if (window.lucide) {
        lucide.createIcons();
    }
    
    const hasHero = document.querySelector('.hero');
    const navbar = document.getElementById('navbar');
    
    if (navbar && !hasHero) {
        navbar.classList.add('solid-bg');
    }
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if(hasHero && window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else if (hasHero) {
                navbar.classList.remove('scrolled');
            }
        });
    }

    renderProducts('bestsellers-grid', products);
    renderProducts('shop-grid', allProducts);
    renderMoods('mood-grid', moods);
    renderProducts('fragrance-grid', allProducts);
    renderProducts('gift-grid', giftSets);

    // Scroll Animations Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    renderCart();
    renderCheckout();

    document.querySelectorAll('.section, .product-card, .collection-item, .trust-badge, .mood-card, .alternating-row').forEach(el => {
        observer.observe(el);
    });

    // Filter Bar Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
});

const fs = require('fs');

const htmlTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SWA - {title}</title>
    <link rel="stylesheet" href="styles.css">
    <!-- Lucide Icons -->
    <script src="https://unpkg.com/lucide@latest"></script>
</head>
<body>
    <div id="navbar-placeholder"></div>
    
    <main class="page-content">
{content}
    </main>

    <div id="footer-placeholder"></div>

    <script src="script.js"></script>
</body>
</html>`;

const pages = {
    "index.html": {
        "title": "Home",
        "content": `
        <!-- Hero Section -->
        <section class="hero" style="background-image: url('assets/Homepage hero.png');">
            <div class="hero-overlay"></div>
            <div class="container hero-content">
                <div class="hero-text right-align text-white">
                    <p class="subtitle text-white">LIMITED EDITION</p>
                    <h1 class="title-lg">EXQUISITE RITUAL</h1>
                    <div class="hero-collab">
                        <h2>SWA</h2>
                        <span class="x-divider">X</span>
                        <h2>ROSWE</h2>
                    </div>
                </div>
            </div>
        </section>

        <!-- Welcome Section -->
        <section class="section text-center">
            <div class="container text-limit">
                <h2 class="title-sm" style="margin-bottom: 24px;">Welcome to SWA, a celebration of "Nature"</h2>
                <p class="text-muted" style="margin-bottom: 32px; font-style: italic;">
                    Presenting a collection of hand crafted fragrances, curated to create an ambience, an experience and a moment to cherish.
                    All with an intention of giving back to the underprivileged.
                </p>
                <a href="about.html" class="btn">READ MORE</a>
            </div>
        </section>

        <!-- Collection Section -->
        <section class="section section-sm bg-muted text-center">
            <div class="container">
                <h2 class="title-sm" style="text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 16px;">OUR COLLECTION</h2>
                <p class="text-muted text-limit" style="margin-bottom: 48px; font-style: italic;">
                    Clean fragrances made with natural soy wax for you to enjoy and remember a treasured moment of peace.
                </p>
                
                <div class="grid-4" style="margin-bottom: 48px;">
                    <div class="collection-item">
                        <img src="assets/C1.png" alt="Incense">
                        <h4 class="collection-title">INCENSE</h4>
                    </div>
                    <div class="collection-item">
                        <img src="assets/C2.png" alt="Diffusers">
                        <h4 class="collection-title">DIFFUSERS</h4>
                    </div>
                    <div class="collection-item">
                        <img src="assets/C3.png" alt="Scented Tealights">
                        <h4 class="collection-title">SCENTED TEALIGHTS</h4>
                    </div>
                    <div class="collection-item">
                        <img src="assets/C4.png" alt="Glass Candles">
                        <h4 class="collection-title">GLASS CANDLES</h4>
                    </div>
                </div>
                
                <a href="shop.html" class="btn">ALL COLLECTIONS</a>
            </div>
        </section>

        <!-- Featured Banner -->
        <section class="banner-section" style="background-image: url('assets/ftor.png'); padding: 120px 0; background-size: cover; background-position: center;">
            <div class="container">
                <div class="banner-text right-align text-white" style="max-width: 400px; margin-left: auto; text-align: right;">
                    <h2 class="title-sm" style="font-family: var(--font-heading);">FRAGRANCES TO REMEMBER...</h2>
                    <p style="margin-bottom: 24px; font-style: italic; font-weight: 300;">Hand poured candles made with naturally sourced soy wax specially made for a clean burn without any irritants</p>
                    <a href="fragrance.html" class="btn" style="color: white; border-color: white;">Shop by Fragrances</a>
                </div>
            </div>
        </section>

        <!-- Bestsellers -->
        <section class="section text-center">
            <div class="container">
                <h2 class="title-sm" style="text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 48px; color: var(--color-secondary);">OUR BESTSELLERS</h2>
                
                <div class="grid-4" id="bestsellers-grid">
                    <!-- Injected by JS -->
                </div>
            </div>
        </section>

        <!-- Text Block -->
        <section class="section bg-muted text-center" style="padding: 80px 0;">
            <div class="container" style="max-width: 900px;">
                <p class="text-muted" style="line-height: 1.8;">
                    Our Natural scented candles are made with high-quality, safe ingredients for you and your loved ones. In addition, we understand the importance of a pleasant scent to create a warm and inviting atmosphere, so we have created our candles with unique and exotic top fragrance brands. Our natural scented candles come in different sizes and shapes that cater to your preferences. From floral, fruity, woody, or spicy scents, we offer a range of home fragrance products to suit every mood and occasion. In addition, our handmade candles contain the most popular essential oils that harmonize perfectly to produce an alluring aroma. So whether it's for relaxation after a long day or setting the scene for an intimate dinner party, our natural scented candles will elevate your experience.
                </p>
            </div>
        </section>

        <!-- Trust Badges -->
        <section class="section text-center">
            <div class="container">
                <h2 class="subtitle" style="margin-bottom: 48px; font-size: 1rem;">HERE'S WHY YOU CAN TRUST US</h2>
                <div class="trust-grid">
                    <div class="trust-badge">
                        <div class="circle-badge">
                            <i data-lucide="shield-check"></i>
                            <span>STRICT QUALITY<br>CONTROL</span>
                        </div>
                    </div>
                    <div class="trust-badge">
                        <div class="circle-badge">
                            <i data-lucide="clock"></i>
                            <span>LONG LASTING<br>AROMA</span>
                        </div>
                    </div>
                    <div class="trust-badge">
                        <div class="circle-badge">
                            <i data-lucide="hand"></i>
                            <span>HANDMADE</span>
                        </div>
                    </div>
                    <div class="trust-badge">
                        <div class="circle-badge">
                            <i data-lucide="leaf"></i>
                            <span>FRESHLY<br>MADE</span>
                        </div>
                    </div>
                    <div class="trust-badge">
                        <div class="circle-badge">
                            <i data-lucide="globe"></i>
                            <span>ETHICALLY SOURCED<br>INGREDIENTS</span>
                        </div>
                    </div>
                    <div class="trust-badge">
                        <div class="circle-badge">
                            <i data-lucide="heart"></i>
                            <span>CRUELTY<br>FREE</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        `
    },
    "shop.html": {
        "title": "Shop",
        "content": `
        <!-- Hero Section -->
        <section class="hero hero-sm" style="background-image: url('assets/hero 2.png');">
            <div class="hero-overlay"></div>
            <div class="container hero-content">
                <div class="hero-text right-align text-white">
                    <p class="subtitle text-white">LIMITED EDITION</p>
                    <h1 class="title-lg">EXQUISITE RITUAL</h1>
                    <div class="hero-collab">
                        <h2>SWA</h2>
                        <span class="x-divider">X</span>
                        <h2>ROSWE</h2>
                    </div>
                </div>
            </div>
        </section>

        <!-- Shop Content -->
        <section class="section">
            <div class="container">
                <div class="filter-bar">
                    <button class="filter-btn active">All products</button>
                    <button class="filter-btn">Candles</button>
                    <button class="filter-btn">Reed Diffuser</button>
                    <button class="filter-btn">Scented Candles</button>
                    <button class="filter-btn">Wax Melts</button>
                </div>

                <div class="grid-4" id="shop-grid">
                    <!-- Populated by JS -->
                </div>
            </div>
        </section>

        <!-- Limited Edition Section -->
        <section class="section bg-muted text-center">
            <div class="container">
                <h2 class="title-sm" style="font-family: var(--font-heading); margin-bottom: 48px;">Limited Edition</h2>
                <div class="grid-2">
                    <div class="product-card minimal-card" style="background:transparent; border:none;">
                        <img src="assets/I7.png" alt="The Twins">
                        <div class="card-info text-center" style="margin-top: 16px;">
                            <h3 class="product-name">The Twins</h3>
                            <p class="price" style="font-weight: 600;">Rs. 70,000.00</p>
                        </div>
                    </div>
                    <div class="product-card minimal-card" style="background:transparent; border:none;">
                        <img src="assets/I8.png" style="filter: hue-rotate(90deg);" alt="One of the Twins">
                        <div class="card-info text-center" style="margin-top: 16px;">
                            <h3 class="product-name">One of the Twins</h3>
                            <p class="price" style="font-weight: 600;">Rs. 70,000.00</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Best Selling Products -->
        <section class="section text-center">
            <div class="container">
                <h2 class="title-sm" style="font-family: var(--font-heading); margin-bottom: 48px;">Best Selling Products</h2>
                <div class="grid-4" style="margin-bottom: 48px;">
                    <div class="collection-item">
                        <img src="assets/b1.png" alt="Diffusers">
                        <h4 class="collection-title">DIFFUSERS</h4>
                    </div>
                    <div class="collection-item">
                        <img src="assets/b2.png" alt="Glass Candles">
                        <h4 class="collection-title">GLASS CANDELS</h4>
                    </div>
                    <div class="collection-item">
                        <img src="assets/b3.png" alt="Incense">
                        <h4 class="collection-title">INCENSE</h4>
                    </div>
                    <div class="collection-item">
                        <img src="assets/b4.png" alt="Scented Tea Lights">
                        <h4 class="collection-title">SCENTEED TEA LIGHTS</h4>
                    </div>
                </div>
            </div>
        </section>
        `
    },
    "product.html": {
        "title": "Product Description",
        "content": `
        <div class="container" style="padding-top: 120px; padding-bottom: 80px;">
            <div class="breadcrumb" style="margin-bottom: 40px; color: var(--color-text-muted); font-size: 0.9rem;">
                <a href="index.html">Home</a> / <a href="shop.html">Shop</a> / <span style="color: var(--color-text-main);">Closet Freshner-White Tea</span>
            </div>
            
            <div class="product-layout grid-2" style="gap: 80px;">
                <div class="product-gallery">
                    <div class="main-img-wrap">
                        <img src="https://images.unsplash.com/photo-1602249367803-0c3f59cdfb1d?q=80&w=800&auto=format&fit=crop" alt="Product" id="main-product-img">
                    </div>
                    <div class="thumbnail-row" style="display: flex; gap: 16px; margin-top: 24px;">
                        <img src="https://images.unsplash.com/photo-1602249367803-0c3f59cdfb1d?q=80&w=200&auto=format&fit=crop" class="product-thumbnail active" onclick="document.getElementById('main-product-img').src=this.src; document.querySelectorAll('.product-thumbnail').forEach(el=>el.classList.remove('active')); this.classList.add('active');">
                        <img src="https://images.unsplash.com/photo-1596431326463-bd48bf1d5dc3?q=80&w=200&auto=format&fit=crop" class="product-thumbnail" onclick="document.getElementById('main-product-img').src=this.src; document.querySelectorAll('.product-thumbnail').forEach(el=>el.classList.remove('active')); this.classList.add('active');">
                        <img src="https://images.unsplash.com/photo-1620021316279-d3e913a52ab4?q=80&w=200&auto=format&fit=crop" class="product-thumbnail" onclick="document.getElementById('main-product-img').src=this.src; document.querySelectorAll('.product-thumbnail').forEach(el=>el.classList.remove('active')); this.classList.add('active');">
                    </div>
                </div>
                
                <div class="product-details">
                    <h1 style="font-family: var(--font-heading); font-size: 2.5rem; margin-bottom: 16px; color: var(--color-text-main);">Closet Freshner-White Tea</h1>
                    
                    <div class="notes-tags">
                        <span class="note-tag">Ginger</span>
                        <span class="note-tag">Rosmery</span>
                        <span class="note-tag">Musk</span>
                    </div>
                    
                    <p class="price" style="font-size: 1.8rem; font-weight: 500; margin-bottom: 40px; color: var(--color-primary);">₹ 1295.00</p>
                    
                    <div class="product-description" style="margin-bottom: 48px; color: var(--color-text-muted); line-height: 1.8; font-size: 1.05rem;">
                        <p>Infuse your surroundings with the calm and refreshing aroma of White Tea. A perfect blend of subtle floral notes and a warm musk base, designed to evoke tranquility and relaxation.</p>
                    </div>
                    
                    <div class="quantity-selector" style="margin-bottom: 48px; display: flex; align-items: center; gap: 24px;">
                        <span style="text-transform: uppercase; font-size: 0.9rem; letter-spacing: 0.05em; font-weight: 500; color: var(--color-text-muted);">Quantity</span>
                        <div class="qty-selector">
                            <button class="qty-btn" onclick="document.getElementById('product-qty').value = Math.max(1, parseInt(document.getElementById('product-qty').value) - 1)">−</button>
                            <input type="text" id="product-qty" class="qty-val" value="1" style="width: 40px; text-align: center; border: none; font-family: var(--font-body); background: transparent; padding: 0;" readonly>
                            <button class="qty-btn" onclick="document.getElementById('product-qty').value = parseInt(document.getElementById('product-qty').value) + 1">+</button>
                        </div>
                    </div>
                    
                    <div class="action-buttons" style="display: flex; gap: 16px; margin-bottom: 48px;">
                        <button class="btn btn-solid" style="flex: 1; padding: 1.25rem; font-size: 1rem;" onclick="addToCart('Closet Freshner-White Tea', 1295.00, 'https://images.unsplash.com/photo-1602249367803-0c3f59cdfb1d?q=80&w=200&auto=format&fit=crop', parseInt(document.getElementById('product-qty').value))">ADD TO CART</button>
                        <button class="btn" style="padding: 0 1.5rem; display: flex; align-items: center; justify-content: center;"><i data-lucide="heart" style="width: 24px; height: 24px;"></i></button>
                    </div>
                    
                    <div class="accordion" style="border-top: 1px solid var(--color-border);">
                        <div class="accordion-item" style="padding: 24px 0; border-bottom: 1px solid var(--color-border); display: flex; justify-content: space-between; cursor: pointer;">
                            <span style="font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-text-main);">Details</span>
                            <i data-lucide="chevron-down" style="color: var(--color-text-muted);"></i>
                        </div>
                        <div class="accordion-item" style="padding: 24px 0; border-bottom: 1px solid var(--color-border); display: flex; justify-content: space-between; cursor: pointer;">
                            <span style="font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-text-main);">Shipping & Returns</span>
                            <i data-lucide="chevron-down" style="color: var(--color-text-muted);"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `
    },
    "cart.html": {
        "title": "Shopping Cart",
        "content": `
        <div class="container" style="padding-top: 120px; padding-bottom: 80px; max-width: 900px;">
            <h1 class="title-md text-center" style="margin-bottom: 48px;">Your Cart</h1>
            
            <div class="cart-items" id="cart-items-container" style="min-height: 200px;">
                <!-- Dynamically populated -->
            </div>
            
            <div class="cart-summary">
                <div style="width: 100%; max-width: 400px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; border-bottom: 1px solid var(--color-border); padding-bottom: 16px;">
                        <span style="font-size: 1.1rem; color: var(--color-text-muted);">Subtotal</span>
                        <strong style="font-size: 1.5rem; color: var(--color-text-main);" id="cart-subtotal">₹ 0.00</strong>
                    </div>
                    <p style="color: var(--color-text-muted); margin-bottom: 32px; font-size: 0.9rem; text-align: left;">Shipping & taxes calculated at checkout.</p>
                    <a href="checkout.html" class="btn btn-solid" id="checkout-btn" style="width: 100%; text-align: center; padding: 1.25rem; font-size: 1rem;">PROCEED TO CHECKOUT</a>
                </div>
            </div>
        </div>
        `
    },
    "checkout.html": {
        "title": "Checkout",
        "content": `
        <div class="container" style="padding-top: 120px; padding-bottom: 80px; max-width: 1200px;">
            
            <div class="checkout-step">
                <a href="cart.html" style="color: var(--color-text-muted);">Cart</a>
                <span class="separator"></span>
                <span class="active">Information</span>
                <span class="separator"></span>
                <span>Shipping</span>
                <span class="separator"></span>
                <span>Payment</span>
            </div>

            <div class="grid-2 checkout-layout" style="gap: 80px; align-items: start;">
                <div class="checkout-form">
                    <h2 class="title-sm" style="margin-bottom: 24px; font-family: var(--font-heading);">Contact Information</h2>
                    <div style="margin-bottom: 48px;">
                        <input type="email" placeholder="Email Address" class="checkout-input">
                    </div>
                    
                    <h2 class="title-sm" style="margin-bottom: 24px; font-family: var(--font-heading);">Shipping Address</h2>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                        <input type="text" placeholder="First Name" class="checkout-input">
                        <input type="text" placeholder="Last Name" class="checkout-input">
                    </div>
                    <div style="margin-bottom: 16px;">
                        <input type="text" placeholder="Address" class="checkout-input">
                    </div>
                    <div style="margin-bottom: 16px;">
                        <input type="text" placeholder="Apartment, suite, etc. (optional)" class="checkout-input">
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                        <input type="text" placeholder="City" class="checkout-input">
                        <select class="checkout-input" style="cursor: pointer;">
                            <option>India</option>
                        </select>
                        <input type="text" placeholder="PIN code" class="checkout-input">
                    </div>
                    <div style="margin-bottom: 48px;">
                        <input type="tel" placeholder="Phone" class="checkout-input">
                    </div>
                    
                    <h2 class="title-sm" style="margin-bottom: 24px; font-family: var(--font-heading);">Payment Details</h2>
                    <div style="margin-bottom: 16px;">
                        <input type="text" placeholder="Card Number" class="checkout-input">
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 48px;">
                        <input type="text" placeholder="Expiration Date (MM/YY)" class="checkout-input">
                        <input type="text" placeholder="CVV" class="checkout-input">
                    </div>
                    
                    <button class="btn btn-solid" style="width: 100%; padding: 1.25rem; font-size: 1rem; border-radius: 8px;" onclick="placeOrder()">COMPLETE ORDER</button>
                </div>
                
                <div class="order-summary profile-card" style="height: auto;">
                    <h3 class="title-sm" style="margin-bottom: 32px; font-family: var(--font-heading); border-bottom: 1px solid var(--color-border); padding-bottom: 16px;">Order Summary</h3>
                    
                    <div class="summary-items" id="checkout-items-container" style="margin-bottom: 32px;">
                        <!-- Dynamically populated -->
                    </div>
                    
                    <div style="border-top: 1px solid var(--color-border); padding-top: 24px; margin-bottom: 24px;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 16px;">
                            <span style="color: var(--color-text-muted); font-size: 0.95rem;">Subtotal</span>
                            <span id="checkout-subtotal" style="font-weight: 500;">₹ 0.00</span>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span style="color: var(--color-text-muted); font-size: 0.95rem;">Shipping</span>
                            <span style="font-size: 0.95rem;">Calculated at next step</span>
                        </div>
                    </div>
                    
                    <div style="border-top: 1px solid var(--color-border); padding-top: 24px;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-weight: 600; font-size: 1.2rem; text-transform: uppercase; letter-spacing: 0.05em;">Total</span>
                            <span style="font-weight: 600; font-size: 1.6rem; color: var(--color-primary);" id="checkout-total">₹ 0.00</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `
    },
    "profile.html": {
        "title": "Profile",
        "content": `
        <!-- Hero Section -->
        <section class="hero hero-sm" style="background-image: url('https://images.unsplash.com/photo-1612152431777-17eb48624237?q=80&w=2000&auto=format&fit=crop');">
            <div class="hero-overlay"></div>
            <div class="container hero-content text-center" style="display: flex; align-items: center; justify-content: center;">
                <h1 class="title-lg text-white" style="letter-spacing: 0.1em; margin: 0; z-index: 2; position: relative;">MY ACCOUNT</h1>
            </div>
        </section>

        <!-- Profile Content -->
        <section class="section">
            <div class="container">
                <div class="grid-2" style="gap: 80px;">
                    <!-- User Details -->
                    <div class="profile-card">
                        <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--color-border); padding-bottom: 24px; margin-bottom: 32px;">
                            <h2 class="title-sm" style="margin: 0; font-family: var(--font-heading);">Profile Details</h2>
                            <i data-lucide="user" style="color: var(--color-primary); width: 24px; height: 24px;"></i>
                        </div>
                        
                        <div style="margin-bottom: 32px;">
                            <p style="font-size: 0.85rem; color: var(--color-text-muted); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 8px;">Name</p>
                            <p style="font-size: 1.15rem; font-weight: 500; color: var(--color-text-main);">Eleanor Vance</p>
                        </div>
                        <div style="margin-bottom: 32px;">
                            <p style="font-size: 0.85rem; color: var(--color-text-muted); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 8px;">Email</p>
                            <p style="font-size: 1.15rem; font-weight: 500; color: var(--color-text-main);">eleanor.vance@example.com</p>
                        </div>
                        <div style="margin-bottom: 48px;">
                            <p style="font-size: 0.85rem; color: var(--color-text-muted); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 8px;">Saved Address</p>
                            <p style="font-size: 1.05rem; color: var(--color-text-muted); line-height: 1.6;">124 Hill House Lane<br>Berkshire, MA 01237</p>
                        </div>
                        <button class="btn btn-solid" style="width: 100%;">EDIT PROFILE</button>
                    </div>

                    <!-- Order History -->
                    <div class="profile-card">
                        <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--color-border); padding-bottom: 24px; margin-bottom: 16px;">
                            <h2 class="title-sm" style="margin: 0; font-family: var(--font-heading);">Recent Orders</h2>
                            <i data-lucide="package" style="color: var(--color-primary); width: 24px; height: 24px;"></i>
                        </div>
                        
                        <div style="padding: 24px 0; border-bottom: 1px solid var(--color-border);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 12px; align-items: center;">
                                <span style="font-weight: 600; font-size: 1.05rem;">#SWA-8492</span>
                                <span style="color: var(--color-text-muted); font-size: 0.9rem;">Oct 12, 2023</span>
                            </div>
                            <p style="font-size: 0.95rem; color: var(--color-text-muted); margin-bottom: 16px;">White Tea & Ginger (x2)</p>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <span style="font-weight: 600; font-size: 1.1rem;">₹ 3000.00</span>
                                <span style="font-size: 0.75rem; background: var(--color-bg-muted); color: var(--color-text-main); padding: 6px 16px; border-radius: 30px; text-transform: uppercase; letter-spacing: 0.1em; font-weight: 600;">Delivered</span>
                            </div>
                        </div>

                        <div style="padding: 24px 0; margin-bottom: 24px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 12px; align-items: center;">
                                <span style="font-weight: 600; font-size: 1.05rem;">#SWA-7104</span>
                                <span style="color: var(--color-text-muted); font-size: 0.9rem;">Aug 05, 2023</span>
                            </div>
                            <p style="font-size: 0.95rem; color: var(--color-text-muted); margin-bottom: 16px;">The Signature Collection Gift Set</p>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <span style="font-weight: 600; font-size: 1.1rem;">₹ 3500.00</span>
                                <span style="font-size: 0.75rem; background: var(--color-bg-muted); color: var(--color-text-main); padding: 6px 16px; border-radius: 30px; text-transform: uppercase; letter-spacing: 0.1em; font-weight: 600;">Delivered</span>
                            </div>
                        </div>

                        <button class="btn" style="width: 100%;">VIEW ALL ORDERS</button>
                    </div>
                </div>
            </div>
        </section>
        `
    },
    "about.html": {
        "title": "About Us",
        "content": `
        <!-- Hero Section -->
        <section class="hero hero-sm" style="background-image: url('assets/Hero 5.png');">
            <div class="hero-overlay"></div>
            <div class="container hero-content text-center" style="display: flex; align-items: center; justify-content: center;">
                <h1 class="title-lg text-white" style="letter-spacing: 0.1em; margin: 0; z-index: 2; position: relative;">OUR STORY</h1>
            </div>
        </section>

        <!-- Story Content -->
        <section class="section">
            <div class="container">
                <div class="alternating-row">
                    <div class="alternating-text">
                        <h2 class="title-md" style="margin-bottom: 32px; font-family: var(--font-heading);">A Celebration of Nature</h2>
                        <p style="color: var(--color-text-muted); line-height: 1.8; margin-bottom: 24px; font-size: 1.05rem;">
                            Founded on the principles of purity and tranquility, SWA was born from a desire to bring the calming essence of nature indoors. Our journey began with a simple question: How can we recreate the feeling of a quiet walk through a blooming garden or the comforting embrace of a warm fireside in the comfort of our homes?
                        </p>
                        <p style="color: var(--color-text-muted); line-height: 1.8; font-size: 1.05rem;">
                            We meticulously source ethical, sustainable ingredients to craft fragrances that do more than just smell good—they evoke memories, shift moods, and transform spaces.
                        </p>
                    </div>
                    <div class="alternating-image">
                        <img src="assets/Rectangle 11 (1).png" alt="Our Story">
                    </div>
                </div>

                <div class="alternating-row reverse">
                    <div class="alternating-text">
                        <h3 class="subtitle" style="margin-bottom: 16px; color: var(--color-primary);">PURPOSE DRIVEN</h3>
                        <h2 class="title-md" style="margin-bottom: 32px; font-family: var(--font-heading);">Our Mission</h2>
                        <p style="color: var(--color-text-muted); line-height: 1.8; font-size: 1.05rem;">
                            To provide an exquisite sensory experience while giving back to the underprivileged. Every product is hand-poured with intention, ensuring that our commitment to quality and environmental responsibility shines through.
                        </p>
                        <p style="color: var(--color-text-muted); line-height: 1.8; margin-top: 24px; font-size: 1.05rem;">
                            A portion of every purchase goes directly towards community uplifting initiatives, making your moment of peace a beacon of hope for someone else.
                        </p>
                    </div>
                    <div class="alternating-image">
                        <img src="assets/Rectangle 12 (1).png" alt="Our Mission">
                    </div>
                </div>
            </div>
        </section>

        <!-- Quote Block -->
        <section class="section bg-muted text-center" style="padding: 120px 0;">
            <div class="container" style="max-width: 800px;">
                <p style="font-family: var(--font-heading); font-size: 2rem; line-height: 1.5; font-style: italic; color: var(--color-text-main);">
                    "Fragrance is the invisible bridge between memory and emotion, capturing the essence of a moment forever."
                </p>
            </div>
        </section>
        `
    },
    "mood.html": {"title": "Mood", "content": "<section class='section text-center' style='padding-top:120px;'><div class='container'><h1 class='title-lg' style='margin-bottom: 24px;'>Mood Collection</h1><p class='text-muted' style='margin-bottom:48px;'>Curated fragrances for every emotion.</p><div class='grid-4' id='mood-grid'></div></div></section>"},
    "fragrance.html": {
        "title": "Fragrance",
        "content": `
        <!-- Hero -->
        <section class="hero hero-sm" style="background-image: url('assets/hro 3.png');">
            <div class="hero-overlay"></div>
            <div class="container hero-content text-center" style="display: flex; align-items: center; justify-content: center;">
                <h1 class="title-lg text-white" style="letter-spacing: 0.1em; margin: 0; z-index: 2; position: relative;">OUR FRAGRANCES</h1>
            </div>
        </section>

        <!-- Alternating Sections -->
        <section class="section">
            <div class="container">
                <!-- Item 1 (Text Left, Image Right) -->
                <div class="alternating-row">
                    <div class="alternating-text">
                        <h2 class="title-md" style="margin-bottom:16px;">White Tea & Ginger</h2>
                        <div class="fragrance-notes">
                            <span><strong>Top:</strong> Bergamot, Lemon</span>
                            <span><strong>Middle:</strong> White Tea, Ginger</span>
                            <span><strong>Base:</strong> Musk, Jasmine</span>
                        </div>
                        <p class="text-muted">A delicate and sophisticated blend that awakens the senses. The crisp freshness of white tea leaves is perfectly balanced with the subtle warmth of ginger, creating an atmosphere of pure tranquility.</p>
                        <a href="shop.html" class="btn btn-solid">EXPLORE COLLECTION</a>
                    </div>
                    <div class="alternating-image">
                        <img src="assets/F1.png" alt="White Tea & Ginger">
                    </div>
                </div>

                <!-- Item 2 (Image Left, Text Right) -->
                <div class="alternating-row reverse">
                    <div class="alternating-text">
                        <h2 class="title-md" style="margin-bottom:16px;">Velvet Rose & Oud</h2>
                        <div class="fragrance-notes">
                            <span><strong>Top:</strong> Clove, Praline</span>
                            <span><strong>Middle:</strong> Damask Rose</span>
                            <span><strong>Base:</strong> Oud Wood, Amber</span>
                        </div>
                        <p class="text-muted">Dark, rich, and textural. The intoxicating scent of Damask rose is wrapped in the smoky depth of oud wood, elevated by a hint of praline for a deeply luxurious experience.</p>
                        <a href="shop.html" class="btn btn-solid">EXPLORE COLLECTION</a>
                    </div>
                    <div class="alternating-image">
                        <img src="assets/F2.png" alt="Velvet Rose & Oud">
                    </div>
                </div>

                <!-- Item 3 (Text Left, Image Right) -->
                <div class="alternating-row">
                    <div class="alternating-text">
                        <h2 class="title-md" style="margin-bottom:16px;">Lavender & Vanilla</h2>
                        <div class="fragrance-notes">
                            <span><strong>Top:</strong> Lavender, Eucalyptus</span>
                            <span><strong>Middle:</strong> Clary Sage</span>
                            <span><strong>Base:</strong> Vanilla Bean, Cedarwood</span>
                        </div>
                        <p class="text-muted">The ultimate comfort scent. A soothing blend of herbaceous lavender intertwined with the sweet, creamy warmth of vanilla bean, perfect for unwinding after a long day.</p>
                        <a href="shop.html" class="btn btn-solid">EXPLORE COLLECTION</a>
                    </div>
                    <div class="alternating-image">
                        <img src="assets/F3.png" alt="Lavender & Vanilla">
                    </div>
                </div>
            </div>
        </section>
        `
    },
    "gift.html": {
        "title": "Gift Sets",
        "content": `
        <!-- Hero Section -->
        <section class="hero hero-sm" style="background-image: url('assets/hero 4.png');">
            <div class="hero-overlay"></div>
            <div class="container hero-content text-center" style="display: flex; align-items: center; justify-content: center;">
                <h1 class="title-lg text-white" style="letter-spacing: 0.1em; margin: 0; z-index: 2; position: relative;">GIFT SETS</h1>
            </div>
        </section>

        <!-- Gift Sets Content -->
        <section class="section text-center">
            <div class="container">
                <p class="text-muted" style="margin-bottom: 48px; max-width: 600px; margin-left: auto; margin-right: auto; font-style: italic; font-size: 1.1rem;">
                    Curated sets designed to create unforgettable moments. The perfect expression of luxury for your loved ones.
                </p>

                <div class="filter-bar" style="justify-content: center; margin-bottom: 60px;">
                    <button class="filter-btn active">All Sets</button>
                    <button class="filter-btn">Festive Edits</button>
                    <button class="filter-btn">Corporate Gifting</button>
                    <button class="filter-btn">Customized</button>
                </div>

                <div class="grid-3" id="gift-grid">
                    <!-- Populated by JS -->
                </div>
            </div>
        </section>
        `
    },
    "help.html": {
        "title": "Help",
        "content": `
        <!-- Hero Section -->
        <section class="hero hero-sm" style="background-image: url('assets/Rectangle 1 (1).png');">
            <div class="hero-overlay"></div>
            <div class="container hero-content text-center" style="display: flex; align-items: center; justify-content: center;">
                <h1 class="title-lg text-white" style="letter-spacing: 0.1em; margin: 0; z-index: 2; position: relative;">HOW CAN WE HELP?</h1>
            </div>
        </section>

        <!-- Help Content -->
        <section class="section">
            <div class="container" style="max-width: 900px;">
                
                <!-- Search Bar -->
                <div class="search-container" style="margin-bottom: 80px; position: relative; max-width: 600px; margin-left: auto; margin-right: auto;">
                    <i data-lucide="search" style="position: absolute; left: 24px; top: 50%; transform: translateY(-50%); color: var(--color-text-muted); width: 20px; height: 20px; z-index: 2;"></i>
                    <input type="text" placeholder="Search for answers (e.g. returns, shipping)..." class="help-search-input">
                </div>

                <div class="grid-2" style="gap: 80px;">
                    <!-- FAQ Section -->
                    <div class="faq-section">
                        <h2 class="title-sm" style="margin-bottom: 32px; font-family: var(--font-heading); border-bottom: 1px solid var(--color-border); padding-bottom: 16px;">Frequently Asked Questions</h2>
                        
                        <div class="accordion-item" style="margin-bottom: 32px;">
                            <h3 style="font-size: 1.1rem; margin-bottom: 12px; font-weight: 600; color: var(--color-text-main);">Shipping Policy</h3>
                            <p class="text-muted" style="line-height: 1.6; font-size: 0.95rem;">Orders are processed within 2-3 business days. Shipping times vary by location, typically taking 5-7 business days for domestic delivery.</p>
                        </div>
                        
                        <div class="accordion-item" style="margin-bottom: 32px;">
                            <h3 style="font-size: 1.1rem; margin-bottom: 12px; font-weight: 600; color: var(--color-text-main);">Returns & Exchanges</h3>
                            <p class="text-muted" style="line-height: 1.6; font-size: 0.95rem;">We accept returns within 14 days of purchase for unused items in their original packaging. Please ensure the seal remains unbroken for a full refund.</p>
                        </div>
                        
                        <div class="accordion-item" style="margin-bottom: 32px;">
                            <h3 style="font-size: 1.1rem; margin-bottom: 12px; font-weight: 600; color: var(--color-text-main);">Product Care</h3>
                            <p class="text-muted" style="line-height: 1.6; font-size: 0.95rem;">Always trim the wick to 1/4 inch before lighting. Do not burn for more than 4 hours at a time to ensure a clean, safe burn.</p>
                        </div>
                    </div>

                    <!-- Contact Section -->
                    <div class="contact-section">
                        <h2 class="title-sm" style="margin-bottom: 32px; font-family: var(--font-heading); border-bottom: 1px solid var(--color-border); padding-bottom: 16px;">Contact Us</h2>
                        
                        <a href="mailto:support@swa-fragrances.com" style="display: block; margin-bottom: 24px;">
                            <div class="contact-card bg-muted" style="padding: 32px; border-radius: 12px; transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);">
                                <i data-lucide="mail" style="color: var(--color-primary); margin-bottom: 16px; width: 28px; height: 28px;"></i>
                                <h3 style="font-size: 1.1rem; margin-bottom: 8px; font-weight: 600;">Email Support</h3>
                                <p class="text-muted" style="font-size: 0.9rem; margin-bottom: 16px;">Our team typically replies within 24 hours.</p>
                                <span style="font-weight: 500; border-bottom: 1px solid var(--color-text-main); padding-bottom: 2px;">support@swa-fragrances.com</span>
                            </div>
                        </a>
                        
                        <a href="tel:+18001234567" style="display: block;">
                            <div class="contact-card bg-muted" style="padding: 32px; border-radius: 12px; transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);">
                                <i data-lucide="phone" style="color: var(--color-primary); margin-bottom: 16px; width: 28px; height: 28px;"></i>
                                <h3 style="font-size: 1.1rem; margin-bottom: 8px; font-weight: 600;">Phone Support</h3>
                                <p class="text-muted" style="font-size: 0.9rem; margin-bottom: 16px;">Mon-Fri from 9am to 6pm IST.</p>
                                <span style="font-weight: 500; border-bottom: 1px solid var(--color-text-main); padding-bottom: 2px;">+1 (800) 123-4567</span>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </section>
        `
    },
    "login.html": {
        "title": "Login",
        "content": `
        <section class="section text-center" style="padding-top: 180px; padding-bottom: 120px;">
            <div class="container" style="max-width: 450px;">
                <h1 class="title-md" style="margin-bottom: 48px; font-family: var(--font-heading);">Sign In</h1>
                <div style="margin-bottom: 24px;">
                    <input type="email" placeholder="Email" class="checkout-input">
                </div>
                <div style="margin-bottom: 32px;">
                    <input type="password" placeholder="Password" class="checkout-input">
                </div>
                <button class="btn btn-solid" style="width: 100%; padding: 1.25rem; font-size: 1rem; border-radius: 8px; margin-bottom: 24px;">SIGN IN</button>
                <a href="#" style="color: var(--color-text-muted); font-size: 0.95rem; text-decoration: underline; transition: color 0.3s ease;" onmouseover="this.style.color='var(--color-primary)'" onmouseout="this.style.color='var(--color-text-muted)'">Create an account</a>
            </div>
        </section>
        `
    }
};

for (const [filename, data] of Object.entries(pages)) {
    const finalHtml = htmlTemplate.replace('{title}', data.title).replace('{content}', data.content);
    fs.writeFileSync(filename, finalHtml, 'utf8');
}

console.log("HTML files generated successfully.");

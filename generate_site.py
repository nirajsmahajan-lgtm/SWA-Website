import os

html_template = """<!DOCTYPE html>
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
</html>
"""

pages = {
    "index.html": {
        "title": "Home",
        "content": """
        <!-- Hero Section -->
        <section class="hero" style="background-image: url('https://images.unsplash.com/photo-1608528577891-eb05fce44548?q=80&w=2000&auto=format&fit=crop');">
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
                        <img src="https://images.unsplash.com/photo-1602928321679-560bb453f190?q=80&w=600&auto=format&fit=crop" alt="Incense">
                        <h4 class="collection-title">INCENSE</h4>
                    </div>
                    <div class="collection-item">
                        <img src="https://images.unsplash.com/photo-1602249367803-0c3f59cdfb1d?q=80&w=600&auto=format&fit=crop" alt="Diffusers">
                        <h4 class="collection-title">DIFFUSERS</h4>
                    </div>
                    <div class="collection-item">
                        <img src="https://images.unsplash.com/photo-1596431326463-bd48bf1d5dc3?q=80&w=600&auto=format&fit=crop" alt="Glass Candles">
                        <h4 class="collection-title">GLASS CANDELS</h4>
                    </div>
                    <div class="collection-item">
                        <img src="https://images.unsplash.com/photo-1620021316279-d3e913a52ab4?q=80&w=600&auto=format&fit=crop" alt="Scented Tea Lights">
                        <h4 class="collection-title">SCENTEED TEA LIGHTS</h4>
                    </div>
                </div>
                
                <a href="shop.html" class="btn">ALL COLLECTIONS</a>
            </div>
        </section>

        <!-- Featured Banner -->
        <section class="banner-section" style="background-image: url('https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=2000&auto=format&fit=crop'); padding: 120px 0; background-size: cover; background-position: center;">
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
        """
    },
    "shop.html": {
        "title": "Shop",
        "content": """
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
                    <div class="product-card minimal-card">
                        <img src="assets/I7.png" alt="The Twins">
                        <div class="card-info text-center" style="margin-top: 16px;">
                            <h3 class="product-name">The Twins</h3>
                            <p class="price" style="font-weight: 600;">Rs. 70,000.00</p>
                        </div>
                    </div>
                    <div class="product-card minimal-card">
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
        """
    },
    "product.html": {
        "title": "Product Description",
        "content": """
        <div class="container" style="padding-top: 120px; padding-bottom: 80px;">
            <div class="breadcrumb" style="margin-bottom: 40px; color: var(--color-text-muted); font-size: 0.9rem;">
                <a href="index.html">Home</a> / <a href="shop.html">Shop</a> / <span style="color: var(--color-text-main);">Closet Freshner-White Tea</span>
            </div>
            
            <div class="product-layout grid-2">
                <div class="product-gallery">
                    <div class="main-image-container" style="background: var(--color-bg-muted); padding: 40px;">
                        <img src="https://images.unsplash.com/photo-1602249367803-0c3f59cdfb1d?q=80&w=800&auto=format&fit=crop" alt="Product" id="main-product-img" style="mix-blend-mode: multiply; width: 100%;">
                    </div>
                    <div class="thumbnail-row" style="display: flex; gap: 16px; margin-top: 16px;">
                        <img src="https://images.unsplash.com/photo-1602249367803-0c3f59cdfb1d?q=80&w=200&auto=format&fit=crop" class="thumb active" onclick="document.getElementById('main-product-img').src=this.src" style="width: 80px; height: 80px; object-fit: cover; cursor: pointer; border: 1px solid var(--color-border);">
                        <img src="https://images.unsplash.com/photo-1596431326463-bd48bf1d5dc3?q=80&w=200&auto=format&fit=crop" class="thumb" onclick="document.getElementById('main-product-img').src=this.src" style="width: 80px; height: 80px; object-fit: cover; cursor: pointer;">
                        <img src="https://images.unsplash.com/photo-1620021316279-d3e913a52ab4?q=80&w=200&auto=format&fit=crop" class="thumb" onclick="document.getElementById('main-product-img').src=this.src" style="width: 80px; height: 80px; object-fit: cover; cursor: pointer;">
                    </div>
                </div>
                
                <div class="product-details" style="padding-left: 24px;">
                    <h1 class="title-md" style="margin-bottom: 8px;">Closet Freshner-White Tea</h1>
                    <p class="subtitle" style="color: var(--color-text-muted); margin-bottom: 24px;">Ginger, Rosmery, Musk</p>
                    
                    <p class="price" style="font-size: 1.5rem; font-weight: 500; margin-bottom: 32px;">₹ 1295.00</p>
                    
                    <div class="product-description" style="margin-bottom: 32px; color: var(--color-text-muted); line-height: 1.8;">
                        <p>Infuse your surroundings with the calm and refreshing aroma of White Tea. A perfect blend of subtle floral notes and a warm musk base, designed to evoke tranquility and relaxation.</p>
                    </div>
                    
                    <div class="quantity-selector" style="margin-bottom: 32px; display: flex; align-items: center; gap: 16px;">
                        <span style="text-transform: uppercase; font-size: 0.9rem; font-weight: 500;">Quantity</span>
                        <div class="qty-controls" style="display: flex; border: 1px solid var(--color-border);">
                            <button style="padding: 12px 16px; background: none; border: none; cursor: pointer;">-</button>
                            <input type="text" value="1" style="width: 40px; text-align: center; border: none; font-family: var(--font-body);">
                            <button style="padding: 12px 16px; background: none; border: none; cursor: pointer;">+</button>
                        </div>
                    </div>
                    
                    <div class="action-buttons" style="display: flex; gap: 16px;">
                        <button class="btn btn-solid" style="flex: 1;" onclick="window.location.href='cart.html'">ADD TO CART</button>
                        <button class="btn" style="padding: 0 24px;"><i data-lucide="heart"></i></button>
                    </div>
                    
                    <div class="accordion" style="margin-top: 48px; border-top: 1px solid var(--color-border);">
                        <div class="accordion-item" style="padding: 24px 0; border-bottom: 1px solid var(--color-border); display: flex; justify-content: space-between; cursor: pointer;">
                            <span style="font-weight: 500; text-transform: uppercase;">Details</span>
                            <i data-lucide="chevron-down"></i>
                        </div>
                        <div class="accordion-item" style="padding: 24px 0; border-bottom: 1px solid var(--color-border); display: flex; justify-content: space-between; cursor: pointer;">
                            <span style="font-weight: 500; text-transform: uppercase;">Shipping & Returns</span>
                            <i data-lucide="chevron-down"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        """
    },
    "cart.html": {
        "title": "Shopping Cart",
        "content": """
        <div class="container" style="padding-top: 120px; padding-bottom: 80px; max-width: 800px;">
            <h1 class="title-md text-center" style="margin-bottom: 48px;">Your Cart</h1>
            
            <div class="cart-items" style="border-top: 1px solid var(--color-border); border-bottom: 1px solid var(--color-border); padding: 24px 0;">
                <div class="cart-item" style="display: flex; align-items: center; gap: 24px;">
                    <img src="https://images.unsplash.com/photo-1602249367803-0c3f59cdfb1d?q=80&w=200&auto=format&fit=crop" style="width: 100px; height: 100px; object-fit: cover; background: var(--color-bg-muted);">
                    <div class="item-details" style="flex: 1;">
                        <h3 style="font-family: var(--font-heading); font-size: 1.2rem; margin-bottom: 4px;">Closet Freshner-White Tea</h3>
                        <p style="color: var(--color-text-muted); font-size: 0.9rem;">Size: Standard</p>
                    </div>
                    <div class="qty-controls" style="display: flex; border: 1px solid var(--color-border);">
                        <button style="padding: 8px 12px; background: none; border: none; cursor: pointer;">-</button>
                        <input type="text" value="1" style="width: 30px; text-align: center; border: none; font-family: var(--font-body);">
                        <button style="padding: 8px 12px; background: none; border: none; cursor: pointer;">+</button>
                    </div>
                    <div class="item-price" style="font-weight: 500; width: 100px; text-align: right;">
                        ₹ 1295.00
                    </div>
                    <button style="background: none; border: none; cursor: pointer; color: var(--color-text-muted);"><i data-lucide="x"></i></button>
                </div>
            </div>
            
            <div class="cart-summary" style="margin-top: 32px; text-align: right;">
                <div style="display: flex; justify-content: flex-end; gap: 48px; margin-bottom: 16px;">
                    <span style="font-weight: 500;">Subtotal</span>
                    <span style="font-weight: 500; font-size: 1.2rem;">₹ 1295.00</span>
                </div>
                <p style="color: var(--color-text-muted); font-size: 0.9rem; margin-bottom: 32px;">Taxes and shipping calculated at checkout</p>
                <a href="checkout.html" class="btn btn-solid">PROCEED TO CHECKOUT</a>
            </div>
        </div>
        """
    },
    "checkout.html": {
        "title": "Checkout",
        "content": """
        <div class="container" style="padding-top: 120px; padding-bottom: 80px;">
            <div class="grid-2" style="gap: 80px; align-items: start;">
                <div class="checkout-form">
                    <h2 class="title-sm" style="margin-bottom: 32px;">Contact Information</h2>
                    <input type="email" placeholder="Email Address" class="input-field" style="width: 100%; margin-bottom: 24px;">
                    
                    <h2 class="title-sm" style="margin-top: 48px; margin-bottom: 32px;">Shipping Address</h2>
                    <div style="display: flex; gap: 16px; margin-bottom: 16px;">
                        <input type="text" placeholder="First Name" class="input-field" style="flex: 1;">
                        <input type="text" placeholder="Last Name" class="input-field" style="flex: 1;">
                    </div>
                    <input type="text" placeholder="Address" class="input-field" style="width: 100%; margin-bottom: 16px;">
                    <input type="text" placeholder="Apartment, suite, etc. (optional)" class="input-field" style="width: 100%; margin-bottom: 16px;">
                    <div style="display: flex; gap: 16px; margin-bottom: 16px;">
                        <input type="text" placeholder="City" class="input-field" style="flex: 1;">
                        <select class="input-field" style="flex: 1; padding: 12px; border: 1px solid var(--color-border); font-family: var(--font-body);">
                            <option>India</option>
                        </select>
                        <input type="text" placeholder="PIN code" class="input-field" style="flex: 1;">
                    </div>
                    <input type="tel" placeholder="Phone" class="input-field" style="width: 100%; margin-bottom: 32px;">
                    
                    <h2 class="title-sm" style="margin-top: 48px; margin-bottom: 32px;">Payment Details</h2>
                    <input type="text" placeholder="Card Number" class="input-field" style="width: 100%; margin-bottom: 16px;">
                    <div style="display: flex; gap: 16px; margin-bottom: 32px;">
                        <input type="text" placeholder="Expiration Date (MM/YY)" class="input-field" style="flex: 1;">
                        <input type="text" placeholder="CVV" class="input-field" style="flex: 1;">
                    </div>
                    
                    <button class="btn btn-solid" style="width: 100%; padding: 16px;" onclick="placeOrder()">COMPLETE ORDER</button>
                </div>
                
                <div class="order-summary bg-muted" style="padding: 40px; border-radius: 8px;">
                    <h3 class="title-sm" style="margin-bottom: 24px;">Order Summary</h3>
                    
                    <div class="summary-items" style="margin-bottom: 24px;">
                        <div class="summary-item" style="display: flex; align-items: center; gap: 16px; margin-bottom: 16px;">
                            <div style="position: relative;">
                                <img src="https://images.unsplash.com/photo-1602249367803-0c3f59cdfb1d?q=80&w=100&auto=format&fit=crop" style="width: 64px; height: 64px; border-radius: 4px; border: 1px solid var(--color-border);">
                                <span style="position: absolute; top: -8px; right: -8px; background: var(--color-primary); color: white; width: 20px; height: 20px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.7rem;">1</span>
                            </div>
                            <div style="flex: 1;">
                                <p style="font-weight: 500; font-size: 0.9rem;">Closet Freshner-White Tea</p>
                                <p style="color: var(--color-text-muted); font-size: 0.8rem;">Standard</p>
                            </div>
                            <div style="font-weight: 500;">₹ 1295.00</div>
                        </div>
                    </div>
                    
                    <div style="border-top: 1px solid var(--color-border); padding-top: 24px; margin-bottom: 24px;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                            <span style="color: var(--color-text-muted);">Subtotal</span>
                            <span>₹ 1295.00</span>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span style="color: var(--color-text-muted);">Shipping</span>
                            <span>Calculated at next step</span>
                        </div>
                    </div>
                    
                    <div style="border-top: 1px solid var(--color-border); padding-top: 24px;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-weight: 600; font-size: 1.2rem;">Total</span>
                            <span style="font-weight: 600; font-size: 1.5rem;">₹ 1295.00</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        """
    },
    "about.html": {
        "title": "About Us",
        "content": """
        <!-- Hero Section -->
        <section class="hero hero-sm" style="background-image: url('assets/Hero 5.png');">
            <div class="hero-overlay"></div>
            <div class="container hero-content text-center" style="display: flex; align-items: center; justify-content: center;">
                <h1 class="title-lg text-white" style="letter-spacing: 0.1em; margin: 0; z-index: 2; position: relative;">OUR STORY</h1>
            </div>
        </section>

        <!-- Story Content -->
        <section class="section">
            <div class="container" style="max-width: 800px; text-align: center;">
                <h2 class="title-md" style="margin-bottom: 32px; font-family: var(--font-heading);">A Celebration of Nature</h2>
                <p style="color: var(--color-text-muted); line-height: 1.8; margin-bottom: 24px;">
                    Founded on the principles of purity and tranquility, SWA was born from a desire to bring the calming essence of nature indoors. Our journey began with a simple question: How can we recreate the feeling of a quiet walk through a blooming garden or the comforting embrace of a warm fireside in the comfort of our homes?
                </p>
                <p style="color: var(--color-text-muted); line-height: 1.8; margin-bottom: 48px;">
                    We meticulously source ethical, sustainable ingredients to craft fragrances that do more than just smell good—they evoke memories, shift moods, and transform spaces. Every product is hand-poured with intention, ensuring that our commitment to quality and environmental responsibility shines through.
                </p>
                <img src="assets/Rectangle 11 (1).png" style="width: 100%; margin-bottom: 48px; border-radius: 8px;">
                <h3 class="title-sm" style="margin-bottom: 24px;">Our Mission</h3>
                <p style="color: var(--color-text-muted); line-height: 1.8;">
                    To provide an exquisite sensory experience while giving back to the underprivileged. A portion of every purchase goes directly towards community uplifting initiatives, making your moment of peace a beacon of hope for someone else.
                </p>
            </div>
        </section>
        """
    },
    "mood.html": {"title": "Mood", "content": "<section class='section text-center' style='padding-top:120px;'><div class='container'><h1 class='title-lg' style='margin-bottom: 24px;'>Mood Collection</h1><p class='text-muted' style='margin-bottom:48px;'>Curated fragrances for every emotion.</p><div class='grid-4' id='mood-grid'></div></div></section>"},
    "fragrance.html": {"title": "Fragrance", "content": "<section class='section text-center' style='padding-top:120px;'><div class='container'><h1 class='title-lg' style='margin-bottom: 24px;'>Our Fragrances</h1><p class='text-muted' style='margin-bottom:48px;'>Explore our signature scents.</p><div class='grid-4' id='fragrance-grid'></div></div></section>"},
    "gift.html": {"title": "Gift Sets", "content": "<section class='section text-center' style='padding-top:120px;'><div class='container'><h1 class='title-lg' style='margin-bottom: 24px;'>Gift Sets</h1><p class='text-muted' style='margin-bottom:48px;'>Perfect gifts for your loved ones.</p><div class='grid-4' id='gift-grid'></div></div></section>"},
    "help.html": {"title": "Help", "content": "<section class='section text-center' style='padding-top:120px;'><div class='container' style='max-width:600px;'><h1 class='title-lg' style='margin-bottom: 24px;'>Help & FAQ</h1><div style='text-align:left; margin-bottom: 48px;'><h3 class='title-sm' style='margin-bottom: 16px;'>Shipping Policy</h3><p class='text-muted' style='margin-bottom: 32px;'>Orders are processed within 2-3 business days. Shipping times vary by location.</p><h3 class='title-sm' style='margin-bottom: 16px;'>Returns & Exchanges</h3><p class='text-muted' style='margin-bottom: 32px;'>We accept returns within 14 days of purchase for unused items in their original packaging.</p><h3 class='title-sm' style='margin-bottom: 16px;'>Contact Us</h3><p class='text-muted'>Email: support@swa-fragrances.com<br>Phone: +1 (800) 123-4567</p></div></div></section>"},
    "profile.html": {
        "title": "Profile",
        "content": """
        <section class="section text-center" style="padding: 120px 0;">
            <div class="container" style="max-width: 400px;">
                <h1 class="title-md" style="margin-bottom: 48px;">Login</h1>
                <input type="email" placeholder="Email" class="input-field" style="width: 100%; margin-bottom: 16px; padding: 12px; border: 1px solid var(--color-border);">
                <input type="password" placeholder="Password" class="input-field" style="width: 100%; margin-bottom: 24px; padding: 12px; border: 1px solid var(--color-border);">
                <button class="btn btn-solid" style="width: 100%; margin-bottom: 16px; padding: 16px;">SIGN IN</button>
                <a href="#" style="color: var(--color-text-muted); font-size: 0.9rem; text-decoration: underline;">Create account</a>
            </div>
        </section>
        """
    }
}

for filename, data in pages.items():
    with open(filename, 'w', encoding='utf-8') as f:
        f.write(html_template.format(title=data['title'], content=data['content']))

print("HTML files generated successfully.")

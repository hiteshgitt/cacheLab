// Shop logic for Multi-Page demonstration
// Focus: BFCache tracking and Debugging

const debugOverlay = document.getElementById('debug-overlay');
const bfStatusBadge = document.getElementById('bfcache-status');
const loadTypeEl = document.getElementById('load-type');
const bfMsgEl = document.getElementById('bf-msg');
const swStatusEl = document.getElementById('sw-status');

function updateDebug(msg, type = 'initial') {
    if (bfStatusBadge) bfStatusBadge.textContent = msg;
    if (loadTypeEl) loadTypeEl.textContent = type;
}

// --- BFCache Listeners ---
window.addEventListener('pageshow', (event) => {
    console.log('[BFCache] Page Show Event', event.persisted);
    
    if (event.persisted) {
        // Page was restored from BFCache (Back-Forward Cache)
        updateDebug('RESTORED FROM BFCACHE', 'Cache Hit');
        bfStatusBadge.style.background = 'var(--success)';
        if (bfMsgEl) bfMsgEl.innerHTML = '<i class="fas fa-magic"></i> Instant restoration from memory!';
    } else {
        // Normal Load
        updateDebug('NORMAL LOAD', 'Initial Load');
        bfStatusBadge.style.background = 'var(--accent-primary)';
        if (bfMsgEl) bfMsgEl.innerHTML = '<i class="fas fa-server"></i> Standard network or disk load.';
    }
});

// --- Cart State (L5: Object Cache) ---
let cart = JSON.parse(localStorage.getItem('ecostore_cart') || '[]');

function saveCart() {
    localStorage.setItem('ecostore_cart', JSON.stringify(cart));
    updateCartIcon();
}

function updateCartIcon() {
    const counts = document.querySelectorAll('.cart-count');
    counts.forEach(c => {
        c.textContent = cart.length;
        c.style.display = cart.length > 0 ? 'flex' : 'none';
    });
}

// --- Product Data Simulation ---
const products = [
    { id: 1, name: 'Sustain Bottles', price: '$22.00', img: 'https://images.unsplash.com/photo-1511405946472-a37e1b376b9a?w=400', gallery: ['https://images.unsplash.com/photo-1511405946472-a37e1b376b9a?w=100', 'https://images.unsplash.com/photo-1602143307185-8a1c5a7a5a4a?w=100'], desc: 'Keeps your drink cold for 24 hours. Minimalist design.' },
    { id: 2, name: 'Natural Soap', price: '$12.00', img: 'https://images.unsplash.com/photo-1547721064-da6cfb341d50?w=400', gallery: ['https://images.unsplash.com/photo-1547721064-da6cfb341d50?w=100', 'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=100'], desc: 'Handcrafted with organic oils. No plastic packaging.' },
    { id: 3, name: 'Bamboo Brush', price: '$1607613009820-a29f7bb81c04?w=400', img: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400', gallery: ['https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=100', 'https://images.unsplash.com/photo-1559599101-f097022f433e?w=100'], desc: 'Completely biodegradable. Soft bristles for care.' },
    { id: 4, name: 'Solar Charger', price: '$45.00', img: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400', gallery: ['https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=100', 'https://images.unsplash.com/photo-1617788131775-4316d262762e?w=100'], desc: 'Charge your devices anywhere with clean solar energy.' },
    { id: 5, name: 'Organic Tote', price: '$15.00', img: 'https://images.unsplash.com/photo-1544816153-12ad23d7560a?w=400', gallery: ['https://images.unsplash.com/photo-1544816153-12ad23d7560a?w=100', 'https://images.unsplash.com/photo-1597484662317-c87be12fff98?w=100'], desc: 'Strong enough for groceries, soft enough for a bag.' },
    { id: 6, name: 'Metal Straws', price: '$10.00', img: 'https://images.unsplash.com/photo-1545630325-a7732d84784a?w=400', gallery: ['https://images.unsplash.com/photo-1545630325-a7732d84784a?w=100'], desc: 'Stainless steel straws for your favorite drinks.' },
    { id: 7, name: 'Beeswax Wraps', price: '$18.00', img: 'https://images.unsplash.com/photo-1546733020-df97be3d6360?w=400', gallery: ['https://images.unsplash.com/photo-1546733020-df97be3d6360?w=100'], desc: 'Reusable alternative to plastic wrap. Natural and safe.' }
];

// --- Rendering Logic ---

// Grid View (index.html)
const grid = document.getElementById('shop-grid');
if (grid) {
    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <div class="product-img" style="background-image: url('${p.img}')"></div>
            <div class="product-info">
                <h3>${p.name}</h3>
                <p>${p.price}</p>
                <a href="/shop/product.html?id=${p.id}" class="btn btn-outline btn-small">View Details</a>
            </div>
        </div>
    `).join('');
}

// Product Detail View (product.html)
const detailContainer = document.getElementById('product-showcase-container');
if (detailContainer) {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id')) || 1;
    const product = products.find(p => p.id === id) || products[0];

    document.title = `${product.name} | EcoStore Pro`;

    detailContainer.innerHTML = `
        <section class="product-showcase">
            <div class="product-gallery-container">
                <div class="product-gallery-main" id="main-gallery-img" style="background-image: url('${product.img}')"></div>
                ${product.gallery ? `
                    <div class="product-gallery-thumbs">
                        <div class="thumb active" style="background-image: url('${product.img}')" data-img="${product.img}"></div>
                        ${product.gallery.map(img => `
                            <div class="thumb" style="background-image: url('${img}')" data-img="${img}"></div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
            <div class="product-content">
                <h1>${product.name}</h1>
                <p class="price">${product.price}</p>
                <div class="product-desc">
                    <p>${product.desc || 'Quality sustainable product for your everyday needs.'}</p>
                </div>
                <button class="btn btn-primary btn-large">Add to Cart</button>
            </div>
        </section>
    `;

    // Gallery Click Handler
    const thumbs = detailContainer.querySelectorAll('.thumb');
    const mainImg = detailContainer.querySelector('#main-gallery-img');
    thumbs.forEach(thumb => {
        thumb.addEventListener('mouseenter', () => {
            thumbs.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            mainImg.style.backgroundImage = `url('${thumb.dataset.img}')`;
        });
    });

    // Add to Cart Handler
    const cartBtn = detailContainer.querySelector('.btn-primary');
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            cart.push(product.id);
            saveCart();
            
            // Visual feedback
            const originalText = cartBtn.innerHTML;
            cartBtn.innerHTML = '<i class="fas fa-check"></i> Added To Cart!';
            cartBtn.classList.add('btn-success');
            setTimeout(() => {
                cartBtn.innerHTML = originalText;
                cartBtn.classList.remove('btn-success');
            }, 2000);
        });
    }
}

// --- Multi-Cache Demo Tools ---
function injectLabDashboard() {
    const labPanel = document.createElement('div');
    labPanel.className = 'cache-lab-panel card';
    labPanel.innerHTML = `
        <div class="lab-header">
            <h4><i class="fas fa-flask"></i> Cache Lab Tools</h4>
        </div>
        <div class="lab-controls">
            <div class="control-row">
                <button id="test-http-cache" class="btn btn-outline btn-small"><i class="fas fa-sync"></i> Test HTTP Cache</button>
                <button id="toggle-sw-offline" class="btn btn-outline btn-small"><i class="fas fa-wifi"></i> Toggle Offline SW</button>
            </div>
            <div class="lab-log" id="lab-log">
                <p class="log-placeholder">Click a tool to start testing...</p>
            </div>
        </div>
    `;
    
    const container = document.querySelector('.shop-container');
    if (container) container.prepend(labPanel);

    // HTTP Cache Test
    document.getElementById('test-http-cache')?.addEventListener('click', async () => {
        const log = document.getElementById('lab-log');
        log.innerHTML = `<p class="entry-info">Fetching simulated data...</p>`;
        
        const start = performance.now();
        // Vite serves this asset. We'll fetch it to show cache hits.
        await fetch('/style.css' + (window.location.hostname === 'localhost' ? '' : '?v=demo'));
        const end = performance.now();
        const duration = (end - start).toFixed(2);
        
        log.innerHTML = `
            <p class="entry-success"><i class="fas fa-check-circle"></i> Load Time: ${duration}ms</p>
            <p class="entry-tip">${duration < 5 ? 'Status: 200 (from disk cache)' : 'Status: 200 (from network)'}</p>
        `;
    });

    // Offline SW Toggle
    document.getElementById('toggle-sw-offline')?.addEventListener('click', () => {
        const log = document.getElementById('lab-log');
        const isOffline = localStorage.getItem('sw-offline-sim') === 'true';
        localStorage.setItem('sw-offline-sim', !isOffline);
        
        log.innerHTML = `
            <p class="entry-warn"><i class="fas fa-power-off"></i> SW Offline Mode: ${!isOffline ? 'ON' : 'OFF'}</p>
            <p class="entry-tip">Try refreshing this internal page now!</p>
        `;
    });
}

setTimeout(() => {
    injectLabDashboard();
    updateCartIcon();
}, 500);

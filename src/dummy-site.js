// Dummy Shop Implementation for Demonstration
import { slides } from './content.js';

export function initDummyShop(container) {
  if (!container) return;

  container.innerHTML = `
    <div class="shop-demo">
      <div class="shop-header">
        <h3><i class="fas fa-shopping-cart"></i> EcoStore Pro <span class="badge">Demo Site</span></h3>
        <p>This is a live simulation. Use the buttons below to see caching in action.</p>
      </div>
      
      <div class="shop-controls">
        <button id="shop-load" class="btn btn-primary"><i class="fas fa-sync"></i> Refresh Page</button>
        <button id="shop-offline" class="btn btn-outline"><i class="fas fa-wifi-slash"></i> Simulate Offline</button>
        <button id="shop-clear" class="btn btn-outline"><i class="fas fa-trash"></i> Clear All Caches</button>
      </div>

      <div class="shop-status-panel">
        <div class="status-item" id="status-network">
          <span class="dot"></span> Network: <span class="val">Online</span>
        </div>
        <div class="status-item" id="status-source">
          <span class="dot"></span> Load Source: <span class="val">Initial...</span>
        </div>
        <div class="status-item" id="status-speed">
          <span class="dot"></span> Load Speed: <span class="val">0ms</span>
        </div>
      </div>

      <div class="shop-grid" id="product-grid">
        <!-- Products will be injected here -->
      </div>

      <div class="shop-console" id="shop-console">
        <p class="console-title">Execution Log:</p>
        <div class="log-entries"></div>
      </div>
    </div>
  `;

  const products = [
    { id: 1, name: 'Sustain Bottles', price: '$22', img: 'https://images.unsplash.com/photo-1602143307185-8a1c5a7a5a4a?w=100' },
    { id: 2, name: 'Natural Soap', price: '$12', img: 'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=100' },
    { id: 3, name: 'Bamboo Brush', price: '$8', img: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=100' }
  ];

  function log(msg, type = 'info') {
    const entries = container.querySelector('.log-entries');
    const entry = document.createElement('div');
    entry.className = `log-entry entry-${type}`;
    entry.innerHTML = `<span class="timestamp">${new Date().toLocaleTimeString()}</span> ${msg}`;
    entries.prepend(entry);
  }

  function renderProducts() {
    const grid = container.querySelector('#product-grid');
    grid.innerHTML = products.map(p => `
      <div class="product-card">
        <div class="product-img" style="background-image: url('${p.img}')"></div>
        <div class="product-info">
          <h4>${p.name}</h4>
          <p>${p.price}</p>
        </div>
      </div>
    `).join('');
  }

  // --- Core Simulation Logic ---
  async function simulateLoad() {
    const start = performance.now();
    const sourceEl = container.querySelector('#status-source .val');
    const speedEl = container.querySelector('#status-speed .val');
    
    // Simulate Network Latency if "Online"
    const isOffline = container.querySelector('#status-network .val').textContent === 'Offline';
    
    if (isOffline) {
      log('Request Intercepted by Service Worker!', 'success');
      sourceEl.textContent = 'Service Worker (Offline)';
    } else {
      const isCached = localStorage.getItem('demo-site-visited');
      if (isCached) {
        log('Loaded from Browser Cache (Disk/Memory)', 'success');
        sourceEl.textContent = 'HTTP Cache';
      } else {
        log('Initial Load from Server', 'info');
        sourceEl.textContent = 'Origin Server';
        localStorage.setItem('demo-site-visited', 'true');
        await new Promise(r => setTimeout(r, 800)); // Sim network lag
      }
    }

    const end = performance.now();
    speedEl.textContent = `${(end - start).toFixed(0)}ms`;
    renderProducts();
  }

  // Event Listeners
  container.querySelector('#shop-load').addEventListener('click', simulateLoad);

  container.querySelector('#shop-offline').addEventListener('click', (e) => {
    const val = container.querySelector('#status-network .val');
    const isOffline = val.textContent === 'Offline';
    val.textContent = isOffline ? 'Online' : 'Offline';
    e.target.innerHTML = isOffline ? '<i class="fas fa-wifi-slash"></i> Simulate Offline' : '<i class="fas fa-wifi"></i> Go Online';
    log(`Network status changed to ${val.textContent}`, 'info');
  });

  container.querySelector('#shop-clear').addEventListener('click', () => {
    localStorage.removeItem('demo-site-visited');
    log('Cache Cleared. Next load will be "Fresh".', 'warn');
  });

  // Init
  simulateLoad();
}

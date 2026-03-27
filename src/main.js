import '../style.css'
import { slides } from './content.js'
import { initDummyShop } from './dummy-site.js'

// --- State ---
let currentView = 'intro';
const viewOrder = ['intro', 'memory', 'browser', 'bfcache', 'sw', 'object', 'cdn', 'server', 'invalidation', 'dummy', 'lab'];

// --- DOM Elements ---
const contentViewer = document.querySelector('#content-viewer');
const titleEl = document.querySelector('#current-title');
const navItems = document.querySelectorAll('.nav-item');
const btnNext = document.querySelector('#btn-next');
const btnPrint = document.querySelector('#btn-print');

// --- View Management ---
function updateView(viewId) {
    const slide = slides[viewId];
    if (!slide) return;

    currentView = viewId;
    
    // Smooth Transition
    contentViewer.style.opacity = '0';
    setTimeout(() => {
        contentViewer.innerHTML = slide.content;
        titleEl.textContent = slide.title; // Keep title update here

        // Inject FAQs as accordion
        if (slide.faqs && slide.faqs.length > 0) {
            const faqSection = document.createElement('div');
            faqSection.className = 'faq-accordion-container';
            faqSection.innerHTML = `
                <div class="faq-header">
                    <h3><i class="fas fa-question-circle"></i> Expert FAQ (Layer Specific)</h3>
                    <p>Click to expand technical details</p>
                </div>
                <div class="faq-list">
                    ${slide.faqs.map((f, i) => `
                        <div class="faq-item">
                            <button class="faq-question" id="faq-btn-${i}">
                                <span>${f.q}</span>
                                <i class="fas fa-chevron-down"></i>
                            </button>
                            <div class="faq-answer">
                                <p>${f.a}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
            // Ensure there's a .slide element to append to, or append directly to contentViewer
            const slideContentEl = contentViewer.querySelector('.slide');
            if (slideContentEl) {
                slideContentEl.appendChild(faqSection);
            } else {
                contentViewer.appendChild(faqSection);
            }

            // Add Click Handlers
            faqSection.querySelectorAll('.faq-question').forEach(btn => {
                btn.addEventListener('click', () => {
                    const item = btn.parentElement;
                    const isOpen = item.classList.contains('active');
                    
                    // Close others (optional, keeping it one-at-a-time for PPT feel)
                    faqSection.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
                    
                    if (!isOpen) item.classList.add('active');
                });
            });
        }
        
        contentViewer.style.opacity = '1';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 200);

    // Update Sidebar
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === viewId);
    });

    // Update "Next" button text
    const nextIdx = viewOrder.indexOf(viewId) + 1;
    if (nextIdx < viewOrder.length) {
        btnNext.innerHTML = `Next Layer <i class="fas fa-arrow-right"></i>`;
        btnNext.style.display = 'flex';
    } else {
        btnNext.style.display = 'none';
    }

    // Scroll to top
    window.scrollTo(0, 0);

    // Initialize Lab if needed
    if (view === 'lab') {
        initLab();
    }

    // Initialize Dummy Shop if needed
    if (view === 'dummy') {
        const container = document.querySelector('#dummy-shop-container');
        initDummyShop(container);
    }
}

// --- Next Button ---
btnNext.addEventListener('click', () => {
    const currentIdx = viewOrder.indexOf(currentView);
    const nextIdx = (currentIdx + 1) % viewOrder.length;
    updateView(viewOrder[nextIdx]);
});

// --- Sidebar Clicks ---
navItems.forEach(item => {
    item.addEventListener('click', () => {
        updateView(item.dataset.view);
    });
});

// --- PDF Export (Print All Slides) ---
btnPrint.addEventListener('click', () => {
    // Create a temporary container for all slides
    const printRoot = document.createElement('div');
    printRoot.id = 'print-root';
    printRoot.style.position = 'absolute';
    printRoot.style.top = '0';
    printRoot.style.left = '0';
    printRoot.style.width = '100%';
    printRoot.style.zIndex = '-1000';
    
    // Inject all slides
    viewOrder.forEach(view => {
        if (view === 'lab') return; // Skip lab in PDF
        const slideDiv = document.createElement('div');
        slideDiv.classList.add('slide');
        slideDiv.innerHTML = `
            <span class="slide-category">${slides[view].category}</span>
            <h2>${slides[view].title}</h2>
            ${slides[view].content}
        `;
        printRoot.appendChild(slideDiv);
    });

    document.body.appendChild(printRoot);
    
    // Trigger print
    window.print();

    // Cleanup
    setTimeout(() => {
        document.body.removeChild(printRoot);
    }, 1000);
});

// --- Lab Logic ---
function logToConsole(message, type = 'info') {
    const consoleEl = document.querySelector('#lab-console');
    if (!consoleEl) return;

    const line = document.createElement('div');
    line.classList.add('console-line');
    line.innerHTML = `<span class="tag tag-${type}">${type.toUpperCase()}</span> ${message}`;
    consoleEl.prepend(line);
}

function initLab() {
    const btnRegSw = document.querySelector('#lab-sw-reg');
    const btnUnregSw = document.querySelector('#lab-sw-unreg');
    const btnFetchHit = document.querySelector('#lab-fetch-hit');
    const btnFetchMiss = document.querySelector('#lab-fetch-miss');
    const btnIdbWrite = document.querySelector('#lab-idb-write');
    const btnIdbClear = document.querySelector('#lab-idb-clear');

    btnRegSw?.addEventListener('click', async () => {
        if ('serviceWorker' in navigator) {
            try {
                await navigator.serviceWorker.register('/sw.js');
                logToConsole('Service Worker Registered Successfully!', 'success');
            } catch (e) {
                logToConsole('Failed to register SW: ' + e.message, 'warn');
            }
        }
    });

    btnUnregSw?.addEventListener('click', async () => {
        const regs = await navigator.serviceWorker.getRegistrations();
        for(let r of regs) await r.unregister();
        logToConsole('Service Worker Unregistered.', 'warn');
    });

    btnFetchHit?.addEventListener('click', async () => {
        const start = performance.now();
        // Vite handles assets. We'll fetch a local resource multiple times.
        await fetch('/style.css' + (window.location.hostname === 'localhost' ? '' : '?v=cached'));
        const end = performance.now();
        logToConsole(`Fetched style.css in ${(end-start).toFixed(2)}ms (Likely Browser Cache Hit)`, 'success');
    });

    btnFetchMiss?.addEventListener('click', async () => {
        const start = performance.now();
        await fetch('/style.css?t=' + Date.now());
        const end = performance.now();
        logToConsole(`Fetched style.css with Cache-Busting in ${(end-start).toFixed(2)}ms (Cache Miss)`, 'info');
    });

    btnIdbWrite?.addEventListener('click', () => {
        localStorage.setItem('cache-lab-demo', JSON.stringify({timestamp: Date.now(), data: "Sample Data"}));
        logToConsole('Wrote Sample Data to LocalStorage Object Cache.', 'success');
    });

    btnIdbClear?.addEventListener('click', () => {
        localStorage.clear();
        logToConsole('Storage Cleared.', 'warn');
    });
}

// Initialize First View
updateView('intro');

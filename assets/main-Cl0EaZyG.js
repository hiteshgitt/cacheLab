import"./style-hN6PAJtf.js";var e={intro:{title:`Multi-Level Caching`,category:`Architecture Overview`,content:`
      <div class="slide">
        <span class="slide-category">The Big Picture</span>
        <h2>Why Layered Caching?</h2>
        <div class="card">
          <p>Modern web performance isn't about one cache; it's about a <strong>coordinated hierarchy</strong>. Each layer has a specific job, from instant UI state to global content delivery.</p>
        </div>
        <div class="grid">
          <div class="card">
            <div class="card-title"><i class="fas fa-bolt"></i> Speed</div>
            <p>Reducing latency by serving data from the closest possible source (Memory > Disk > Edge > Origin).</p>
          </div>
          <div class="card">
            <div class="card-title"><i class="fas fa-server"></i> Scalability</div>
            <p>Offloading origin servers to handle thousands of concurrent users without breaking.</p>
          </div>
        </div>
        <div class="card">
          <div class="card-title"><i class="fas fa-layer-group"></i> The 7 Layers we'll cover:</div>
          <ol style="margin-left: 1.5rem; color: var(--text-secondary); line-height: 2;">
            <li><strong>L1: Memory Cache</strong> (Internal Browser)</li>
            <li><strong>L2: BFCache</strong> (Back-Forward Snapshot)</li>
            <li><strong>L3: HTTP Browser Cache</strong> (Disk/Disk Cache)</li>
            <li><strong>L4: Service Worker Cache</strong> (PWA/Offline)</li>
            <li><strong>L5: Object Cache</strong> (IndexedDB/Storage)</li>
            <li><strong>L6: CDN / Edge Cache</strong> (Global Proxy)</li>
            <li><strong>L7: Server Object Cache</strong> (Backend Redis)</li>
          </ol>
        </div>

        <div class="card workflow-card">
          <div class="card-title"><i class="fas fa-route"></i> The Global Request Workflow</div>
          <div class="workflow-list">
            <div class="workflow-step">
              <strong>1. Browser RAM (L1)</strong>
              <span>Checks if the file is in local memory. (0ms)</span>
              <div class="outcome outcome-hit">HIT ➔ Serve instanly</div>
            </div>
            <div class="workflow-step">
              <strong>2. Service Worker (L4)</strong>
              <span>Intercepts the request to check local programmable storage.</span>
            </div>
            <div class="workflow-step">
              <strong>3. HTTP Cache (L3)</strong>
              <span>Checks for valid local copies on the SSD.</span>
            </div>
            <div class="workflow-step">
              <strong>4. CDN Edge (L6)</strong>
              <span>Hits the closest global server if local fails.</span>
            </div>
            <div class="workflow-step">
              <strong>5. Origin Server (L7)</strong>
              <span>Final fallback to your server's Redis or Database.</span>
            </div>
          </div>
        </div>
      </div>
    `,faqs:[{q:`What is web caching?`,a:`Storing copies of files (HTML, CSS, JS, images) in temporary storage to speed up future requests.`},{q:`Why is caching important?`,a:`It reduces page load time, saves bandwidth, and decreases server load.`},{q:`What is a 'Cache Hit'?`,a:`When requested data is found in the cache and served immediately.`},{q:`What is a 'Cache Miss'?`,a:`When requested data is NOT in the cache and must be fetched from the origin.`},{q:`Does caching use more storage?`,a:`Yes, it uses a small amount of disk or RAM on the user's device or server.`},{q:`Can caching make a site slower?`,a:`Only if configured poorly (e.g., checking for updates too frequently over a slow network).`},{q:`Is caching safe for data?`,a:`Public data is safe; sensitive personal data should be marked 'private' or 'no-store'.`},{q:`What is TTL?`,a:`Time to Live: The duration a cached file is considered fresh before it must be re-validated.`},{q:`What is a 'Cold Cache'?`,a:`An empty cache that hasn't stored any data yet (typically after a clear-out).`},{q:`Does caching affect SEO?`,a:`Yes, faster sites rank better on Google, and caching is the #1 way to speed up a site.`}]},memory:{title:`Memory Cache`,category:`Layer 1: Volatile Fetch`,content:`
      <div class="slide">
        <span class="slide-category">Layer 1: Memory Cache</span>
        <h2>Memory Cache <span class="priority priority-high">Priority: Immediate</span></h2>
        
        <div class="card">
          <div class="card-title">What is it?</div>
          <p>The fastest cache layer. It stores resources (Images, Scripts, Fonts) in the browser's RAM for the duration of the current session/tab.</p>
          <p style="margin-top:0.5rem; font-size: 0.9rem; color: var(--text-secondary);"><strong>Impact:</strong> 0ms access time. Used for frequently accessed assets or Base64 encoded data.</p>
        </div>

        <div class="card workflow-card">
          <div class="card-title"><i class="fas fa-stream"></i> Memory Fetch Lifecycle</div>
          <div class="workflow-list">
            <div class="workflow-step">
              <strong>1. Resource Request</strong>
              <span>Browser starts fetching a script or image.</span>
            </div>
            <div class="workflow-step">
              <strong>2. RAM Look-up</strong>
              <span>Internal engine checks volatile memory pool.</span>
              <div class="outcome outcome-hit">HIT ➔ 0ms Restoration</div>
            </div>
            <div class="workflow-step">
              <strong>3. Resource Hand-off</strong>
              <span>File is fed into the rendering engine immediately.</span>
            </div>
            <div class="workflow-step">
              <strong>4. Eviction Check</strong>
              <span>If RAM is low, L1 is cleared to make room for active tabs.</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-title"><i class="fas fa-memory"></i> How it works</div>
          <p>Unlike other layers, Memory Cache is managed almost entirely by the browser engine (Blink/WebKit). It doesn't survive a tab close or a browser restart.</p>
          <ul style="margin-top: 0.5rem; font-size: 0.85rem;">
            <li><strong>Volatility:</strong> Cleared immediately when the tab is closed.</li>
            <li><strong>Selection:</strong> The browser automatically picks small or critical files to keep in RAM.</li>
          </ul>
        </div>

        <div class="card">
          <div class="card-title"><i class="fas fa-code"></i> Where to write the code?</div>
          <p><strong>Location:</strong> Your HTML <code>&lt;head&gt;</code>.</p>
          <p>While the browser manages RAM, you can <strong>Hint</strong> it using Preload. This forces the asset into Memory Cache as the very first priority.</p>
          &lt;pre&gt;&lt;code&gt;&lt;!-- In index.html --&gt;
&lt;link rel="preload" href="hero.webp" as="image"&gt;
&lt;link rel="preload" href="critical.js" as="script"&gt;&lt;/code&gt;&lt;/pre&gt;
          <div class="code-explanation">
            <strong>Key Logic:</strong> This "warm-up" ensures that when the browser actualy needs the file 2 seconds later, it's already sitting in RAM (L1) with 0ms latency.
          </div>
        </div>

        <div class="card">
          <div class="card-title"><i class="fas fa-list-ul"></i> Layer Comparison Cheat Sheet</div>
          <div style="overflow-x: auto; margin-top: 1rem;">
            <table style="width: 100%; border-collapse: collapse; font-size: 0.8rem; color: var(--text-secondary);">
              <thead>
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.1); text-align: left;">
                  <th style="padding: 0.5rem;">Feature</th>
                  <th style="padding: 0.5rem;">Memory (L1)</th>
                  <th style="padding: 0.5rem;">Browser (L3)</th>
                  <th style="padding: 0.5rem;">Worker (L4)</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                  <td style="padding: 0.5rem; font-weight: bold; color: white;">Location</td>
                  <td style="padding: 0.5rem;">RAM</td>
                  <td style="padding: 0.5rem;">Disk/SSD</td>
                  <td style="padding: 0.5rem;">LocalStorage API</td>
                </tr>
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                  <td style="padding: 0.5rem; font-weight: bold; color: white;">Expires</td>
                  <td style="padding: 0.5rem;">On Close</td>
                  <td style="padding: 0.5rem;">On Header Date</td>
                  <td style="padding: 0.5rem;">Never (Manual)</td>
                </tr>
                <tr>
                  <td style="padding: 0.5rem; font-weight: bold; color: white;">Control</td>
                  <td style="padding: 0.5rem;">Automatic</td>
                  <td style="padding: 0.5rem;">Server-Side</td>
                  <td style="padding: 0.5rem;">JavaScript</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `,faqs:[{q:`Is Memory Cache faster than Disk Cache?`,a:`Yes, exponentially! Memory (RAM) access is sub-microsecond, while Disk (SSD/HDD) requires I/O operations.`},{q:`Can I control what goes into Memory Cache?`,a:`Not directly via headers. The browser engine decides based on file size and usage frequency.`},{q:`Does Memory Cache survive a refresh?`,a:`Usually yes, but it is cleared if the browser needs memory for other tabs or if the tab is closed.`},{q:`What status code does it show in DevTools?`,a:`It shows 200, but the 'Size' column will explicitly say '(from memory cache)'.`},{q:`Does it work offline?`,a:`Yes, if the asset is already in RAM, it is served instantly even if the network is pulled.`},{q:`Can I disable Memory Cache?`,a:`Only by disabling all caching in DevTools, or by using 'no-store' headers which prevent the browser from keeping the file at all.`},{q:`What is the size limit?`,a:`It's dynamic. The browser adjusts it based on your total available system RAM.`},{q:`Is Memory Cache per tab or per browser?`,a:`It is often per-process, meaning a resource in one tab might be available to another from the same origin.`},{q:`Why do my images show 'memory cache' on every click?`,a:`Because they are small enough and accessed frequently enough that the browser keeps them in RAM for speed.`},{q:`Is it the same as the BFCache?`,a:`No. Memory Cache stores individual files; BFCache stores the entire rendered page state.`}]},browser:{title:`HTTP Browser Cache`,category:`Layer 3: Resource Caching`,content:`
      <div class="slide">
        <span class="slide-category">Layer 3: Browser Cache</span>
        <h2>HTTP Caching <span class="priority priority-high">Priority: Critical</span></h2>
        
        <div class="card">
          <div class="card-title">What is it?</div>
          <p>The browser's automatic mechanism for storing static assets (CSS, JS, Images) based on HTTP response headers.</p>
          <p style="margin-top:0.5rem; font-size: 0.9rem; color: var(--text-secondary);"><strong>Impact:</strong> Reduces server bandwidth by 60-90% for returning users. Page loads drop from 2s to 300ms.</p>
        </div>

        <div class="card workflow-card">
          <div class="card-title"><i class="fas fa-sync-alt"></i> HTTP Revalidation Lifecycle</div>
          <div class="workflow-list">
            <div class="workflow-step">
              <strong>1. Freshness Check</strong>
              <span>Browser checks 'max-age'. If fresh, it loads from disk (200).</span>
            </div>
            <div class="workflow-step">
              <strong>2. Conditional Request</strong>
              <span>If stale, browser sends 'If-None-Match: [ETag]' to server.</span>
            </div>
            <div class="workflow-step">
              <strong>3. Server Verification</strong>
              <span>Server compares ETag with the current file version.</span>
            </div>
            <div class="workflow-step">
              <strong>4. Result</strong>
              <div class="outcome outcome-hit">304 Not Modified ➔ Use local disk copy</div>
              <div class="outcome outcome-miss">200 OK ➔ Download new version</div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-title"><i class="fas fa-shield-alt"></i> Validation (ETags / 304)</div>
          <p>This is how the browser avoids downloading the whole file if it hasn't changed.</p>
          <ul style="margin-top: 0.5rem; font-size: 0.85rem;">
            <li><strong>Etag:</strong> A unique ID (e.g., <code>"v2.1"</code>) the server gives for a file.</li>
            <li><strong>304 Response:</strong> Zero-byte response telling browser 'Use local copy'.</li>
          </ul>
        </div>

        <div class="card">
          <div class="card-title"><i class="fas fa-code"></i> Implementation Code</div>
          <p><strong>Where to write:</strong> Server configuration (Nginx, Apache, Node.js) or Middleware.</p>
          <pre><code>// Nginx Config (~/nginx.conf)
location ~* \\.(js|css|png|jpg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}

// Node.js (Express Middleware)
app.use(express.static('public', {
  maxAge: '1y',
  immutable: true
}));</code></pre>
          <div class="code-explanation">
            <strong>Key Logic:</strong> These headers tell the browser that the asset is "Immutable" (never changes) for 1 year. Use hashing (e.g., <code>style.v2.css</code>) to break this cache when you update your code.
          </div>
        </div>

        <div class="card">
          <div class="card-title">Common Issue: Stale Content</div>
          <p>The "Sticky" Asset: When you update a file but the user's browser still has the old version.</p>
          <div style="margin-top: 1rem; color: var(--success);">
            <strong>Resolution:</strong> Use "Filename Hashing" (e.g., <code>main.a7b8c9.js</code>). When content changes, the URL changes, bypassing the cache.
          </div>
        </div>
      </div>
    `,faqs:[{q:`Difference between Browser Cache and HTTP Cache?`,a:`None. They refer to the same standard mechanism managed via HTTP headers.`},{q:`Where are files physically stored?`,a:`In the browser's local profile directory on your SSD/HDD.`},{q:`Difference between 200 (from cache) and 304 Not Modified?`,a:`200 (from cache) is 'Zero Network'—it never even asks the server. 304 is 'Validation'—it asks the server 'Is this old?', and the server says 'No, use your copy'.`},{q:`Is 'no-cache' mean don't cache?`,a:`No! It means 'Cache it, but check with the server before using it (must revalidate)'.`},{q:`What happens if disk is full?`,a:`The browser automatically deletes the oldest, least-used items to make room.`},{q:`Difference between 'max-age' and 's-maxage'?`,a:`'max-age' is for the browser; 's-maxage' is specific to CDNs/Proxies.`},{q:`Is the browser cache the same across private/incognito?`,a:`No, Incognito usually has a separate, temporary cache that is deleted on window close.`},{q:`Does clearing history clear the cache?`,a:`Only if you specifically select the 'Cached images and files' checkbox.`},{q:`How large can the browser cache be?`,a:`Typically up to 10% of your free disk space, managed automatically by the OS.`},{q:`Can I see the browser cache contents?`,a:`Yes, in Chrome by navigating to <code>chrome://cache</code> (limited) or using DevTools Application tab.`},{q:`What is 'Immutable' caching?`,a:`A setting (<code>Cache-Control: immutable</code>) that tells the browser a file will NEVER change, so don't even check for updates.`},{q:`Does 'no-cache' mean don't cache?`,a:`No! It means 'Cache it, but check with the server before using it'. Use 'no-store' to fully prevent caching.`}]},bfcache:{title:`Back-Forward Cache`,category:`Layer 2: UX Optimization`,content:`
      <div class="slide">
        <span class="slide-category">Layer 2: BFCache</span>
        <h2>BF Cache (Back-Forward) <span class="priority priority-high">Priority: High</span></h2>
        
        <div class="card">
          <div class="card-title">What is it?</div>
          <p>An in-memory snapshot of the entire page state (DOM + JS heap) that allows instant restoration when using the Back/Forward buttons.</p>
          <p style="margin-top:0.5rem; font-size: 0.9rem; color: var(--text-secondary);"><strong>Impact:</strong> Makes 19.5% of navigations instantaneous. Improves core vitals (LCP/FID).</p>
        </div>

        <div class="card workflow-card">
          <div class="card-title"><i class="fas fa-history"></i> BFCache Restoration Flow</div>
          <div class="workflow-list">
            <div class="workflow-step">
              <strong>1. Back Button Click</strong>
              <span>User triggers browser 'Back' or 'Forward' navigation.</span>
            </div>
            <div class="workflow-step">
              <strong>2. Snapshot Look-up</strong>
              <span>Browser checks if the previous page state is still in RAM.</span>
              <div class="outcome outcome-hit">HIT ➔ Instant "Alive" Restoration</div>
            </div>
            <div class="workflow-step">
              <strong>3. Execution Resume</strong>
              <span>JS heap and DOM state are unpaused exactly where they left off.</span>
            </div>
            <div class="workflow-step">
              <strong>4. pageshow Event</strong>
              <span>App re-initializes volatile state (like WebSockets).</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-title"><i class="fas fa-code"></i> Implementation Code</div>
          <p><strong>Where to write:</strong> Application Entry Point (Main JS) or Header. BFCache is automatic if not blocked.</p>
          <pre><code>// In main.js - Use Visibility APIs instead of 'unload'
window.addEventListener('pagehide', (event) => {
  if (event.persisted) {
    console.log('Page might be entering BFCache');
  }
});

window.addEventListener('pageshow', (event) => {
  if (event.persisted) {
    console.log('Page restored from BFCache');
  }
});</code></pre>
          <div class="code-explanation">
            <strong>Key Logic:</strong> The <code>pageshow</code> event's <code>persisted</code> property is <code>true</code> if the page came from BFCache. This allows you to re-initialize any state (like WebSockets) that doesn't persist in memory snapshots. Avoiding <code>onunload</code> listeners is the #1 way to ensure BFCache works.
          </div>
        </div>

        <div class="card">
          <div class="card-title">Common Issue: BFCache Blockers</div>
          <ul>
            <li>Using the <code>unload</code> event listener (High impact blocker).</li>
            <li>Open WebSockets or active Fetch requests.</li>
          </ul>
          <div style="margin-top: 1rem; color: var(--success);">
            <strong>Resolution:</strong> Remove all <code>window.onunload</code> usage. Use <code>visibilitychange</code> for cleanup.
          </div>
        </div>
      </div>
    `,faqs:[{q:`Why is BFCache called 'Instant'?`,a:`Because it restores the memory of the previous page without any network or rendering cycles.`},{q:`Does BFCache re-run JavaScript?`,a:`No. It pauses execution on navigation away and resumes it exactly where it left off on return.`},{q:`Does 'onunload' block BFCache?`,a:`Yes. Using <code>window.onunload</code> is the #1 reason pages fail to enter BFCache.`},{q:`How long does a page stay in BFCache?`,a:`Usually 3-10 minutes, or until memory pressure forces the browser to discard it.`},{q:`Can I detect BFCache restoration?`,a:`Yes, use the <code>pageshow</code> event and check if <code>event.persisted</code> is true.`},{q:`Does BFCache work for HTTPS?`,a:`Yes, modern browsers support BFCache for secure pages as long as criteria are met.`},{q:`Is BFCache same as the HTTP Cache?`,a:`No. HTTP Cache stores files; BFCache stores the 'Live' state of the page (DOM/JS heap).`},{q:`What is '101 Switching Protocols' in DevTools?`,a:`It's a WebSocket connection. In development, it's used for HMR (Hot Module Replacement), but it can block BFCache if not closed properly.`},{q:`Do WebSockets block BFCache?`,a:`Usually yes. Open connections must be closed for a page to be BFCache eligible.`},{q:`What should I use instead of 'unload'?`,a:`Use <code>pagehide</code> or the <code>Visibility API</code> for cleanup logic.`},{q:`How much memory does BFCache use?`,a:`It varies by browser, but it's carefully capped to prevent OS slow-downs.`}]},sw:{title:`Service Worker Cache`,category:`Layer 4: PWA & Offline`,content:`
      <div class="slide">
        <span class="slide-category">Layer 4: Service Worker</span>
        <h2>Service Worker (SW) <span class="priority priority-high">Priority: High</span></h2>
        
        <div class="card">
          <div class="card-title">What is it?</div>
          <p>A programmable network proxy that intercepts requests and manages its own <code>Cache API</code> storage.</p>
          <p style="margin-top:0.5rem; font-size: 0.9rem; color: var(--text-secondary);"><strong>Impact:</strong> Enables Offline support, faster load times even on slow 3G networks, and background syncing.</p>
        </div>

        <div class="card workflow-card">
          <div class="card-title"><i class="fas fa-microchip"></i> SW Interception Workflow</div>
          <div class="workflow-list">
            <div class="workflow-step">
              <strong>1. Request Intercept</strong>
              <span>SW catches the outgoing network fetch event.</span>
            </div>
            <div class="workflow-step">
              <strong>2. Cache Lookup</strong>
              <span>Checks the non-standard Cache API storage.</span>
              <div class="outcome outcome-hit">HIT ➔ Return cached file immediately</div>
            </div>
            <div class="workflow-step">
              <strong>3. Network Fallback</strong>
              <span>If not found, it goes to the real network.</span>
            </div>
            <div class="workflow-step">
              <strong>4. SWR Update</strong>
              <span>Updates the local cache in the background for next time.</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-title"><i class="fas fa-code"></i> Implementation Code</div>
          <p><strong>Where to write:</strong> A separate <code>sw.js</code> file in your root and a registration script in <code>main.js</code>.</p>
          <pre><code>// In sw.js (Implementation)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((resp) => {
      return resp || fetch(event.request);
    })
  );
});

// In main.js (Registration)
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}</code></pre>
          <div class="code-explanation">
            <strong>Key Logic:</strong> The <code>fetch</code> listener acts as a "Man-in-the-Middle" for network requests. It checks the programmable <code>Cache API</code> first; if the asset is there, it serves it without hit the network at all. This works even when the user is completely offline.
          </div>
        </div>

        <div class="card">
          <div class="card-title">Stale-While-Revalidate</div>
          <p>Fast + Fresh: Serves cached content immediately, while fetching the update in the background.</p>
          <div style="margin-top: 1rem; color: var(--success);">
            <strong>Resolution:</strong> Use <code>caches.put()</code> inside the fetch event to keep data fresh.
          </div>
        </div>
      </div>
    `,faqs:[{q:`Is SW Cache the same as HTTP Cache?`,a:`No. SW Cache is 'Programmable Cache'. You decide exactly what goes in and when it comes out via JS.`},{q:`Does SW work offline?`,a:`Yes, this is its primary superpower. It can serve the entire app from local cache with no internet.`},{q:`What is 'Stale-While-Revalidate'?`,a:`Serving cached data instantly, then updating it in the background for the next visit.`},{q:`Does SW require HTTPS?`,a:`Yes. For security reasons, SW only works on HTTPS (and localhost for testing).`},{q:`Can a SW cache a POST request?`,a:`Technically no. The Cache API only stores GET requests. POST must be handled via Background Sync.`},{q:`What is 'Pre-caching'?`,a:`Downloading and saving files during the SW 'install' phase, before the user even visits those pages.`},{q:`Can I delete old SW caches?`,a:`Yes, typically done during the <code>activate</code> event to prevent storage bloat.`},{q:`How do I update a SW?`,a:`Change 1 byte in the SW file, and the browser will detect a 'New Version' and trigger an update.`},{q:`What is 'skipWaiting'?`,a:`A command to force a new SW to take control immediately without waiting for tabs to close.`},{q:`Is there a limit on SW storage?`,a:`Yes, it shares a quota with IndexedDB (often up to 60% of free disk space).`}]},object:{title:`Object Cache`,category:`Layer 5: Client-side Data`,content:`
      <div class="slide">
        <span class="slide-category">Layer 5: Object Cache</span>
        <h2>IndexedDB & Storage <span class="priority priority-med">Priority: Medium</span></h2>
        
        <div class="card">
          <div class="card-title">What is it?</div>
          <p>Storing structured data (JSON, blobs) in <code>LocalStorage</code>, <code>SessionStorage</code>, or <code>IndexedDB</code>.</p>
          <p style="margin-top:0.5rem; font-size: 0.9rem; color: var(--text-secondary);"><strong>Impact:</strong> Stores user data (Cart, Profile) so they don't disappear on refresh. Essential for complex apps.</p>
        </div>

        <div class="card workflow-card">
          <div class="card-title"><i class="fas fa-database"></i> App Persistence Workflow</div>
          <div class="workflow-list">
            <div class="workflow-step">
              <strong>1. Data Request</strong>
              <span>Application needs user profile or cart data.</span>
            </div>
            <div class="workflow-step">
              <strong>2. Local Query</strong>
              <span>Checks IndexedDB or LocalStorage.</span>
              <div class="outcome outcome-hit">HIT ➔ Inject data into UI state</div>
            </div>
            <div class="workflow-step">
              <strong>3. API Fetch</strong>
              <span>If local is empty, fetch fresh JSON from API.</span>
            </div>
            <div class="workflow-step">
              <strong>4. Sync & Store</strong>
              <span>Saves the new JSON locally to prevent future API calls.</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-title"><i class="fas fa-code"></i> Implementation Code</div>
          <p><strong>Where to write:</strong> Inside your components or data services (Main JS / React Components).</p>
          <pre><code>// Simple Key-Value (LocalStorage)
localStorage.setItem('userPrefs', JSON.stringify(prefs));

// Complex Data (IndexedDB using Dexie wrapper)
const db = new Dexie('MyDatabase');
db.version(1).stores({ products: 'id, name, price' });
await db.products.put({ id: 1, name: 'Product A' });</code></pre>
          <div class="code-explanation">
            <strong>Key Logic:</strong> Use <code>LocalStorage</code> for small strings (< 5MB) and <code>IndexedDB</code> for large blobs or searchable datasets. This is the only way to persist application state (like a shopping cart) if the user closes the browser or enters an offline state.
          </div>
        </div>

        <div class="card">
          <div class="card-title">Common Issue: Storage Limits</div>
          <p>Browsers may evict data if the device is low on space.</p>
          <div style="margin-top: 1rem; color: var(--success);">
            <strong>Resolution:</strong> Use <code>navigator.storage.persist()</code> to request 'Best-effort' persistence from the browser.
          </div>
        </div>
      </div>
    `,faqs:[{q:`LocalStorage vs SessionStorage?`,a:`LocalStorage persists forever; SessionStorage is deleted when the tab/window is closed.`},{q:`Why use IndexedDB over LocalStorage?`,a:`IndexedDB handles much larger data (GBs vs 5MB) and is asynchronous (doesn't block the UI).`},{q:`Is IndexedDB like SQL?`,a:`Sort of. It's an Object-Store (NoSQL) that allows indexing and complex queries.`},{q:`Can I store images in IndexedDB?`,a:`Yes! You can store Blobs or ArrayBuffers, making it great for offline media.`},{q:`Is the data encrypted?`,a:`By default, no. It's sandboxed per site, but anyone with access to the unlocked device can read it via DevTools.`},{q:`Does 'Private Mode' affect IndexedDB?`,a:`Yes, most browsers delete IndexedDB and LocalStorage data once the private session ends.`},{q:`Can other websites read my LocalStorage?`,a:`No. The 'Same-Origin' policy strictly prevents sites from reading each other's data.`},{q:`Is LocalStorage thread-safe?`,a:`It doesn't matter because JS is single-threaded, but LocalStorage is synchronous and slow for large data.`},{q:`What is the 'Structured Clone Algorithm'?`,a:`The method IndexedDB uses to safely copy complex objects into database storage.`},{q:`Is IndexedDB supported everywhere?`,a:`Yes, all modern browsers support it fully.`}]},cdn:{title:`CDN & Edge Cache`,category:`Layer 6: Global Network`,content:`
      <div class="slide">
        <span class="slide-category">Layer 6: CDN</span>
        <h2>Edge Caching <span class="priority priority-high">Priority: High</span></h2>
        
        <div class="card">
          <div class="card-title">What is it?</div>
          <p>A network of servers globally that cache content closer to the user's location.</p>
          <p style="margin-top:0.5rem; font-size: 0.9rem; color: var(--text-secondary);"><strong>Impact:</strong> Reduces TTFB (Time to First Byte) globally. Protects your origin server from traffic spikes.</p>
        </div>

        <div class="card workflow-card">
          <div class="card-title"><i class="fas fa-globe"></i> Global Edge Propagation Flow</div>
          <div class="workflow-list">
            <div class="workflow-step">
              <strong>1. Geo-DNS Route</strong>
              <span>User is routed to the closest CDN Edge (e.g., London).</span>
            </div>
            <div class="workflow-step">
              <strong>2. Edge Check</strong>
              <span>London server checks its RAM for the resource.</span>
              <div class="outcome outcome-hit">HIT ➔ High-speed local delivery</div>
            </div>
            <div class="workflow-step">
              <strong>3. Origin Request</strong>
              <span>If London is empty, it asks the Origin server in USA.</span>
            </div>
            <div class="workflow-step">
              <strong>4. Cache & Propagate</strong>
              <span>London saves the file and serves it to future EU users.</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-title"><i class="fas fa-code"></i> Implementation Details</div>
          <p><strong>Where to configure:</strong> CDN Portal (Cloudflare, Akamai, AWS CloudFront).</p>
          <p>Usually controlled via <code>s-maxage</code> header sent from your server.</p>
          <pre><code>// Express Server Response
res.set('Cache-Control', 'public, s-maxage=3600'); 
// Tells CDN to cache for 1 hour</code></pre>
          <div class="code-explanation">
            <strong>Key Logic:</strong> The <code>s-maxage</code> header is specific to Shared Caches (CDNs). It tells the CDN to keep a copy of the response for 3600 seconds, so the next 1000 users globally don't even hit your origin server; they hit the CDN's memory instead.
          </div>
        </div>

        <div class="card">
          <div class="card-title">Common Issue: Cache Purging</div>
          <p>When you update a global asset and it's still "stuck" in the CDN for some regions.</p>
          <div style="margin-top: 1rem; color: var(--success);">
            <strong>Resolution:</strong> Implement 'Instant Purge' via API in your CI/CD pipeline when deploying.
          </div>
        </div>
      </div>
    `,faqs:[{q:`What is an 'Edge Server'?`,a:`A server physically located close to users (e.g., in their city) to reduce latency.`},{q:`How is CDN cache different from Browser cache?`,a:`CDN is 'Shared Cache' for all users; Browser Cache is 'Private Cache' for just one user.`},{q:`What is 'TTFB'?`,a:`Time to First Byte: The time it takes for the browser to receive the first bit of data from the CDN.`},{q:`Can a CDN cache dynamic pages?`,a:`Yes, via 'Edge Side Includes' (ESI) or smart caching rules.`},{q:`What is 'Purging'?`,a:`The process of manually telling the CDN to delete its old copy because you have a new version.`},{q:`What is a 'Cache Stampede'?`,a:`When a CDN cache expires and thousands of users hit the origin server at the same time.`},{q:`What is 'Tiered Caching'?`,a:`When one CDN server asks another 'Higher' CDN server for data before going back to your origin.`},{q:`Does a CDN affect SEO?`,a:`Yes, by making your site fast globally, which helps your Core Web Vitals score.`},{q:`Is Cloudflare a CDN?`,a:`Yes, one of the largest, providing both caching and security.`},{q:`What is 'Warm' vs 'Cold' CDN?`,a:`A warm CDN already has your files ready; a cold CDN has to fetch them from your server first.`}]},server:{title:`Server Object Cache`,category:`Layer 7: Backend Storage`,content:`
      <div class="slide">
        <span class="slide-category">Layer 7: Redis/Memcached</span>
        <h2>Server-Side Cache (Redis) <span class="priority priority-med">Priority: Medium</span></h2>
        
        <div class="card">
          <div class="card-title">What is it?</div>
          <p>Think of Redis as the <strong>"RAM for your Backend Server."</strong> While Layers 1-5 are in the user's browser, Layer 7 lives on your server as the final defense before hitting a slow Database.</p>
          <p style="margin-top:0.5rem; font-size: 0.9rem; color: var(--text-secondary);"><strong>Impact:</strong> Reduces TTFB by 90% for repeated queries. Handles 10,000+ RPS easily.</p>
        </div>

        <div class="card workflow-card">
          <div class="card-title"><i class="fas fa-random"></i> The Redis "Cache-Aside" Workflow</div>
          <div class="workflow-list">
            <div class="workflow-step">
              <strong>1. Request</strong>
              <span>User asks for "Product #123".</span>
            </div>
            <div class="workflow-step">
              <strong>2. Check (RAM)</strong>
              <span>The Backend (Node.js/Python) checks Redis first.</span>
              <div class="outcome outcome-hit">HIT (&lt; 1ms) ➔ Send instantly</div>
            </div>
            <div class="workflow-step">
              <strong>3. Cache Miss (100ms+)</strong>
              <span>If NOT in Redis, the server queries the DB (Disk).</span>
              <div class="outcome outcome-miss">MISS ➔ Query Database</div>
            </div>
            <div class="workflow-step">
              <strong>4. Populate</strong>
              <span>Server takes DB result and "saves it" in Redis for future users.</span>
            </div>
            <div class="workflow-step">
              <strong>5. Response</strong>
              <span>User receives data. Next request will be a 1ms HIT.</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-title"><i class="fas fa-code"></i> Where to write the code?</div>
          <p><strong>Where:</strong> On your Backend Server (Node.js, PHP, Python, Go).</p>
          <p><strong>How:</strong> Wrap your database query with a Redis "GET" and "SET" call as a middleware or helper.</p>
          <pre><code>// 1. Check Redis RAM first
const cachedProduct = await redis.get('product_123');

if (cachedProduct) {
    return JSON.parse(cachedProduct); // INSTANT RESULT
}

// 2. Fallback to slow Database
const dbProduct = await db.query('SELECT * FROM products WHERE id = 123');

// 3. Save it to Redis RAM for next time (expires in 1 hour)
await redis.set('product_123', JSON.stringify(dbProduct), 'EX', 3600);</code></pre>
          <div class="code-explanation">
            <strong>Key Logic:</strong> The <code>'EX', 3600</code> is vital. This ensures that the data in Redis "Expires" after 1 hour, forcing it to refresh from the Database so the data never stays permanently "Stale."
          </div>
        </div>
      </div>
    `,faqs:[{q:`What is Redis?`,a:`An extremely fast, in-memory data store used to cache database results and sessions.`},{q:`Why cache on the server?`,a:`To prevent your database from being overloaded by the same repetitive queries.`},{q:`How fast is Redis?`,a:`Sub-millisecond. It operates entirely in RAM, making it thousands of times faster than a disk-based DB.`},{q:`What is 'LRU Eviction'?`,a:`Least Recently Used: A strategy where Redis deletes the oldest items when it runs out of RAM.`},{q:`Is Redis persistent?`,a:`Yes, it can save its RAM data to disk periodically so it doesn't lose everything on a restart.`},{q:`Can Redis store complex objects?`,a:`Yes, you can store JSON, Lists, Sets, and even Hashes.`},{q:`What is a 'Distributed Cache'?`,a:`A cache system shared by multiple web servers so they all see the same data.`},{q:`Difference between Memcached and Redis?`,a:`Redis supports more data types and persistence; Memcached is simpler.`},{q:`What is 'Object Caching' in WordPress?`,a:`Saving common DB queries to Redis to speed up page generation times.`},{q:`How does it help scalability?`,a:`One Redis server can handle tens of thousands of requests per second, protecting your backend.`}]},invalidation:{title:`Cache Invalidation`,category:`The hardest part`,content:`
      <div class="slide">
        <span class="slide-category">Strategy</span>
        <h2>The Art of Invalidation</h2>
        <div class="card">
          <p>A precise strategy for clearing old data when new updates are pushed.</p>
        </div>

        <div class="card workflow-card">
          <div class="card-title"><i class="fas fa-broom"></i> Cache Invalidation Workflow</div>
          <div class="workflow-list">
            <div class="workflow-step">
              <strong>1. Code Change</strong>
              <span>Developer updates <code>style.css</code> in the source code.</span>
            </div>
            <div class="workflow-step">
              <strong>2. Deployment (Hashing)</strong>
              <span>Build tool generates <code>style.a7b8c9.css</code>.</span>
              <div class="outcome outcome-hit">PURGE ➔ New version deployed</div>
            </div>
            <div class="workflow-step">
              <strong>3. URL Update</strong>
              <span>The HTML <code>&lt;link&gt;</code> is updated to point to the new hash.</span>
            </div>
            <div class="workflow-step">
              <strong>4. Automatic Invalidation</strong>
              <span>Browsers see a new URL and skip the old cached file entirely.</span>
              <div class="outcome outcome-hit">SUCCESS ➔ 100% Fresh Content</div>
            </div>
          </div>
        </div>
        <div class="grid">
          <div class="card">
            <div class="card-title">Atomic Updates</div>
            <p>Replacing the entire bundle at once to ensure consistency between HTML/JS/CSS.</p>
          </div>
          <div class="card">
            <div class="card-title">Clear-Site-Data</div>
            <p>A surgical header to wipe browser data for a specific origin (e.g., on Logout).</p>
          </div>
        </div>
        <div class="card">
          <div class="card-title"><i class="fas fa-code"></i> Invalidation Code</div>
          <pre><code>// Force refresh via JS
window.location.reload(true); 

// Clear Site Data (Server Response)
Clear-Site-Data: "cache", "cookies", "storage"</code></pre>
          <div class="code-explanation">
            <strong>Key Logic:</strong> <code>window.location.reload(true)</code> (where supported) tells the browser to bypass its cache. The <code>Clear-Site-Data</code> header is even more powerful; it can wipe the entire <code>IndexedDB</code> and <code>LocalStorage</code> in one response.
          </div>
        </div>
      </div>
    `,faqs:[{q:`What is 'Cache Busting'?`,a:`The act of forcing a browser to download a new file by changing its URL.`},{q:`Why is 'Content Hashing' best?`,a:`Because the filename only changes if the content changes (e.g., <code>main.a7b8c.js</code>).`},{q:`Is Query String versioning (?v=1) bad?`,a:`It's okay, but some old CDN proxies ignore query strings, so hashing is safer.`},{q:`What is the 'Clear-Site-Data' header?`,a:`A server header that wipes all browser data (Cache, Cookies, Storage) in one go.`},{q:`Can I invalidate just 1 file in a CDN?`,a:`Yes, most CDNs offer a 'Single File Purge' via their API or dashboard.`},{q:`What is 'Stale-While-Revalidate' depth?`,a:`A technique to serve old data while fetching new, ensuring 0ms wait time for users.`},{q:`Should I version my images?`,a:`Generally yes, but only if they change.`},{q:`What is 'Blue-Green' invalidation?`,a:`A deployment strategy where you switch traffic between two different 'Cache sets'.`},{q:`How to handle 'Cache Pollution'?`,a:`Avoid caching pages with user-specific sensitive data.`},{q:`What is the 'Vary' header?`,a:`Tells the cache that the response depends on a specific request header.`}]},dummy:{title:`Multi-Page Demo Shop`,category:`Real-World Simulation`,content:`
      <div class="slide">
        <span class="slide-category">BFCache & Navigation Demo</span>
        <h2>Live Multi-Page Shop</h2>
        <div class="card">
          <p>We've created a standalone <strong>Multi-Page Application (MPA)</strong> to demonstrate how caching works across different documents.</p>
        </div>
        
        <div class="grid">
          <div class="card">
            <div class="card-title"><i class="fas fa-history"></i> BFCache Test</div>
            <p>1. Open the shop.<br>2. Click a product.<br>3. Click the <strong>Browser Back Button</strong>.<br>4. See the "Restored from BFCache" debug overlay.</p>
          </div>
          <div class="card">
            <div class="card-title"><i class="fas fa-microchip"></i> SW Interception</div>
            <p>Watch the Network tab or the Debug Overlay to see the Service Worker intercepting separate page requests.</p>
          </div>
        </div>

        <div style="text-align: center; margin-top: 2rem;">
          <a href="shop/index.html" target="_blank" class="btn btn-primary btn-large" style="padding: 1rem 2rem; font-size: 1.1rem; text-decoration: none;">
            <i class="fas fa-external-link-alt"></i> Launch Multipage Demo Shop
          </a>
          <p style="margin-top: 1rem; font-size: 0.8rem; color: var(--text-secondary);">Starts in a new tab for true BFCache testing.</p>
        </div>

        <div class="card" style="margin-top: 2rem; border-color: var(--warning);">
          <div class="card-title" style="color: var(--warning);"><i class="fas fa-chalkboard-teacher"></i> How to Demo during Training</div>
          <ul style="font-size: 0.85rem;">
            <li><strong>BFCache</strong>: Use the Back button and watch the green "Restored from BFCache" badge in the Shop.</li>
            <li><strong>HTTP Cache</strong>: Click "Test HTTP Cache" in the Shop's Lab Panel. If under 5ms, it's a browser cache hit.</li>
            <li><strong>Service Worker</strong>: Click "Toggle Offline" and Refresh. The page will load instantly even though "Network" is simulated as down.</li>
            <li><strong>Storage</strong>: Add items to the cart and refresh—they stay! Show Chrome DevTools > Application > LocalStorage.</li>
          </ul>
        </div>
      </div>
    `}};function t(e){if(!e)return;e.innerHTML=`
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
  `;let t=[{id:1,name:`Sustain Bottles`,price:`$22`,img:`https://images.unsplash.com/photo-1602143307185-8a1c5a7a5a4a?w=100`},{id:2,name:`Natural Soap`,price:`$12`,img:`https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=100`},{id:3,name:`Bamboo Brush`,price:`$8`,img:`https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=100`}];function n(t,n=`info`){let r=e.querySelector(`.log-entries`),i=document.createElement(`div`);i.className=`log-entry entry-${n}`,i.innerHTML=`<span class="timestamp">${new Date().toLocaleTimeString()}</span> ${t}`,r.prepend(i)}function r(){let n=e.querySelector(`#product-grid`);n.innerHTML=t.map(e=>`
      <div class="product-card">
        <div class="product-img" style="background-image: url('${e.img}')"></div>
        <div class="product-info">
          <h4>${e.name}</h4>
          <p>${e.price}</p>
        </div>
      </div>
    `).join(``)}async function i(){let t=performance.now(),i=e.querySelector(`#status-source .val`),a=e.querySelector(`#status-speed .val`);e.querySelector(`#status-network .val`).textContent===`Offline`?(n(`Request Intercepted by Service Worker!`,`success`),i.textContent=`Service Worker (Offline)`):localStorage.getItem(`demo-site-visited`)?(n(`Loaded from Browser Cache (Disk/Memory)`,`success`),i.textContent=`HTTP Cache`):(n(`Initial Load from Server`,`info`),i.textContent=`Origin Server`,localStorage.setItem(`demo-site-visited`,`true`),await new Promise(e=>setTimeout(e,800))),a.textContent=`${(performance.now()-t).toFixed(0)}ms`,r()}e.querySelector(`#shop-load`).addEventListener(`click`,i),e.querySelector(`#shop-offline`).addEventListener(`click`,t=>{let r=e.querySelector(`#status-network .val`),i=r.textContent===`Offline`;r.textContent=i?`Online`:`Offline`,t.target.innerHTML=i?`<i class="fas fa-wifi-slash"></i> Simulate Offline`:`<i class="fas fa-wifi"></i> Go Online`,n(`Network status changed to ${r.textContent}`,`info`)}),e.querySelector(`#shop-clear`).addEventListener(`click`,()=>{localStorage.removeItem(`demo-site-visited`),n(`Cache Cleared. Next load will be "Fresh".`,`warn`)}),i()}var n=`intro`,r=[`intro`,`memory`,`browser`,`bfcache`,`sw`,`object`,`cdn`,`server`,`invalidation`,`dummy`,`lab`],i=document.querySelector(`#content-viewer`),a=document.querySelector(`#current-title`),o=document.querySelectorAll(`.nav-item`),s=document.querySelector(`#btn-next`),c=document.querySelector(`#btn-print`);function l(o){let c=e[o];c&&(n=o,i.style.opacity=`0`,setTimeout(()=>{if(i.innerHTML=c.content,a.textContent=c.title,c.faqs&&c.faqs.length>0){let e=document.createElement(`div`);e.className=`faq-accordion-container`,e.innerHTML=`
                <div class="faq-header">
                    <h3><i class="fas fa-question-circle"></i> Expert FAQ (Layer Specific)</h3>
                    <p>Click to expand technical details</p>
                </div>
                <div class="faq-list">
                    ${c.faqs.map((e,t)=>`
                        <div class="faq-item">
                            <button class="faq-question" id="faq-btn-${t}">
                                <span>${e.q}</span>
                                <i class="fas fa-chevron-down"></i>
                            </button>
                            <div class="faq-answer">
                                <p>${e.a}</p>
                            </div>
                        </div>
                    `).join(``)}
                </div>
            `;let t=i.querySelector(`.slide`);t?t.appendChild(e):i.appendChild(e),e.querySelectorAll(`.faq-question`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.parentElement,r=n.classList.contains(`active`);e.querySelectorAll(`.faq-item`).forEach(e=>e.classList.remove(`active`)),r||n.classList.add(`active`)})})}i.style.opacity=`1`,window.scrollTo({top:0,behavior:`smooth`})},200),document.querySelectorAll(`.nav-item`).forEach(e=>{e.classList.toggle(`active`,e.dataset.view===o)}),r.indexOf(o)+1<r.length?(s.innerHTML=`Next Layer <i class="fas fa-arrow-right"></i>`,s.style.display=`flex`):s.style.display=`none`,window.scrollTo(0,0),view===`lab`&&d(),view===`dummy`&&t(document.querySelector(`#dummy-shop-container`)))}s.addEventListener(`click`,()=>{l(r[(r.indexOf(n)+1)%r.length])}),o.forEach(e=>{e.addEventListener(`click`,()=>{l(e.dataset.view)})}),c.addEventListener(`click`,()=>{let t=document.createElement(`div`);t.id=`print-root`,t.style.position=`absolute`,t.style.top=`0`,t.style.left=`0`,t.style.width=`100%`,t.style.zIndex=`-1000`,r.forEach(n=>{if(n===`lab`)return;let r=document.createElement(`div`);r.classList.add(`slide`),r.innerHTML=`
            <span class="slide-category">${e[n].category}</span>
            <h2>${e[n].title}</h2>
            ${e[n].content}
        `,t.appendChild(r)}),document.body.appendChild(t),window.print(),setTimeout(()=>{document.body.removeChild(t)},1e3)});function u(e,t=`info`){let n=document.querySelector(`#lab-console`);if(!n)return;let r=document.createElement(`div`);r.classList.add(`console-line`),r.innerHTML=`<span class="tag tag-${t}">${t.toUpperCase()}</span> ${e}`,n.prepend(r)}function d(){let e=document.querySelector(`#lab-sw-reg`),t=document.querySelector(`#lab-sw-unreg`),n=document.querySelector(`#lab-fetch-hit`),r=document.querySelector(`#lab-fetch-miss`),i=document.querySelector(`#lab-idb-write`),a=document.querySelector(`#lab-idb-clear`);e?.addEventListener(`click`,async()=>{if(`serviceWorker`in navigator)try{await navigator.serviceWorker.register(`sw.js`),u(`Service Worker Registered Successfully!`,`success`)}catch(e){u(`Failed to register SW: `+e.message,`warn`)}}),t?.addEventListener(`click`,async()=>{let e=await navigator.serviceWorker.getRegistrations();for(let t of e)await t.unregister();u(`Service Worker Unregistered.`,`warn`)}),n?.addEventListener(`click`,async()=>{let e=performance.now();await fetch(`style.css`+(window.location.hostname===`localhost`?``:`?v=cached`)),u(`Fetched style.css in ${(performance.now()-e).toFixed(2)}ms (Likely Browser Cache Hit)`,`success`)}),r?.addEventListener(`click`,async()=>{let e=performance.now();await fetch(`style.css?t=`+Date.now()),u(`Fetched style.css with Cache-Busting in ${(performance.now()-e).toFixed(2)}ms (Cache Miss)`,`info`)}),i?.addEventListener(`click`,()=>{localStorage.setItem(`cache-lab-demo`,JSON.stringify({timestamp:Date.now(),data:`Sample Data`})),u(`Wrote Sample Data to LocalStorage Object Cache.`,`success`)}),a?.addEventListener(`click`,()=>{localStorage.clear(),u(`Storage Cleared.`,`warn`)})}l(`intro`);
document.getElementById(`debug-overlay`);var e=document.getElementById(`bfcache-status`),t=document.getElementById(`load-type`),n=document.getElementById(`bf-msg`);document.getElementById(`sw-status`);function r(n,r=`initial`){e&&(e.textContent=n),t&&(t.textContent=r)}window.addEventListener(`pageshow`,t=>{console.log(`[BFCache] Page Show Event`,t.persisted),t.persisted?(r(`RESTORED FROM BFCACHE`,`Cache Hit`),e.style.background=`var(--success)`,n&&(n.innerHTML=`<i class="fas fa-magic"></i> Instant restoration from memory!`)):(r(`NORMAL LOAD`,`Initial Load`),e.style.background=`var(--accent-primary)`,n&&(n.innerHTML=`<i class="fas fa-server"></i> Standard network or disk load.`))});var i=JSON.parse(localStorage.getItem(`ecostore_cart`)||`[]`);function a(){localStorage.setItem(`ecostore_cart`,JSON.stringify(i)),o()}function o(){document.querySelectorAll(`.cart-count`).forEach(e=>{e.textContent=i.length,e.style.display=i.length>0?`flex`:`none`})}var s=[{id:1,name:`Sustain Bottles`,price:`$22.00`,img:`https://images.unsplash.com/photo-1511405946472-a37e1b376b9a?w=400`,gallery:[`https://images.unsplash.com/photo-1511405946472-a37e1b376b9a?w=100`,`https://images.unsplash.com/photo-1602143307185-8a1c5a7a5a4a?w=100`],desc:`Keeps your drink cold for 24 hours. Minimalist design.`},{id:2,name:`Natural Soap`,price:`$12.00`,img:`https://images.unsplash.com/photo-1547721064-da6cfb341d50?w=400`,gallery:[`https://images.unsplash.com/photo-1547721064-da6cfb341d50?w=100`,`https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=100`],desc:`Handcrafted with organic oils. No plastic packaging.`},{id:3,name:`Bamboo Brush`,price:`$1607613009820-a29f7bb81c04?w=400`,img:`https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400`,gallery:[`https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=100`,`https://images.unsplash.com/photo-1559599101-f097022f433e?w=100`],desc:`Completely biodegradable. Soft bristles for care.`},{id:4,name:`Solar Charger`,price:`$45.00`,img:`https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400`,gallery:[`https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=100`,`https://images.unsplash.com/photo-1617788131775-4316d262762e?w=100`],desc:`Charge your devices anywhere with clean solar energy.`},{id:5,name:`Organic Tote`,price:`$15.00`,img:`https://images.unsplash.com/photo-1544816153-12ad23d7560a?w=400`,gallery:[`https://images.unsplash.com/photo-1544816153-12ad23d7560a?w=100`,`https://images.unsplash.com/photo-1597484662317-c87be12fff98?w=100`],desc:`Strong enough for groceries, soft enough for a bag.`},{id:6,name:`Metal Straws`,price:`$10.00`,img:`https://images.unsplash.com/photo-1545630325-a7732d84784a?w=400`,gallery:[`https://images.unsplash.com/photo-1545630325-a7732d84784a?w=100`],desc:`Stainless steel straws for your favorite drinks.`},{id:7,name:`Beeswax Wraps`,price:`$18.00`,img:`https://images.unsplash.com/photo-1546733020-df97be3d6360?w=400`,gallery:[`https://images.unsplash.com/photo-1546733020-df97be3d6360?w=100`],desc:`Reusable alternative to plastic wrap. Natural and safe.`}],c=document.getElementById(`shop-grid`);c&&(c.innerHTML=s.map(e=>`
        <div class="product-card">
            <div class="product-img" style="background-image: url('${e.img}')"></div>
            <div class="product-info">
                <h3>${e.name}</h3>
                <p>${e.price}</p>
                <a href="/shop/product.html?id=${e.id}" class="btn btn-outline btn-small">View Details</a>
            </div>
        </div>
    `).join(``));var l=document.getElementById(`product-showcase-container`);if(l){let e=new URLSearchParams(window.location.search),t=parseInt(e.get(`id`))||1,n=s.find(e=>e.id===t)||s[0];document.title=`${n.name} | EcoStore Pro`,l.innerHTML=`
        <section class="product-showcase">
            <div class="product-gallery-container">
                <div class="product-gallery-main" id="main-gallery-img" style="background-image: url('${n.img}')"></div>
                ${n.gallery?`
                    <div class="product-gallery-thumbs">
                        <div class="thumb active" style="background-image: url('${n.img}')" data-img="${n.img}"></div>
                        ${n.gallery.map(e=>`
                            <div class="thumb" style="background-image: url('${e}')" data-img="${e}"></div>
                        `).join(``)}
                    </div>
                `:``}
            </div>
            <div class="product-content">
                <h1>${n.name}</h1>
                <p class="price">${n.price}</p>
                <div class="product-desc">
                    <p>${n.desc||`Quality sustainable product for your everyday needs.`}</p>
                </div>
                <button class="btn btn-primary btn-large">Add to Cart</button>
            </div>
        </section>
    `;let r=l.querySelectorAll(`.thumb`),o=l.querySelector(`#main-gallery-img`);r.forEach(e=>{e.addEventListener(`mouseenter`,()=>{r.forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`),o.style.backgroundImage=`url('${e.dataset.img}')`})});let c=l.querySelector(`.btn-primary`);c&&c.addEventListener(`click`,()=>{i.push(n.id),a();let e=c.innerHTML;c.innerHTML=`<i class="fas fa-check"></i> Added To Cart!`,c.classList.add(`btn-success`),setTimeout(()=>{c.innerHTML=e,c.classList.remove(`btn-success`)},2e3)})}function u(){let e=document.createElement(`div`);e.className=`cache-lab-panel card`,e.innerHTML=`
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
    `;let t=document.querySelector(`.shop-container`);t&&t.prepend(e),document.getElementById(`test-http-cache`)?.addEventListener(`click`,async()=>{let e=document.getElementById(`lab-log`);e.innerHTML=`<p class="entry-info">Fetching simulated data...</p>`;let t=performance.now();await fetch(`/style.css`+(window.location.hostname===`localhost`?``:`?v=demo`));let n=(performance.now()-t).toFixed(2);e.innerHTML=`
            <p class="entry-success"><i class="fas fa-check-circle"></i> Load Time: ${n}ms</p>
            <p class="entry-tip">${n<5?`Status: 200 (from disk cache)`:`Status: 200 (from network)`}</p>
        `}),document.getElementById(`toggle-sw-offline`)?.addEventListener(`click`,()=>{let e=document.getElementById(`lab-log`),t=localStorage.getItem(`sw-offline-sim`)===`true`;localStorage.setItem(`sw-offline-sim`,!t),e.innerHTML=`
            <p class="entry-warn"><i class="fas fa-power-off"></i> SW Offline Mode: ${t?`OFF`:`ON`}</p>
            <p class="entry-tip">Try refreshing this internal page now!</p>
        `})}setTimeout(()=>{u(),o()},500);
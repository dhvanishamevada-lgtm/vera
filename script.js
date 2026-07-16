/* =========================================================
   DATA
========================================================= */
const CATEGORIES = [
  {slug:'gift-hampers', name:'Gift Hampers', tag:'Curated with love', subs:[
    {slug:'birthday-hampers', name:'Birthday Hampers'},
    {slug:'anniversary-hampers', name:'Anniversary Hampers'},
    {slug:'wedding-hampers', name:'Wedding Hampers'},
    {slug:'luxury-hampers', name:'Luxury Hampers'}]},
  {slug:'necklaces', name:'Necklaces', tag:'Statement pieces', subs:[
    {slug:'gold-necklaces', name:'Gold Necklaces'},
    {slug:'pearl-necklaces', name:'Pearl Necklaces'},
    {slug:'bridal-necklaces', name:'Bridal Necklaces'},
    {slug:'minimal-necklaces', name:'Minimal Necklaces'}]},
  {slug:'earrings', name:'Earrings', tag:'Timeless sparkle', subs:[
    {slug:'stud-earrings', name:'Stud Earrings'},
    {slug:'hoop-earrings', name:'Hoop Earrings'},
    {slug:'drop-earrings', name:'Drop Earrings'},
    {slug:'bridal-earrings', name:'Bridal Earrings'}]},
  {slug:'bracelets', name:'Bracelets', tag:'Delicate elegance', subs:[
    {slug:'charm-bracelets', name:'Charm Bracelets'},
    {slug:'cuff-bracelets', name:'Cuff Bracelets'},
    {slug:'chain-bracelets', name:'Chain Bracelets'},
    {slug:'bridal-bracelets', name:'Bridal Bracelets'}]},
  {slug:'rings', name:'Rings', tag:'Forever pieces', subs:[
    {slug:'statement-rings', name:'Statement Rings'},
    {slug:'minimal-rings', name:'Minimal Rings'},
    {slug:'bridal-rings', name:'Bridal Rings'},
    {slug:'stackable-rings', name:'Stackable Rings'}]},
  {slug:'personalized-gifts', name:'Personalized Gifts', tag:'Made just for you', subs:[
    {slug:'name-jewelry', name:'Name Jewelry'},
    {slug:'photo-gifts', name:'Photo Gifts'},
    {slug:'engraved-gifts', name:'Engraved Gifts'},
    {slug:'custom-hampers', name:'Custom Hampers'}]},
  {slug:'keychains', name:'Keychains', tag:'Little luxuries', subs:[
    {slug:'initial-keychains', name:'Initial Keychains'},
    {slug:'charm-keychains', name:'Charm Keychains'},
    {slug:'couple-keychains', name:'Couple Keychains'},
    {slug:'personalized-keychains', name:'Personalized Keychains'}]},
  {slug:'bows', name:'Bows', tag:'Pretty finishing touches', subs:[
    {slug:'hair-bows', name:'Hair Bows'},
    {slug:'gift-bows', name:'Gift Bows'},
    {slug:'satin-bows', name:'Satin Bows'},
    {slug:'pearl-bows', name:'Pearl Bows'}]},
];

const SINGULAR = {'gift-hampers':'Hamper','necklaces':'Necklace','earrings':'Earrings','bracelets':'Bracelet','rings':'Ring','personalized-gifts':'Gift','keychains':'Keychain','bows':'Bow'};
const BASE_PRICE = {'gift-hampers':1899,'necklaces':1299,'earrings':899,'bracelets':999,'rings':1099,'personalized-gifts':799,'keychains':399,'bows':249};
const DESCRIPTORS = ['Bloom','Muse','Aria','Luxe','Grace','Whisper','Aurelia','Celeste','Isolde','Serena','Elowen','Marigold'];
const HUES = {'gift-hampers':['#E2B7AF','#7E5148'],'necklaces':['#D4A9A3','#5A2E36'],'earrings':['#B2877C','#5A2E36'],'bracelets':['#D4A9A3','#7E5148'],'rings':['#E2B7AF','#B2877C'],'personalized-gifts':['#B2877C','#5A2E36'],'keychains':['#D4A9A3','#7E5148'],'bows':['#E2B7AF','#B2877C']};

function placeholderImg(label, catSlug, seed){
  const hues = HUES[catSlug] || ['#E8C9B0','#C9A66B'];
  const w=600,h=750;
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <linearGradient id="g${seed}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${hues[0]}"/>
        <stop offset="1" stop-color="${hues[1]}"/>
      </linearGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#g${seed})"/>
    <g transform="translate(${w/2},${h/2-30})" opacity="0.85">
      <g fill="none" stroke="#fff" stroke-width="2.2">
        <ellipse cx="0" cy="-34" rx="16" ry="30"/>
        <ellipse cx="0" cy="34" rx="16" ry="30"/>
        <ellipse cx="-34" cy="0" rx="30" ry="16"/>
        <ellipse cx="34" cy="0" rx="30" ry="16"/>
        <circle cx="0" cy="0" r="12" fill="#fff" stroke="none" opacity="0.9"/>
      </g>
    </g>
    <text x="50%" y="${h-56}" text-anchor="middle" font-family="Playfair Display, serif" font-size="27" fill="#fff" opacity="0.95">${label}</text>
    <text x="50%" y="${h-28}" text-anchor="middle" font-family="Poppins, sans-serif" font-size="12" letter-spacing="3" fill="#fff" opacity="0.75">VERA &amp; CO</text>
  </svg>`;
  return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg)));
}

function bokehBackground(blobs){
  const w=1600,h=1000;
  const blobsSvg = blobs.map(b=>`<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="${b.c}" opacity="${b.o}"/>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <filter id="blurA" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="55"/></filter>
      <linearGradient id="baseA" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#FBF3F0"/>
        <stop offset="1" stop-color="#F3DED8"/>
      </linearGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#baseA)"/>
    <g filter="url(#blurA)">${blobsSvg}</g>
  </svg>`;
  return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg)));
}
const HERO_BG = bokehBackground([
  {x:220,y:230,r:230,c:'#E2B7AF',o:0.6},
  {x:1320,y:190,r:270,c:'#D4A9A3',o:0.55},
  {x:820,y:680,r:320,c:'#B2877C',o:0.42},
  {x:1460,y:840,r:210,c:'#7E5148',o:0.35},
  {x:140,y:840,r:250,c:'#5A2E36',o:0.22},
  {x:720,y:140,r:170,c:'#B2877C',o:0.4},
  {x:1080,y:460,r:190,c:'#E2B7AF',o:0.5},
]);
const BANNER_BG = bokehBackground([
  {x:250,y:180,r:210,c:'#D4A9A3',o:0.5},
  {x:1350,y:220,r:240,c:'#E2B7AF',o:0.5},
  {x:800,y:700,r:280,c:'#B2877C',o:0.35},
  {x:1450,y:780,r:190,c:'#5A2E36',o:0.2},
  {x:180,y:780,r:220,c:'#7E5148',o:0.28},
]);

// Build full product catalogue
const PRODUCTS = [];
(function buildCatalogue(){
  let counter = 1;
  CATEGORIES.forEach(cat=>{
    cat.subs.forEach(sub=>{
      const keyword = sub.name.split(' ')[0];
      for(let i=0;i<6;i++){
        const desc = DESCRIPTORS[(i + cat.slug.length) % DESCRIPTORS.length];
        const singular = SINGULAR[cat.slug];
        const name = `${keyword} ${desc} ${singular}`;
        const price = Math.round((BASE_PRICE[cat.slug] + (i*137 % 900)) / 10) * 10 - 1;
        const mrp = Math.round(price*1.28/10)*10;
        const rating = (4.2 + ((i+cat.slug.length)%7)*0.1).toFixed(1);
        const reviews = 14 + ((i*37 + cat.slug.length*11) % 220);
        const id = 'p'+counter++;
        PRODUCTS.push({
          id, name, price, mrp, rating, reviews,
          category:cat.slug, categoryName:cat.name, sub:sub.slug, subName:sub.name,
          img:placeholderImg(name, cat.slug, id),
          desc:`Handcrafted with care, the ${name} brings together fine materials and delicate detailing — a piece designed to be treasured. Part of our ${sub.name} edit, it's perfect for gifting or for a little everyday luxury.`
        });
      }
    });
  });
})();

const REVIEWS = [
  {name:'Ananya R.', text:'The packaging alone felt like a luxury experience — and the necklace exceeded expectations. Truly special.', rating:5},
  {name:'Priya M.', text:'Ordered a birthday hamper for my sister, she was in tears (happy ones!). Exquisite quality and so thoughtfully put together.', rating:5},
  {name:'Kavya S.', text:'My go-to for gifting now. The earrings are delicate yet make a statement. Fast delivery too.', rating:4.5},
  {name:'Meera T.', text:'Bridal set was stunning — got so many compliments at my wedding. Worth every rupee.', rating:5},
  {name:'Ritika D.', text:'Beautiful craftsmanship, elegant packaging, and prompt WhatsApp support when I had questions.', rating:4.8},
  {name:'Sanya K.', text:'The personalized keychain made the perfect anniversary gift. Will definitely be ordering again.', rating:5},
];

const INSTA_IMGS = [1,2,3,4,5,6].map(i=>placeholderImg('@veraandco','necklaces',9000+i));

/* =========================================================
   STATE (in-memory only)
========================================================= */
let CART = [];
let WISHLIST = [];

function money(n){ return '₹' + n.toLocaleString('en-IN'); }
function starString(r){ const full=Math.round(r); return '★★★★★'.slice(0,full) + '☆☆☆☆☆'.slice(0, 5-full); }

/* =========================================================
   TOAST
========================================================= */
let toastTimer;
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'), 2200);
}

/* =========================================================
   CART / WISHLIST LOGIC
========================================================= */
function addToCart(id, qty=1){
  const existing = CART.find(c=>c.id===id);
  if(existing){ existing.qty += qty; } else { CART.push({id, qty}); }
  updateBadges(); renderCartDrawer(); showToast('Added to cart');
}
function removeFromCart(id){ CART = CART.filter(c=>c.id!==id); updateBadges(); renderCartDrawer(); }
function changeQty(id, delta){
  const item = CART.find(c=>c.id===id); if(!item) return;
  item.qty += delta; if(item.qty<=0) removeFromCart(id); else {updateBadges(); renderCartDrawer();}
}
function toggleWishlist(id){
  const idx = WISHLIST.indexOf(id);
  if(idx>-1){ WISHLIST.splice(idx,1); showToast('Removed from wishlist'); }
  else { WISHLIST.push(id); showToast('Added to wishlist'); }
  updateBadges();
  document.querySelectorAll('.prod-wish[data-id="'+id+'"]').forEach(b=>b.classList.toggle('active', WISHLIST.includes(id)));
  if(location.hash.startsWith('#/wishlist')) router();
}
function updateBadges(){
  document.getElementById('cartBadge').textContent = CART.reduce((s,c)=>s+c.qty,0);
  document.getElementById('wishBadge').textContent = WISHLIST.length;
}

function openCart(){ renderCartDrawer(); document.getElementById('cartDrawer').classList.add('open'); document.getElementById('overlayBg').classList.add('open'); }
function closeCart(){ document.getElementById('cartDrawer').classList.remove('open'); document.getElementById('overlayBg').classList.remove('open'); }
function closeAllOverlays(){ closeCart(); closeQuickview(); }

function renderCartDrawer(){
  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');
  if(CART.length===0){
    body.innerHTML = '<div class="empty-state"><p>Your cart is empty.</p></div>';
    foot.innerHTML = `<a href="#/shop" class="btn btn-gold" style="width:100%;justify-content:center" onclick="closeCart()">Start Shopping</a>`;
    return;
  }
  let total=0;
  body.innerHTML = CART.map(c=>{
    const p = PRODUCTS.find(x=>x.id===c.id); if(!p) return '';
    total += p.price*c.qty;
    return `<div class="drawer-item">
      <img src="${p.img}" alt="${p.name}">
      <div style="flex:1">
        <div class="di-name">${p.name}</div>
        <div class="di-price">${money(p.price)}</div>
        <div class="qty-box" style="margin-top:8px;transform:scale(0.85);transform-origin:left;">
          <button onclick="changeQty('${p.id}',-1)">−</button><span>${c.qty}</span><button onclick="changeQty('${p.id}',1)">+</button>
        </div>
        <div class="di-remove" onclick="removeFromCart('${p.id}')">Remove</div>
      </div>
    </div>`;
  }).join('');
  foot.innerHTML = `
    <div class="totals"><span>Subtotal</span><span>${money(total)}</span></div>
    <a href="#" class="btn btn-gold" style="width:100%;justify-content:center;margin-bottom:10px;" onclick="event.preventDefault(); showToast('Proceeding to checkout...');">Checkout</a>
    <a class="btn btn-outline" style="width:100%;justify-content:center;" href="https://wa.me/919999999999?text=Hi!%20I%27d%20like%20to%20place%20an%20order." target="_blank">Order via WhatsApp</a>`;
}

/* =========================================================
   QUICK VIEW
========================================================= */
function openQuickview(id){
  const p = PRODUCTS.find(x=>x.id===id); if(!p) return;
  document.getElementById('qvBody').innerHTML = `
    <div class="gallery-main"><img src="${p.img}" alt="${p.name}"></div>
    <div class="qv-info">
      <div class="pd-cat">${p.categoryName} · ${p.subName}</div>
      <h2 class="pd-title" style="font-size:26px;">${p.name}</h2>
      <div class="pd-rating"><span class="stars">${starString(p.rating)}</span> ${p.rating} (${p.reviews} reviews)</div>
      <div class="pd-price-row"><span class="pd-price">${money(p.price)}</span><span class="pd-mrp">${money(p.mrp)}</span></div>
      <p class="pd-desc">${p.desc}</p>
      <div class="pd-actions">
        <button class="btn btn-gold" onclick="addToCart('${p.id}')">Add to Cart</button>
        <a class="btn btn-outline" href="#/product/${p.id}" onclick="closeQuickview()">View Full Details</a>
      </div>
    </div>`;
  document.getElementById('quickviewModal').classList.add('open');
  document.getElementById('overlayBg').classList.add('open');
}
function closeQuickview(){ document.getElementById('quickviewModal').classList.remove('open'); document.getElementById('overlayBg').classList.remove('open'); }

/* =========================================================
   SEARCH
========================================================= */
function openSearch(){ document.getElementById('searchOverlay').classList.add('open'); setTimeout(()=>document.getElementById('searchInput').focus(),300); }
function closeSearch(){ document.getElementById('searchOverlay').classList.remove('open'); }
function doSearch(q){
  const res = document.getElementById('searchResults');
  if(!q || q.length<2){ res.innerHTML=''; return; }
  const matches = PRODUCTS.filter(p=>p.name.toLowerCase().includes(q.toLowerCase()) || p.categoryName.toLowerCase().includes(q.toLowerCase()) || p.subName.toLowerCase().includes(q.toLowerCase())).slice(0,8);
  if(matches.length===0){ res.innerHTML = '<p style="color:var(--text-soft)">No results found for "'+q+'"</p>'; return; }
  res.innerHTML = matches.map(p=>`
    <a class="search-result-item" href="#/product/${p.id}" onclick="closeSearch()">
      <img src="${p.img}" alt="${p.name}">
      <div><div style="font-weight:600;color:var(--brown-deep)">${p.name}</div><div style="font-size:12.5px;color:var(--text-soft)">${p.categoryName} · ${money(p.price)}</div></div>
    </a>`).join('');
}

/* =========================================================
   PRODUCT CARD RENDERER
========================================================= */
function productCard(p){
  const wished = WISHLIST.includes(p.id);
  return `
  <div class="prod-card reveal in">
    <div class="prod-thumb">
      <a href="#/product/${p.id}"><img src="${p.img}" alt="${p.name}"></a>
      <span class="prod-tag">${p.subName}</span>
      <button class="prod-wish ${wished?'active':''}" data-id="${p.id}" onclick="toggleWishlist('${p.id}')" aria-label="Wishlist">
        <svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.6z"/></svg>
      </button>
      <div class="prod-quick" onclick="openQuickview('${p.id}')">Quick View</div>
    </div>
    <div class="prod-info">
      <div class="prod-cat">${p.categoryName}</div>
      <a href="#/product/${p.id}"><div class="prod-name">${p.name}</div></a>
      <div class="prod-rating"><span class="stars">${starString(p.rating)}</span> (${p.reviews})</div>
      <div class="prod-price-row"><span class="prod-price">${money(p.price)}</span><span class="prod-mrp">${money(p.mrp)}</span></div>
      <button class="add-cart-btn" onclick="addToCart('${p.id}')">Add to Cart</button>
    </div>
  </div>`;
}

/* =========================================================
   PAGE RENDERERS
========================================================= */
function catCardHTML(cat){
  return `<a class="cat-card reveal in" href="#/category/${cat.slug}">
    <img class="cimg" src="${placeholderImg(cat.name, cat.slug, cat.slug)}" alt="${cat.name}">
    <div class="overlay"></div>
    <div class="clabel">
      <span class="eyebrow">${cat.tag}</span>
      <h3>${cat.name}</h3>
      <span class="arrow">Explore Collection →</span>
    </div>
  </a>`;
}

function renderHome(){
  const featured = PRODUCTS.filter((p,i)=>i%13===0).slice(0,8);
  return `
  <section class="hero" style="background-image:url('${HERO_BG}');">
    <div class="hero-content">
      <span class="eyebrow">Fine Jewelry &amp; Luxury Gifting</span>
      <h1>Gifts &amp; Jewels for<br><em>Life's Finest Moments</em></h1>
      <p>Discover handcrafted necklaces, earrings, hampers and personalized keepsakes — curated for the women who cherish beautiful things.</p>
      <div class="hero-btns">
        <a href="#/shop" class="btn btn-gold">Shop The Edit</a>
        <a href="#/category/gift-hampers" class="btn btn-outline">Explore Hampers</a>
      </div>
    </div>
    <div class="hero-scroll">Scroll to explore ↓</div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head"><span class="eyebrow">Our Categories</span><h2>Shop by Category</h2><p>From delicate everyday pieces to statement bridal sets and thoughtfully packed hampers.</p></div>
      <div class="cat-grid">${CATEGORIES.map(catCardHTML).join('')}</div>
    </div>
  </section>

  <section class="section" style="background:var(--cream);">
    <div class="container">
      <div class="section-head"><span class="eyebrow">Bestsellers</span><h2>Loved By Our Customers</h2><p>Our most-gifted pieces this season.</p></div>
      <div class="prod-grid">${featured.map(productCard).join('')}</div>
      <div style="text-align:center;margin-top:44px;"><a href="#/shop" class="btn btn-dark">View All Products</a></div>
    </div>
  </section>

  <section class="section">
    <div class="container about-hero">
      <div class="about-img"><img src="${placeholderImg('Our Story','necklaces','homeabout')}" alt="Our story"></div>
      <div>
        <span class="eyebrow">Our Story</span>
        <h2 style="font-size:34px;color:var(--brown-deep);margin-bottom:18px;">Crafted With Intention, Gifted With Love</h2>
        <p style="color:var(--text-soft);margin-bottom:26px;">VERA & CO began with a simple belief — that gifting should feel as special as the relationship it celebrates. Every hamper, every piece of jewelry is thoughtfully designed and packaged to create moments worth remembering.</p>
        <a href="#/about" class="btn btn-outline">Read Our Story</a>
      </div>
    </div>
  </section>

  <section class="section" style="background:var(--cream);">
    <div class="container">
      <div class="section-head"><span class="eyebrow">Testimonials</span><h2>What Our Customers Say</h2></div>
      <div class="review-grid">${REVIEWS.slice(0,3).map(reviewTile).join('')}</div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head"><span class="eyebrow">Follow Along</span><h2>@veraandco on Instagram</h2></div>
      <div class="insta-grid">${INSTA_IMGS.map(img=>`<div class="insta-item"><img src="${img}" alt="Instagram post"><div class="ov">♥ View Post</div></div>`).join('')}</div>
    </div>
  </section>

  <section class="section" style="padding-top:0;">
    <div class="container">
      <div style="background:linear-gradient(135deg,var(--brown-deep),#3A1E23); border-radius:var(--radius); padding:60px; text-align:center; color:#fff;">
        <h2 style="font-size:30px;margin-bottom:12px;">Join The VERA & CO Circle</h2>
        <p style="color:#e3c9c0;margin-bottom:28px;">Be the first to know about new collections, offers and gifting inspiration.</p>
        <form class="newsletter-form" style="max-width:420px;margin:0 auto;" onsubmit="event.preventDefault(); showToast('Thank you for subscribing!'); this.reset();">
          <input type="email" placeholder="Your email address" required>
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </div>
  </section>`;
}

function reviewTile(r){
  return `<div class="review-tile">
    <span class="stars">${starString(r.rating)}</span>
    <p>"${r.text}"</p>
    <div class="who"><div class="avatar">${r.name.charAt(0)}</div><div><div style="font-weight:600;color:var(--brown-deep);font-size:13.5px;">${r.name}</div><div style="font-size:11.5px;color:var(--text-soft)">Verified Buyer</div></div></div>
  </div>`;
}

function renderShop(){
  return `
  <section class="page-banner" style="background-image:url('${BANNER_BG}');">
    <div class="container">
      <span class="eyebrow">Everything We Offer</span>
      <h1>Shop All Categories</h1>
      <div class="breadcrumb"><a href="#/">Home</a><span>/</span>Shop</div>
    </div>
  </section>
  <section class="section" style="padding-top:50px;">
    <div class="container">
      <div class="cat-grid">${CATEGORIES.map(catCardHTML).join('')}</div>
    </div>
  </section>
  <section class="section" style="background:var(--cream);">
    <div class="container">
      <div class="section-head"><span class="eyebrow">Explore</span><h2>All Products</h2></div>
      <div class="prod-grid">${PRODUCTS.filter((p,i)=>i%5===0).map(productCard).join('')}</div>
    </div>
  </section>`;
}

function renderCategory(slug){
  const cat = CATEGORIES.find(c=>c.slug===slug);
  if(!cat) return notFound();
  return `
  <section class="page-banner" style="background-image:url('${BANNER_BG}');">
    <div class="container">
      <span class="eyebrow">${cat.tag}</span>
      <h1>${cat.name}</h1>
      <div class="breadcrumb"><a href="#/">Home</a><span>/</span><a href="#/shop">Shop</a><span>/</span>${cat.name}</div>
    </div>
  </section>
  <section class="section" style="padding-top:50px;">
    <div class="container">
      <div class="section-head"><span class="eyebrow">Collections</span><h2>Shop ${cat.name} By Style</h2></div>
      <div class="cat-grid">
        ${cat.subs.map(sub=>`
        <a class="cat-card reveal in" href="#/collection/${cat.slug}/${sub.slug}">
          <img class="cimg" src="${placeholderImg(sub.name, cat.slug, sub.slug)}" alt="${sub.name}">
          <div class="overlay"></div>
          <div class="clabel"><span class="eyebrow">${cat.name}</span><h3>${sub.name}</h3><span class="arrow">Shop Now →</span></div>
        </a>`).join('')}
      </div>
    </div>
  </section>
  <section class="section" style="background:var(--cream);">
    <div class="container">
      <div class="section-head"><span class="eyebrow">Popular in ${cat.name}</span><h2>Customer Favorites</h2></div>
      <div class="prod-grid">${PRODUCTS.filter(p=>p.category===slug).slice(0,8).map(productCard).join('')}</div>
    </div>
  </section>`;
}

let currentCollectionFilter = {sort:'featured', chip:'all', query:''};
function renderCollection(catSlug, subSlug){
  const cat = CATEGORIES.find(c=>c.slug===catSlug);
  const sub = cat ? cat.subs.find(s=>s.slug===subSlug) : null;
  if(!cat || !sub) return notFound();
  currentCollectionFilter = {sort:'featured', chip:'all', query:''};
  window._activeCollection = {catSlug, subSlug};
  return `
  <section class="page-banner" style="background-image:url('${BANNER_BG}');">
    <div class="container">
      <span class="eyebrow">${cat.name}</span>
      <h1>${sub.name}</h1>
      <div class="breadcrumb"><a href="#/">Home</a><span>/</span><a href="#/category/${cat.slug}">${cat.name}</a><span>/</span>${sub.name}</div>
    </div>
  </section>
  <section class="section" style="padding-top:40px;">
    <div class="container">
      <div class="filter-bar">
        <div class="chip-row" id="chipRow">
          <button class="chip active" data-chip="all" onclick="setChip('all')">All</button>
          <button class="chip" data-chip="under1000" onclick="setChip('under1000')">Under ₹1000</button>
          <button class="chip" data-chip="1000-2000" onclick="setChip('1000-2000')">₹1000–₹2000</button>
          <button class="chip" data-chip="above2000" onclick="setChip('above2000')">Above ₹2000</button>
        </div>
        <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;">
          <div class="search-mini">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" placeholder="Search in collection..." oninput="setQuery(this.value)">
          </div>
          <select class="sort-select" onchange="setSort(this.value)">
            <option value="featured">Featured</option>
            <option value="lowhigh">Price: Low to High</option>
            <option value="highlow">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>
      <div class="prod-grid" id="collectionGrid"></div>
    </div>
  </section>`;
}

function setChip(c){ currentCollectionFilter.chip = c; document.querySelectorAll('#chipRow .chip').forEach(b=>b.classList.toggle('active', b.dataset.chip===c)); renderCollectionGrid(); }
function setSort(s){ currentCollectionFilter.sort = s; renderCollectionGrid(); }
function setQuery(q){ currentCollectionFilter.query = q.toLowerCase(); renderCollectionGrid(); }

function renderCollectionGrid(){
  const grid = document.getElementById('collectionGrid');
  if(!grid || !window._activeCollection) return;
  const {catSlug, subSlug} = window._activeCollection;
  let items = PRODUCTS.filter(p=>p.category===catSlug && p.sub===subSlug);
  const f = currentCollectionFilter;
  if(f.chip==='under1000') items = items.filter(p=>p.price<1000);
  if(f.chip==='1000-2000') items = items.filter(p=>p.price>=1000 && p.price<=2000);
  if(f.chip==='above2000') items = items.filter(p=>p.price>2000);
  if(f.query) items = items.filter(p=>p.name.toLowerCase().includes(f.query));
  if(f.sort==='lowhigh') items = items.slice().sort((a,b)=>a.price-b.price);
  if(f.sort==='highlow') items = items.slice().sort((a,b)=>b.price-a.price);
  if(f.sort==='rating') items = items.slice().sort((a,b)=>b.rating-a.rating);
  grid.innerHTML = items.length ? items.map(productCard).join('') : '<div class="empty-state" style="grid-column:1/-1;">No products match your filters.</div>';
}

function renderProduct(id){
  const p = PRODUCTS.find(x=>x.id===id);
  if(!p) return notFound();
  const related = PRODUCTS.filter(x=>x.category===p.category && x.id!==p.id).slice(0,4);
  const cat = CATEGORIES.find(c=>c.slug===p.category);
  window._activeProduct = p.id;
  return `
  <section class="container" style="padding-top:110px;">
    <div class="breadcrumb"><a href="#/">Home</a><span>/</span><a href="#/category/${p.category}">${p.categoryName}</a><span>/</span><a href="#/collection/${p.category}/${p.sub}">${p.subName}</a><span>/</span>${p.name}</div>
    <div class="product-view">
      <div>
        <div class="gallery-main"><img id="pdMainImg" src="${p.img}" alt="${p.name}"></div>
        <div class="gallery-thumbs">
          ${[0,1,2,3].map(i=>`<div class="gthumb ${i===0?'active':''}" onclick="document.querySelectorAll('.gthumb').forEach(t=>t.classList.remove('active'));this.classList.add('active');document.getElementById('pdMainImg').src=this.querySelector('img').src;">
            <img src="${placeholderImg(p.name, p.category, p.id+'-'+i)}" alt="${p.name}"></div>`).join('')}
        </div>
      </div>
      <div>
        <div class="pd-cat">${p.categoryName} · ${p.subName}</div>
        <h1 class="pd-title">${p.name}</h1>
        <div class="pd-rating"><span class="stars">${starString(p.rating)}</span> ${p.rating} · ${p.reviews} Reviews</div>
        <div class="pd-price-row">
          <span class="pd-price">${money(p.price)}</span><span class="pd-mrp">${money(p.mrp)}</span>
          <span class="pd-save">${Math.round((1-p.price/p.mrp)*100)}% OFF</span>
        </div>
        <p class="pd-desc">${p.desc}</p>
        <div class="pd-meta">
          <div><b>Material:</b> Premium plated metal, hypoallergenic finish</div>
          <div><b>Category:</b> ${cat.name} — ${p.subName}</div>
          <div><b>Packaging:</b> Signature VERA & CO gift box included</div>
          <div><b>Delivery:</b> Ships in 2-4 business days across India</div>
        </div>
        <div class="pd-actions">
          <div class="qty-box"><button onclick="pdQty(-1)">−</button><span id="pdQty">1</span><button onclick="pdQty(1)">+</button></div>
          <button class="btn btn-gold" onclick="addToCart('${p.id}', pdGetQty())">Add to Cart</button>
          <button class="btn btn-outline" onclick="toggleWishlist('${p.id}')">♡ Wishlist</button>
        </div>
        <a class="whatsapp-btn" href="https://wa.me/919999999999?text=Hi!%20I%27m%20interested%20in%20the%20${encodeURIComponent(p.name)}%20(${money(p.price)}).%20Could%20you%20share%20more%20details%3F" target="_blank">
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" width="18" height="18"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2.1-5.5A8.5 8.5 0 1 1 21 11.5z"/></svg>
          Enquire on WhatsApp
        </a>
        <div class="trust-row">
          <div class="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 2l3 6 7 1-5 5 1.5 7L12 18l-6.5 3L7 14 2 9l7-1z"/></svg> Premium Quality</div>
          <div class="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M16 3v8M8 3v8"/></svg> Gift Wrapped</div>
          <div class="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 12l2-2 4 4 10-10 2 2-12 12z"/></svg> Easy Returns</div>
        </div>
      </div>
    </div>

    <div class="tabs">
      <button class="tab-btn active" onclick="switchTab(this,'descTab')">Description</button>
      <button class="tab-btn" onclick="switchTab(this,'revTab')">Reviews (${p.reviews})</button>
    </div>
    <div id="descTab"><p style="max-width:760px;color:var(--text-soft);">${p.desc} Every VERA & CO piece is quality-checked and hand-packed in our signature boxes, ready to gift or keep. We recommend keeping away from moisture and perfume to preserve the finish.</p></div>
    <div id="revTab" style="display:none;">
      ${REVIEWS.map(r=>`<div class="review-card"><div class="avatar">${r.name.charAt(0)}</div><div><span class="review-name">${r.name}</span><span class="review-date">Verified Buyer</span><div class="stars" style="margin:6px 0;">${starString(r.rating)}</div><p style="font-size:13.5px;color:var(--text-soft);">${r.text}</p></div></div>`).join('')}
    </div>
  </section>

  <section class="section" style="background:var(--cream);margin-top:60px;">
    <div class="container">
      <div class="section-head"><span class="eyebrow">You May Also Like</span><h2>Related Products</h2></div>
      <div class="prod-grid">${related.map(productCard).join('')}</div>
    </div>
  </section>`;
}
function switchTab(btn, tabId){
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('descTab').style.display = tabId==='descTab' ? 'block':'none';
  document.getElementById('revTab').style.display = tabId==='revTab' ? 'block':'none';
}
function pdQty(delta){
  const el = document.getElementById('pdQty');
  let v = parseInt(el.textContent) + delta;
  if(v<1) v=1;
  el.textContent = v;
}
function pdGetQty(){ return parseInt(document.getElementById('pdQty').textContent); }

function renderAbout(){
  return `
  <section class="page-banner" style="background-image:url('${BANNER_BG}');">
    <div class="container">
      <span class="eyebrow">Our Journey</span>
      <h1>The VERA & CO Story</h1>
      <div class="breadcrumb"><a href="#/">Home</a><span>/</span>About Us</div>
    </div>
  </section>
  <section class="section">
    <div class="container about-hero">
      <div class="about-img"><img src="${placeholderImg('Est. Since Love','gift-hampers','aboutmain')}" alt="VERA & CO atelier"></div>
      <div>
        <span class="eyebrow">Who We Are</span>
        <h2 style="font-size:34px;color:var(--brown-deep);margin-bottom:18px;">Where Elegance Meets Meaning</h2>
        <p style="color:var(--text-soft);margin-bottom:18px;">VERA & CO was born from a love of beautiful things and thoughtful gestures. What started as a small collection of handpicked jewelry has grown into a boutique destination for luxury gifting — where every hamper, necklace and keepsake is chosen to make someone feel truly celebrated.</p>
        <p style="color:var(--text-soft);margin-bottom:28px;">We work with skilled artisans to bring you pieces that balance timeless design with modern femininity, wrapped in packaging as considered as the gift itself.</p>
        <div style="display:flex;gap:40px;">
          <div><h3 style="font-size:30px;color:var(--champagne-dark);">15K+</h3><p style="font-size:12.5px;color:var(--text-soft);">Happy Customers</p></div>
          <div><h3 style="font-size:30px;color:var(--champagne-dark);">500+</h3><p style="font-size:12.5px;color:var(--text-soft);">Curated Products</p></div>
          <div><h3 style="font-size:30px;color:var(--champagne-dark);">4.8★</h3><p style="font-size:12.5px;color:var(--text-soft);">Average Rating</p></div>
        </div>
      </div>
    </div>
  </section>
  <section class="section" style="background:var(--cream);">
    <div class="container">
      <div class="section-head"><span class="eyebrow">What Drives Us</span><h2>Our Mission &amp; Vision</h2><p>Guided by craftsmanship, kindness and an eye for detail in everything we create.</p></div>
      <div class="value-grid">
        <div class="value-card">
          <svg class="vicon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2l3 6 7 1-5 5 1.5 7L12 18l-6.5 3L7 14 2 9l7-1z"/></svg>
          <h3>Our Mission</h3><p>To make luxury gifting accessible, personal and unforgettable — one thoughtfully packed box at a time.</p>
        </div>
        <div class="value-card">
          <svg class="vicon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
          <h3>Our Vision</h3><p>To be India's most-loved boutique for fine jewelry and gifting, known for timeless design and heartfelt service.</p>
        </div>
        <div class="value-card">
          <svg class="vicon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.6z"/></svg>
          <h3>Our Promise</h3><p>Every piece is quality-checked, ethically sourced where possible, and packaged with genuine care.</p>
        </div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="section-head"><span class="eyebrow">Loved By Many</span><h2>Customer Stories</h2></div>
      <div class="review-grid">${REVIEWS.slice(3,6).map(reviewTile).join('')}</div>
    </div>
  </section>`;
}

function renderContact(){
  return `
  <section class="page-banner" style="background-image:url('${BANNER_BG}');">
    <div class="container">
      <span class="eyebrow">We'd Love To Hear From You</span>
      <h1>Contact Us</h1>
      <div class="breadcrumb"><a href="#/">Home</a><span>/</span>Contact Us</div>
    </div>
  </section>
  <section class="section" style="padding-top:50px;">
    <div class="container contact-grid">
      <div class="contact-form">
        <h2 style="font-size:24px;color:var(--brown-deep);margin-bottom:24px;">Send Us A Message</h2>
        <form onsubmit="event.preventDefault(); showToast('Message sent! We will get back to you soon.'); this.reset();">
          <div class="form-row"><label>Full Name</label><input type="text" required placeholder="Your name"></div>
          <div class="form-row"><label>Email Address</label><input type="email" required placeholder="you@example.com"></div>
          <div class="form-row"><label>Phone Number</label><input type="tel" placeholder="+91 00000 00000"></div>
          <div class="form-row"><label>Message</label><textarea rows="5" required placeholder="Tell us how we can help..."></textarea></div>
          <button type="submit" class="btn btn-gold" style="width:100%;justify-content:center;">Send Message</button>
        </form>
      </div>
      <div>
        <div class="contact-info-card">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 4h16v16H4z" opacity="0"/><path d="M3 8l9 6 9-6M4 4h16v16H4z"/></svg>
          <div><h4>Email Us</h4><a href="mailto:hello@veraandco.in">hello@veraandco.in</a></div>
        </div>
        <div class="contact-info-card">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 3a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c1 .3 2 .5 3 .7a2 2 0 0 1 1.7 2z"/></svg>
          <div><h4>Call Us</h4><p>+91 99999 99999</p></div>
        </div>
        <div class="contact-info-card">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2.1-5.5A8.5 8.5 0 1 1 21 11.5z"/></svg>
          <div><h4>WhatsApp</h4><a href="https://wa.me/919999999999" target="_blank">Chat with us</a></div>
        </div>
        <div class="contact-info-card">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <div><h4>Visit Us</h4><p>Surat, Gujarat, India</p></div>
        </div>
        <div class="map-box">
          <iframe src="https://www.google.com/maps?q=Surat,Gujarat,India&output=embed" loading="lazy"></iframe>
        </div>
      </div>
    </div>
  </section>`;
}

function renderWishlist(){
  const items = PRODUCTS.filter(p=>WISHLIST.includes(p.id));
  return `
  <section class="page-banner" style="background-image:url('${BANNER_BG}');">
    <div class="container"><span class="eyebrow">Saved For Later</span><h1>Your Wishlist</h1>
      <div class="breadcrumb"><a href="#/">Home</a><span>/</span>Wishlist</div>
    </div>
  </section>
  <section class="section" style="padding-top:50px;">
    <div class="container">
      ${items.length ? `<div class="prod-grid">${items.map(productCard).join('')}</div>` : `<div class="empty-state"><p>Your wishlist is empty. Start exploring and save your favorite pieces!</p><br><a href="#/shop" class="btn btn-gold">Browse Collections</a></div>`}
    </div>
  </section>`;
}

function notFound(){
  return `<section class="section" style="padding-top:160px;text-align:center;">
    <h1 style="color:var(--brown-deep);">Page Not Found</h1>
    <p style="color:var(--text-soft);margin:14px 0 24px;">The page you're looking for doesn't exist.</p>
    <a href="#/" class="btn btn-gold">Back to Home</a>
  </section>`;
}

/* =========================================================
   ROUTER
========================================================= */
function router(){
  closeAllOverlays(); closeSearch();
  const hash = location.hash.replace(/^#\/?/, '');
  const parts = hash.split('/').filter(Boolean);
  const app = document.getElementById('app');
  let html = '';
  if(parts.length===0){ html = renderHome(); }
  else if(parts[0]==='shop'){ html = renderShop(); }
  else if(parts[0]==='category' && parts[1]){ html = renderCategory(parts[1]); }
  else if(parts[0]==='collection' && parts[1] && parts[2]){ html = renderCollection(parts[1], parts[2]); }
  else if(parts[0]==='product' && parts[1]){ html = renderProduct(parts[1]); }
  else if(parts[0]==='about'){ html = renderAbout(); }
  else if(parts[0]==='contact'){ html = renderContact(); }
  else if(parts[0]==='wishlist'){ html = renderWishlist(); }
  else { html = notFound(); }

  app.innerHTML = html;
  if(parts[0]==='collection') renderCollectionGrid();
  window.scrollTo(0,0);
  updateBadges();

  document.querySelectorAll('.nav-links a').forEach(a=>{
    a.classList.toggle('active', a.dataset.route === (parts[0]||'home'));
  });
  setTimeout(()=>document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in')), 30);
}
window.addEventListener('hashchange', router);

/* Footer shop links */
document.getElementById('footerShopLinks').innerHTML = CATEGORIES.slice(0,5).map(c=>`<li><a href="#/category/${c.slug}">${c.name}</a></li>`).join('');

/* Navbar scroll effect */
window.addEventListener('scroll', ()=>{
  document.getElementById('navbar').classList.toggle('solid', window.scrollY > 40);
});

/* init */
router();
updateBadges();
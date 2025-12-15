const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY_HERE",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  appId: "YOUR_APP_ID"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const els = {
  loginBtn: document.getElementById("loginBtn"),
  loginBtnLabel: document.getElementById("loginBtnLabel"),
  loginBackdrop: document.getElementById("loginBackdrop"),
  closeLoginBtn: document.getElementById("closeLoginBtn"),
  loginEmail: document.getElementById("loginEmail"),
  loginPassword: document.getElementById("loginPassword"),
  loginSubmitBtn: document.getElementById("loginSubmitBtn"),
  loginSubtitle: document.getElementById("loginSubtitle"),
  toast: document.getElementById("toast")
};

// Function to handle Login and Auto-Signup
function handleLoginSubmit() {
  const email = els.loginEmail.value.trim();
  const pass = els.loginPassword.value.trim();

  if (!email || !pass) {
    alert("Please fill in both fields.");
    return;
  }

  // Try to sign in
  auth.signInWithEmailAndPassword(email, pass)
    .then((userCredential) => {
      showToast("Welcome back!");
      closeLogin();
    })
    .catch((error) => {
      // If user doesn't exist, create account automatically
      if (error.code === 'auth/user-not-found') {
        auth.createUserWithEmailAndPassword(email, pass)
          .then(() => {
            showToast("Account Created!");
            closeLogin();
          })
          .catch(e => alert(e.message));
      } else {
        alert(error.message);
      }
    });
}

// Function to update UI when login state changes
function updateLoginUI() {
  auth.onAuthStateChanged((user) => {
    if (user) {
      els.loginBtnLabel.textContent = "Logout";
      els.loginSubtitle.textContent = "Logged in as " + user.email;
    } else {
      els.loginBtnLabel.textContent = "Login";
      els.loginSubtitle.textContent = "Please Login";
    }
  });
}

function openLogin() { els.loginBackdrop.hidden = false; }
function closeLogin() { els.loginBackdrop.hidden = true; }
function showToast(msg) { els.toast.textContent = msg; els.toast.hidden = false; setTimeout(() => els.toast.hidden = true, 2000); }

/*
  NovaStyle Static Storefront (app.js) — FIXED LOGIN CLOSE + WORKING CATEGORIES
  Copy-paste this full file into: app.js
*/

const els = {
  // Top UI
  categoryNav: document.getElementById("categoryNav"),
  categorySelect: document.getElementById("categorySelect"),
  priceMax: document.getElementById("priceMax"),
  minDiscount: document.getElementById("minDiscount"),
  sortSelect: document.getElementById("sortSelect"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  productGrid: document.getElementById("productGrid"),
  emptyState: document.getElementById("emptyState"),
  emptyResetBtn: document.getElementById("emptyResetBtn"),
  searchInput: document.getElementById("searchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  resultsMeta: document.getElementById("resultsMeta"),

  // Cart
  cartBtn: document.getElementById("cartBtn"),
  cartDrawer: document.getElementById("cartDrawer"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartItems: document.getElementById("cartItems"),
  cartSubtitle: document.getElementById("cartSubtitle"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  cartCount: document.getElementById("cartCount"),
  clearCartBtn: document.getElementById("clearCartBtn"),

  // Wishlist
  wishlistBtn: document.getElementById("wishlistBtn"),
  wishlistDrawer: document.getElementById("wishlistDrawer"),
  closeWishlistBtn: document.getElementById("closeWishlistBtn"),
  wishlistItems: document.getElementById("wishlistItems"),
  wishlistSubtitle: document.getElementById("wishlistSubtitle"),
  wishlistCount: document.getElementById("wishlistCount"),
  clearWishlistBtn: document.getElementById("clearWishlistBtn"),
  openWishlistPanelBtn: document.getElementById("openWishlistPanelBtn"),

  // Backdrop + toast
  backdrop: document.getElementById("backdrop"),
  toast: document.getElementById("toast"),

  // Hero
  shopNowBtn: document.getElementById("shopNowBtn"),
  viewOffersBtn: document.getElementById("viewOffersBtn"),

  // Login
  loginBtn: document.getElementById("loginBtn"),
  loginBtnLabel: document.getElementById("loginBtnLabel"),
  loginBackdrop: document.getElementById("loginBackdrop"),
  closeLoginBtn: document.getElementById("closeLoginBtn"),
  loginEmail: document.getElementById("loginEmail"),
  loginPassword: document.getElementById("loginPassword"),
  loginSubmitBtn: document.getElementById("loginSubmitBtn"),
  loginSubtitle: document.getElementById("loginSubtitle"),
};

const LS = {
  cart: "novastyle_cart_v1",
  wishlist: "novastyle_wishlist_v1",
  user: "novastyle_user_v1",
};

/* PRODUCTS — update image paths to match your /images folder */
const PRODUCTS = [
  { id:"men-shirt-1", brand:"NovaStyle", title:"Men Slim Fit Cotton Shirt", category:"Men", price:799, mrp:1599, rating:4.3, tag:"New", image:"images/men-shirt-1.jpg" },
  { id:"men-hoodie-1", brand:"NovaStyle", title:"Men Fleece Hoodie", category:"Men", price:1299, mrp:2599, rating:4.5, tag:"Best Seller", image:"images/men-hoodie-1.jpg" },
  { id:"women-dress-1", brand:"NovaStyle", title:"Women Floral Midi Dress", category:"Women", price:1199, mrp:2399, rating:4.4, tag:"Occasion", image:"images/women-dress-1.jpg" },
  { id:"women-jeans-1", brand:"NovaStyle", title:"Women High-Rise Jeans", category:"Women", price:1399, mrp:2799, rating:4.2, tag:"Trending", image:"images/women-jeans-1.jpg" },
  { id:"kids-hoodie-1", brand:"NovaStyle", title:"Kids Printed Hoodie", category:"Kids", price:899, mrp:1799, rating:4.1, tag:"New", image:"images/kids-hoodie-1.jpg" },
  { id:"kids-shoes-1", brand:"NovaStyle", title:"Kids Casual Sneakers", category:"Kids", price:999, mrp:1999, rating:4.0, tag:"Fun", image:"images/kids-shoes-1.jpg" },
  { id:"shoes-men-1", brand:"NovaStyle", title:"Men Running Shoes", category:"Footwear", price:1999, mrp:3999, rating:4.6, tag:"Hot Deal", image:"images/shoes-men-1.jpg" },
  { id:"shoes-women-1", brand:"NovaStyle", title:"Women Casual Sneakers", category:"Footwear", price:1799, mrp:3599, rating:4.3, tag:"Trending", image:"images/shoes-women-1.jpg" }
];

let state = {
  query: "",
  category: "All",
  priceMax: "",
  minDiscount: 0,
  sort: "featured",
  activeChip: "All",
};

/* ---------- Helpers ---------- */
function inr(n) {
  return new Intl.NumberFormat("en-IN", { style:"currency", currency:"INR", maximumFractionDigits:0 }).format(n);
}
function toast(msg) {
  if (!els.toast) return;
  els.toast.textContent = msg;
  els.toast.hidden = false;
  setTimeout(() => (els.toast.hidden = true), 1400);
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[c]));
}
function discountPercent(p) {
  const d = Math.round(((p.mrp - p.price) / p.mrp) * 100);
  return Math.max(0, d);
}
function debounce(fn, ms) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

/* ---------- Storage ---------- */
function getCart() {
  try { return JSON.parse(localStorage.getItem(LS.cart)) || []; } catch { return []; }
}
function setCart(items) {
  localStorage.setItem(LS.cart, JSON.stringify(items));
}
function getWishlist() {
  try { return JSON.parse(localStorage.getItem(LS.wishlist)) || []; } catch { return []; }
}
function setWishlist(ids) {
  localStorage.setItem(LS.wishlist, JSON.stringify(ids));
}
function getUser() {
  try { return JSON.parse(localStorage.getItem(LS.user)); } catch { return null; }
}
function setUser(user) {
  if (!user) localStorage.removeItem(LS.user);
  else localStorage.setItem(LS.user, JSON.stringify(user));
}

/* ---------- Drawers ---------- */
function openDrawer(drawerEl) {
  drawerEl.classList.add("open");
  drawerEl.setAttribute("aria-hidden", "false");
  els.backdrop.hidden = false;
}
function closeDrawers() {
  els.cartDrawer.classList.remove("open");
  els.cartDrawer.setAttribute("aria-hidden", "true");
  els.wishlistDrawer.classList.remove("open");
  els.wishlistDrawer.setAttribute("aria-hidden", "true");
  els.backdrop.hidden = true;
}

/* ---------- Login (FIXED) ---------- */
function openLogin() {
  els.loginBackdrop.hidden = false;
}
function closeLogin() {
  els.loginBackdrop.hidden = true;
}
function updateLoginUI() {
  const user = getUser();
  if (els.loginBtnLabel) els.loginBtnLabel.textContent = user ? (user.name || "My Account") : "Login";
  if (els.loginSubtitle) els.loginSubtitle.textContent = user ? `Logged in as ${user.email}` : "Use demo email and password";
}
function handleLoginSubmit() {
  const email = (els.loginEmail?.value || "").trim();
  const pass = (els.loginPassword?.value || "").trim();

  if (!email || !pass) {
    toast("Enter email and password");
    return;
  }

  // demo credentials
  if (email === "demo@user.com" && pass === "demo123") {
    setUser({ email, name: "Demo User" });
    updateLoginUI();
    toast("Logged in");
    closeLogin(); // IMPORTANT: closes popup
  } else {
    toast("Wrong credentials (demo@user.com / demo123)");
  }
}

/* ---------- Categories ---------- */
function categories() {
  const set = new Set(PRODUCTS.map(p => p.category));
  return ["All", ...Array.from(set).sort((a,b) => a.localeCompare(b))];
}
function renderCategorySelect() {
  const cats = categories();
  els.categorySelect.innerHTML = cats.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
  els.categorySelect.value = state.category;
}
function renderCategoryNav() {
  const cats = categories();
  els.categoryNav.innerHTML = cats.map(c => `
    <button type="button" class="chip ${c === state.activeChip ? "active" : ""}" data-chip="${escapeHtml(c)}">
      ${escapeHtml(c)}
    </button>
  `).join("");

  // FIX: Event delegation (no duplicate listeners)
  els.categoryNav.onclick = (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    const cat = btn.dataset.chip;
    state.activeChip = cat;
    state.category = cat;
    els.categorySelect.value = cat;
    renderAll();
    renderCategoryNav();
  };
}

/* ---------- Filters + Sort ---------- */
function applyFilters(list) {
  let out = [...list];

  const q = state.query.trim().toLowerCase();
  if (q) {
    out = out.filter(p => `${p.brand} ${p.title} ${p.category}`.toLowerCase().includes(q));
  }
  if (state.category !== "All") {
    out = out.filter(p => p.category === state.category);
  }
  const max = Number(state.priceMax);
  if (!Number.isNaN(max) && max > 0) {
    out = out.filter(p => p.price <= max);
  }
  const md = Number(state.minDiscount) || 0;
  if (md > 0) {
    out = out.filter(p => discountPercent(p) >= md);
  }

  switch (state.sort) {
    case "priceLow": out.sort((a,b) => a.price - b.price); break;
    case "priceHigh": out.sort((a,b) => b.price - a.price); break;
    case "discountHigh": out.sort((a,b) => discountPercent(b) - discountPercent(a)); break;
    case "ratingHigh": out.sort((a,b) => (b.rating||0) - (a.rating||0)); break;
    default:
      out.sort((a,b) => (discountPercent(b)*2 + (b.rating||0)) - (discountPercent(a)*2 + (a.rating||0)));
  }

  return out;
}

/* ---------- Products Render ---------- */
function productCardHtml(p) {
  const off = discountPercent(p);
  const wishSet = new Set(getWishlist());
  const isWish = wishSet.has(p.id);

  return `
    <article class="card">
      <div class="thumb">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" />
        <button class="wish ${isWish ? "active" : ""}" data-wish="${escapeHtml(p.id)}" type="button" aria-label="Wishlist">
          ${isWish ? "♥" : "♡"}
        </button>
      </div>
      <div class="card-body">
        <div class="brand">${escapeHtml(p.brand)}</div>
        <div class="title">${escapeHtml(p.title)}</div>
        <div class="priceRow">
          <span class="price">${inr(p.price)}</span>
          <span class="mrp">${inr(p.mrp)}</span>
          <span class="muted" style="font-size:12px">(${off}% off)</span>
        </div>
        <button class="btn primary full" data-add="${escapeHtml(p.id)}" type="button">Add to Cart</button>
      </div>
    </article>
  `;
}
function renderProducts() {
  const list = applyFilters(PRODUCTS);
  els.productGrid.innerHTML = list.map(productCardHtml).join("");

  els.emptyState.hidden = list.length !== 0;
  if (els.resultsMeta) els.resultsMeta.textContent = `Showing ${list.length} item(s)`;

  // Events for product grid
  els.productGrid.onclick = (e) => {
    const addId = e.target?.dataset?.add;
    const wishId = e.target?.dataset?.wish;
    if (addId) addToCart(addId, 1);
    if (wishId) toggleWishlist(wishId);
  };
}

/* ---------- Cart ---------- */
function addToCart(productId, qty) {
  const cart = getCart();
  const idx = cart.findIndex(x => x.id === productId);
  if (idx >= 0) cart[idx].qty = Math.min(99, cart[idx].qty + qty);
  else cart.push({ id: productId, qty: Math.min(99, qty) });
  setCart(cart);
  renderCart();
  renderCounts();
  toast("Added to cart");
}
function updateCartQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(x => x.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) setCart(cart.filter(x => x.id !== productId));
  else { item.qty = Math.min(99, item.qty); setCart(cart); }
  renderCart();
  renderCounts();
}
function clearCart() {
  setCart([]);
  renderCart();
  renderCounts();
  toast("Cart cleared");
}
function cartSubtotal() {
  return getCart().reduce((sum, it) => {
    const p = PRODUCTS.find(x => x.id === it.id);
    return p ? sum + p.price * it.qty : sum;
  }, 0);
}
function renderCart() {
  const cart = getCart();
  els.cartCount.textContent = String(cart.reduce((a,b) => a + b.qty, 0));
  els.cartSubtitle.textContent = `${cart.reduce((a,b) => a + b.qty, 0)} item(s)`;
  els.cartSubtotal.textContent = inr(cartSubtotal());

  if (cart.length === 0) {
    els.cartItems.innerHTML = `<div class="muted">Your cart is empty.</div>`;
    return;
  }

  els.cartItems.innerHTML = cart.map(it => {
    const p = PRODUCTS.find(x => x.id === it.id);
    if (!p) return "";
    return `
      <div class="item">
        <div class="item-top">
          <div>
            <div class="item-name">${escapeHtml(p.brand)} — ${escapeHtml(p.title)}</div>
            <div class="item-sub">${inr(p.price)} each • ${escapeHtml(p.category)}</div>
          </div>
          <button class="btn small" data-remove="${escapeHtml(p.id)}" type="button">Remove</button>
        </div>
        <div class="qty">
          <button class="iconbtn" data-dec="${escapeHtml(p.id)}" type="button">−</button>
          <strong>${it.qty}</strong>
          <button class="iconbtn" data-inc="${escapeHtml(p.id)}" type="button">+</button>
          <strong style="margin-left:auto">${inr(p.price * it.qty)}</strong>
        </div>
      </div>
    `;
  }).join("");

  els.cartItems.onclick = (e) => {
    const dec = e.target?.dataset?.dec;
    const inc = e.target?.dataset?.inc;
    const rem = e.target?.dataset?.remove;
    if (dec) updateCartQty(dec, -1);
    if (inc) updateCartQty(inc, +1);
    if (rem) {
      setCart(getCart().filter(x => x.id !== rem));
      renderCart();
      renderCounts();
      toast("Removed");
    }
  };
}

/* ---------- Wishlist ---------- */
function toggleWishlist(productId) {
  const ids = new Set(getWishlist());
  if (ids.has(productId)) { ids.delete(productId); toast("Removed from wishlist"); }
  else { ids.add(productId); toast("Added to wishlist"); }
  setWishlist(Array.from(ids));
  renderWishlist();
  renderCounts();
  renderProducts();
}
function clearWishlist() {
  setWishlist([]);
  renderWishlist();
  renderCounts();
  renderProducts();
  toast("Wishlist cleared");
}
function renderWishlist() {
  const ids = getWishlist();
  els.wishlistCount.textContent = String(ids.length);
  els.wishlistSubtitle.textContent = `${ids.length} item(s)`;

  if (ids.length === 0) {
    els.wishlistItems.innerHTML = `<div class="muted">Your wishlist is empty.</div>`;
    return;
  }

  const items = ids.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  els.wishlistItems.innerHTML = items.map(p => `
    <div class="item">
      <div class="item-top">
        <div>
          <div class="item-name">${escapeHtml(p.brand)} — ${escapeHtml(p.title)}</div>
          <div class="item-sub">${inr(p.price)} • ${discountPercent(p)}% off</div>
        </div>
        <button class="btn small" data-unwish="${escapeHtml(p.id)}" type="button">Remove</button>
      </div>
      <div class="qty">
        <button class="btn full primary" data-add="${escapeHtml(p.id)}" type="button">Add to Cart</button>
      </div>
    </div>
  `).join("");

  els.wishlistItems.onclick = (e) => {
    const add = e.target?.dataset?.add;
    const unwish = e.target?.dataset?.unwish;
    if (add) addToCart(add, 1);
    if (unwish) toggleWishlist(unwish);
  };
}

/* ---------- Counts ---------- */
function renderCounts() {
  els.wishlistCount.textContent = String(getWishlist().length);
  els.cartCount.textContent = String(getCart().reduce((s,it)=>s+it.qty,0));
}

/* ---------- Events ---------- */
function initEvents() {
els.loginBtn.onclick = () => {
  if (auth.currentUser) {
    if (confirm("Logout?")) auth.signOut();
  } else {
    openLogin();
  }
};

els.closeLoginBtn.onclick = closeLogin;
els.loginSubmitBtn.onclick = handleLoginSubmit;

// Run this on page load
updateLoginUI();

  // Search
  els.searchInput.addEventListener("input", debounce(() => {
    state.query = els.searchInput.value;
    renderProducts();
  }, 120));
  els.clearSearchBtn.addEventListener("click", () => {
    els.searchInput.value = "";
    state.query = "";
    renderProducts();
  });

  // Filters
  els.categorySelect.addEventListener("change", () => {
    state.category = els.categorySelect.value;
    state.activeChip = state.category;
    renderCategoryNav();
    renderAll();
  });
  els.priceMax.addEventListener("input", debounce(() => {
    state.priceMax = els.priceMax.value;
    renderProducts();
  }, 120));
  els.minDiscount.addEventListener("change", () => {
    state.minDiscount = Number(els.minDiscount.value) || 0;
    renderProducts();
  });
  els.sortSelect.addEventListener("change", () => {
    state.sort = els.sortSelect.value;
    renderProducts();
  });

  // Reset
  els.resetFiltersBtn.addEventListener("click", () => {
    state = { query:"", category:"All", priceMax:"", minDiscount:0, sort:"featured", activeChip:"All" };
    els.searchInput.value = "";
    els.categorySelect.value = "All";
    els.priceMax.value = "";
    els.minDiscount.value = "0";
    els.sortSelect.value = "featured";
    renderCategoryNav();
    renderAll();
    toast("Filters reset");
  });
  els.emptyResetBtn.addEventListener("click", () => els.resetFiltersBtn.click());

  // Drawers
  els.cartBtn.addEventListener("click", () => openDrawer(els.cartDrawer));
  els.closeCartBtn.addEventListener("click", closeDrawers);
  els.wishlistBtn.addEventListener("click", () => openDrawer(els.wishlistDrawer));
  els.openWishlistPanelBtn.addEventListener("click", () => openDrawer(els.wishlistDrawer));
  els.closeWishlistBtn.addEventListener("click", closeDrawers);
  els.backdrop.addEventListener("click", closeDrawers);

  // Clear cart/wishlist
  els.clearCartBtn.addEventListener("click", clearCart);
  els.clearWishlistBtn.addEventListener("click", clearWishlist);

  // Hero
  els.shopNowBtn.addEventListener("click", () => {
    state.category = "All";
    state.activeChip = "All";
    state.sort = "featured";
    els.sortSelect.value = "featured";
    renderCategoryNav();
    renderAll();
    window.scrollTo({ top: 520, behavior: "smooth" });
  });
  els.viewOffersBtn.addEventListener("click", () => {
    state.minDiscount = 30;
    els.minDiscount.value = "30";
    renderProducts();
    toast("Showing 30%+ offers");
    window.scrollTo({ top: 520, behavior: "smooth" });
  });

  // Login open/close
  els.loginBtn.addEventListener("click", () => {
    const user = getUser();
    if (user) {
      if (confirm("Log out from this demo account?")) {
        setUser(null);
        updateLoginUI();
        toast("Logged out");
      }
    } else {
      openLogin();
    }
  });

  // Close login with X
  els.closeLoginBtn.addEventListener("click", closeLogin);

  // Close login by clicking outside modal (backdrop)
  els.loginBackdrop.addEventListener("click", (e) => {
    if (e.target === els.loginBackdrop) closeLogin();
  });

  // Submit login
  els.loginSubmitBtn.addEventListener("click", handleLoginSubmit);
  els.loginPassword.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleLoginSubmit();
  });
}

/* ---------- Render ---------- */
function renderAll() {
  renderProducts();
  renderCart();
  renderWishlist();
  renderCounts();
}

/* ---------- Init ---------- */
function init() {
  // Hard safety checks (helps beginners catch ID mistakes)
  const required = [
    "categoryNav","categorySelect","productGrid","cartDrawer","wishlistDrawer",
    "loginBackdrop","closeLoginBtn","loginEmail","loginPassword","loginSubmitBtn"
  ];
  for (const id of required) {
    if (!document.getElementById(id)) {
      console.error(`Missing element with id="${id}" in index.html`);
    }
  }

  renderCategorySelect();
  renderCategoryNav();
  initEvents();
  updateLoginUI();
  renderAll();
}

init();
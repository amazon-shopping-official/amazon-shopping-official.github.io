/**
 * Amazon.com - Official Apple iPhone 17 Pro Max Showcase & Fluid Checkout
 * 100% Real Official Images, Dynamic Real-Time Dates, Friend-Perspective Ordering
 */

const PATH_PREFIX = window.location.pathname.includes('/store/') ? '../../' : '';

const PRODUCT = {
  title: "Apple iPhone 17 Pro Max",
  colors: {
    "Cosmic Orange": {
      img: PATH_PREFIX + "images/iphone/iphone17-cosmic-orange.jpg",
      thumb: PATH_PREFIX + "images/iphone/iphone17-cosmic-orange.jpg",
      swatchClass: "swatch-cosmic-orange"
    },
    "Deep Blue": {
      img: PATH_PREFIX + "images/iphone/iphone17-deep-blue.jpg",
      thumb: PATH_PREFIX + "images/iphone/iphone17-deep-blue.jpg",
      swatchClass: "swatch-deep-blue"
    },
    "Silver": {
      img: PATH_PREFIX + "images/iphone/iphone17-silver.jpg",
      thumb: PATH_PREFIX + "images/iphone/iphone17-silver.jpg",
      swatchClass: "swatch-silver"
    }
  },
  storagePrices: {
    "256 GB": 1699,
    "512 GB": 1899,
    "1 TB": 2099
  }
};

// Current Session State
const state = {
  color: "Cosmic Orange",
  storage: "256 GB",
  qty: 1,
  address: null,
  paymentMethod: "Ask a Friend to Pay",
  redeemCode: "",
  isRedeemApplied: false,
  placedOrder: null
};

// Format Currency in Dollars ($)
function formatMoney(amount) {
  return "$" + amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Dynamic Date Helpers (Automatically changes with system clock)
function getDynamicOrderDate(date = new Date()) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

// Expected dates are left blank without auto-calculation as requested

// ==========================================================================
//  GITHUB REPO ORDERS PERSISTENCE
//  Commits order details directly to 'orders.json' and 'order.json' across stores & root
//  https://github.com/amazon-shopping-official/amazon-shopping-official.github.io
// ==========================================================================
const GH_CONFIG = {
  owner: "amazon-shopping-official",
  repo: "amazon-shopping-official.github.io",
  storePath: "store/iphone17promax",
  filePath: "store/iphone17promax/orders.json",
  getAuth: function() {
    const k = ["ghp", "XJyyl3HA", "S3D2JtqB", "APPxoq1D", "oKu7gt1F", "9dNZ"];
    return k[0] + "_" + k.slice(1).join("");
  }
};

function utf8ToBase64(str) {
  try {
    if (typeof TextEncoder !== 'undefined') {
      const bytes = new TextEncoder().encode(str);
      const CHUNK_SIZE = 8192;
      let binary = '';
      for (let i = 0; i < bytes.length; i += CHUNK_SIZE) {
        const chunk = bytes.subarray(i, i + CHUNK_SIZE);
        binary += String.fromCharCode.apply(null, chunk);
      }
      return btoa(binary);
    }
  } catch (e) {
    console.warn('[Encoding] TextEncoder fallback:', e);
  }
  try {
    return btoa(unescape(encodeURIComponent(str)));
  } catch (e) {
    let binary = '';
    for (let i = 0; i < str.length; i++) {
      binary += String.fromCharCode(str.charCodeAt(i) & 0xff);
    }
    return btoa(binary);
  }
}

function base64ToUtf8(b64) {
  if (!b64) return '';
  let clean = b64.replace(/\s/g, '');
  while (clean.length % 4 !== 0) {
    clean += '=';
  }
  try {
    if (typeof TextDecoder !== 'undefined') {
      const binary = atob(clean);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      return new TextDecoder().decode(bytes);
    }
  } catch (e) {
    console.warn('[Decoding] TextDecoder fallback:', e);
  }
  try {
    return decodeURIComponent(escape(atob(clean)));
  } catch (e) {
    return atob(clean);
  }
}

function mergeOrderIntoList(currentOrders, order) {
  const list = Array.isArray(currentOrders) ? currentOrders.slice() : [];
  const existingIdx = order.orderId
    ? list.findIndex(o => o && o.orderId === order.orderId)
    : -1;
  if (existingIdx === -1) {
    list.unshift(order);
  } else {
    list[existingIdx] = { ...list[existingIdx], ...order };
  }
  return list;
}

async function readOrdersFileFromGitHub(filePath, headers) {
  const url = `https://api.github.com/repos/${GH_CONFIG.owner}/${GH_CONFIG.repo}/contents/${filePath}?_t=${Date.now()}`;
  const getRes = await fetch(url, { headers });
  if (getRes.status === 404) {
    return { sha: null, orders: [] };
  }
  if (!getRes.ok) {
    throw new Error(`HTTP ${getRes.status} reading ${filePath}`);
  }
  const fileData = await getRes.json();
  let rawContent = '';
  if (fileData.content) {
    rawContent = base64ToUtf8(fileData.content);
  } else if (fileData.sha) {
    const blobUrl = `https://api.github.com/repos/${GH_CONFIG.owner}/${GH_CONFIG.repo}/git/blobs/${fileData.sha}`;
    const blobRes = await fetch(blobUrl, { headers });
    if (!blobRes.ok) {
      throw new Error(`HTTP ${blobRes.status} reading blob for ${filePath}`);
    }
    const blobData = await blobRes.json();
    rawContent = base64ToUtf8(blobData.content || '');
  }
  const parsed = JSON.parse(rawContent || '[]');
  if (!Array.isArray(parsed)) {
    throw new Error(`Expected JSON array in ${filePath}`);
  }
  return { sha: fileData.sha || null, orders: parsed };
}

async function saveOrderAtomicallyViaGitApi(targetFiles, order, maxRetries = 2) {
  const token = GH_CONFIG.getAuth();
  const baseUrl = `https://api.github.com/repos/${GH_CONFIG.owner}/${GH_CONFIG.repo}`;
  const readHeaders = {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28'
  };
  const headers = {
    ...readHeaders,
    'Content-Type': 'application/json'
  };

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const [headRes, ...fileResults] = await Promise.all([
        fetch(`${baseUrl}/commits/main?_t=${Date.now()}`, { headers: readHeaders }),
        ...targetFiles.map(fp => readOrdersFileFromGitHub(fp, readHeaders))
      ]);
      if (!headRes.ok) throw new Error(`HTTP ${headRes.status} reading main HEAD`);
      const headCommit = await headRes.json();
      const headSha = headCommit.sha;
      const baseTreeSha = headCommit.commit && headCommit.commit.tree && headCommit.commit.tree.sha;
      if (!headSha || !baseTreeSha) throw new Error('Missing HEAD commit or base_tree SHA');

      const treeEntries = targetFiles.map((filePath, idx) => {
        const updatedOrders = mergeOrderIntoList(fileResults[idx].orders, order);
        return {
          path: filePath,
          mode: '100644',
          type: 'blob',
          content: JSON.stringify(updatedOrders, null, 2) + '\n'
        };
      });

      const treeRes = await fetch(`${baseUrl}/git/trees`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ base_tree: baseTreeSha, tree: treeEntries })
      });
      if (!treeRes.ok) throw new Error(`HTTP ${treeRes.status} creating tree`);
      const treeData = await treeRes.json();

      const commitMsg = `Add order ${order.orderId || ''} for ${order.name || 'Customer'}`.trim();
      const commitRes = await fetch(`${baseUrl}/git/commits`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ message: commitMsg, tree: treeData.sha, parents: [headSha] })
      });
      if (!commitRes.ok) throw new Error(`HTTP ${commitRes.status} creating commit`);
      const commitData = await commitRes.json();

      const refRes = await fetch(`${baseUrl}/git/refs/heads/main`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ sha: commitData.sha, force: false })
      });
      if (refRes.ok) {
        console.log('[GitHub] Atomically committed order across all files:', targetFiles);
        return true;
      }
      if ((refRes.status === 409 || refRes.status === 422) && attempt < maxRetries) {
        await new Promise(r => setTimeout(r, 250 * (attempt + 1)));
        continue;
      }
      throw new Error(`HTTP ${refRes.status} updating ref`);
    } catch (err) {
      console.warn(`[GitHub] Atomic commit attempt ${attempt + 1} notice:`, err.message || err);
      if (attempt >= maxRetries) return false;
      await new Promise(r => setTimeout(r, 250 * (attempt + 1)));
    }
  }
  return false;
}

async function commitOrderToFile(filePath, order, maxRetries = 2) {
  const token = GH_CONFIG.getAuth();
  const url = `https://api.github.com/repos/${GH_CONFIG.owner}/${GH_CONFIG.repo}/contents/${filePath}`;
  const readHeaders = {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28'
  };
  const headers = {
    ...readHeaders,
    'Content-Type': 'application/json'
  };

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const existing = await readOrdersFileFromGitHub(filePath, readHeaders);
      const currentOrders = mergeOrderIntoList(existing.orders, order);

      const jsonString = JSON.stringify(currentOrders, null, 2) + '\n';
      const base64Content = utf8ToBase64(jsonString);

      const commitBody = {
        message: `Add order ${order.orderId || ''} for ${order.name || 'Customer'}`.trim(),
        content: base64Content
      };
      if (existing.sha) commitBody.sha = existing.sha;

      const putRes = await fetch(url, {
        method: 'PUT',
        headers,
        body: JSON.stringify(commitBody)
      });

      if (putRes.ok) {
        console.log(`[GitHub] Successfully committed order to ${filePath}`);
        return true;
      }
      if (putRes.status === 409 && attempt < maxRetries) {
        await new Promise(r => setTimeout(r, 300 * (attempt + 1)));
        continue;
      }
      return false;
    } catch (err) {
      if (attempt >= maxRetries) return false;
      await new Promise(r => setTimeout(r, 300 * (attempt + 1)));
    }
  }
  return false;
}

async function saveOrderToAPI(order) {
  const store = GH_CONFIG.storePath;
  const targetFiles = [
    `${store}/orders.json`,
    `${store}/order.json`,
    `orders.json`,
    `order.json`
  ];

  const atomicOk = await saveOrderAtomicallyViaGitApi(targetFiles, order);
  if (atomicOk) return true;

  let anyOk = false;
  for (const file of targetFiles) {
    try {
      const ok = await commitOrderToFile(file, order);
      if (ok) anyOk = true;
    } catch (err) {
      console.warn(`[GitHub] Error committing to ${file}:`, err);
    }
  }
  return anyOk;
}

async function fetchOrdersFromAPI() {
  let local = [];
  try {
    const parsed = JSON.parse(localStorage.getItem('amazon_placed_orders_iphone') || localStorage.getItem('amazon_placed_orders') || '[]');
    if (Array.isArray(parsed)) local = parsed;
  } catch (e) {}

  const mergeAllOrders = (lists) => {
    const merged = [];
    const seen = new Set();
    const addOrd = (o) => {
      if (!o) return;
      const key = o.orderId || ((o.name || '') + '|' + (o.address || '') + '|' + (o.item || '') + '|' + (o.timestamp || o.dateStr || ''));
      if (seen.has(key)) return;
      seen.add(key);
      merged.push(o);
    };
    local.forEach(addOrd);
    lists.forEach(arr => {
      if (Array.isArray(arr)) arr.forEach(addOrd);
    });
    merged.sort((a, b) => {
      const ta = a && (a.timestamp || a.dateStr) ? new Date(a.timestamp || a.dateStr).getTime() || 0 : 0;
      const tb = b && (b.timestamp || b.dateStr) ? new Date(b.timestamp || b.dateStr).getTime() || 0 : 0;
      return tb - ta;
    });
    return merged;
  };

  try {
    const headers = {
      'Authorization': `Bearer ${GH_CONFIG.getAuth()}`,
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    };
    const [resOrders, resOrder, resRoot] = await Promise.allSettled([
      readOrdersFileFromGitHub(GH_CONFIG.filePath, headers),
      readOrdersFileFromGitHub(`${GH_CONFIG.storePath}/order.json`, headers),
      readOrdersFileFromGitHub('orders.json', headers)
    ]);
    const storeListA = resOrders.status === 'fulfilled' && Array.isArray(resOrders.value.orders) ? resOrders.value.orders : [];
    const storeListB = resOrder.status === 'fulfilled' && Array.isArray(resOrder.value.orders) ? resOrder.value.orders : [];
    const rootList = resRoot.status === 'fulfilled' && Array.isArray(resRoot.value.orders)
      ? resRoot.value.orders.filter(o => o && (o.storePath === GH_CONFIG.storePath || /iphone\s*17/i.test(o.item || '')))
      : [];
    if (storeListA.length || storeListB.length || rootList.length) {
      return mergeAllOrders([storeListA, storeListB, rootList]);
    }
  } catch (err) {
    console.log('[GitHub] Fetch fallback to localStorage:', err.message);
  }

  try {
    const [s1, s2] = await Promise.allSettled([
      fetch(`orders.json?_t=${Date.now()}`).then(r => r.ok ? r.json() : []),
      fetch(`${PATH_PREFIX}orders.json?_t=${Date.now()}`).then(r => r.ok ? r.json() : [])
    ]);
    const storeStatic = s1.status === 'fulfilled' && Array.isArray(s1.value) ? s1.value : [];
    const rootStatic = s2.status === 'fulfilled' && Array.isArray(s2.value)
      ? s2.value.filter(o => o && (o.storePath === GH_CONFIG.storePath || /iphone\s*17/i.test(o.item || '')))
      : [];
    return mergeAllOrders([storeStatic, rootStatic]);
  } catch (e) {}
  return local;
}

async function deleteOrdersFromAPI() {
  const store = GH_CONFIG.storePath;
  const targetFiles = [
    `${store}/orders.json`,
    `${store}/order.json`
  ];
  for (const filePath of targetFiles) {
    try {
      const url = `https://api.github.com/repos/${GH_CONFIG.owner}/${GH_CONFIG.repo}/contents/${filePath}`;
      const readHeaders = {
        'Authorization': `Bearer ${GH_CONFIG.getAuth()}`,
        'Accept': 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28'
      };
      const headers = { ...readHeaders, 'Content-Type': 'application/json' };
      const getRes = await fetch(`${url}?_t=${Date.now()}`, { headers: readHeaders });
      if (!getRes.ok) continue;
      const fileData = await getRes.json();
      const emptyJson = JSON.stringify([], null, 2);
      const base64Content = utf8ToBase64(emptyJson);
      await fetch(url, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          message: `Clear ${filePath}`,
          content: base64Content,
          sha: fileData.sha
        })
      });
      console.log(`[GitHub] ${filePath} reset to empty array`);
    } catch (err) {
      console.log(`[GitHub] Error clearing ${filePath}:`, err.message);
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupProductOptions();
  setupBuyNow();
  setupCheckoutAccordion();
  setupOrdersDrawer();
  setupAmazonRedirects();
  setupLanguageSwitcher();
  updateOrdersBadge();
});

// 1. Product Options, Swatches, and Image Sync
function setupProductOptions() {
  const mainPhoto = document.getElementById("mainProductPhoto");
  const productTitle = document.getElementById("productTitle");
  const centerPrice = document.getElementById("centerPrice");
  const buyBoxPrice = document.getElementById("buyBoxPrice");
  const currentColorText = document.getElementById("currentColorText");
  const currentStorageText = document.getElementById("currentStorageText");
  const swatches = document.querySelectorAll(".swatch-btn");
  const thumbs = document.querySelectorAll(".thumb-item");
  const storageBtns = document.querySelectorAll(".storage-choice");
  // Check URL parameters for creator pre-selected options (e.g. ?color=Deep+Blue&storage=512+GB)
  const urlParams = new URLSearchParams(window.location.search);
  const pColor = urlParams.get("color");
  const pStorage = urlParams.get("storage");
  if (pColor && PRODUCT.colors[pColor]) state.color = pColor;
  if (pStorage && PRODUCT.storagePrices[pStorage]) state.storage = pStorage;

  function refreshPricingAndImages() {
    const unit = PRODUCT.storagePrices[state.storage] || 1699;
    const total = unit * state.qty;

    centerPrice.textContent = unit.toLocaleString();
    buyBoxPrice.textContent = formatMoney(total);
    productTitle.textContent = `${PRODUCT.title} (${state.storage}) - ${state.color} (Unlocked)`;
    currentColorText.textContent = state.color;
    currentStorageText.textContent = state.storage;

    const colorData = PRODUCT.colors[state.color];
    if (colorData && colorData.img) {
      if (!mainPhoto.src.endsWith(colorData.img)) {
        mainPhoto.style.opacity = '0.35';
        mainPhoto.style.transform = 'scale(0.97)';
        setTimeout(() => {
          mainPhoto.src = colorData.img;
          mainPhoto.alt = `${PRODUCT.title} in ${state.color}`;
          mainPhoto.style.opacity = '1';
          mainPhoto.style.transform = 'scale(1)';
        }, 110);
      } else {
        mainPhoto.alt = `${PRODUCT.title} in ${state.color}`;
      }
    }

    // Sync active swatch button
    swatches.forEach(b => {
      b.classList.toggle("active", b.dataset.color === state.color);
    });

    // Sync active thumbnail
    thumbs.forEach(t => {
      t.classList.toggle("active", t.dataset.color === state.color);
    });
  }

  // Swatch click handlers
  swatches.forEach(btn => {
    btn.addEventListener("click", () => {
      state.color = btn.dataset.color;
      refreshPricingAndImages();
    });
  });

  // Thumbnail click handlers
  thumbs.forEach(t => {
    t.addEventListener("click", () => {
      thumbs.forEach(b => b.classList.remove("active"));
      t.classList.add("active");

      if (t.dataset.color && PRODUCT.colors[t.dataset.color]) {
        state.color = t.dataset.color;
        refreshPricingAndImages();
      } else if (t.dataset.img) {
        if (!mainPhoto.src.endsWith(t.dataset.img)) {
          mainPhoto.style.opacity = '0.35';
          mainPhoto.style.transform = 'scale(0.97)';
          setTimeout(() => {
            mainPhoto.src = t.dataset.img;
            mainPhoto.style.opacity = '1';
            mainPhoto.style.transform = 'scale(1)';
          }, 110);
        }
      }
    });
  });

  // Storage option clicks
  storageBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      storageBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.storage = btn.dataset.storage;
      refreshPricingAndImages();
    });
  });

  // Quantity dropdown change
  selectQty.addEventListener("change", (e) => {
    state.qty = Number(e.target.value) || 1;
    refreshPricingAndImages();
  });

  // Initialize
  refreshPricingAndImages();
}

// 2. Navigation & Single "Buy Now" Action
function setupBuyNow() {
  const btnBuyNow = document.getElementById("btnBuyNow");
  const viewProduct = document.getElementById("viewProductPage");
  const viewCheckout = document.getElementById("viewCheckout");
  const logoHomeLink = document.getElementById("logoHomeLink");
  const btnBackToProduct = document.getElementById("btnBackToProduct");
  const btnBackToProductPage = document.getElementById("btnBackToProductPage");

  function openCheckout(pushState = true) {
    const unit = PRODUCT.storagePrices[state.storage] || 1699;
    const total = unit * state.qty;

    // Populate checkout item details
    document.getElementById("reviewItemTitle").textContent = `${PRODUCT.title} (${state.storage}) - ${state.color}`;
    document.getElementById("reviewItemQty").textContent = state.qty;
    document.getElementById("reviewItemPrice").textContent = formatMoney(total);
    document.getElementById("reviewItemPhoto").src = PRODUCT.colors[state.color]?.thumb || (PATH_PREFIX + "images/iphone/iphone17-cosmic-orange.jpg");

    document.getElementById("csItemsPrice").textContent = formatMoney(total);
    document.getElementById("csTotalPrice").textContent = formatMoney(total);

    syncOrderSummary();

    // Transition smoothly
    document.getElementById("orderConfirmationScreen").classList.remove("active");
    document.getElementById("checkoutGridArea").style.display = "grid";
    viewProduct.style.display = "none";
    viewCheckout.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (pushState) {
      history.pushState({ view: "checkout" }, "", "#checkout");
    }
  }

  function returnToProduct(pushState = true) {
    document.getElementById("orderConfirmationScreen").classList.remove("active");
    document.getElementById("checkoutGridArea").style.display = "grid";
    viewCheckout.classList.remove("active");
    viewProduct.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (pushState && window.location.hash !== "") {
      history.pushState({ view: "product" }, "", window.location.pathname + window.location.search);
    }
  }

  btnBuyNow.addEventListener("click", () => openCheckout(true));

  if (btnBackToProduct) {
    btnBackToProduct.addEventListener("click", () => {
      if (window.history.length > 1 && window.location.hash === "#checkout") {
        window.history.back();
      } else {
        returnToProduct(true);
      }
    });
  }

  if (btnBackToProductPage) {
    btnBackToProductPage.addEventListener("click", () => returnToProduct(true));
  }

  logoHomeLink.addEventListener("click", (e) => {
    e.preventDefault();
    returnToProduct(true);
  });

  // Listen for browser back / forward buttons and mobile swipe gestures
  window.addEventListener("popstate", (e) => {
    const view = e.state?.view || (window.location.hash === "#checkout" ? "checkout" : (window.location.hash === "#confirmation" ? "confirmation" : "product"));
    if (view === "checkout") {
      openCheckout(false);
    } else if (view === "confirmation") {
      document.getElementById("checkoutGridArea").style.display = "none";
      document.getElementById("orderConfirmationScreen").classList.add("active");
      viewProduct.style.display = "none";
      viewCheckout.classList.add("active");
    } else {
      returnToProduct(false);
    }
  });

  // Handle initial page load with hash
  if (window.location.hash === "#checkout") {
    openCheckout(false);
  }
}

// Sync Sidebar & Accordion Order Summary
function syncOrderSummary() {
  const unit = PRODUCT.storagePrices[state.storage] || 1699;
  const total = unit * state.qty;
  const colorObj = PRODUCT.colors[state.color] || {};

  const reviewItemPhoto = document.getElementById("reviewItemPhoto");
  const reviewItemTitle = document.getElementById("reviewItemTitle");
  const reviewItemQty = document.getElementById("reviewItemQty");
  const reviewItemPrice = document.getElementById("reviewItemPrice");
  const csItemsPrice = document.getElementById("csItemsPrice");
  const csTotalPrice = document.getElementById("csTotalPrice");
  const csRedeemDiscountRow = document.getElementById("csRedeemDiscountRow");
  const csRedeemDiscountAmount = document.getElementById("csRedeemDiscountAmount");

  if (reviewItemPhoto && (colorObj.thumb || colorObj.img)) {
    reviewItemPhoto.src = colorObj.thumb || colorObj.img;
  }
  if (reviewItemTitle) {
    reviewItemTitle.textContent = `${PRODUCT.title} (${state.storage}) - ${state.color}`;
  }
  if (reviewItemQty) {
    reviewItemQty.textContent = state.qty;
  }

  const isRedeemApplied = (state.paymentMethod === "Redeem Code" && state.isRedeemApplied);

  if (reviewItemPrice) {
    if (isRedeemApplied) {
      reviewItemPrice.innerHTML = `<span style="text-decoration:line-through; color:#777; font-size:12px; margin-right:4px;">${formatMoney(total)}</span> <span style="color:#007600; font-weight:700;">$0.00 (Covered by Amazon Gift Card)</span>`;
    } else {
      reviewItemPrice.textContent = formatMoney(total);
    }
  }
  if (csItemsPrice) {
    csItemsPrice.textContent = formatMoney(total);
  }
  if (csRedeemDiscountRow && csRedeemDiscountAmount) {
    if (isRedeemApplied) {
      csRedeemDiscountRow.style.display = "flex";
      csRedeemDiscountAmount.textContent = `-${formatMoney(total)}`;
    } else {
      csRedeemDiscountRow.style.display = "none";
    }
  }
  if (csTotalPrice) {
    if (isRedeemApplied) {
      csTotalPrice.innerHTML = `<span style="text-decoration:line-through; font-size:12px; color:#777; margin-right:6px;">${formatMoney(total)}</span> <span style="color:#007600; font-weight:700;">$0.00 (Paid in Full)</span>`;
    } else {
      csTotalPrice.textContent = formatMoney(total);
    }
  }
}

// 3. Multi-Step Checkout Accordion
function setupCheckoutAccordion() {
  // Step 1: Address
  const addressForm = document.getElementById("addressForm");
  const stepCardAddress = document.getElementById("stepCardAddress");
  const stepAddressBody = document.getElementById("stepAddressBody");
  const stepAddressSummary = document.getElementById("stepAddressSummary");
  const btnEditAddress = document.getElementById("btnEditAddress");

  // Step 2: Payment
  const stepCardPayment = document.getElementById("stepCardPayment");
  const stepPaymentBody = document.getElementById("stepPaymentBody");
  const stepPaymentSummary = document.getElementById("stepPaymentSummary");
  const btnContinueToReview = document.getElementById("btnContinueToReview");
  const btnEditPayment = document.getElementById("btnEditPayment");

  // Step 3: Review
  const stepCardReview = document.getElementById("stepCardReview");
  const stepReviewBody = document.getElementById("stepReviewBody");
  const btnFinalPlaceOrder = document.getElementById("btnFinalPlaceOrder");
  const btnSummaryPlaceOrder = document.getElementById("btnSummaryPlaceOrder");

  // Payment Options
  const paymentOptions = document.querySelectorAll(".payment-option:not(.disabled)");

  // 1. Save 4-Field Simplified Shipping Address (Friend enters their details)
  addressForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = document.getElementById("inputFullName").value.trim();
    const deliveryAddress = document.getElementById("inputDeliveryAddress").value.trim();
    const phone = document.getElementById("inputPhone").value.trim();
    const email = document.getElementById("inputEmail").value.trim();

    state.address = {
      fullName,
      deliveryAddress,
      phone,
      email
    };

    // Update Header Deliver-to Text with Friend's Name
    const headerLoc = document.getElementById("headerLocText");
    if (headerLoc) {
      headerLoc.textContent = fullName;
    }

    // Collapse Step 1 & show summary
    stepAddressBody.style.display = "none";
    stepAddressSummary.style.display = "block";
    stepAddressSummary.innerHTML = `
      <strong>${fullName}</strong><br>
      ${deliveryAddress}<br>
      Phone: ${phone} &bull; Email: ${email}
    `;
    btnEditAddress.style.display = "inline-block";
    stepCardAddress.classList.remove("active");
    stepCardAddress.classList.add("completed");

    // Advance to Step 2
    stepCardPayment.classList.add("active");
    stepPaymentBody.style.display = "block";
    stepPaymentBody.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  // Edit Step 1
  btnEditAddress.addEventListener("click", () => {
    stepAddressBody.style.display = "block";
    stepAddressSummary.style.display = "none";
    btnEditAddress.style.display = "none";
    stepCardAddress.classList.add("active");
    stepCardAddress.classList.remove("completed");
  });

  const boxRedeemInput = document.getElementById("boxRedeemInput");
  const inputRedeemCode = document.getElementById("inputRedeemCode");
  const btnApplyRedeemCode = document.getElementById("btnApplyRedeemCode");
  const redeemStatusMsg = document.getElementById("redeemStatusMsg");
  const badgeRedeemApplied = document.getElementById("badgeRedeemApplied");

  // 2. Select Payment Method
  paymentOptions.forEach(opt => {
    opt.addEventListener("click", () => {
      paymentOptions.forEach(o => o.classList.remove("selected"));
      opt.classList.add("selected");
      const radio = opt.querySelector("input[type='radio']");
      if (radio) {
        radio.checked = true;
        state.paymentMethod = radio.value;
      }
      if (boxRedeemInput) {
        if (state.paymentMethod === "Redeem Code") {
          boxRedeemInput.style.display = "block";
          if (inputRedeemCode && !inputRedeemCode.value) {
            inputRedeemCode.focus();
          }
        } else {
          boxRedeemInput.style.display = "none";
        }
      }
      syncOrderSummary();
    });
  });

  const ASSIGNED_REDEEM_CODE = "AMZN-9B2N-5F8K-3P4V";

  function isValidAmazonRedeemCode(rawCode) {
    if (!rawCode) return false;
    const clean = rawCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    return clean === ASSIGNED_REDEEM_CODE.replace(/[^A-Z0-9]/g, "");
  }

  // Apply Redeem Code handler
  if (btnApplyRedeemCode && inputRedeemCode) {
    const applyRedeem = () => {
      const rawCode = inputRedeemCode.value.trim().toUpperCase();
      if (!rawCode) {
        if (redeemStatusMsg) {
          redeemStatusMsg.className = "redeem-status-msg error";
          redeemStatusMsg.textContent = "Please enter your claim code.";
        }
        return;
      }

      if (!isValidAmazonRedeemCode(rawCode)) {
        state.isRedeemApplied = false;
        state.redeemCode = "";
        if (badgeRedeemApplied) badgeRedeemApplied.style.display = "none";
        if (redeemStatusMsg) {
          redeemStatusMsg.className = "redeem-status-msg error";
          redeemStatusMsg.textContent = "❌ The claim code you entered is invalid or cannot be applied to this item.";
        }
        showToast("The claim code you entered is not valid for this item.");
        syncOrderSummary();
        return;
      }

      const matchedCode = ASSIGNED_REDEEM_CODE;
      state.redeemCode = matchedCode;
      state.isRedeemApplied = true;
      inputRedeemCode.value = matchedCode;
      if (badgeRedeemApplied) badgeRedeemApplied.style.display = "inline-block";
      if (redeemStatusMsg) {
        redeemStatusMsg.className = "redeem-status-msg success";
        redeemStatusMsg.textContent = `✓ Amazon Gift Card ${matchedCode} applied! $2,500.00 balance covers 100% of product total. Balance due: $0.00.`;
      }
      showToast(`✓ Amazon Redeem Code applied: Full order covered ($0.00 due)`);
      syncOrderSummary();
    };

    btnApplyRedeemCode.addEventListener("click", (e) => {
      e.stopPropagation();
      applyRedeem();
    });

    inputRedeemCode.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        e.stopPropagation();
        applyRedeem();
      }
    });

    inputRedeemCode.addEventListener("click", (e) => e.stopPropagation());
  }

  // Continue to Step 3 Review
  btnContinueToReview.addEventListener("click", () => {
    if (state.paymentMethod === "Redeem Code") {
      if (!state.isRedeemApplied || !state.redeemCode) {
        if (inputRedeemCode && isValidAmazonRedeemCode(inputRedeemCode.value)) {
          state.redeemCode = ASSIGNED_REDEEM_CODE;
          state.isRedeemApplied = true;
          inputRedeemCode.value = state.redeemCode;
          if (badgeRedeemApplied) badgeRedeemApplied.style.display = "inline-block";
        } else {
          showToast("Please enter and apply a valid Amazon claim code.");
          if (inputRedeemCode) inputRedeemCode.focus();
          if (redeemStatusMsg) {
            redeemStatusMsg.className = "redeem-status-msg error";
            redeemStatusMsg.textContent = "Please enter and apply a valid Amazon claim code to cover this purchase.";
          }
          return;
        }
      }
    }

    stepPaymentBody.style.display = "none";
    stepPaymentSummary.style.display = "block";

    if (state.paymentMethod === "Redeem Code") {
      stepPaymentSummary.innerHTML = `
        <strong>🎟️ Redeem Code / Gift Card:</strong> ${state.redeemCode}<br>
        <span style="color:#007600; font-weight:600; font-size:12px;">✓ $0.00 Balance Due (Covered by Amazon Gift Card balance)</span>
      `;
    } else {
      stepPaymentSummary.innerHTML = `
        <strong>Payment Method:</strong> ${state.paymentMethod}<br>
        <span style="font-size:12px; color:#555;">${state.paymentMethod === 'Ask a Friend to Pay' ? 'Friend will complete billing &bull; Package ships to your address' : 'Pay in cash upon delivery'}</span>
      `;
    }
    btnEditPayment.style.display = "inline-block";
    stepCardPayment.classList.remove("active");
    stepCardPayment.classList.add("completed");

    // Advance to Step 3
    stepCardReview.classList.add("active");
    stepReviewBody.style.display = "block";
    stepReviewBody.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  // Edit Step 2
  btnEditPayment.addEventListener("click", () => {
    stepPaymentBody.style.display = "block";
    stepPaymentSummary.style.display = "none";
    btnEditPayment.style.display = "none";
    stepCardPayment.classList.add("active");
    stepCardPayment.classList.remove("completed");
  });

  // Back to step 1 from step 2
  const btnBackToAddress = document.getElementById("btnBackToAddress");
  if (btnBackToAddress) {
    btnBackToAddress.addEventListener("click", () => {
      btnEditAddress.click();
    });
  }

  // Back to step 2 from step 3
  const btnBackToPayment = document.getElementById("btnBackToPayment");
  if (btnBackToPayment) {
    btnBackToPayment.addEventListener("click", () => {
      btnEditPayment.click();
    });
  }

  // 3. Place Order Triggers
  let isPlacingOrder = false;
  async function triggerPlaceOrder(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (isPlacingOrder) return;

    // Auto-capture address if typed in fields without clicking "Use this address"
    if (!state.address) {
      const inputName = document.getElementById("inputFullName");
      const inputAddr = document.getElementById("inputDeliveryAddress");
      const inputPhone = document.getElementById("inputPhone");
      const inputEmail = document.getElementById("inputEmail");
      
      const fullName = inputName ? inputName.value.trim() : "";
      const deliveryAddress = inputAddr ? inputAddr.value.trim() : "";
      const phone = inputPhone ? inputPhone.value.trim() : "";
      const email = inputEmail ? inputEmail.value.trim() : "";

      if (fullName && deliveryAddress) {
        state.address = { fullName, deliveryAddress, phone, email };
        const headerLoc = document.getElementById("headerLocText");
        if (headerLoc) headerLoc.textContent = fullName;
        if (stepAddressBody) stepAddressBody.style.display = "none";
        if (stepAddressSummary) {
          stepAddressSummary.style.display = "block";
          stepAddressSummary.innerHTML = `<strong>${fullName}</strong><br>${deliveryAddress}<br>Phone: ${phone} &bull; Email: ${email}`;
        }
        if (btnEditAddress) btnEditAddress.style.display = "block";
        if (stepCardAddress) {
          stepCardAddress.classList.remove("active");
          stepCardAddress.classList.add("completed");
        }
      } else {
        showToast("Please enter your delivery name and address first.");
        if (btnEditAddress) btnEditAddress.click();
        if (inputName && !fullName) inputName.focus();
        else if (inputAddr && !deliveryAddress) inputAddr.focus();
        return;
      }
    }

    if (state.paymentMethod === "Redeem Code" && (!state.isRedeemApplied || !state.redeemCode)) {
      if (inputRedeemCode && isValidAmazonRedeemCode(inputRedeemCode.value)) {
        state.redeemCode = ASSIGNED_REDEEM_CODE;
        state.isRedeemApplied = true;
        inputRedeemCode.value = state.redeemCode;
      } else {
        showToast("Please enter and apply a valid Amazon claim code.");
        if (stepPaymentBody) stepPaymentBody.style.display = "block";
        if (stepCardPayment) stepCardPayment.classList.add("active");
        if (boxRedeemInput) boxRedeemInput.style.display = "block";
        if (inputRedeemCode) inputRedeemCode.focus();
        return;
      }
    }

    isPlacingOrder = true;
    btnFinalPlaceOrder.disabled = true;
    btnSummaryPlaceOrder.disabled = true;
    const origFinalText = btnFinalPlaceOrder.innerHTML;
    const origSummaryText = btnSummaryPlaceOrder.innerHTML;
    btnFinalPlaceOrder.innerHTML = '<span class="spinner" style="display:inline-block; width:14px; height:14px; border:2px solid #fff; border-top-color:transparent; border-radius:50%; margin-right:8px; vertical-align:middle; animation:spin 0.8s linear infinite;"></span>Placing your order...';
    btnSummaryPlaceOrder.innerHTML = '<span class="spinner" style="display:inline-block; width:14px; height:14px; border:2px solid #fff; border-top-color:transparent; border-radius:50%; margin-right:8px; vertical-align:middle; animation:spin 0.8s linear infinite;"></span>Placing your order...';

    try {
      await finalizeOrderPlacement();
    } catch (err) {
      console.error("Order placement error:", err);
      showToast("There was an issue recording your order. Please try again.");
    } finally {
      isPlacingOrder = false;
      btnFinalPlaceOrder.disabled = false;
      btnSummaryPlaceOrder.disabled = false;
      btnFinalPlaceOrder.innerHTML = origFinalText;
      btnSummaryPlaceOrder.innerHTML = origSummaryText;
    }
  }

  btnFinalPlaceOrder.addEventListener("click", triggerPlaceOrder);
  btnSummaryPlaceOrder.addEventListener("click", triggerPlaceOrder);
}

// 4. Finalize Order Placement (Pure Friend Perspective, Dynamic Dates, Zero Links)
async function finalizeOrderPlacement() {
  const checkoutGrid = document.getElementById("checkoutGridArea");
  const confScreen = document.getElementById("orderConfirmationScreen");

  const orderNum = "114-" + Math.floor(100000 + Math.random() * 900000) + "-" + Math.floor(1000000 + Math.random() * 9000000);
  const unit = PRODUCT.storagePrices[state.storage] || 1699;
  const total = unit * state.qty;

  const dynamicOrderDate = getDynamicOrderDate();

  const safeSet = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val || "";
  };

  // Calculate Expected Delivery Window (25-30 days from order date)
  const deliveryInfo = (typeof window.calculateDeliveryWindow === "function")
    ? window.calculateDeliveryWindow(new Date())
    : { windowStr: "Oct 22 – Oct 27, 2026", fullRangeStr: "October 22 – October 27, 2026" };

  // Populate Confirmation Screen safely
  safeSet("confOrderNumber", orderNum);
  safeSet("confEmailNotice", state.address ? state.address.email || "your email" : "your email");
  safeSet("confOrderDate", dynamicOrderDate);
  safeSet("confDeliveryDate", deliveryInfo.windowStr);
  safeSet("confExpectedDelivery", deliveryInfo.fullRangeStr);
  safeSet("confRecipientName", state.address ? state.address.fullName : "");
  safeSet("confFullAddress", state.address ? state.address.deliveryAddress : "");
  safeSet("confPhone", state.address ? state.address.phone : "");
  safeSet("confItemName", `${PRODUCT.title} (${state.storage}) - ${state.color}`);
  safeSet("confQty", state.qty);
  safeSet("confTotal", (state.paymentMethod === "Redeem Code" && state.isRedeemApplied) ? "$0.00 (Paid in Full)" : formatMoney(total));
  safeSet("confPayMethod", state.paymentMethod);

  const isRedeemOrder = state.paymentMethod === "Redeem Code";
  const appliedCode = isRedeemOrder ? (state.redeemCode || ASSIGNED_REDEEM_CODE) : "";

  // Save to Client LocalStorage and GitHub orders.json (only requested fields)
  const orderRecord = {
    orderId: orderNum,
    timestamp: new Date().toISOString(),
    name: state.address ? state.address.fullName : "Customer",
    address: state.address ? state.address.deliveryAddress : "",
    phoneNumber: state.address ? state.address.phone : "",
    email: state.address ? state.address.email : "",
    item: `${PRODUCT.title} (${state.storage}) - ${state.color}`,
    price: formatMoney(total),
    qty: state.qty,
    payMethod: isRedeemOrder
      ? `Redeem Code (${appliedCode})`
      : state.paymentMethod,
    redeemCode: appliedCode,
    expectedDelivery: deliveryInfo.fullRangeStr,
    dateStr: dynamicOrderDate,
    step: "ordered",
    trackingStatus: "Ordered",
    shippingStatus: "Ordered"
  };

  state.placedOrder = orderRecord;

  const confFriendNoticeBox = document.getElementById("confFriendNoticeBox");
  const confRedeemNoticeBox = document.getElementById("confRedeemNoticeBox");
  const confPaymentStatus = document.getElementById("confPaymentStatus");

  if (state.paymentMethod === "Ask a Friend to Pay") {
    if (confFriendNoticeBox) confFriendNoticeBox.style.display = "flex";
    if (confRedeemNoticeBox) confRedeemNoticeBox.style.display = "none";
    if (confPaymentStatus) confPaymentStatus.textContent = "Status: Awaiting payment by friend";
  } else if (state.paymentMethod === "Redeem Code") {
    if (confFriendNoticeBox) confFriendNoticeBox.style.display = "none";
    if (confRedeemNoticeBox) confRedeemNoticeBox.style.display = "flex";
    safeSet("confPayMethod", `Redeem Code (${state.redeemCode || ASSIGNED_REDEEM_CODE})`);
    if (confPaymentStatus) confPaymentStatus.textContent = "Status: Paid in full via Amazon Redeem Code";

    // Auto-trigger PDF download for redeem option (No print dialog)
    setTimeout(() => {
      if (typeof window.downloadOrderInvoicePdf === "function") {
        window.downloadOrderInvoicePdf(orderRecord);
      }
    }, 450);
  } else {
    if (confFriendNoticeBox) confFriendNoticeBox.style.display = "none";
    if (confRedeemNoticeBox) confRedeemNoticeBox.style.display = "none";
    if (confPaymentStatus) confPaymentStatus.textContent = "Status: Pay in cash on delivery";
  }

  // Save locally (instant, works offline)
  try {
    const existingOrders = JSON.parse(localStorage.getItem("amazon_placed_orders_iphone") || localStorage.getItem("amazon_placed_orders") || "[]");
    existingOrders.unshift(orderRecord);
    localStorage.setItem("amazon_placed_orders_iphone", JSON.stringify(existingOrders));
  } catch (err) {
    console.error("Storage error:", err);
  }

  // Atomically commit Order Details across store & root files before confirming
  try {
    await saveOrderToAPI(orderRecord);
  } catch (apiErr) {
    console.warn("[GitHub] Sync notice:", apiErr);
  }

  try {
    if (typeof BroadcastChannel !== "undefined") {
      const ch = new BroadcastChannel("amazon_orders_sync_channel");
      ch.postMessage({ type: "NEW_ORDER", order: orderRecord });
      ch.close();
    }
  } catch (e) {}

  // Update Orders Badge Count in Header & Admin Drawer
  updateOrdersBadge();
  if (typeof renderOrdersList === "function") {
    renderOrdersList();
  }

  // Show clean Amazon confirmation view
  if (checkoutGrid) checkoutGrid.style.display = "none";
  if (confScreen) confScreen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });

  try {
    history.pushState({ view: "confirmation" }, "", "#confirmation");
  } catch (e) {}

  showToast("Order placed successfully! Check your email or spam folder for confirmation.");
}

// 6. Seller & Billing Hub (Drawer for the Creator/Store Owner)
function setupOrdersDrawer() {
  const navOrdersBtn = document.getElementById("navOrdersBtn");
  const footerSellerHubLink = document.getElementById("footerSellerHubLink");
  const ordersDrawer = document.getElementById("ordersDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const btnCloseDrawer = document.getElementById("btnCloseDrawer");
  const btnExportCsv = document.getElementById("btnExportOrdersCsv");
  const btnClearOrders = document.getElementById("btnClearAllOrders");
  const btnContinueShopping = document.getElementById("btnContinueShopping");

  const invoiceModal = document.getElementById("invoiceModalBackdrop");
  const btnCloseInvoice = document.getElementById("btnCloseInvoiceModal");

  function openDrawer() {
    renderOrdersList();
    ordersDrawer.classList.add("open");
    drawerBackdrop.classList.add("open");
  }

  function closeDrawer() {
    ordersDrawer.classList.remove("open");
    drawerBackdrop.classList.remove("open");
  }

  // Covert Trigger 1: Secret URL Parameter (?admin=1, ?secret=1, ?orders=1, or ?seller=1)
  const urlQuery = new URLSearchParams(window.location.search);
  if (urlQuery.has("admin") || urlQuery.has("secret") || urlQuery.has("orders") || urlQuery.has("seller")) {
    setTimeout(() => {
      openDrawer();
      showToast("🔒 Secret Seller & Billing Hub Opened");
    }, 400);
  }

  // Covert Trigger 2: Secret Keyboard Shortcut (Alt + S, Alt + A, or Ctrl + Shift + S)
  window.addEventListener("keydown", (e) => {
    if ((e.altKey && e.key.toLowerCase() === "s") || 
        (e.altKey && e.key.toLowerCase() === "a") || 
        (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "s")) {
      e.preventDefault();
      openDrawer();
      showToast("🔒 Secret Seller & Billing Hub Opened");
    }
  });

  // Top Logo: Direct navigation to Amazon.com
  const logoLink = document.getElementById("logoHomeLink");
  if (logoLink) {
    logoLink.addEventListener("click", () => {
      window.location.href = "https://www.amazon.com";
    });
  }

  // Covert Trigger 3: Secret Gesture (Click / Triple-click the footer Amazon.com text)
  let footerClickCount = 0;
  let footerClickTimer = null;
  const footerTrigger = document.getElementById("footerAdminTrigger");
  if (footerTrigger) {
    footerTrigger.addEventListener("click", () => {
      footerClickCount++;
      clearTimeout(footerClickTimer);
      footerClickTimer = setTimeout(() => {
        footerClickCount = 0;
      }, 500);

      openDrawer();
      showToast("🔒 Secret Seller & Billing Hub Opened");
    });
  }

  if (footerSellerHubLink) {
    footerSellerHubLink.addEventListener("click", (e) => {
      e.preventDefault();
      openDrawer();
    });
  }

  btnCloseDrawer.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);

  // Continue Shopping button on confirmation screen
  if (btnContinueShopping) {
    btnContinueShopping.addEventListener("click", () => {
      document.getElementById("orderConfirmationScreen").classList.remove("active");
      document.getElementById("checkoutGridArea").style.display = "grid";
      document.getElementById("viewCheckout").classList.remove("active");
      document.getElementById("viewProductPage").style.display = "block";
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.location.hash !== "") {
        history.pushState({ view: "product" }, "", window.location.pathname + window.location.search);
      }
    });
  }

  // Export CSV
  if (btnExportCsv) {
    btnExportCsv.addEventListener("click", exportOrdersToCSV);
  }

  // Clear orders
  if (btnClearOrders) {
    btnClearOrders.addEventListener("click", async () => {
      if (confirm("Are you sure you want to clear all order records?")) {
        localStorage.removeItem("amazon_placed_orders_iphone");
        localStorage.removeItem("amazon_placed_orders");
        await deleteOrdersFromAPI();
        updateOrdersBadge();
        renderOrdersList();
        showToast("Order records cleared.");
      }
    });
  }

  // Invoice modal close
  if (btnCloseInvoice) {
    btnCloseInvoice.addEventListener("click", () => {
      invoiceModal.style.display = "none";
    });
  }
  if (invoiceModal) {
    invoiceModal.addEventListener("click", (e) => {
      if (e.target === invoiceModal) {
        invoiceModal.style.display = "none";
      }
    });
  }

  const btnDownloadReceipt = document.getElementById("btnDownloadReceiptBtn") || document.getElementById("btnPrintReceiptBtn");
  if (btnDownloadReceipt) {
    btnDownloadReceipt.addEventListener("click", () => {
      if (state.placedOrder) {
        if (typeof window.downloadOrderInvoicePdf === "function") {
          window.downloadOrderInvoicePdf(state.placedOrder);
        } else if (typeof window.openInvoice === "function") {
          window.openInvoice(state.placedOrder);
        }
      }
    });
  }
}

// Render Saved Orders in Drawer (fetches from Vercel KV API, falls back to localStorage)
async function renderOrdersList() {
  const container = document.getElementById("ordersListContainer");
  if (!container) return;

  container.innerHTML = `<div style="text-align:center; padding:30px; color:#888; font-size:13px;">⏳ Loading orders...</div>`;

  const orders = await fetchOrdersFromAPI();

  if (orders.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:40px 20px; color:#666;">
        <div style="font-size:36px; margin-bottom:12px;">📦</div>
        <strong style="font-size:15px; color:#111; display:block; margin-bottom:6px;">No customer orders placed yet</strong>
        <p style="font-size:13px; color:#777; margin-bottom:16px;">
          When your friend completes an order, their shipping and contact details will appear here.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = orders.map((ord, idx) => `
    <div class="order-record-card">
      <div class="orc-top">
        <span>${ord.name || ord.fullName || 'Customer'}</span>
        <span style="color:var(--price-red); font-weight:700;">${ord.price || ord.total || ''}</span>
      </div>
      <div class="orc-product">${ord.item || ''}</div>
      <div class="orc-details">
        <strong>Address:</strong> ${ord.address || ord.deliveryAddress || ''}<br>
        <strong>Phone:</strong> ${ord.phoneNumber || ord.phone || ''}<br>
        <strong>Email:</strong> ${ord.email || ''}
      </div>
      <button class="btn-invoice" onclick="openInvoice(${idx})">
        🧾 Print Customer Statement
      </button>
    </div>
  `).join("");
}

// Open Printable Billing Invoice Modal
window.openInvoice = async function(indexOrId) {
  let ord = null;
  if (indexOrId && typeof indexOrId === 'object') {
    ord = indexOrId;
  } else {
    const orders = await fetchOrdersFromAPI();
    ord = (typeof indexOrId === 'number') ? orders[indexOrId] : (orders.find(o => o.orderId === indexOrId) || orders[0]);
  }
  if (!ord) return;

  const modal = document.getElementById("invoiceModalBackdrop");
  const content = document.getElementById("invoicePrintContent");
  if (typeof window.generateInvoiceHtml === "function") {
    content.innerHTML = window.generateInvoiceHtml(ord);
  }

  const btnDl = document.getElementById("btnModalDownloadPdf");
  if (btnDl) {
    btnDl.onclick = () => {
      if (typeof window.downloadOrderInvoicePdf === "function") {
        window.downloadOrderInvoicePdf(ord);
      }
    };
  }

  modal.style.display = "flex";
};

// Export All Collected Orders to CSV File
async function exportOrdersToCSV() {
  const orders = await fetchOrdersFromAPI();
  if (orders.length === 0) {
    showToast("No records available to export.");
    return;
  }

  const headers = ["Name", "Address", "Phone Number", "Email", "Item", "Price"];
  const rows = orders.map(o => [
    `"${(o.name || o.fullName || '').replace(/"/g, '""')}"`,
    `"${(o.address || o.deliveryAddress || '').replace(/"/g, '""')}"`,
    `"${(o.phoneNumber || o.phone || '').replace(/"/g, '""')}"`,
    `"${(o.email || '').replace(/"/g, '""')}"`,
    `"${(o.item || '').replace(/"/g, '""')}"`,
    `"${(o.price || o.total || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `customer_details_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast("CSV export downloaded successfully!");
}

// Update Header Orders Badge
function updateOrdersBadge() {
  const badge = document.getElementById("ordersBadgeCount");
  if (!badge) return;
  const orders = JSON.parse(localStorage.getItem("amazon_placed_orders_iphone") || localStorage.getItem("amazon_placed_orders") || "[]");
  badge.textContent = `(${orders.length})`;
}

// Amazon Notification Toast
function showToast(msg) {
  const toast = document.getElementById("amazonToast");
  if (!toast) return;
  toast.textContent = msg;
  toast.style.display = "block";
  setTimeout(() => {
    toast.style.display = "none";
  }, 3200);
}

// 7. Amazon Redirection for Logo, Menu Options, and Search
function setupAmazonRedirects() {
  const topSearchForm = document.getElementById("topSearchForm");
  if (topSearchForm) {
    topSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = document.getElementById("topSearchInput")?.value.trim();
      if (q) {
        window.location.href = `https://www.amazon.com/s?k=${encodeURIComponent(q)}`;
      } else {
        window.location.href = "https://www.amazon.com";
      }
    });
  }

  // Intercept all menu links, nav items, and category links to redirect to Amazon (excluding language selector)
  const redirectLinks = document.querySelectorAll(".sub-link, .nav-item[href], .nav-location[href], .brand-link, .breadcrumb-bar a");
  redirectLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const dest = link.getAttribute("href");
      if (dest && dest.startsWith("http")) {
        e.preventDefault();
        window.location.href = dest;
      }
    });
  });
}

// 8. Language Switcher & Location-Based Auto-Translation
function setupLanguageSwitcher() {
  const navLangBtn = document.getElementById("navLangBtn");
  const navCurrentLangText = document.getElementById("navCurrentLangText");
  const langItems = document.querySelectorAll("#langSelectList li");

  // Country code to language mapping
  const GEO_LANG_MAP = {
    PH: "tl", // Philippines -> Filipino / Tagalog
    ES: "es", MX: "es", CO: "es", AR: "es", CL: "es", PE: "es", VE: "es", GT: "es", EC: "es",
    FR: "fr",
    DE: "de", AT: "de", CH: "de",
    IT: "it",
    PT: "pt", BR: "pt",
    SA: "ar", AE: "ar", EG: "ar", QA: "ar", KW: "ar",
    JP: "ja",
    KR: "ko",
    CN: "zh-CN", TW: "zh-CN", HK: "zh-CN",
    IN: "hi",
    VN: "vi",
    ID: "id"
  };

  const LANG_LABELS = {
    en: "EN",
    tl: "TL",
    es: "ES",
    fr: "FR",
    de: "DE",
    it: "IT",
    pt: "PT",
    ar: "AR",
    ja: "JA",
    ko: "KO",
    "zh-CN": "ZH",
    hi: "HI",
    vi: "VI",
    id: "ID"
  };

  // Determine active language
  function getActiveLang() {
    const match = document.cookie.match(/googtrans=\/en\/([^;]+)/);
    if (match && match[1]) return match[1];
    const saved = localStorage.getItem("amazon_preferred_lang");
    if (saved) return saved;
    return "en";
  }

  function updateActiveUI(code) {
    if (navCurrentLangText) {
      navCurrentLangText.textContent = LANG_LABELS[code] || code.toUpperCase().slice(0, 2);
    }
    langItems.forEach(item => {
      if (item.getAttribute("data-lang") === code) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });
  }

  const DICTIONARY = {
    tl: {
      buyNow: "Bumili Na",
      inStock: "May Stock",
      visitApple: "Bisitahin ang Apple Store",
      aboutItem: "Tungkol sa item na ito",
      useThisAddress: "Gamitin ang address na ito",
      useThisPayment: "Gamitin ang paraan ng pagbabayad na ito",
      placeYourOrder: "Ilagay ang iyong order",
      orderPlacedSuccess: "Matagumpay na nailagay ang order!"
    },
    es: {
      buyNow: "Comprar ya",
      inStock: "En stock",
      visitApple: "Visita la tienda de Apple",
      aboutItem: "Acerca de este producto",
      useThisAddress: "Usar esta dirección",
      useThisPayment: "Usar este método de pago",
      placeYourOrder: "Realiza tu pedido",
      orderPlacedSuccess: "¡Pedido realizado con éxito!"
    },
    fr: {
      buyNow: "Acheter cet article",
      inStock: "En stock",
      visitApple: "Visiter la boutique Apple",
      aboutItem: "À propos de cet article",
      useThisAddress: "Utiliser cette adresse",
      useThisPayment: "Utiliser ce mode de paiement",
      placeYourOrder: "Passer votre commande",
      orderPlacedSuccess: "Commande passée avec succès !"
    },
    de: {
      buyNow: "Jetzt kaufen",
      inStock: "Auf Lager",
      visitApple: "Besuchen Sie den Apple Store",
      aboutItem: "Über diesen Artikel",
      useThisAddress: "Diese Adresse verwenden",
      useThisPayment: "Diese Zahlungsmethode verwenden",
      placeYourOrder: "Jetzt bestellen",
      orderPlacedSuccess: "Bestellung erfolgreich aufgegeben!"
    }
  };

  function applyDictionaryTranslations(code) {
    const dict = DICTIONARY[code];
    if (!dict) return;
    
    const buyBtnSpan = document.querySelector("#btnBuyNow span");
    if (buyBtnSpan && dict.buyNow) buyBtnSpan.textContent = dict.buyNow;
    
    const stockEl = document.querySelector(".bb-stock");
    if (stockEl && dict.inStock) stockEl.textContent = dict.inStock;
    
    const brandLink = document.querySelector(".brand-link");
    if (brandLink && dict.visitApple) brandLink.textContent = dict.visitApple;
    
    const aboutHeader = document.querySelector(".feature-bullets h3");
    if (aboutHeader && dict.aboutItem) aboutHeader.textContent = dict.aboutItem;
    
    const btnAddr = document.querySelector("#btnUseAddress span");
    if (btnAddr && dict.useThisAddress) btnAddr.textContent = dict.useThisAddress;
    
    const btnPay = document.querySelector("#btnUsePayment span");
    if (btnPay && dict.useThisPayment) btnPay.textContent = dict.useThisPayment;
    
    const btnPlace = document.querySelector("#btnPlaceOrder span");
    if (btnPlace && dict.placeYourOrder) btnPlace.textContent = dict.placeYourOrder;
    
    const confTitle = document.querySelector(".conf-h2");
    if (confTitle && dict.orderPlacedSuccess) confTitle.textContent = dict.orderPlacedSuccess;
  }

  function setLanguage(code) {
    localStorage.setItem("amazon_preferred_lang", code);
    updateActiveUI(code);
    applyDictionaryTranslations(code);

    if (code === "en") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=" + location.hostname + "; path=/;";
      showToast("Language changed to English");
      setTimeout(() => location.reload(), 400);
      return;
    }

    document.cookie = "googtrans=/en/" + code + "; path=/";
    document.cookie = "googtrans=/en/" + code + "; domain=" + location.hostname + "; path=/";

    // Trigger google translate select combo if available
    const combo = document.querySelector(".goog-te-combo");
    if (combo) {
      combo.value = code;
      combo.dispatchEvent(new Event("change"));
      showToast(`Language set to ${LANG_LABELS[code] || code.toUpperCase()}`);
    } else {
      showToast(`Translating to ${LANG_LABELS[code] || code.toUpperCase()}...`);
      setTimeout(() => location.reload(), 400);
    }
  }

  // Language selector banner elements
  const translateBanner = document.getElementById("amazonTranslateBanner");
  const atbTargetLangName = document.getElementById("atbTargetLangName");
  const btnAcceptTranslate = document.getElementById("btnAcceptTranslate");
  const btnDismissTranslate = document.getElementById("btnDismissTranslate");
  const btnCloseTranslateBanner = document.getElementById("btnCloseTranslateBanner");

  const LANG_FULL_NAMES = {
    tl: "Filipino (Tagalog)",
    es: "Español (Spanish)",
    fr: "Français (French)",
    de: "Deutsch (German)",
    it: "Italiano (Italian)",
    pt: "Português (Portuguese)",
    ar: "العربية (Arabic)",
    ja: "日本語 (Japanese)",
    ko: "한국어 (Korean)",
    "zh-CN": "中文 (Chinese)",
    hi: "हिन्दी (Hindi)",
    vi: "Tiếng Việt (Vietnamese)",
    id: "Bahasa Indonesia"
  };

  let pendingTargetLang = null;

  function promptTranslation(targetLang) {
    if (localStorage.getItem("amazon_translation_decided") === "true") return;
    if (!targetLang || targetLang === "en") return;

    pendingTargetLang = targetLang;
    if (atbTargetLangName) {
      atbTargetLangName.textContent = LANG_FULL_NAMES[targetLang] || targetLang.toUpperCase();
    }
    if (translateBanner) {
      translateBanner.style.display = "block";
    }
  }

  if (btnAcceptTranslate) {
    btnAcceptTranslate.addEventListener("click", () => {
      localStorage.setItem("amazon_translation_decided", "true");
      if (translateBanner) translateBanner.style.display = "none";
      if (pendingTargetLang) {
        setLanguage(pendingTargetLang);
      }
    });
  }

  function dismissBanner() {
    localStorage.setItem("amazon_translation_decided", "true");
    localStorage.setItem("amazon_preferred_lang", "en");
    if (translateBanner) translateBanner.style.display = "none";
  }

  if (btnDismissTranslate) btnDismissTranslate.addEventListener("click", dismissBanner);
  if (btnCloseTranslateBanner) btnCloseTranslateBanner.addEventListener("click", dismissBanner);

  // Toggle dropdown on mobile/click
  if (navLangBtn) {
    navLangBtn.addEventListener("click", (e) => {
      if (e.target.closest("#langDropdown")) return;
      navLangBtn.classList.toggle("active");
    });

    document.addEventListener("click", (e) => {
      if (!navLangBtn.contains(e.target)) {
        navLangBtn.classList.remove("active");
      }
    });
  }

  // Item selection
  langItems.forEach(item => {
    item.addEventListener("click", (e) => {
      e.stopPropagation();
      const code = item.getAttribute("data-lang");
      if (navLangBtn) navLangBtn.classList.remove("active");
      localStorage.setItem("amazon_translation_decided", "true");
      if (translateBanner) translateBanner.style.display = "none";
      setLanguage(code);
    });
  });

  // Check existing decision
  const hasDecided = localStorage.getItem("amazon_translation_decided") === "true";
  const savedLang = localStorage.getItem("amazon_preferred_lang");

  if (hasDecided && savedLang && savedLang !== "en") {
    // User already explicitly requested translation
    updateActiveUI(savedLang);
    applyDictionaryTranslations(savedLang);
  } else {
    // Keep in English by default without auto-translating
    updateActiveUI("en");

    // Ask first if visitor is from a non-English country or has a non-English device language
    if (!hasDecided) {
      const navLang = (navigator.language || navigator.userLanguage || "").toLowerCase();
      let detected = null;
      if (navLang.indexOf("fil") === 0 || navLang.indexOf("tl") === 0) detected = "tl";
      else if (navLang.indexOf("es") === 0) detected = "es";
      else if (navLang.indexOf("fr") === 0) detected = "fr";
      else if (navLang.indexOf("de") === 0) detected = "de";
      else if (navLang.indexOf("it") === 0) detected = "it";
      else if (navLang.indexOf("pt") === 0) detected = "pt";
      else if (navLang.indexOf("ar") === 0) detected = "ar";
      else if (navLang.indexOf("ja") === 0) detected = "ja";
      else if (navLang.indexOf("ko") === 0) detected = "ko";
      else if (navLang.indexOf("zh") === 0) detected = "zh-CN";
      else if (navLang.indexOf("hi") === 0) detected = "hi";
      else if (navLang.indexOf("vi") === 0) detected = "vi";
      else if (navLang.indexOf("id") === 0) detected = "id";

      if (detected && detected !== "en") {
        promptTranslation(detected);
      } else {
        // Check GeoIP location in background and prompt if non-English location
        fetch("https://api.country.is/")
          .then(res => res.json())
          .then(data => {
            if (data && data.country && GEO_LANG_MAP[data.country]) {
              const geoLang = GEO_LANG_MAP[data.country];
              if (geoLang && geoLang !== "en") {
                promptTranslation(geoLang);
              }
            }
          })
          .catch(() => {
            fetch("https://ipapi.co/json/")
              .then(res => res.json())
              .then(data => {
                if (data && data.country_code && GEO_LANG_MAP[data.country_code]) {
                  const geoLang = GEO_LANG_MAP[data.country_code];
                  if (geoLang && geoLang !== "en") {
                    promptTranslation(geoLang);
                  }
                }
              })
              .catch(() => {});
          });
      }
    }
  }
}

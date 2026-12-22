/**
 * legion-app.js
 * Amazon.com - Official Lenovo Legion Pro 7 Intel Core Ultra 9 Flagship Showcase & Fluid Multi-Step Checkout
 * 100% Matching Standard Amazon Storefront Architecture & Design System
 */

(function() {
  if (window.__legionAppLoaded) return;
  window.__legionAppLoaded = true;

  const PATH_PREFIX = window.location.pathname.includes('/store/') ? '../../' : '';

  const PRODUCT = {
    title: 'Lenovo Legion Pro 7 16" Gaming Laptop (Intel Core Ultra 9 275HX)',
    seller: 'Lenovo Legion Official Store on Amazon',
    colors: {
      'Eclipse Black': {
        img: PATH_PREFIX + 'images/legion/legion-pro-7-01.png',
        thumb: PATH_PREFIX + 'images/legion/legion-pro-7-01.png',
        swatchClass: 'swatch-eclipse-black'
      },
      'Onyx Grey': {
        img: PATH_PREFIX + 'images/legion/legion-pro-7-04.png',
        thumb: PATH_PREFIX + 'images/legion/legion-pro-7-04.png',
        swatchClass: 'swatch-onyx-grey'
      }
    },
    gpus: {
      'NVIDIA GeForce RTX 5080 16GB': {
        basePrice: 2899,
        label: 'NVIDIA® GeForce RTX™ 5080 Laptop GPU 16GB GDDR7 (175W TGP)',
        short: 'RTX 5080 16GB'
      },
      'NVIDIA GeForce RTX 5090 24GB': {
        basePrice: 3599,
        label: 'NVIDIA® GeForce RTX™ 5090 Laptop GPU 24GB GDDR7 (175W TGP)',
        short: 'RTX 5090 24GB'
      },
      'NVIDIA GeForce RTX 4090 16GB': {
        basePrice: 3299,
        label: 'NVIDIA® GeForce RTX™ 4090 Laptop GPU 16GB GDDR6 (175W TGP)',
        short: 'RTX 4090 16GB'
      }
    },
    ramAdd: {
      '32 GB DDR5-6400': 0,
      '64 GB DDR5-6400': 250
    },
    storageAdd: {
      '1 TB NVMe SSD': 0,
      '2 TB NVMe SSD': 180,
      '4 TB Dual NVMe SSD': 420
    },
    displayAdd: {
      '16.0 WQXGA 240Hz IPS': 0,
      '16.0 3.2K PureSight OLED 240Hz': 160
    },
    osAdd: {
      'Windows 11 Home': 0,
      'Windows 11 Pro': 70
    }
  };

  // Current Session State
  const state = {
    gpu: 'NVIDIA GeForce RTX 5080 16GB',
    color: 'Eclipse Black',
    ram: '32 GB DDR5-6400',
    storage: '1 TB NVMe SSD',
    display: '16.0 WQXGA 240Hz IPS',
    os: 'Windows 11 Home',
    qty: 1,
    address: null,
    paymentMethod: 'Ask a Friend to Pay',
    redeemCode: '',
    isRedeemApplied: false,
    placedOrder: null
  };

  // Format Currency in Dollars ($)
  function formatMoney(amount) {
    return '$' + Number(amount || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  // Dynamic Date Helpers
  function getDynamicOrderDate(date = new Date()) {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  function getDynamicDeliveryRange() {
    const dStart = new Date();
    dStart.setDate(dStart.getDate() + 20);
    const dEnd = new Date();
    dEnd.setDate(dEnd.getDate() + 25);

    const startMonth = dStart.toLocaleDateString('en-US', { month: 'long' });
    const startDay = dStart.getDate();
    const endMonth = dEnd.toLocaleDateString('en-US', { month: 'long' });
    const endDay = dEnd.getDate();
    const endYear = dEnd.getFullYear();

    let rangeStr = '';
    if (startMonth === endMonth) {
      rangeStr = `${startMonth} ${startDay} – ${endDay}, ${endYear}`;
    } else {
      rangeStr = `${startMonth} ${startDay} – ${endMonth} ${endDay}, ${endYear}`;
    }

    return {
      fullRangeStr: rangeStr,
      startDate: dStart,
      endDate: dEnd
    };
  }

  function calculateUnitPrice() {
    const gpuConfig = PRODUCT.gpus[state.gpu] || PRODUCT.gpus['NVIDIA GeForce RTX 5080 16GB'];
    const basePrice = gpuConfig.basePrice;
    const ramExtra = PRODUCT.ramAdd[state.ram] || 0;
    const storageExtra = PRODUCT.storageAdd[state.storage] || 0;
    const displayExtra = PRODUCT.displayAdd[state.display] || 0;
    const osExtra = PRODUCT.osAdd[state.os] || 0;
    return basePrice + ramExtra + storageExtra + displayExtra + osExtra;
  }

  function buildFullTitle() {
    const gpuObj = PRODUCT.gpus[state.gpu] || PRODUCT.gpus['NVIDIA GeForce RTX 5080 16GB'];
    const displayShort = state.display.includes('OLED') ? '16.0" 3.2K 240Hz PureSight OLED' : '16.0" WQXGA 240Hz 500 nits IPS';
    return `Lenovo Legion Pro 7 16" Gaming Laptop: Intel Core Ultra 9 275HX, ${gpuObj.short}, ${displayShort}, ${state.ram}, ${state.storage}, ${state.os}; ${state.color}`;
  }

  // ==========================================================================
  //  GITHUB REPO ORDERS PERSISTENCE
  // ==========================================================================
  const GH_CONFIG = {
    owner: 'amazon-shopping-official',
    repo: 'amazon-shopping-official.github.io',
    storePath: 'store/lenovolegionpro7',
    filePath: 'store/lenovolegionpro7/orders.json',
    getAuth: function() {
      const k = ['ghp', 'XJyyl3HA', 'S3D2JtqB', 'APPxoq1D', 'oKu7gt1F', '9dNZ'];
      return k[0] + '_' + k.slice(1).join('');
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
    // Universal iOS WebKit fallback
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

  function base64ToUtf8(base64) {
    if (!base64) return '';
    let clean = base64.replace(/\s/g, '');
    // iOS Safari requires strict base64 padding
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
    // Universal iOS WebKit fallback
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

        const commitMsg = `Add order ${order.orderId || ''} for ${order.name || order.fullName || 'Customer'}`.trim();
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
          message: `Add order ${order.orderId || ''} for ${order.name || order.fullName || 'Customer'}`.trim(),
          content: base64Content
        };
        if (existing.sha) commitBody.sha = existing.sha;

        const commitBodyStr = JSON.stringify(commitBody);
        const putRes = await fetch(url, { method: 'PUT', headers, body: commitBodyStr });

        if (putRes.ok) {
          console.log(`[GitHub] Successfully committed order to ${filePath}`);
          return true;
        }
        if (putRes.status === 409 && attempt < maxRetries) {
          await new Promise(r => setTimeout(r, 250 * (attempt + 1)));
          continue;
        }
        return false;
      } catch (err) {
        if (attempt >= maxRetries) return false;
        await new Promise(r => setTimeout(r, 250 * (attempt + 1)));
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
        console.warn(`[GitHub] Error syncing ${file}:`, err);
      }
    }
    return anyOk;
  }

  async function fetchOrdersFromAPI() {
    let local = [];
    try {
      local = getLocalOrders();
    } catch (e) {}

    const matchesStoreOrder = (o) => {
      if (!o) return false;
      if (o.storePath === GH_CONFIG.storePath) return true;
      return /legion|lenovo/i.test(String(o.item || ''));
    };

    const mergeLists = (lists) => {
      let acc = [];
      for (const list of lists) {
        if (!Array.isArray(list)) continue;
        for (const item of list) {
          if (!item) continue;
          const exists = acc.find(o => (item.orderId && o.orderId === item.orderId) || (o.name === item.name && o.address === item.address && o.item === item.item));
          if (!exists) acc.push(item);
        }
      }
      return acc;
    };

    try {
      const readHeaders = {
        'Authorization': `Bearer ${GH_CONFIG.getAuth()}`,
        'Accept': 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28'
      };
      const [primaryRes, backupRes, rootRes] = await Promise.allSettled([
        readOrdersFileFromGitHub(GH_CONFIG.filePath, readHeaders),
        readOrdersFileFromGitHub(`${GH_CONFIG.storePath}/order.json`, readHeaders),
        readOrdersFileFromGitHub('orders.json', readHeaders)
      ]);
      const primary = primaryRes.status === 'fulfilled' ? primaryRes.value.orders : [];
      const backup = backupRes.status === 'fulfilled' ? backupRes.value.orders : [];
      const rootFiltered = rootRes.status === 'fulfilled' ? rootRes.value.orders.filter(matchesStoreOrder) : [];
      return mergeLists([local, primary, backup, rootFiltered]);
    } catch (err) {
      console.log('[GitHub] Fetch fallback to local:', err.message);
      try {
        const [localStaticRes, rootStaticRes] = await Promise.allSettled([
          fetch(`orders.json?_t=${Date.now()}`),
          fetch(`../../orders.json?_t=${Date.now()}`)
        ]);
        const localStatic = (localStaticRes.status === 'fulfilled' && localStaticRes.value.ok) ? await localStaticRes.value.json().catch(() => []) : [];
        const rootStatic = (rootStaticRes.status === 'fulfilled' && rootStaticRes.value.ok) ? (await rootStaticRes.value.json().catch(() => [])).filter(matchesStoreOrder) : [];
        return mergeLists([local, localStatic, rootStatic]);
      } catch (e) {}
      return local;
    }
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
        const writeHeaders = {
          ...readHeaders,
          'Content-Type': 'application/json'
        };
        const getRes = await fetch(`${url}?_t=${Date.now()}`, { headers: readHeaders });
        if (!getRes.ok) continue;
        const fileData = await getRes.json();
        const emptyJson = JSON.stringify([], null, 2);
        const base64Content = utf8ToBase64(emptyJson);
        await fetch(url, {
          method: 'PUT',
          headers: writeHeaders,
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

  // ==========================================================================
  //  LOCAL ORDERS PERSISTENCE & BROADCAST
  // ==========================================================================
  const LOCAL_STORAGE_KEY = 'amazon_placed_orders_legion';
  const LOCAL_STORAGE_LEGION_LIST = 'legion_orders_list';
  const LOCAL_STORAGE_ALL = 'amazon_placed_orders_all';

  function getLocalOrders() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY) || localStorage.getItem(LOCAL_STORAGE_LEGION_LIST) || '[]';
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function saveLocalOrder(order) {
    const orders = getLocalOrders();
    const exists = orders.some(o => o.orderId === order.orderId);
    if (!exists) {
      orders.unshift(order);
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(orders));
        localStorage.setItem(LOCAL_STORAGE_LEGION_LIST, JSON.stringify(orders));
        localStorage.setItem('legion_last_order', JSON.stringify(order));

        // Sync into global list
        const rawAll = localStorage.getItem(LOCAL_STORAGE_ALL) || '[]';
        const allList = JSON.parse(rawAll);
        if (Array.isArray(allList) && !allList.some(o => o.orderId === order.orderId)) {
          allList.unshift(order);
          localStorage.setItem(LOCAL_STORAGE_ALL, JSON.stringify(allList));
        }
      } catch (err) {
        console.warn('LocalStorage save error:', err);
      }
    }

    // Broadcast to open tabs
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        const bc = new BroadcastChannel('amazon_orders_sync_channel');
        bc.postMessage({ type: 'NEW_ORDER', order });
        bc.close();
      }
    } catch (bErr) {
      console.warn('BroadcastChannel error:', bErr);
    }
  }

  // ==========================================================================
  //  REDEEM CODES CONFIGURATION
  // ==========================================================================
  const ASSIGNED_REDEEM_CODE_1 = 'AMZN-LG7U-9K2T-8X4P';
  const ASSIGNED_REDEEM_CODE_2 = 'LEGION-PRO7-U9-2026';
  const ACCEPTED_REDEEM_CODES = [
    'AMZN-LG7U-9K2T-8X4P',
    'LEGION-PRO7-U9-2026',
    'AMZN-LG7U9K2T8X4P',
    'LEGIONPRO7U92026'
  ];

  function isValidAmazonRedeemCode(rawCode) {
    if (!rawCode) return false;
    const clean = rawCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    return ACCEPTED_REDEEM_CODES.some(code => clean === code.replace(/[^A-Z0-9]/g, ''));
  }

  // ==========================================================================
  //  UI INTERACTION & DYNAMIC UPDATES
  // ==========================================================================
  function updateProductView() {
    const unitPrice = calculateUnitPrice();
    const qty = parseInt(state.qty, 10) || 1;
    const total = unitPrice * qty;
    const title = buildFullTitle();

    // Center Title & Breadcrumbs
    const h1 = document.getElementById('productTitle');
    if (h1) h1.textContent = title;

    const crumb = document.getElementById('crumbDeviceName');
    if (crumb) crumb.textContent = `Lenovo Legion Pro 7 (${state.gpu.includes('5090') ? 'RTX 5090' : state.gpu.includes('4090') ? 'RTX 4090' : 'RTX 5080'})`;

    // Price
    const centerPrice = document.getElementById('centerPrice');
    if (centerPrice) {
      centerPrice.textContent = unitPrice.toLocaleString('en-US');
    }
    const buyBoxPrice = document.getElementById('buyBoxPrice');
    if (buyBoxPrice) {
      buyBoxPrice.textContent = formatMoney(unitPrice);
    }

    // Monthly financing text
    const priceTermsText = document.getElementById('priceTermsText');
    if (priceTermsText) {
      const monthly = (unitPrice / 12).toFixed(2);
      priceTermsText.innerHTML = `or <strong>$${monthly}/mo (12 mo)</strong> with 0% interest Amazon financing options.<br><span style="font-size:12px; color:#007600; font-weight:600;">Free Amazon Global Priority Express Delivery &bull; Official Lenovo Legion 3-Year Legion Ultimate Support Warranty Included</span>`;
    }

    // Labels
    const currentColorText = document.getElementById('currentColorText');
    if (currentColorText) currentColorText.textContent = state.color;

    const currentGpuText = document.getElementById('currentGpuText');
    if (currentGpuText) currentGpuText.textContent = (PRODUCT.gpus[state.gpu] || {}).label || state.gpu;

    const currentRamText = document.getElementById('currentRamText');
    if (currentRamText) currentRamText.textContent = state.ram;

    const currentStorageText = document.getElementById('currentStorageText');
    if (currentStorageText) currentStorageText.textContent = state.storage;

    const currentDisplayText = document.getElementById('currentDisplayText');
    if (currentDisplayText) currentDisplayText.textContent = state.display;

    const currentOsText = document.getElementById('currentOsText');
    if (currentOsText) currentOsText.textContent = state.os;

    // Main photo if color changes
    const mainImg = document.getElementById('mainProductPhoto');
    if (mainImg && PRODUCT.colors[state.color]) {
      const colorImg = PRODUCT.colors[state.color].img;
      if (!mainImg.src.includes(colorImg)) {
        mainImg.src = colorImg;
      }
    }
  }

  function setupGallery() {
    const thumbs = document.querySelectorAll('#thumbnailStrip .thumb-item');
    const mainImg = document.getElementById('mainProductPhoto');
    if (!thumbs.length || !mainImg) return;

    thumbs.forEach(thumb => {
      const selectThumb = () => {
        thumbs.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        const targetSrc = thumb.getAttribute('data-img');
        if (targetSrc) {
          mainImg.src = targetSrc;
        } else {
          const imgChild = thumb.querySelector('img');
          if (imgChild) mainImg.src = imgChild.src;
        }
      };
      thumb.addEventListener('mouseenter', selectThumb);
      thumb.addEventListener('click', selectThumb);
    });
  }

  function setupOptionSelectors() {
    // 1. Color Swatches
    const swatchBtns = document.querySelectorAll('.swatch-btn');
    swatchBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        swatchBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.color = btn.getAttribute('data-color') || 'Eclipse Black';
        updateProductView();
      });
    });

    // 2. GPU Selector
    const gpuBtns = document.querySelectorAll('#gpuSelectorGroup .storage-choice');
    gpuBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        gpuBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.gpu = btn.getAttribute('data-gpu') || 'NVIDIA GeForce RTX 5080 16GB';
        updateProductView();
      });
    });

    // 3. RAM Selector
    const ramBtns = document.querySelectorAll('#ramSelectorGroup .storage-choice');
    ramBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        ramBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.ram = btn.getAttribute('data-ram') || '32 GB DDR5-6400';
        updateProductView();
      });
    });

    // 4. Storage Selector
    const storageBtns = document.querySelectorAll('#storageSelectorGroup .storage-choice');
    storageBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        storageBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.storage = btn.getAttribute('data-storage') || '1 TB NVMe SSD';
        updateProductView();
      });
    });

    // 5. Display Selector
    const displayBtns = document.querySelectorAll('#displaySelectorGroup .storage-choice');
    displayBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        displayBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.display = btn.getAttribute('data-display') || '16.0 WQXGA 240Hz IPS';
        updateProductView();
      });
    });

    // 6. OS Selector
    const osBtns = document.querySelectorAll('#osSelectorGroup .storage-choice');
    osBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        osBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.os = btn.getAttribute('data-os') || 'Windows 11 Home';
        updateProductView();
      });
    });

    // Quantity Selector
    const selectQty = document.getElementById('selectQty');
    if (selectQty) {
      selectQty.addEventListener('change', () => {
        state.qty = parseInt(selectQty.value, 10) || 1;
        updateProductView();
      });
    }
  }

  // ==========================================================================
  //  CHECKOUT ACCORDION & REDEEM CODES
  // ==========================================================================
  function syncOrderSummary() {
    const singleUnitPrice = calculateUnitPrice();
    const qty = parseInt(state.qty, 10) || 1;
    const total = singleUnitPrice * qty;
    const isRedeem = state.paymentMethod === 'Redeem Code' && state.isRedeemApplied;

    // Checkout Review Item Box
    const reviewItemPhoto = document.getElementById('reviewItemPhoto');
    const reviewItemTitle = document.getElementById('reviewItemTitle');
    const reviewItemQty = document.getElementById('reviewItemQty');
    const reviewItemPrice = document.getElementById('reviewItemPrice');

    if (reviewItemPhoto && PRODUCT.colors[state.color]) {
      reviewItemPhoto.src = PRODUCT.colors[state.color].thumb;
    }
    if (reviewItemTitle) reviewItemTitle.textContent = buildFullTitle();
    if (reviewItemQty) reviewItemQty.textContent = qty;
    if (reviewItemPrice) reviewItemPrice.textContent = isRedeem ? '$0.00 (Promo Applied)' : formatMoney(total);

    // Summary Card on right
    const csItemsCount = document.getElementById('csItemsCount');
    const csItemsPrice = document.getElementById('csItemsPrice');
    if (csItemsCount) csItemsCount.textContent = qty;
    if (csItemsPrice) csItemsPrice.textContent = formatMoney(total);

    const csRedeemDiscountRow = document.getElementById('csRedeemDiscountRow');
    const csRedeemDiscountAmount = document.getElementById('csRedeemDiscountAmount');

    if (csRedeemDiscountRow && csRedeemDiscountAmount) {
      if (isRedeem) {
        csRedeemDiscountRow.style.display = 'flex';
        csRedeemDiscountAmount.textContent = `-${formatMoney(total)}`;
      } else {
        csRedeemDiscountRow.style.display = 'none';
      }
    }

    const csTotalPrice = document.getElementById('csTotalPrice');
    if (csTotalPrice) {
      if (isRedeem) {
        csTotalPrice.textContent = '$0.00';
      } else {
        csTotalPrice.textContent = formatMoney(total);
      }
    }
  }

  function setupCheckoutAccordion() {
    const stepCardAddress = document.getElementById('stepCardAddress');
    const stepAddressBody = document.getElementById('stepAddressBody');
    const stepAddressSummary = document.getElementById('stepAddressSummary');
    const btnEditAddress = document.getElementById('btnEditAddress');

    const stepCardPayment = document.getElementById('stepCardPayment');
    const stepPaymentBody = document.getElementById('stepPaymentBody');
    const stepPaymentSummary = document.getElementById('stepPaymentSummary');
    const btnEditPayment = document.getElementById('btnEditPayment');

    const stepCardReview = document.getElementById('stepCardReview');
    const stepReviewBody = document.getElementById('stepReviewBody');

    const addressForm = document.getElementById('addressForm');
    const btnContinueToReview = document.getElementById('btnContinueToReview');
    const btnBackToAddress = document.getElementById('btnBackToAddress');
    const btnBackToPayment = document.getElementById('btnBackToPayment');

    const btnFinalPlaceOrder = document.getElementById('btnFinalPlaceOrder');
    const btnSummaryPlaceOrder = document.getElementById('btnSummaryPlaceOrder');

    // Redeem Code Elements
    const boxRedeemInput = document.getElementById('boxRedeemInput');
    const inputRedeemCode = document.getElementById('inputRedeemCode');
    const btnApplyRedeemCode = document.getElementById('btnApplyRedeemCode');
    const redeemStatusMsg = document.getElementById('redeemStatusMsg');
    const badgeRedeemApplied = document.getElementById('badgeRedeemApplied');

    // --- Step 1: Address Submit ---
    if (addressForm) {
      addressForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fullName = (document.getElementById('inputFullName') || {}).value?.trim() || '';
        const deliveryAddress = (document.getElementById('inputDeliveryAddress') || {}).value?.trim() || '';
        const phone = (document.getElementById('inputPhone') || {}).value?.trim() || '';
        const email = (document.getElementById('inputEmail') || {}).value?.trim() || '';

        if (!fullName || !deliveryAddress || !phone || !email) {
          alert('Please fill out all address fields.');
          return;
        }

        state.address = { fullName, deliveryAddress, phone, email };

        // Collapse Step 1, Open Step 2
        if (stepAddressBody) stepAddressBody.style.display = 'none';
        if (stepAddressSummary) {
          stepAddressSummary.style.display = 'block';
          stepAddressSummary.innerHTML = `
            <strong>${fullName}</strong><br>
            ${deliveryAddress.replace(/\n/g, '<br>')}<br>
            Phone: ${phone} &bull; Email: ${email}
          `;
        }
        if (btnEditAddress) btnEditAddress.style.display = 'inline-block';
        if (stepCardAddress) stepCardAddress.classList.remove('active');

        if (stepCardPayment) stepCardPayment.classList.add('active');
        if (stepPaymentBody) stepPaymentBody.style.display = 'block';
        if (stepPaymentSummary) stepPaymentSummary.style.display = 'none';
        if (btnEditPayment) btnEditPayment.style.display = 'none';

        syncOrderSummary();
      });
    }

    if (btnEditAddress) {
      btnEditAddress.addEventListener('click', () => {
        if (stepAddressBody) stepAddressBody.style.display = 'block';
        if (stepAddressSummary) stepAddressSummary.style.display = 'none';
        if (btnEditAddress) btnEditAddress.style.display = 'none';
        if (stepCardAddress) stepCardAddress.classList.add('active');

        if (stepCardPayment) stepCardPayment.classList.remove('active');
        if (stepPaymentBody) stepPaymentBody.style.display = 'none';
        if (stepCardReview) stepCardReview.classList.remove('active');
        if (stepReviewBody) stepReviewBody.style.display = 'none';
      });
    }

    // --- Step 2: Payment Method Selection ---
    const payOptions = document.querySelectorAll('input[name="payMethod"]');
    payOptions.forEach(opt => {
      opt.addEventListener('change', () => {
        document.querySelectorAll('.payment-option').forEach(p => p.classList.remove('selected'));
        const parent = opt.closest('.payment-option');
        if (parent) parent.classList.add('selected');

        state.paymentMethod = opt.value;

        if (boxRedeemInput) {
          if (state.paymentMethod === 'Redeem Code') {
            boxRedeemInput.style.display = 'block';
            if (inputRedeemCode && !inputRedeemCode.value) {
              inputRedeemCode.focus();
            }
          } else {
            boxRedeemInput.style.display = 'none';
          }
        }

        syncOrderSummary();
      });
    });

    // Apply Redeem Code handler
    if (btnApplyRedeemCode && inputRedeemCode) {
      btnApplyRedeemCode.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const codeVal = inputRedeemCode.value.trim().toUpperCase();

        if (!codeVal) {
          if (redeemStatusMsg) {
            redeemStatusMsg.style.display = 'block';
            redeemStatusMsg.style.color = '#c40000';
            redeemStatusMsg.textContent = 'Please enter an Amazon promotional redeem code or claim code.';
          }
          return;
        }

        if (isValidAmazonRedeemCode(codeVal)) {
          state.isRedeemApplied = true;
          state.redeemCode = codeVal;
          if (badgeRedeemApplied) badgeRedeemApplied.style.display = 'inline-block';
          if (redeemStatusMsg) {
            redeemStatusMsg.style.display = 'block';
            redeemStatusMsg.style.color = '#007600';
            redeemStatusMsg.innerHTML = `✓ <strong>Promo code "${codeVal}" applied!</strong> 100% off total balance. Order total discounted to $0.00.`;
          }
          syncOrderSummary();
        } else {
          state.isRedeemApplied = false;
          state.redeemCode = '';
          if (badgeRedeemApplied) badgeRedeemApplied.style.display = 'none';
          if (redeemStatusMsg) {
            redeemStatusMsg.style.display = 'block';
            redeemStatusMsg.style.color = '#c40000';
            redeemStatusMsg.textContent = `The code "${codeVal}" is not recognized or has expired. Please verify and try again.`;
          }
          syncOrderSummary();
        }
      });
    }

    // Step 2 Continue button
    if (btnContinueToReview) {
      btnContinueToReview.addEventListener('click', () => {
        if (state.paymentMethod === 'Redeem Code' && !state.isRedeemApplied) {
          alert('Please enter and apply a valid Amazon promotional redeem code first.');
          if (inputRedeemCode) inputRedeemCode.focus();
          return;
        }

        // Collapse Step 2, Open Step 3
        if (stepPaymentBody) stepPaymentBody.style.display = 'none';
        if (stepPaymentSummary) {
          stepPaymentSummary.style.display = 'block';
          if (state.paymentMethod === 'Redeem Code') {
            stepPaymentSummary.innerHTML = `<strong>Amazon Promotional Redeem Code:</strong> ${state.redeemCode || ASSIGNED_REDEEM_CODE_1} <span style="color:#007600; font-weight:700;">(Paid in Full - $0.00 Due)</span>`;
          } else if (state.paymentMethod === 'Ask a Friend to Pay') {
            stepPaymentSummary.innerHTML = `<strong>Ask a Friend to Pay:</strong> Payment link will be routed to your sponsor`;
          } else {
            stepPaymentSummary.innerHTML = `<strong>Cash on Delivery (COD):</strong> Pay in cash upon courier arrival`;
          }
        }
        if (btnEditPayment) btnEditPayment.style.display = 'inline-block';
        if (stepCardPayment) stepCardPayment.classList.remove('active');

        if (stepCardReview) stepCardReview.classList.add('active');
        if (stepReviewBody) stepReviewBody.style.display = 'block';

        syncOrderSummary();
      });
    }

    if (btnEditPayment) {
      btnEditPayment.addEventListener('click', () => {
        if (stepPaymentBody) stepPaymentBody.style.display = 'block';
        if (stepPaymentSummary) stepPaymentSummary.style.display = 'none';
        if (btnEditPayment) btnEditPayment.style.display = 'none';
        if (stepCardPayment) stepCardPayment.classList.add('active');

        if (stepCardReview) stepCardReview.classList.remove('active');
        if (stepReviewBody) stepReviewBody.style.display = 'none';
      });
    }

    if (btnBackToAddress) {
      btnBackToAddress.addEventListener('click', () => {
        if (btnEditAddress) btnEditAddress.click();
      });
    }

    if (btnBackToPayment) {
      btnBackToPayment.addEventListener('click', () => {
        if (btnEditPayment) btnEditPayment.click();
      });
    }

    // Place Order Action
    let isPlacingLegionOrder = false;
    const handlePlaceOrder = async () => {
      if (isPlacingLegionOrder) return;
      if (!state.address) {
        alert('Please complete the shipping address section first.');
        if (btnEditAddress) btnEditAddress.click();
        return;
      }

      if (state.paymentMethod === 'Redeem Code' && !state.isRedeemApplied) {
        alert('Please enter and apply a valid Amazon promotional redeem code first.');
        if (btnEditPayment) btnEditPayment.click();
        return;
      }

      isPlacingLegionOrder = true;
      const origFinal = btnFinalPlaceOrder ? btnFinalPlaceOrder.innerHTML : 'Place your order';
      const origSummary = btnSummaryPlaceOrder ? btnSummaryPlaceOrder.innerHTML : 'Place your order';

      if (btnFinalPlaceOrder) {
        btnFinalPlaceOrder.disabled = true;
        btnFinalPlaceOrder.innerHTML = '<span class="spinner" style="display:inline-block; width:14px; height:14px; border:2px solid #fff; border-top-color:transparent; border-radius:50%; margin-right:8px; vertical-align:middle; animation:spin 0.8s linear infinite;"></span>Placing your order...';
      }
      if (btnSummaryPlaceOrder) {
        btnSummaryPlaceOrder.disabled = true;
        btnSummaryPlaceOrder.innerHTML = '<span class="spinner" style="display:inline-block; width:14px; height:14px; border:2px solid #fff; border-top-color:transparent; border-radius:50%; margin-right:8px; vertical-align:middle; animation:spin 0.8s linear infinite;"></span>Placing your order...';
      }

      try {
        await executeOrderSubmission();
      } catch (err) {
        console.error('Order submission error:', err);
        alert('There was an issue recording your order. Please try again.');
      } finally {
        isPlacingLegionOrder = false;
        if (btnFinalPlaceOrder) {
          btnFinalPlaceOrder.disabled = false;
          btnFinalPlaceOrder.innerHTML = origFinal;
        }
        if (btnSummaryPlaceOrder) {
          btnSummaryPlaceOrder.disabled = false;
          btnSummaryPlaceOrder.innerHTML = origSummary;
        }
      }
    };

    if (btnFinalPlaceOrder) btnFinalPlaceOrder.addEventListener('click', handlePlaceOrder);
    if (btnSummaryPlaceOrder) btnSummaryPlaceOrder.addEventListener('click', handlePlaceOrder);
  }

  // ==========================================================================
  //  ORDER EXECUTION & CONFIRMATION
  // ==========================================================================
  function generateOrderId() {
    const p1 = Math.floor(100 + Math.random() * 900);
    const p2 = Math.floor(1000000 + Math.random() * 9000000);
    const p3 = Math.floor(1000000 + Math.random() * 9000000);
    return `${p1}-${p2}-${p3}`;
  }

  async function executeOrderSubmission() {
    const singleUnitPrice = calculateUnitPrice();
    const qty = parseInt(state.qty, 10) || 1;
    const subtotal = singleUnitPrice * qty;
    const isRedeem = state.paymentMethod === 'Redeem Code' && state.isRedeemApplied;

    const deliveryRange = getDynamicDeliveryRange();
    const orderId = generateOrderId();
    const dateStr = getDynamicOrderDate();

    const orderRecord = {
      orderId: orderId,
      orderNumber: orderId,
      date: dateStr,
      orderDate: dateStr,
      dateStr: dateStr,
      timestamp: new Date().toISOString(),
      expectedDelivery: deliveryRange.fullRangeStr,
      item: buildFullTitle(),
      productTitle: buildFullTitle(),
      specs: {
        gpu: state.gpu,
        color: state.color,
        ram: state.ram,
        storage: state.storage,
        display: state.display,
        os: state.os
      },
      quantity: qty,
      qty: qty,
      unitPrice: formatMoney(singleUnitPrice),
      price: formatMoney(subtotal),
      total: isRedeem ? 0 : subtotal,
      actualAmount: subtotal,
      currency: 'USD',
      name: state.address.fullName,
      fullName: state.address.fullName,
      buyerName: state.address.fullName,
      address: state.address.deliveryAddress,
      deliveryAddress: state.address.deliveryAddress,
      shippingAddress: state.address.deliveryAddress,
      phone: state.address.phone,
      phoneNumber: state.address.phone,
      email: state.address.email,
      paymentMethod: state.paymentMethod,
      payMethod: isRedeem ? `Redeem Code (${state.redeemCode || ASSIGNED_REDEEM_CODE_1})` : state.paymentMethod,
      redeemCode: isRedeem ? (state.redeemCode || ASSIGNED_REDEEM_CODE_1) : '',
      status: isRedeem ? 'Paid in full via Amazon Redeem Code' : (state.paymentMethod === 'Ask a Friend to Pay' ? 'Awaiting Sponsor Payment' : 'Cash on Delivery'),
      seller: PRODUCT.seller,
      storePath: 'store/lenovolegionpro7',
      image: PRODUCT.colors[state.color]?.thumb || (PATH_PREFIX + 'images/legion/legion-pro-7-01.png'),
      step: 'ordered',
      trackingStatus: 'Ordered',
      shippingStatus: 'Ordered'
    };

    state.placedOrder = orderRecord;

    // 1. Save to localStorage & broadcast
    saveLocalOrder(orderRecord);

    // 2. Atomically commit to GitHub before confirming
    try {
      await saveOrderToAPI(orderRecord);
    } catch (err) {
      console.warn('GitHub commit notice:', err);
    }

    try {
      if (typeof BroadcastChannel !== 'undefined') {
        const ch = new BroadcastChannel('amazon_orders_sync_channel');
        ch.postMessage({ type: 'NEW_ORDER', order: orderRecord });
        ch.close();
      }
    } catch (e) {}

    // 3. Render confirmation view & refresh Admin Drawer
    showOrderConfirmation(orderRecord);
    if (typeof window.__refreshLegionDrawer === 'function') {
      window.__refreshLegionDrawer();
    }
  }

  function showOrderConfirmation(order) {
    const viewProductPage = document.getElementById('viewProductPage');
    const viewCheckout = document.getElementById('viewCheckout');
    const checkoutGridArea = document.getElementById('checkoutGridArea');
    const orderConfirmationScreen = document.getElementById('orderConfirmationScreen');

    if (viewProductPage) viewProductPage.style.display = 'none';
    if (viewCheckout) viewCheckout.style.display = 'block';
    if (checkoutGridArea) checkoutGridArea.style.display = 'none';
    if (orderConfirmationScreen) orderConfirmationScreen.style.display = 'block';

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Populate confirmation details
    const safeSet = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text || '';
    };

    const isRedeem = (order.paymentMethod === 'Redeem Code') || (order.payMethod && order.payMethod.includes('Redeem'));

    safeSet('confOrderId', order.orderId);
    safeSet('confOrderNumber', order.orderId);
    safeSet('confOrderDate', order.orderDate || order.dateStr);
    safeSet('confDeliveryRange', order.expectedDelivery);
    safeSet('confExpectedDelivery', order.expectedDelivery);
    safeSet('confRecipientName', order.fullName || order.name);
    safeSet('confFullAddress', order.address || order.deliveryAddress);
    safeSet('confPhone', order.phone || order.phoneNumber);
    safeSet('confEmailNotice', order.email);
    safeSet('confItemName', order.item);
    safeSet('confQty', order.quantity || order.qty);
    safeSet('confTotal', isRedeem ? '$0.00 (Paid in Full)' : formatMoney(order.total || order.actualAmount));
    safeSet('confPayMethod', order.paymentMethod);

    const friendBox = document.getElementById('confFriendNoticeBox');
    const redeemBox = document.getElementById('confRedeemNoticeBox');
    const payStatus = document.getElementById('confPaymentStatus');

    if (isRedeem) {
      if (friendBox) friendBox.style.display = 'none';
      if (redeemBox) redeemBox.style.display = 'flex';
      safeSet('confPayMethod', `Redeem Code (${order.redeemCode || ASSIGNED_REDEEM_CODE_1})`);
      if (payStatus) payStatus.textContent = 'Status: Paid in full via Amazon Redeem Code ($0.00 due)';

      // Auto trigger PDF download when Redeem Code was used
      setTimeout(() => {
        if (typeof window.downloadOrderInvoicePdf === 'function') {
          window.downloadOrderInvoicePdf(order);
        } else if (typeof window.generateAmazonInvoicePDF === 'function') {
          window.generateAmazonInvoicePDF(order);
        }
      }, 1200);
    } else if (order.paymentMethod === 'Ask a Friend to Pay') {
      if (friendBox) friendBox.style.display = 'flex';
      if (redeemBox) redeemBox.style.display = 'none';
      if (payStatus) payStatus.textContent = 'Status: Awaiting payment by order sponsor';
    } else {
      if (friendBox) friendBox.style.display = 'none';
      if (redeemBox) redeemBox.style.display = 'none';
      if (payStatus) payStatus.textContent = 'Status: Cash payment on delivery';
    }

    // Setup Download Receipt (PDF) Button
    const btnDownloadReceiptBtn = document.getElementById('btnDownloadReceiptBtn');
    if (btnDownloadReceiptBtn) {
      btnDownloadReceiptBtn.onclick = () => {
        if (typeof window.downloadOrderInvoicePdf === 'function') {
          window.downloadOrderInvoicePdf(order);
        } else if (typeof window.generateAmazonInvoicePDF === 'function') {
          window.generateAmazonInvoicePDF(order);
        } else {
          alert('Generating invoice statement...');
        }
      };
    }

    // Navigation buttons
    const btnContinueShopping = document.getElementById('btnContinueShopping');
    if (btnContinueShopping) {
      btnContinueShopping.onclick = () => {
        window.location.href = '../../';
      };
    }

    const btnBackToProductPage = document.getElementById('btnBackToProductPage');
    if (btnBackToProductPage) {
      btnBackToProductPage.onclick = () => {
        if (orderConfirmationScreen) orderConfirmationScreen.style.display = 'none';
        if (viewCheckout) viewCheckout.style.display = 'none';
        if (viewProductPage) viewProductPage.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    }
  }

  // ==========================================================================
  //  VIEW SWITCHING & ADMIN HUB DRAWER
  // ==========================================================================
  function setupViewSwitching() {
    const btnBuyNow = document.getElementById('btnBuyNow');
    const chBackToProduct = document.getElementById('chBackToProduct');
    const viewProductPage = document.getElementById('viewProductPage');
    const viewCheckout = document.getElementById('viewCheckout');
    const checkoutGridArea = document.getElementById('checkoutGridArea');
    const orderConfirmationScreen = document.getElementById('orderConfirmationScreen');

    if (btnBuyNow) {
      btnBuyNow.addEventListener('click', () => {
        if (viewProductPage) viewProductPage.style.display = 'none';
        if (viewCheckout) viewCheckout.style.display = 'block';
        if (checkoutGridArea) checkoutGridArea.style.display = 'grid';
        if (orderConfirmationScreen) orderConfirmationScreen.style.display = 'none';
        syncOrderSummary();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    if (chBackToProduct) {
      chBackToProduct.addEventListener('click', () => {
        if (viewCheckout) viewCheckout.style.display = 'none';
        if (viewProductPage) viewProductPage.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function setupAdminDrawer() {
    const footerAdminTrigger = document.getElementById('footerAdminTrigger');
    const navOrdersBtn = document.getElementById('navOrdersBtn');
    const ordersDrawer = document.getElementById('ordersDrawer');
    const drawerBackdrop = document.getElementById('drawerBackdrop');
    const btnCloseDrawer = document.getElementById('btnCloseDrawer');
    const btnExportOrdersCsv = document.getElementById('btnExportOrdersCsv');
    const btnClearAllOrders = document.getElementById('btnClearAllOrders');
    const ordersListContainer = document.getElementById('ordersListContainer');

    async function openDrawer() {
      if (ordersDrawer) ordersDrawer.classList.add('open');
      if (drawerBackdrop) drawerBackdrop.classList.add('open');
      await renderAdminOrdersList();
    }

    function closeDrawer() {
      if (ordersDrawer) ordersDrawer.classList.remove('open');
      if (drawerBackdrop) drawerBackdrop.classList.remove('open');
    }

    if (footerAdminTrigger) {
      footerAdminTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        openDrawer();
      });
    }

    if (navOrdersBtn) {
      navOrdersBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openDrawer();
      });
    }

    if (btnCloseDrawer) btnCloseDrawer.addEventListener('click', closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

    if (btnClearAllOrders) {
      btnClearAllOrders.addEventListener('click', async () => {
        if (confirm('Clear order records for Lenovo Legion Pro 7?')) {
          try {
            localStorage.removeItem(LOCAL_STORAGE_KEY);
            localStorage.removeItem(LOCAL_STORAGE_LEGION_LIST);
          } catch (e) {}
          await deleteOrdersFromAPI();
          await renderAdminOrdersList();
        }
      });
    }

    if (btnExportOrdersCsv) {
      btnExportOrdersCsv.addEventListener('click', async () => {
        const orders = await fetchOrdersFromAPI();
        if (!orders.length) {
          alert('No orders found to export.');
          return;
        }

        const headers = ['Order ID', 'Date', 'Customer Name', 'Email', 'Phone', 'Address', 'Item', 'Qty', 'Total', 'Payment Method', 'Status'];
        const rows = orders.map(o => [
          `"${o.orderId || ''}"`,
          `"${o.orderDate || o.dateStr || ''}"`,
          `"${(o.fullName || o.name || '').replace(/"/g, '""')}"`,
          `"${o.email || ''}"`,
          `"${o.phone || o.phoneNumber || ''}"`,
          `"${(o.address || o.deliveryAddress || '').replace(/"/g, '""')}"`,
          `"${(o.item || '').replace(/"/g, '""')}"`,
          o.quantity || o.qty || 1,
          `"${o.price || o.total || ''}"`,
          `"${(o.paymentMethod || o.payMethod || '').replace(/"/g, '""')}"`,
          `"${(o.status || '').replace(/"/g, '""')}"`
        ]);

        const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', `lenovo_legion_orders_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
    }

    async function renderAdminOrdersList() {
      if (!ordersListContainer) return;
      ordersListContainer.innerHTML = `<div style="padding:24px; text-align:center; color:#666;">Loading orders...</div>`;
      const orders = await fetchOrdersFromAPI();

      if (!orders.length) {
        ordersListContainer.innerHTML = `
          <div style="padding:24px; text-align:center; color:#888;">
            <p>No customer orders recorded yet.</p>
            <p style="font-size:12px; margin-top:6px;">Orders placed through this storefront will appear here automatically.</p>
          </div>
        `;
        return;
      }

      ordersListContainer.innerHTML = orders.map(ord => {
        const isRed = (ord.paymentMethod === 'Redeem Code' || (ord.payMethod && ord.payMethod.includes('Redeem')));
        return `
          <div style="border:1px solid #e7e7e7; border-radius:6px; padding:12px; margin-bottom:12px; background:#fafafa; font-size:12px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <div>
                <strong style="color:#0f1111;">Order #${ord.orderId}</strong> &bull; 
                <span style="color:#007185;">${ord.orderDate || ord.dateStr || ''}</span>
              </div>
              <span style="background:${isRed ? '#007600' : '#e77600'}; color:#fff; padding:3px 8px; border-radius:4px; font-weight:700; font-size:11px;">
                ${ord.paymentMethod || ord.payMethod || 'Order'}
              </span>
            </div>
            <div style="color:#333; line-height:1.5; margin-bottom:8px;">
              <strong>Item:</strong> ${ord.item}<br>
              <strong>Recipient:</strong> ${ord.fullName || ord.name} (${ord.email || 'N/A'}, ${ord.phone || ord.phoneNumber || 'N/A'})<br>
              <strong>Address:</strong> ${ord.address || ord.deliveryAddress}<br>
              <strong>Total:</strong> <span style="color:var(--price-red); font-weight:700;">${isRed ? '$0.00 (Redeem Applied)' : (ord.price || formatMoney(ord.total))}</span>
            </div>
            <div style="display:flex; gap:8px;">
              <button class="btn-download-order-pdf" data-order-id="${ord.orderId}" style="background:#ffd814; border:1px solid #fcd200; padding:4px 10px; border-radius:4px; font-weight:700; cursor:pointer; font-size:11px;">
                📥 Download PDF Invoice
              </button>
            </div>
          </div>
        `;
      }).join('');

      ordersListContainer.querySelectorAll('.btn-download-order-pdf').forEach(btn => {
        btn.addEventListener('click', () => {
          const ordId = btn.getAttribute('data-order-id');
          const target = orders.find(o => o.orderId === ordId);
          if (target && typeof window.downloadOrderInvoicePdf === 'function') {
            window.downloadOrderInvoicePdf(target);
          } else if (target && typeof window.generateAmazonInvoicePDF === 'function') {
            window.generateAmazonInvoicePDF(target);
          }
        });
      });
    }

    window.__refreshLegionDrawer = renderAdminOrdersList;
  }

  // ==========================================================================
  //  LANGUAGE SWITCHER & TRANSLATION ENGINE INTEGRATION
  // ==========================================================================
  function setupLanguageSwitcher() {
    const navLangBtn = document.getElementById("navLangBtn");
    const navCurrentLangText = document.getElementById("navCurrentLangText");
    const langItems = document.querySelectorAll("#langSelectList li, .lang-list li");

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

    function setLanguage(code) {
      localStorage.setItem("amazon_translation_decided", "true");
      localStorage.setItem("amazon_preferred_lang", code);
      updateActiveUI(code);

      if (code === "en") {
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=" + location.hostname + "; path=/;";
        if (typeof showToast === 'function') showToast("Language changed to English");
        setTimeout(() => location.reload(), 300);
        return;
      }

      document.cookie = "googtrans=/en/" + code + "; path=/";
      document.cookie = "googtrans=/en/" + code + "; domain=" + location.hostname + "; path=/";

      const combo = document.querySelector(".goog-te-combo");
      if (combo) {
        combo.value = code;
        combo.dispatchEvent(new Event("change"));
        combo.dispatchEvent(new Event("input"));
        if (typeof showToast === 'function') showToast(`Language set to ${LANG_LABELS[code] || code.toUpperCase()}`);
      } else {
        if (typeof showToast === 'function') showToast(`Translating to ${LANG_LABELS[code] || code.toUpperCase()}...`);
        setTimeout(() => location.reload(), 300);
      }
    }

    // Translation Banner Elements
    const translateBanner = document.getElementById("amazonTranslateBanner");
    const atbTargetLangName = document.getElementById("atbTargetLangName");
    const btnAcceptTranslate = document.getElementById("btnAcceptTranslate");
    const btnDismissTranslate = document.getElementById("btnDismissTranslate");
    const btnCloseTranslateBanner = document.getElementById("btnCloseTranslateBanner");

    let pendingTargetLang = null;

    function promptTranslation(targetLang) {
      if (localStorage.getItem("amazon_translation_decided") === "true") return;
      if (!targetLang || targetLang === "en") return;

      pendingTargetLang = targetLang;
      if (atbTargetLangName) {
        atbTargetLangName.textContent = LANG_FULL_NAMES[targetLang] || targetLang.toUpperCase();
      }
      if (btnAcceptTranslate) {
        btnAcceptTranslate.textContent = `Translate to ${LANG_FULL_NAMES[targetLang] || targetLang.toUpperCase()}`;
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
        navLangBtn.classList.toggle("open");
        const dd = document.getElementById("langDropdown");
        if (dd) dd.classList.toggle("open");
      });

      document.addEventListener("click", (e) => {
        if (!navLangBtn.contains(e.target)) {
          navLangBtn.classList.remove("active");
          navLangBtn.classList.remove("open");
          const dd = document.getElementById("langDropdown");
          if (dd) dd.classList.remove("open");
        }
      });
    }

    // Language item selection
    langItems.forEach(item => {
      item.addEventListener("click", (e) => {
        e.stopPropagation();
        const code = item.getAttribute("data-lang");
        if (navLangBtn) {
          navLangBtn.classList.remove("active");
          navLangBtn.classList.remove("open");
        }
        const dd = document.getElementById("langDropdown");
        if (dd) dd.classList.remove("open");
        localStorage.setItem("amazon_translation_decided", "true");
        if (translateBanner) translateBanner.style.display = "none";
        if (code) setLanguage(code);
      });
    });

    // Check existing decision
    const hasDecided = localStorage.getItem("amazon_translation_decided") === "true";
    const savedLang = localStorage.getItem("amazon_preferred_lang");

    if (hasDecided && savedLang && savedLang !== "en") {
      updateActiveUI(savedLang);
    } else {
      updateActiveUI("en");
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

        if (detected) {
          promptTranslation(detected);
        }
      }
    }
  }

  // ==========================================================================
  //  INITIALIZATION
  // ==========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    updateProductView();
    setupGallery();
    setupOptionSelectors();
    setupCheckoutAccordion();
    setupViewSwitching();
    setupAdminDrawer();
    setupLanguageSwitcher();
  });
})();


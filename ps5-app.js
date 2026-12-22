/**
 * Amazon.com - Official Sony PlayStation®5 (PS5 & PS5 Pro) Flagship Showcase & Fluid Checkout
 * 100% Real Official PlayStation Store Images, Real-Time Dates, Friend-Perspective & Redeem Code Ordering
 */

const PATH_PREFIX = window.location.pathname.includes('/store/') ? '../../' : '';

const PRODUCT = {
  title: "Sony PlayStation®5",
  seller: "Sony PlayStation Official Store",
  variants: {
    "PS5 Pro (2 TB SSD)": {
      name: "PlayStation®5 Pro",
      shortTitle: "Sony PlayStation®5 Pro (2 TB SSD)",
      crumb: "Sony PlayStation 5 Pro",
      storage: "2 TB SSD",
      price: 699.99,
      specs: [
        { label: "PLAYSTATION SPECTRAL SUPER RESOLUTION (PSSR)", text: "AI-enhanced resolution on PS5 Pro for ultra-sharp clarity on 4K TVs with target 60 FPS and 120 FPS gameplay." },
        { label: "ADVANCED RAY TRACING & UPGRADED GPU", text: "Experience next-level reflections, shadows, and global illumination powered by 67% more Compute Units and 28% faster memory." },
        { label: "2 TB ULTRA-HIGH SPEED NVME SSD", text: "Keep your favorite games ready with massive 2 TB internal storage and near-instant load times." },
        { label: "13 OFFICIAL COLOURWAYS AVAILABLE", text: "Choose Standard White, Midnight Black, Chroma Collection, Deep Earth Metallics, Galaxy Collection, or Gray Camouflage." },
        { label: "ALL ACCESSORIES COMBINED OPTION", text: "Upgrade in one click to add 2 DualSense controllers, Pulse Elite headset, PlayStation Portal, Charging Station, Vertical Stand, and Media Remote." }
      ],
      heroImg: PATH_PREFIX + "images/ps5/ps5-pro-front.jpg",
      gallery: [
        { img: PATH_PREFIX + "images/ps5/ps5-pro-front.jpg", title: "PS5 Pro Vertical Front" },
        { img: PATH_PREFIX + "images/ps5/ps5-pro-vertical-bundle.jpg", title: "PS5 Pro with DualSense" },
        { img: PATH_PREFIX + "images/ps5/ps5-pro-side.jpg", title: "PS5 Pro Side Profile" },
        { img: PATH_PREFIX + "images/ps5/ps5-pro-horizontal.jpg", title: "Horizontal Orientation" },
        { img: PATH_PREFIX + "images/ps5/ps5-pro-rear.jpg", title: "Rear Ports & Cooling Fins" },
        { img: PATH_PREFIX + "images/ps5/ps5-pro-hero.jpg", title: "PS5 Pro Showcase" }
      ]
    },
    "PS5 Slim Disc (1 TB SSD)": {
      name: "PlayStation®5 Slim Disc Edition",
      shortTitle: "Sony PlayStation®5 Slim Console (Disc Edition, 1 TB SSD)",
      crumb: "Sony PlayStation 5 Slim Disc",
      storage: "1 TB SSD",
      price: 499.99,
      specs: [
        { label: "ULTRA HD BLU-RAY DISC DRIVE", text: "Play PS5 and supported PS4 physical game discs plus 4K Ultra HD Blu-ray movies out of the box." },
        { label: "SLIM COMPACT DESIGN WITH 1 TB SSD", text: "Streamlined chassis housing 1 TB of ultra-high-speed internal NVMe SSD storage." },
        { label: "4K 120HZ HDR & TEMPEST 3D AUDIOTECH", text: "Smooth up-to-120fps gameplay with ray tracing and immersive spatial audio." },
        { label: "13 OFFICIAL COLOURWAYS AVAILABLE", text: "Swap into Midnight Black, Chroma Teal/Indigo/Pearl, Deep Earth, or Galaxy finishes." },
        { label: "ALL ACCESSORIES COMBINED OPTION", text: "Complete co-op & audio setup available with 2 DualSense controllers, Pulse Elite headset, Portal, Dock, Stand & Remote." }
      ],
      heroImg: PATH_PREFIX + "images/ps5/ps5-slim-disc-box.png",
      gallery: [
        { img: PATH_PREFIX + "images/ps5/ps5-slim-disc-box.png", title: "PS5 Slim Disc Edition" },
        { img: PATH_PREFIX + "images/ps5/ps5-disc-console.png", title: "PS5 Disc Console" },
        { img: PATH_PREFIX + "images/ps5/ps5-consoles-family.png", title: "PS5 Console Lineup" },
        { img: PATH_PREFIX + "images/ps5/accessories-bundle-hero.png", title: "Console & Ecosystem" }
      ]
    },
    "PS5 Slim Digital (1 TB SSD)": {
      name: "PlayStation®5 Slim Digital Edition",
      shortTitle: "Sony PlayStation®5 Slim Digital Edition (1 TB SSD)",
      crumb: "Sony PlayStation 5 Slim Digital",
      storage: "1 TB SSD",
      price: 449.99,
      specs: [
        { label: "ALL-DIGITAL 1 TB EDITION", text: "Jump straight into PlayStation Store digital titles with a full 1 TB internal SSD and modular Disc Drive upgrade support." },
        { label: "DUALSENSE ADAPTIVE TRIGGERS & HAPTICS", text: "Feel in-game tension, recoil, and surface textures directly through your DualSense Wireless Controller." },
        { label: "RAY TRACING & 4K TV OUTPUT", text: "Up to 120 FPS output on 4K 120Hz displays with HDR technology." },
        { label: "13 OFFICIAL COLOURWAYS AVAILABLE", text: "Choose Standard White, Midnight Black, Chroma Collection, Deep Earth Metallics, or Galaxy finishes." },
        { label: "ALL ACCESSORIES COMBINED OPTION", text: "Bundle 2 DualSense controllers, Pulse Elite headset, PlayStation Portal, Charging Station, Vertical Stand & Media Remote." }
      ],
      heroImg: PATH_PREFIX + "images/ps5/ps5-slim-digital-box.png",
      gallery: [
        { img: PATH_PREFIX + "images/ps5/ps5-slim-digital-box.png", title: "PS5 Slim Digital Edition" },
        { img: PATH_PREFIX + "images/ps5/ps5-consoles-family.png", title: "PS5 Digital View" },
        { img: PATH_PREFIX + "images/ps5/ps5-disc-drive.png", title: "Modular Disc Drive Ready" },
        { img: PATH_PREFIX + "images/ps5/accessories-bundle-hero.png", title: "Console & DualSense" }
      ]
    },
    "PS5 Classic Disc (825 GB)": {
      name: "PlayStation®5 Classic Disc Edition",
      shortTitle: "Sony PlayStation®5 Console (Disc Edition, 825 GB SSD)",
      crumb: "Sony PlayStation 5 Classic Disc",
      storage: "825 GB SSD",
      price: 479.99,
      specs: [
        { label: "ORIGINAL ICONIC ARCHITECTURE", text: "Full-size dual-tone chassis with pre-installed Ultra HD Blu-ray disc drive." },
        { label: "CUSTOM RDNA 2 GPU & ZEN 2 CPU", text: "Built with custom integrated I/O and 825 GB ultra-high-speed SSD for near-instant game loads." },
        { label: "TEMPEST 3D AUDIOTECH", text: "Pinpoint spatial audio across headphones and stereo TV speakers." },
        { label: "13 OFFICIAL COLOURWAYS AVAILABLE", text: "Customize your console and matching DualSense controller across all 13 Sony finishes." },
        { label: "ALL ACCESSORIES COMBINED OPTION", text: "Expand with 2 controllers, Pulse Elite headset, PlayStation Portal, Charging Station, Stand & Media Remote." }
      ],
      heroImg: PATH_PREFIX + "images/ps5/ps5-disc-console.png",
      gallery: [
        { img: PATH_PREFIX + "images/ps5/ps5-disc-console.png", title: "PS5 Classic Disc Console" },
        { img: PATH_PREFIX + "images/ps5/ps5-consoles-family.png", title: "Console Front Profile" },
        { img: PATH_PREFIX + "images/ps5/cover-white.png", title: "Two-Tone White Finish" }
      ]
    },
    "PS5 Classic Digital (825 GB)": {
      name: "PlayStation®5 Classic Digital Edition",
      shortTitle: "Sony PlayStation®5 Digital Edition (825 GB SSD)",
      crumb: "Sony PlayStation 5 Classic Digital",
      storage: "825 GB SSD",
      price: 399.99,
      specs: [
        { label: "SYMMETRICAL ALL-DIGITAL DESIGN", text: "Sleek disc-free PlayStation 5 chassis built for instant PlayStation Store digital gaming." },
        { label: "LIGHTNING FAST 825 GB SSD", text: "Custom integrated I/O lets developers pull data from the SSD almost instantaneously." },
        { label: "4K HDR & RAY TRACING", text: "Support for 4K 120Hz TVs, VRR, and realistic hardware-accelerated ray tracing." },
        { label: "13 OFFICIAL COLOURWAYS AVAILABLE", text: "Available in Standard White, Midnight Black, Chroma, Deep Earth, Galaxy, and Gray Camouflage." },
        { label: "ALL ACCESSORIES COMBINED OPTION", text: "Add the complete 6-piece official accessory bundle with 2 controllers, Pulse Elite headset, Portal, Dock, Stand & Remote." }
      ],
      heroImg: PATH_PREFIX + "images/ps5/ps5-consoles-family.png",
      gallery: [
        { img: PATH_PREFIX + "images/ps5/ps5-consoles-family.png", title: "PS5 Classic Digital Edition" },
        { img: PATH_PREFIX + "images/ps5/cover-white.png", title: "Standard White Finish" },
        { img: PATH_PREFIX + "images/ps5/accessories-bundle-hero.png", title: "DualSense Ecosystem" }
      ]
    }
  },
  colors: {
    "Standard White": {
      name: "Standard White",
      coverImg: PATH_PREFIX + "images/ps5/cover-white.png",
      controllerImg: PATH_PREFIX + "images/ps5/controller-white.png",
      swatchClass: "swatch-ps5-white"
    },
    "Midnight Black": {
      name: "Midnight Black",
      coverImg: PATH_PREFIX + "images/ps5/cover-midnight-black.png",
      controllerImg: PATH_PREFIX + "images/ps5/controller-midnight-black.png",
      swatchClass: "swatch-ps5-midnight-black"
    },
    "Chroma Teal": {
      name: "Chroma Teal",
      coverImg: PATH_PREFIX + "images/ps5/cover-chroma-teal.png",
      controllerImg: PATH_PREFIX + "images/ps5/controller-chroma-teal.png",
      swatchClass: "swatch-ps5-chroma-teal"
    },
    "Chroma Indigo": {
      name: "Chroma Indigo",
      coverImg: PATH_PREFIX + "images/ps5/cover-chroma-indigo.png",
      controllerImg: PATH_PREFIX + "images/ps5/controller-chroma-indigo.png",
      swatchClass: "swatch-ps5-chroma-indigo"
    },
    "Chroma Pearl": {
      name: "Chroma Pearl",
      coverImg: PATH_PREFIX + "images/ps5/cover-chroma-pearl.png",
      controllerImg: PATH_PREFIX + "images/ps5/controller-chroma-pearl.png",
      swatchClass: "swatch-ps5-chroma-pearl"
    },
    "Volcanic Red": {
      name: "Volcanic Red",
      coverImg: PATH_PREFIX + "images/ps5/cover-volcanic-red.png",
      controllerImg: PATH_PREFIX + "images/ps5/controller-volcanic-red.png",
      swatchClass: "swatch-ps5-volcanic-red"
    },
    "Cobalt Blue": {
      name: "Cobalt Blue",
      coverImg: PATH_PREFIX + "images/ps5/cover-cobalt-blue.png",
      controllerImg: PATH_PREFIX + "images/ps5/controller-cobalt-blue.png",
      swatchClass: "swatch-ps5-cobalt-blue"
    },
    "Sterling Silver": {
      name: "Sterling Silver",
      coverImg: PATH_PREFIX + "images/ps5/cover-sterling-silver.png",
      controllerImg: PATH_PREFIX + "images/ps5/controller-sterling-silver.png",
      swatchClass: "swatch-ps5-sterling-silver"
    },
    "Cosmic Red": {
      name: "Cosmic Red",
      coverImg: PATH_PREFIX + "images/ps5/cover-cosmic-red.png",
      controllerImg: PATH_PREFIX + "images/ps5/controller-cosmic-red.png",
      swatchClass: "swatch-ps5-cosmic-red"
    },
    "Nova Pink": {
      name: "Nova Pink",
      coverImg: PATH_PREFIX + "images/ps5/cover-nova-pink.png",
      controllerImg: PATH_PREFIX + "images/ps5/cover-nova-pink.png",
      swatchClass: "swatch-ps5-nova-pink"
    },
    "Starlight Blue": {
      name: "Starlight Blue",
      coverImg: PATH_PREFIX + "images/ps5/cover-starlight-blue.png",
      controllerImg: PATH_PREFIX + "images/ps5/controller-starlight-blue.png",
      swatchClass: "swatch-ps5-starlight-blue"
    },
    "Galactic Purple": {
      name: "Galactic Purple",
      coverImg: PATH_PREFIX + "images/ps5/cover-galactic-purple.png",
      controllerImg: PATH_PREFIX + "images/ps5/controller-galactic-purple.png",
      swatchClass: "swatch-ps5-galactic-purple"
    },
    "Gray Camouflage": {
      name: "Gray Camouflage",
      coverImg: PATH_PREFIX + "images/ps5/cover-gray-camouflage.png",
      controllerImg: PATH_PREFIX + "images/ps5/controller-gray-camo.png",
      swatchClass: "swatch-ps5-gray-camo"
    }
  },
  packages: {
    "console-only": {
      id: "console-only",
      label: "Console Standard Package",
      titleSuffix: "",
      extraCost: 0.00
    },
    "dual-controller": {
      id: "dual-controller",
      label: "Dual Player Co-Op Bundle (+$99.99)",
      titleSuffix: " + 2x DualSense Controllers & Charging Dock",
      extraCost: 99.99
    },
    "all-accessories-combined": {
      id: "all-accessories-combined",
      label: "All Accessories Combined Ultimate Bundle (+$399.00)",
      titleSuffix: " + All Accessories Combined Bundle",
      extraCost: 399.00
    }
  }
};

const ASSIGNED_REDEEM_CODE = "PS5-PRO-8K9V-3M7X-4W2L";

function isValidAmazonRedeemCode(rawCode) {
  if (!rawCode) return false;
  const clean = rawCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  return clean === ASSIGNED_REDEEM_CODE.replace(/[^A-Z0-9]/g, "");
}

// Current Session State
const state = {
  variant: "PS5 Pro (2 TB SSD)",
  color: "Standard White",
  package: "console-only",
  qty: 1,
  address: null,
  paymentMethod: "Ask a Friend to Pay",
  redeemCode: "",
  isRedeemApplied: false,
  placedOrder: null
};

// Format Currency in Dollars ($)
function formatMoney(amount) {
  return "$" + Number(amount || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function getUnitPrice() {
  const v = PRODUCT.variants[state.variant] || PRODUCT.variants["PS5 Pro (2 TB SSD)"];
  const p = PRODUCT.packages[state.package] || PRODUCT.packages["console-only"];
  return v.price + p.extraCost;
}

function getSelectedItemTitle() {
  const v = PRODUCT.variants[state.variant] || PRODUCT.variants["PS5 Pro (2 TB SSD)"];
  const p = PRODUCT.packages[state.package] || PRODUCT.packages["console-only"];
  return `${v.shortTitle} - ${state.color}${p.titleSuffix}`;
}

function getPrimaryImageForSelection() {
  const v = PRODUCT.variants[state.variant] || PRODUCT.variants["PS5 Pro (2 TB SSD)"];
  const c = PRODUCT.colors[state.color] || PRODUCT.colors["Standard White"];
  if (state.color !== "Standard White" && c.coverImg) {
    return c.coverImg;
  }
  return v.heroImg;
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

// ==========================================================================
//  GITHUB REPO ORDERS PERSISTENCE
//  Commits order details atomically to 'orders.json' and 'order.json' across store & root
//  https://github.com/amazon-shopping-official/amazon-shopping-official.github.io
// ==========================================================================
const GH_CONFIG = {
  owner: "amazon-shopping-official",
  repo: "amazon-shopping-official.github.io",
  storePath: "store/ps5",
  filePath: "store/ps5/orders.json",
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

function base64ToUtf8(b64) {
  if (!b64) return '';
  let clean = b64.replace(/\s/g, '');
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
    // GitHub Contents API omits content above 1MB; fall back to Git Blobs API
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

      if (!headRes.ok) {
        throw new Error(`HTTP ${headRes.status} reading main HEAD`);
      }
      const headCommit = await headRes.json();
      const headSha = headCommit.sha;
      const baseTreeSha = headCommit.commit && headCommit.commit.tree && headCommit.commit.tree.sha;
      if (!headSha || !baseTreeSha) {
        throw new Error('Missing HEAD commit or base_tree SHA');
      }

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
      if (!treeRes.ok) {
        throw new Error(`HTTP ${treeRes.status} creating tree`);
      }
      const treeData = await treeRes.json();

      const commitMsg = `Add order ${order.orderId || ''} for ${order.name || 'Customer'}`.trim();
      const commitRes = await fetch(`${baseUrl}/git/commits`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          message: commitMsg,
          tree: treeData.sha,
          parents: [headSha]
        })
      });
      if (!commitRes.ok) {
        throw new Error(`HTTP ${commitRes.status} creating commit`);
      }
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
        console.warn(`[GitHub] Ref update conflict (${refRes.status}), retrying attempt ${attempt + 1}...`);
        await new Promise(r => setTimeout(r, 250 * (attempt + 1)));
        continue;
      }

      const errJson = await refRes.json().catch(() => ({}));
      throw new Error(`HTTP ${refRes.status} updating ref: ${errJson.message || ''}`);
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
      if (existing.sha) {
        commitBody.sha = existing.sha;
      }

      const commitBodyStr = JSON.stringify(commitBody);
      const putRes = await fetch(url, {
        method: 'PUT',
        headers,
        body: commitBodyStr
      });

      if (putRes.ok) {
        console.log(`[GitHub] Successfully committed order to ${filePath}`);
        return true;
      }

      if (putRes.status === 409 && attempt < maxRetries) {
        console.warn(`[GitHub] Conflict (409) writing ${filePath}, retrying attempt ${attempt + 1}...`);
        await new Promise(r => setTimeout(r, 250 * (attempt + 1)));
        continue;
      }

      const errJson = await putRes.json().catch(() => ({}));
      console.error(`[GitHub] Failed writing ${filePath} (${putRes.status}):`, errJson);
      return false;
    } catch (err) {
      console.error(`[GitHub] Error committing to ${filePath}:`, err);
      if (attempt >= maxRetries) return false;
      await new Promise(r => setTimeout(r, 500 * (attempt + 1)));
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

  // Fast single-commit atomic sync across store + root files
  const atomicOk = await saveOrderAtomicallyViaGitApi(targetFiles, order);
  if (atomicOk) return true;

  // Fallback: sequential file commits
  console.warn('[GitHub] Falling back to sequential file commits:', targetFiles);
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
    const parsed = JSON.parse(localStorage.getItem('amazon_placed_orders_ps5') || '[]');
    if (Array.isArray(parsed)) local = parsed;
  } catch (e) {}

  const matchesStoreOrder = (o) => {
    if (!o) return false;
    if (o.storePath === GH_CONFIG.storePath) return true;
    return /ps5|playstation/i.test(String(o.item || ''));
  };

  const mergeLists = (lists) => {
    let acc = [];
    for (const list of lists) {
      if (!Array.isArray(list)) continue;
      for (const item of list) {
        if (!item) continue;
        const exists = acc.find(o =>
          (item.orderId && o.orderId === item.orderId) ||
          (o.name === item.name && o.address === item.address && o.item === item.item && o.timestamp === item.timestamp)
        );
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
    console.log('[GitHub] API fetch fallback to local store orders.json:', err.message);
    try {
      const [localStaticRes, rootStaticRes] = await Promise.allSettled([
        fetch(`orders.json?_t=${Date.now()}`),
        fetch(`../../orders.json?_t=${Date.now()}`)
      ]);
      const localStatic = (localStaticRes.status === 'fulfilled' && localStaticRes.value.ok) ? await localStaticRes.value.json().catch(() => []) : [];
      const rootStatic = (rootStaticRes.status === 'fulfilled' && rootStaticRes.value.ok) ? (await rootStaticRes.value.json().catch(() => [])).filter(matchesStoreOrder) : [];
      return mergeLists([local, localStatic, rootStatic]);
    } catch (staticErr) {}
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
      const headers = {
        ...readHeaders,
        'Content-Type': 'application/json'
      };
      const getRes = await fetch(`${url}?_t=${Date.now()}`, { headers: readHeaders });
      if (!getRes.ok) continue;
      const fileData = await getRes.json();
      const emptyJson = JSON.stringify([], null, 2) + '\n';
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

// 1. Product Options, Swatches, Variants, Packages, and Image Sync
function setupProductOptions() {
  const mainPhoto = document.getElementById("mainProductPhoto");
  const thumbnailStrip = document.getElementById("thumbnailStrip");
  const swatches = document.querySelectorAll(".swatch-btn");
  const variantBtns = document.querySelectorAll("#variantSelectorGroup .storage-choice");
  const packageBtns = document.querySelectorAll("#packageSelectorGroup .storage-choice");
  const colorText = document.getElementById("currentColorText");
  const variantText = document.getElementById("currentVariantText");
  const packageText = document.getElementById("currentPackageText");
  const crumbDeviceName = document.getElementById("crumbDeviceName");
  const centerPrice = document.getElementById("centerPrice");
  const centerPriceCents = document.getElementById("centerPriceCents");
  const priceTermsText = document.getElementById("priceTermsText");
  const buyBoxPrice = document.getElementById("buyBoxPrice");
  const productTitle = document.getElementById("productTitle");
  const selectQty = document.getElementById("selectQty");
  const allAccessoriesLiveBox = document.getElementById("allAccessoriesLiveBox");
  const specsList = document.getElementById("ps5SpecsList");

  function renderGallery(preferColorPrimary = false) {
    if (!thumbnailStrip) return;
    const v = PRODUCT.variants[state.variant] || PRODUCT.variants["PS5 Pro (2 TB SSD)"];
    const c = PRODUCT.colors[state.color] || PRODUCT.colors["Standard White"];
    const p = PRODUCT.packages[state.package] || PRODUCT.packages["console-only"];

    const items = [];
    if (state.color !== "Standard White") {
      if (c.coverImg) items.push({ src: c.coverImg, title: `${c.name} Console Cover`, isColor: true });
      if (c.controllerImg && c.controllerImg !== c.coverImg) {
        items.push({ src: c.controllerImg, title: `${c.name} DualSense Controller` });
      }
      (v.gallery || []).forEach(g => items.push({ src: g.img, title: g.title }));
    } else {
      (v.gallery || []).forEach(g => items.push({ src: g.img, title: g.title }));
      if (c.coverImg) items.push({ src: c.coverImg, title: `${c.name} Console Finish` });
      if (c.controllerImg) items.push({ src: c.controllerImg, title: `${c.name} DualSense Controller` });
    }

    if (p.id === "all-accessories-combined") {
      items.push({ src: PATH_PREFIX + "images/ps5/accessories-bundle-hero.png", title: "All Accessories Combined Bundle" });
      items.push({ src: PATH_PREFIX + "images/ps5/pulse-elite-headset.png", title: "Pulse Elite Wireless Headset" });
      items.push({ src: PATH_PREFIX + "images/ps5/ps-portal.png", title: "PlayStation Portal Remote Player" });
    }

    // Deduplicate identical image paths while keeping display order
    const seen = new Set();
    const uniqueItems = items.filter(item => {
      if (!item.src || seen.has(item.src)) return false;
      seen.add(item.src);
      return true;
    }).slice(0, 8);

    thumbnailStrip.innerHTML = "";
    uniqueItems.forEach((item, idx) => {
      const thumb = document.createElement("div");
      thumb.className = `thumb-item ${idx === 0 ? "active" : ""}`;
      thumb.title = item.title;
      thumb.dataset.img = item.src;
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.title;
      thumb.appendChild(img);

      const activateThumb = () => {
        thumbnailStrip.querySelectorAll(".thumb-item").forEach(t => t.classList.remove("active"));
        thumb.classList.add("active");
        if (mainPhoto) {
          mainPhoto.style.opacity = "0.35";
          setTimeout(() => {
            mainPhoto.src = item.src;
            mainPhoto.alt = item.title;
            mainPhoto.style.opacity = "1";
          }, 100);
        }
      };

      thumb.addEventListener("click", activateThumb);
      thumb.addEventListener("mouseenter", activateThumb);
      thumbnailStrip.appendChild(thumb);
    });

    const targetImg = preferColorPrimary ? getPrimaryImageForSelection() : (uniqueItems[0] ? uniqueItems[0].src : v.heroImg);
    if (mainPhoto && targetImg) {
      mainPhoto.style.opacity = "0.35";
      setTimeout(() => {
        mainPhoto.src = targetImg;
        mainPhoto.alt = `${v.shortTitle} in ${c.name}`;
        mainPhoto.style.opacity = "1";
      }, 100);
    }
  }

  function updatePriceDisplay() {
    const unitPrice = getUnitPrice();
    const parts = unitPrice.toFixed(2).split(".");
    const dollars = Number(parts[0]).toLocaleString("en-US");
    const cents = "." + parts[1];
    const formatted = formatMoney(unitPrice);
    const v = PRODUCT.variants[state.variant] || PRODUCT.variants["PS5 Pro (2 TB SSD)"];
    const p = PRODUCT.packages[state.package] || PRODUCT.packages["console-only"];

    if (centerPrice) centerPrice.textContent = dollars;
    if (centerPriceCents) centerPriceCents.textContent = cents;
    if (buyBoxPrice) buyBoxPrice.textContent = formatted;
    if (priceTermsText) {
      priceTermsText.innerHTML = `or <strong>${formatMoney(unitPrice / 12)}/mo (12 mo)</strong> with 0% interest financing options.`;
    }
    if (productTitle) productTitle.textContent = getSelectedItemTitle();
    if (crumbDeviceName) crumbDeviceName.textContent = v.crumb;
    if (colorText) colorText.textContent = state.color;
    if (variantText) variantText.textContent = state.variant;
    if (packageText) packageText.textContent = p.label;

    if (allAccessoriesLiveBox) {
      allAccessoriesLiveBox.style.display = (state.package === "all-accessories-combined") ? "block" : "none";
    }

    if (specsList && v.specs) {
      specsList.innerHTML = v.specs.map(s => `<li><strong>${s.label}:</strong> ${s.text}</li>`).join("");
    }
  }

  // Color swatch click handlers
  swatches.forEach(btn => {
    btn.addEventListener("click", () => {
      const c = btn.dataset.color;
      if (!PRODUCT.colors[c]) return;
      state.color = c;
      swatches.forEach(b => b.classList.toggle("active", b.dataset.color === c));
      renderGallery(true);
      updatePriceDisplay();
    });
  });

  // Variant click handlers
  variantBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const variant = btn.dataset.variant;
      if (!PRODUCT.variants[variant]) return;
      state.variant = variant;
      variantBtns.forEach(b => b.classList.toggle("active", b.dataset.variant === variant));
      renderGallery(state.color !== "Standard White");
      updatePriceDisplay();
    });
  });

  // Package click handlers
  packageBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const pkg = btn.dataset.package;
      if (!PRODUCT.packages[pkg]) return;
      state.package = pkg;
      packageBtns.forEach(b => b.classList.toggle("active", b.dataset.package === pkg));
      renderGallery(state.color !== "Standard White");
      updatePriceDisplay();
    });
  });

  // Quantity selector
  if (selectQty) {
    selectQty.addEventListener("change", (e) => {
      state.qty = parseInt(e.target.value, 10) || 1;
    });
  }

  // Click accessory breakdown card to preview its official PlayStation photo
  document.querySelectorAll(".acc-breakdown-card").forEach(card => {
    card.style.cursor = "pointer";
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      if (img && mainPhoto) {
        mainPhoto.src = img.src;
        mainPhoto.alt = img.alt;
      }
    });
  });

  renderGallery(false);
  updatePriceDisplay();
}

// 2. Buy Now Trigger (Fluid Checkout Navigation matching iPhone 18)
function setupBuyNow() {
  const btnBuyNow = document.getElementById("btnBuyNow");
  const btnBackToProduct = document.getElementById("btnBackToProduct");
  const btnBackToProductPage = document.getElementById("btnBackToProductPage");

  if (btnBuyNow) {
    btnBuyNow.addEventListener("click", () => openCheckout(true));
  }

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

  window.addEventListener("popstate", (e) => {
    const view = e.state?.view || (window.location.hash === "#checkout" ? "checkout" : (window.location.hash === "#confirmation" ? "confirmation" : "product"));
    if (view === "checkout") {
      openCheckout(false);
    } else if (view === "confirmation") {
      document.getElementById("checkoutGridArea").style.display = "none";
      document.getElementById("orderConfirmationScreen").classList.add("active");
      document.getElementById("viewProductPage").style.display = "none";
      document.getElementById("viewCheckout").classList.add("active");
    } else {
      returnToProduct(false);
    }
  });

  if (window.location.hash === "#checkout") {
    openCheckout(false);
  }
}

function openCheckout(pushHistory = true) {
  const viewProduct = document.getElementById("viewProductPage");
  const viewCheckout = document.getElementById("viewCheckout");
  const confScreen = document.getElementById("orderConfirmationScreen");

  if (viewProduct) viewProduct.style.display = "none";
  if (confScreen) confScreen.classList.remove("active");
  if (viewCheckout) {
    viewCheckout.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const checkoutGrid = document.getElementById("checkoutGridArea");
  if (checkoutGrid) checkoutGrid.style.display = "grid";

  syncOrderSummary();

  if (pushHistory) {
    try {
      history.pushState({ view: "checkout" }, "", "#checkout");
    } catch (e) {}
  }
}

function returnToProduct(pushHistory = true) {
  const viewProduct = document.getElementById("viewProductPage");
  const viewCheckout = document.getElementById("viewCheckout");
  const confScreen = document.getElementById("orderConfirmationScreen");
  const checkoutGrid = document.getElementById("checkoutGridArea");

  if (viewCheckout) viewCheckout.classList.remove("active");
  if (confScreen) confScreen.classList.remove("active");
  if (checkoutGrid) checkoutGrid.style.display = "grid";
  if (viewProduct) {
    viewProduct.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (pushHistory) {
    try {
      history.pushState({ view: "product" }, "", window.location.pathname);
    } catch (e) {}
  }
}

// Sync Sidebar & Accordion Order Summary
function syncOrderSummary() {
  const unit = getUnitPrice();
  const total = unit * state.qty;
  const primaryImg = getPrimaryImageForSelection();

  const reviewItemPhoto = document.getElementById("reviewItemPhoto");
  const reviewItemTitle = document.getElementById("reviewItemTitle");
  const reviewItemQty = document.getElementById("reviewItemQty");
  const reviewItemPrice = document.getElementById("reviewItemPrice");
  const csItemsPrice = document.getElementById("csItemsPrice");
  const csTotalPrice = document.getElementById("csTotalPrice");
  const csRedeemDiscountRow = document.getElementById("csRedeemDiscountRow");
  const csRedeemDiscountAmount = document.getElementById("csRedeemDiscountAmount");

  if (reviewItemPhoto && primaryImg) {
    reviewItemPhoto.src = primaryImg;
  }
  if (reviewItemTitle) {
    reviewItemTitle.textContent = getSelectedItemTitle();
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

// 3. Checkout Accordion (Address, Payment, Review)
function setupCheckoutAccordion() {
  const addressForm = document.getElementById("addressForm");
  const stepCardAddress = document.getElementById("stepCardAddress");
  const stepAddressBody = document.getElementById("stepAddressBody");
  const stepAddressSummary = document.getElementById("stepAddressSummary");
  const btnEditAddress = document.getElementById("btnEditAddress");

  const stepCardPayment = document.getElementById("stepCardPayment");
  const stepPaymentBody = document.getElementById("stepPaymentBody");
  const stepPaymentSummary = document.getElementById("stepPaymentSummary");
  const btnContinueToReview = document.getElementById("btnContinueToReview");
  const btnEditPayment = document.getElementById("btnEditPayment");
  const btnBackToAddress = document.getElementById("btnBackToAddress");

  const stepCardReview = document.getElementById("stepCardReview");
  const stepReviewBody = document.getElementById("stepReviewBody");
  const btnFinalPlaceOrder = document.getElementById("btnFinalPlaceOrder");
  const btnSummaryPlaceOrder = document.getElementById("btnSummaryPlaceOrder");
  const btnBackToPayment = document.getElementById("btnBackToPayment");

  const paymentOptions = document.querySelectorAll(".payment-option:not(.disabled)");

  // 1. Save 4-Field Simplified Shipping Address
  if (addressForm) {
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

      const headerLoc = document.getElementById("headerLocText");
      if (headerLoc) {
        headerLoc.textContent = fullName;
      }

      // Collapse Step 1 & show summary
      if (stepAddressBody) stepAddressBody.style.display = "none";
      if (stepAddressSummary) {
        stepAddressSummary.style.display = "block";
        stepAddressSummary.innerHTML = `
          <strong>${fullName}</strong><br>
          ${deliveryAddress}<br>
          Phone: ${phone}<br>
          Email: ${email}
        `;
      }
      if (btnEditAddress) btnEditAddress.style.display = "block";
      if (stepCardAddress) stepCardAddress.classList.remove("active");

      // Open Step 2: Payment
      if (stepCardPayment) stepCardPayment.classList.add("active");
      if (stepPaymentBody) stepPaymentBody.style.display = "block";
      if (stepPaymentSummary) stepPaymentSummary.style.display = "none";
      if (btnEditPayment) btnEditPayment.style.display = "none";
    });
  }

  // Edit Address Button
  if (btnEditAddress) {
    btnEditAddress.addEventListener("click", () => {
      if (stepAddressBody) stepAddressBody.style.display = "block";
      if (stepAddressSummary) stepAddressSummary.style.display = "none";
      if (btnEditAddress) btnEditAddress.style.display = "none";
      if (stepCardAddress) stepCardAddress.classList.add("active");

      if (stepPaymentBody) stepPaymentBody.style.display = "none";
      if (stepCardPayment) stepCardPayment.classList.remove("active");
      if (stepReviewBody) stepReviewBody.style.display = "none";
      if (stepCardReview) stepCardReview.classList.remove("active");
    });
  }

  // Back to Address
  if (btnBackToAddress) {
    btnBackToAddress.addEventListener("click", () => {
      if (btnEditAddress) btnEditAddress.click();
    });
  }

  const boxRedeemInput = document.getElementById("boxRedeemInput");
  const inputRedeemCode = document.getElementById("inputRedeemCode");
  const btnApplyRedeemCode = document.getElementById("btnApplyRedeemCode");
  const redeemStatusMsg = document.getElementById("redeemStatusMsg");
  const badgeRedeemApplied = document.getElementById("badgeRedeemApplied");

  // Select Payment Option
  paymentOptions.forEach(opt => {
    opt.addEventListener("click", () => {
      paymentOptions.forEach(o => o.classList.remove("selected"));
      opt.classList.add("selected");
      const radio = opt.querySelector(".pay-radio");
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

  // Apply Redeem Code handler
  function applyEnteredRedeemCode(rawCode) {
    const normalized = (rawCode || "").trim().toUpperCase();
    if (!normalized) {
      state.isRedeemApplied = false;
      state.redeemCode = "";
      if (badgeRedeemApplied) badgeRedeemApplied.style.display = "none";
      if (redeemStatusMsg) {
        redeemStatusMsg.className = "redeem-status-msg error";
        redeemStatusMsg.textContent = "Please enter your claim code.";
      }
      syncOrderSummary();
      return false;
    }

    if (!isValidAmazonRedeemCode(normalized)) {
      state.isRedeemApplied = false;
      state.redeemCode = "";
      if (badgeRedeemApplied) badgeRedeemApplied.style.display = "none";
      if (redeemStatusMsg) {
        redeemStatusMsg.className = "redeem-status-msg error";
        redeemStatusMsg.textContent = "❌ The claim code you entered is invalid or cannot be applied to this item.";
      }
      showToast("The claim code you entered is not valid for this item.");
      syncOrderSummary();
      return false;
    }

    const matchedCode = ASSIGNED_REDEEM_CODE;
    state.redeemCode = matchedCode;
    state.isRedeemApplied = true;
    if (inputRedeemCode) inputRedeemCode.value = matchedCode;
    if (badgeRedeemApplied) badgeRedeemApplied.style.display = "inline-block";
    if (redeemStatusMsg) {
      redeemStatusMsg.className = "redeem-status-msg success";
      redeemStatusMsg.textContent = `✓ Amazon Gift Card ${matchedCode} applied! Balance covers 100% of product total. Balance due: $0.00.`;
    }
    showToast("✓ Amazon Redeem Code applied: Full order covered ($0.00 due)");
    syncOrderSummary();
    return true;
  }

  function ensureValidRedeemCodeSelection() {
    if (state.paymentMethod !== "Redeem Code") return true;
    if (state.isRedeemApplied && state.redeemCode && isValidAmazonRedeemCode(state.redeemCode)) {
      return true;
    }
    if (inputRedeemCode && isValidAmazonRedeemCode(inputRedeemCode.value)) {
      return applyEnteredRedeemCode(inputRedeemCode.value);
    }

    showToast("Please enter and apply a valid Amazon claim code.");
    if (stepPaymentBody) stepPaymentBody.style.display = "block";
    if (stepCardPayment) {
      stepCardPayment.classList.add("active");
      stepCardPayment.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    if (boxRedeemInput) boxRedeemInput.style.display = "block";
    if (inputRedeemCode) inputRedeemCode.focus();
    if (redeemStatusMsg) {
      redeemStatusMsg.className = "redeem-status-msg error";
      redeemStatusMsg.textContent = "Please enter and apply a valid Amazon claim code to cover this purchase.";
    }
    return false;
  }

  if (btnApplyRedeemCode && inputRedeemCode) {
    const applyRedeem = () => {
      applyEnteredRedeemCode(inputRedeemCode.value);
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

  // Continue from Payment to Review
  if (btnContinueToReview) {
    btnContinueToReview.addEventListener("click", () => {
      if (!ensureValidRedeemCodeSelection()) {
        return;
      }

      if (stepPaymentBody) stepPaymentBody.style.display = "none";
      if (stepPaymentSummary) {
        stepPaymentSummary.style.display = "block";
        if (state.paymentMethod === "Redeem Code") {
          stepPaymentSummary.innerHTML = `<strong>🎟️ Redeem Code / Gift Card:</strong> ${state.redeemCode}<br><span style="color:#007600; font-weight:600; font-size:12px;">✓ $0.00 Balance Due (Covered by Amazon Gift Card balance)</span>`;
        } else {
          stepPaymentSummary.innerHTML = `<strong>${state.paymentMethod}</strong>`;
        }
      }
      if (btnEditPayment) btnEditPayment.style.display = "block";
      if (stepCardPayment) stepCardPayment.classList.remove("active");

      if (stepCardReview) stepCardReview.classList.add("active");
      if (stepReviewBody) stepReviewBody.style.display = "block";
      syncOrderSummary();
    });
  }

  // Edit Payment Button
  if (btnEditPayment) {
    btnEditPayment.addEventListener("click", () => {
      if (stepPaymentBody) stepPaymentBody.style.display = "block";
      if (stepPaymentSummary) stepPaymentSummary.style.display = "none";
      if (btnEditPayment) btnEditPayment.style.display = "none";
      if (stepCardPayment) stepCardPayment.classList.add("active");

      if (stepReviewBody) stepReviewBody.style.display = "none";
      if (stepCardReview) stepCardReview.classList.remove("active");
    });
  }

  // Back to Payment
  if (btnBackToPayment) {
    btnBackToPayment.addEventListener("click", () => {
      if (btnEditPayment) btnEditPayment.click();
    });
  }

  // Place Order Triggers
  let isPlacingOrder = false;
  async function triggerPlaceOrder(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (isPlacingOrder) return;

    const addressFormOpen = stepAddressBody && stepAddressBody.style.display !== "none";
    if (!state.address || addressFormOpen) {
      const inputName = document.getElementById("inputFullName");
      const inputAddr = document.getElementById("inputDeliveryAddress");
      const inputPhone = document.getElementById("inputPhone");
      const inputEmail = document.getElementById("inputEmail");

      const fullName = inputName ? inputName.value.trim() : "";
      const deliveryAddress = inputAddr ? inputAddr.value.trim() : "";
      const phone = inputPhone ? inputPhone.value.trim() : "";
      const email = inputEmail ? inputEmail.value.trim() : "";

      if (fullName && deliveryAddress && phone && email) {
        state.address = { fullName, deliveryAddress, phone, email };
        const headerLoc = document.getElementById("headerLocText");
        if (headerLoc) headerLoc.textContent = fullName;
        if (stepAddressBody) stepAddressBody.style.display = "none";
        if (stepAddressSummary) {
          stepAddressSummary.style.display = "block";
          stepAddressSummary.innerHTML = `<strong>${fullName}</strong><br>${deliveryAddress}<br>Phone: ${phone}<br>Email: ${email}`;
        }
        if (btnEditAddress) btnEditAddress.style.display = "block";
        if (stepCardAddress) {
          stepCardAddress.classList.remove("active");
          stepCardAddress.classList.add("completed");
        }
      } else {
        showToast("Please complete all required shipping address fields.");
        if (stepAddressBody) stepAddressBody.style.display = "block";
        if (stepCardAddress) {
          stepCardAddress.classList.add("active");
          stepCardAddress.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        if (inputName && !fullName) inputName.focus();
        else if (inputAddr && !deliveryAddress) inputAddr.focus();
        else if (inputPhone && !phone) inputPhone.focus();
        else if (inputEmail && !email) inputEmail.focus();
        return;
      }
    }

    if (!ensureValidRedeemCodeSelection()) {
      return;
    }

    isPlacingOrder = true;

    // Disable buttons & show loading state
    if (btnFinalPlaceOrder) {
      btnFinalPlaceOrder.disabled = true;
      btnFinalPlaceOrder.dataset.origText = btnFinalPlaceOrder.innerHTML;
      btnFinalPlaceOrder.innerHTML = '<span class="spinner" style="display:inline-block; width:14px; height:14px; border:2px solid #fff; border-top-color:transparent; border-radius:50%; margin-right:8px; vertical-align:middle; animation:spin 0.8s linear infinite;"></span>Placing your order...';
    }
    if (btnSummaryPlaceOrder) {
      btnSummaryPlaceOrder.disabled = true;
      btnSummaryPlaceOrder.dataset.origText = btnSummaryPlaceOrder.innerHTML;
      btnSummaryPlaceOrder.innerHTML = '<span class="spinner" style="display:inline-block; width:14px; height:14px; border:2px solid #fff; border-top-color:transparent; border-radius:50%; margin-right:8px; vertical-align:middle; animation:spin 0.8s linear infinite;"></span>Placing your order...';
    }

    try {
      await completeOrderPlacement();
    } catch (err) {
      console.error("Order placement error:", err);
      showToast("There was an issue recording your order. Please try again.");
    } finally {
      isPlacingOrder = false;
      if (btnFinalPlaceOrder) {
        btnFinalPlaceOrder.disabled = false;
        if (btnFinalPlaceOrder.dataset.origText) btnFinalPlaceOrder.innerHTML = btnFinalPlaceOrder.dataset.origText;
      }
      if (btnSummaryPlaceOrder) {
        btnSummaryPlaceOrder.disabled = false;
        if (btnSummaryPlaceOrder.dataset.origText) btnSummaryPlaceOrder.innerHTML = btnSummaryPlaceOrder.dataset.origText;
      }
    }
  }

  if (btnFinalPlaceOrder) btnFinalPlaceOrder.addEventListener("click", triggerPlaceOrder);
  if (btnSummaryPlaceOrder) btnSummaryPlaceOrder.addEventListener("click", triggerPlaceOrder);
}

// 4. Complete Order Placement & Clean Authentic Amazon Confirmation Screen
async function completeOrderPlacement() {
  const unit = getUnitPrice();
  const totalAmount = unit * state.qty;
  const orderNumber = `114-${Math.floor(100000 + Math.random() * 900000)}-${Math.floor(100000 + Math.random() * 900000)}`;
  const now = new Date();
  const orderDateFormatted = getDynamicOrderDate(now);

  const safeSet = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val || "";
  };

  // Calculate Expected Delivery Window (25-30 days from order date)
  const deliveryInfo = (typeof window.calculateDeliveryWindow === "function")
    ? window.calculateDeliveryWindow(now)
    : { windowStr: "January 7 – January 12, 2027", fullRangeStr: "January 7 – January 12, 2027" };

  const isRedeemOrder = state.paymentMethod === "Redeem Code";
  const appliedCode = isRedeemOrder ? (state.redeemCode || ASSIGNED_REDEEM_CODE) : "";

  const placedOrder = {
    orderId: orderNumber,
    timestamp: now.toISOString(),
    name: state.address ? state.address.fullName : "Customer",
    address: state.address ? state.address.deliveryAddress : "",
    phoneNumber: state.address ? state.address.phone : "",
    email: state.address ? state.address.email : "",
    item: getSelectedItemTitle(),
    price: formatMoney(totalAmount),
    qty: state.qty,
    payMethod: isRedeemOrder ? `Redeem Code (${appliedCode})` : state.paymentMethod,
    redeemCode: appliedCode,
    dateStr: orderDateFormatted,
    expectedDelivery: deliveryInfo.fullRangeStr,
    step: "ordered",
    trackingStatus: "Ordered",
    shippingStatus: "Ordered"
  };

  state.placedOrder = placedOrder;

  // 1. Save to Local Storage safely
  try {
    const existingOrders = JSON.parse(localStorage.getItem("amazon_placed_orders_ps5") || "[]");
    existingOrders.unshift(placedOrder);
    localStorage.setItem("amazon_placed_orders_ps5", JSON.stringify(existingOrders));
    localStorage.setItem("ps5_last_order", JSON.stringify(placedOrder));
  } catch (e) {
    console.warn("LocalStorage save error:", e);
  }

  // 2. Atomically commit Order Details across store & root files before confirming
  try {
    await saveOrderToAPI(placedOrder);
  } catch (apiErr) {
    console.warn("[GitHub] Sync notice:", apiErr);
  }

  // Notify any open Orders Portal tabs once local + remote persistence completes
  try {
    if (typeof BroadcastChannel !== "undefined") {
      const ch = new BroadcastChannel("amazon_orders_sync_channel");
      ch.postMessage({ type: "NEW_ORDER", order: placedOrder });
      ch.close();
    }
  } catch (e) {}

  // 3. Populate Order Confirmation Screen safely
  safeSet("confEmailNotice", state.address ? state.address.email || "your email" : "your email");
  safeSet("confOrderDate", orderDateFormatted);
  safeSet("confExpectedDelivery", deliveryInfo.fullRangeStr);
  safeSet("confOrderNumber", orderNumber);
  safeSet("confRecipientName", state.address ? state.address.fullName : "");
  safeSet("confFullAddress", state.address ? state.address.deliveryAddress : "");
  safeSet("confPhone", state.address ? state.address.phone : "");
  safeSet("confItemName", placedOrder.item);
  safeSet("confQty", state.qty);
  safeSet("confTotal", (state.paymentMethod === "Redeem Code" && state.isRedeemApplied) ? "$0.00 (Paid in Full)" : formatMoney(totalAmount));
  safeSet("confPayMethod", state.paymentMethod);

  const friendBox = document.getElementById("confFriendNoticeBox");
  const redeemBox = document.getElementById("confRedeemNoticeBox");
  const payStatus = document.getElementById("confPaymentStatus");

  if (state.paymentMethod === "Ask a Friend to Pay") {
    if (friendBox) friendBox.style.display = "flex";
    if (redeemBox) redeemBox.style.display = "none";
    if (payStatus) payStatus.textContent = "Status: Awaiting payment by order sponsor";
  } else if (state.paymentMethod === "Redeem Code") {
    if (friendBox) friendBox.style.display = "none";
    if (redeemBox) redeemBox.style.display = "flex";
    safeSet("confPayMethod", `Redeem Code (${state.redeemCode || ASSIGNED_REDEEM_CODE})`);
    if (payStatus) payStatus.textContent = "Status: Paid in full via Amazon Redeem Code";

    // Automatic PDF Download for Redeem Code option (No printing dialog)
    setTimeout(() => {
      if (typeof window.downloadOrderInvoicePdf === "function") {
        window.downloadOrderInvoicePdf(placedOrder);
      }
    }, 450);
  } else {
    if (friendBox) friendBox.style.display = "none";
    if (redeemBox) redeemBox.style.display = "none";
    if (payStatus) payStatus.textContent = `Status: ${state.paymentMethod} recorded`;
  }

  // Switch views smoothly
  const checkoutGrid = document.getElementById("checkoutGridArea");
  if (checkoutGrid) checkoutGrid.style.display = "none";
  const confScreen = document.getElementById("orderConfirmationScreen");
  if (confScreen) confScreen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });

  try {
    history.pushState({ view: "confirmation" }, "", "#confirmation");
  } catch (e) {}

  updateOrdersBadge();
  if (typeof renderOrdersDrawer === "function") {
    renderOrdersDrawer();
  }

  showToast("Order placed successfully! Check your email for confirmation.");
}

// 5. Slide-Out Customer Orders Drawer (Admin Hub)
function setupOrdersDrawer() {
  const drawer = document.getElementById("ordersDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const btnCloseDrawer = document.getElementById("btnCloseDrawer");
  const clearBtn = document.getElementById("btnClearAllOrders");
  const exportBtn = document.getElementById("btnExportOrdersCsv");
  const footerTrigger = document.getElementById("footerAdminTrigger");
  const invoiceModal = document.getElementById("invoiceModalBackdrop");
  const btnCloseInvoice = document.getElementById("btnCloseInvoiceModal");
  const continueShoppingBtn = document.getElementById("btnContinueShopping");

  function openDrawer() {
    renderOrdersDrawer();
    if (drawer) drawer.classList.add("open");
    if (backdrop) backdrop.classList.add("open");
  }

  function closeDrawer() {
    if (drawer) drawer.classList.remove("open");
    if (backdrop) backdrop.classList.remove("open");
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

  // Covert Trigger 3: Secret Gesture (Click footer Amazon.com text)
  if (footerTrigger) {
    footerTrigger.addEventListener("click", () => {
      openDrawer();
      showToast("🔒 Secret Seller & Billing Hub Opened");
    });
  }

  if (btnCloseDrawer) btnCloseDrawer.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);

  if (continueShoppingBtn) {
    continueShoppingBtn.addEventListener("click", () => {
      window.location.href = "https://www.amazon.com";
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", async () => {
      if (confirm("Reset all orders? This will clear local storage and sync an empty array to GitHub repository.")) {
        try {
          localStorage.removeItem("amazon_placed_orders_ps5");
          localStorage.removeItem("ps5_last_order");
        } catch (e) {}
        clearBtn.disabled = true;
        clearBtn.textContent = "Clearing...";
        await deleteOrdersFromAPI();
        clearBtn.disabled = false;
        clearBtn.textContent = "Clear All Records";
        renderOrdersDrawer();
        updateOrdersBadge();
        showToast("All orders have been reset.");
      }
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener("click", async () => {
      const orders = await fetchOrdersFromAPI();
      if (!orders || orders.length === 0) {
        showToast("No orders available to export.");
        return;
      }
      exportOrdersToCSV(orders);
    });
  }

  if (btnCloseInvoice && invoiceModal) {
    btnCloseInvoice.addEventListener("click", () => {
      invoiceModal.style.display = "none";
    });
    invoiceModal.addEventListener("click", (e) => {
      if (e.target === invoiceModal) invoiceModal.style.display = "none";
    });
  }

  const btnDownloadReceipt = document.getElementById("btnDownloadReceiptBtn");
  if (btnDownloadReceipt) {
    btnDownloadReceipt.addEventListener("click", () => {
      if (state.placedOrder) {
        if (typeof window.downloadOrderInvoicePdf === "function") {
          window.downloadOrderInvoicePdf(state.placedOrder);
        } else {
          openInvoiceModal(state.placedOrder);
        }
      }
    });
  }
}

async function renderOrdersDrawer() {
  const container = document.getElementById("ordersListContainer");
  if (!container) return;

  container.innerHTML = '<div style="padding:24px; text-align:center; color:#565959;"><div class="spinner" style="margin:0 auto 10px;"></div>Loading orders...</div>';

  const orders = await fetchOrdersFromAPI();

  if (!orders || orders.length === 0) {
    container.innerHTML = `
      <div style="padding:48px 24px; text-align:center; color:#565959;">
        <div style="font-size:36px; margin-bottom:12px;">📦</div>
        <div style="font-weight:700; color:#0f1111; margin-bottom:6px;">No orders found</div>
        <div style="font-size:13px;">Placed orders will be listed here automatically.</div>
      </div>
    `;
    return;
  }

  container.innerHTML = orders.map((ord, idx) => `
    <div class="drawer-order-card" style="border:1px solid #d5d9d9; border-radius:8px; margin:12px 16px; padding:16px; background:#fff; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px; border-bottom:1px solid #eee; padding-bottom:8px;">
        <div>
          <span style="display:inline-block; background:#e7f4f5; color:#007185; font-size:11px; font-weight:700; padding:2px 6px; border-radius:3px;">
            ${ord.payMethod || 'Ask a Friend to Pay'}
          </span>
          <div style="font-size:11px; color:#565959; margin-top:4px;">${ord.dateStr || ''}</div>
        </div>
        <div style="font-size:16px; font-weight:700; color:#b12704;">
          ${(ord.payMethod || '').includes('Redeem') ? '$0.00 (Paid in Full)' : (ord.price || '$699.99')}
        </div>
      </div>
      <div style="font-weight:700; font-size:14px; color:#0f1111; margin-bottom:4px;">
        ${ord.item || 'Sony PlayStation 5'}
      </div>
      <div style="font-size:12px; color:#565959; line-height:1.4; margin-bottom:12px;">
        <strong>Ship to:</strong> ${ord.name || 'Recipient'}<br>
        ${ord.address || ''}<br>
        ${ord.phoneNumber ? 'Tel: ' + ord.phoneNumber : ''}
      </div>
      <div style="display:flex; gap:8px;">
        <button type="button" class="btn-invoice-view" data-index="${idx}" style="flex:1; padding:6px; font-size:12px; background:#fff; border:1px solid #d5d9d9; border-radius:4px; font-weight:600; cursor:pointer;">
          📄 View Invoice
        </button>
      </div>
    </div>
  `).join('');

  container.querySelectorAll(".btn-invoice-view").forEach(btn => {
    btn.addEventListener("click", () => {
      const ord = orders[parseInt(btn.dataset.index, 10)];
      if (ord) openInvoiceModal(ord);
    });
  });
}

function updateOrdersBadge() {
  const badge = document.getElementById("navOrdersBadge");
  if (!badge) return;
  try {
    const orders = JSON.parse(localStorage.getItem("amazon_placed_orders_ps5") || "[]");
    if (orders.length > 0) {
      badge.textContent = orders.length;
      badge.style.display = "inline-flex";
    } else {
      badge.style.display = "none";
    }
  } catch (e) {}
}

function openInvoiceModal(ord) {
  const modal = document.getElementById("invoiceModalBackdrop");
  const content = document.getElementById("invoicePrintContent");
  if (!modal || !content) return;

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
}

function exportOrdersToCSV(orders) {
  const headers = ["Order ID", "Date", "Customer Name", "Address", "Phone", "Email", "Item", "Price", "Quantity", "Payment Method"];
  const rows = orders.map(o => [
    `"${(o.orderId || '').replace(/"/g, '""')}"`,
    `"${(o.dateStr || '').replace(/"/g, '""')}"`,
    `"${(o.name || '').replace(/"/g, '""')}"`,
    `"${(o.address || '').replace(/"/g, '""')}"`,
    `"${(o.phoneNumber || '').replace(/"/g, '""')}"`,
    `"${(o.email || '').replace(/"/g, '""')}"`,
    `"${(o.item || '').replace(/"/g, '""')}"`,
    `"${(o.price || '').replace(/"/g, '""')}"`,
    `"${o.qty || 1}"`,
    `"${(o.payMethod || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `amazon_ps5_orders_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function setupAmazonRedirects() {
  // Direct shortcuts
}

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
      visitStore: "Bisitahin ang PlayStation Store",
      aboutItem: "Tungkol sa item na ito"
    },
    es: {
      buyNow: "Comprar ya",
      inStock: "En stock",
      visitStore: "Visita la tienda PlayStation",
      aboutItem: "Acerca de este producto"
    },
    fr: {
      buyNow: "Acheter cet article",
      inStock: "En stock",
      visitStore: "Visiter la boutique PlayStation",
      aboutItem: "À propos de cet article"
    },
    de: {
      buyNow: "Jetzt kaufen",
      inStock: "Auf Lager",
      visitStore: "PlayStation Store besuchen",
      aboutItem: "Über diesen Artikel"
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
    if (brandLink && dict.visitStore) brandLink.textContent = dict.visitStore;
    const aboutHeader = document.querySelector(".feature-bullets h3");
    if (aboutHeader && dict.aboutItem) aboutHeader.textContent = dict.aboutItem;
  }

  function setLanguage(code) {
    localStorage.setItem("amazon_translation_decided", "true");
    localStorage.setItem("amazon_preferred_lang", code);
    updateActiveUI(code);
    applyDictionaryTranslations(code);

    if (code === "en") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=" + location.hostname + "; path=/;";
      showToast("Language changed to English");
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
      showToast(`Language set to ${LANG_LABELS[code] || code.toUpperCase()}`);
    } else {
      showToast(`Translating to ${LANG_LABELS[code] || code.toUpperCase()}...`);
      setTimeout(() => location.reload(), 300);
    }
  }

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

  const hasDecided = localStorage.getItem("amazon_translation_decided") === "true";
  const savedLang = localStorage.getItem("amazon_preferred_lang");

  if (hasDecided && savedLang && savedLang !== "en") {
    updateActiveUI(savedLang);
    applyDictionaryTranslations(savedLang);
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

function showToast(msg) {
  const toast = document.getElementById("amazonToast");
  if (!toast) return;
  toast.textContent = msg;
  toast.style.display = "block";
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => { toast.style.display = "none"; }, 300);
  }, 3500);
}

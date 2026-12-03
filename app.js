(function () {
  "use strict";

  const CART_KEY = "ns_cart_v1";
  const ORDERS_KEY = "ns_orders_v1";

  // Data Lengkap Seluruh Produk Kuku Kamu (Semua Foto dari Folder kuku/)
  const rawProdukKuku = [
    { nama: "Swan Lake Edition", kategori: "Luxury Series", deskripsi: "Desain kuku elegan dan anggun berkilau.", harga: "Rp 85.000", bentuk: "Almond", badge: "Unggulan", badgeTipe: "gold", gambar: "kuku/Swan_Lake_fake_nails_set_199d1821.jpg" },
    { nama: "Colorful Pop Art", kategori: "Artistic Series", deskripsi: "Desain pop art penuh warna cerah.", harga: "Rp 75.000", bentuk: "Coffin", badge: "Baru", badgeTipe: "gold", gambar: "kuku/Colorful_pop_art_fake_nails_78669720.jpg" },
    { nama: "Cosmic Star Galaxy", kategori: "Fantasy Series", deskripsi: "Motif galaksi bertabur bintang kosmik.", harga: "Rp 78.000", bentuk: "Almond", badge: "Terlaris", badgeTipe: "", gambar: "kuku/Cosmic_star_false_nails_set_d43e1803.jpg" },
    { nama: "Cyberpunk Neon Grid", kategori: "Futuristic", deskripsi: "Gaya cyberpunk modern dengan aksen garis.", harga: "Rp 82.000", bentuk: "Stiletto", badge: "Baru", badgeTipe: "gold", gambar: "kuku/Cyberpunk_fake_nail_set_arranged_5f8aaea8.jpg" },
    { nama: "Soft Ivory Classic", kategori: "Minimalis", deskripsi: "Tampilan bersih warna gading lembut.", harga: "Rp 55.000", bentuk: "Oval", badge: "", badgeTipe: "", gambar: "kuku/Fake_nails_arranged_on_background_f6d56919.jpg" },
    { nama: "Silk Pearl Finish", kategori: "Glam Series", deskripsi: "Efek kilau mutiara sutra yang mewah.", harga: "Rp 68.000", bentuk: "Almond", badge: "", badgeTipe: "", gambar: "kuku/Fake_nails_catalog_photo_ef719f4c.jpg" },
    { nama: "Frozen Ice Crystal", kategori: "Fantasy Series", deskripsi: "Nuansa biru es dingin dengan kristal.", harga: "Rp 79.000", bentuk: "Coffin", badge: "Baru", badgeTipe: "gold", gambar: "kuku/Fake_nails_frozen_design_set_d3a969c8.jpg" },
    { nama: "Coquette Ribbon Bow", kategori: "Luxury Series", deskripsi: "Desain bergaya coquette dengan aksen pita.", harga: "Rp 78.000", bentuk: "Almond", badge: "Terlaris", badgeTipe: "", gambar: "kuku/Nail_art_display_with_bow_af28a22b.jpg" },
    { nama: "Gold Marble Luxury", kategori: "Luxury Series", deskripsi: "Set kuku bermotif marmer mewah.", harga: "Rp 79.000", bentuk: "Almond", badge: "Terlaris", badgeTipe: "", gambar: "kuku/Gold_marble_false_nails_set_c94f5cff.jpg" },
    // Foto-foto tambahan dari folder kuku/
    { nama: "Rose Quartz Shimmer", kategori: "Glam Series", deskripsi: "Sentuhan warna rose quartz dengan glitter halus.", harga: "Rp 76.000", bentuk: "Almond", badge: "", badgeTipe: "", gambar: "kuku/20707.jpg" },
    { nama: "Midnight Velvet", kategori: "Luxury Series", deskripsi: "Nuansa malam yang dalam dan mewah.", harga: "Rp 80.000", bentuk: "Coffin", badge: "", badgeTipe: "", gambar: "kuku/20708.jpg" },
    { nama: "Sweet Pastel Ribbon", kategori: "Minimalis", deskripsi: "Warna pastel manis untuk tampilan sehari-hari.", harga: "Rp 72.000", bentuk: "Oval", badge: "", badgeTipe: "", gambar: "kuku/20709.jpg" },
    { nama: "Crystal Sparkle", kategori: "Fantasy Series", deskripsi: "Kilau kristal memikat di setiap sudut.", harga: "Rp 84.000", bentuk: "Stiletto", badge: "Baru", badgeTipe: "gold", gambar: "kuku/20711.jpg" },
    { nama: "Aurora Boreal", kategori: "Artistic Series", deskripsi: "Gradasi warna aurora yang mempesona.", harga: "Rp 88.000", bentuk: "Almond", badge: "Unggulan", badgeTipe: "gold", gambar: "kuku/20716.jpg" }
  ];

  function slugify(str) {
    return String(str || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  function parseHarga(hargaStr) {
    return parseInt(String(hargaStr || "").replace(/[^0-9]/g, ""), 10) || 0;
  }

  const produkKuku = rawProdukKuku.map(function (item, idx) {
    return {
      id: slugify(item.nama) || "produk-" + (idx + 1),
      nama: item.nama,
      kategori: item.kategori,
      deskripsi: item.deskripsi,
      hargaNum: parseHarga(item.harga),
      bentuk: item.bentuk,
      satuan: "/ set",
      badge: item.badge,
      badgeTipe: item.badgeTipe,
      gambar: item.gambar
    };
  });

  function formatRupiah(amount) {
    return "Rp " + (Number(amount) || 0).toLocaleString("id-ID");
  }

  // LocalStorage Cart & Orders
  function getCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) { return []; }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
  }

  function getOrders() {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) { return []; }
  }

  function saveOrders(orders) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    const msgEl = document.getElementById("toast-message");
    if (toast && msgEl) {
      msgEl.textContent = msg;
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2500);
    }
  }

  // Cart Functions
  window.addToCart = function (productId) {
    const product = produkKuku.find(p => p.id === productId);
    if (!product) return;
    const cart = getCart();
    const item = cart.find(c => c.id === productId);
    if (item) {
      item.qty += 1;
    } else {
      cart.push({
        id: product.id,
        nama: product.nama,
        gambar: product.gambar,
        bentuk: product.bentuk,
        hargaNum: product.hargaNum,
        qty: 1,
        selected: true
      });
    }
    saveCart(cart);
    showToast(`"${product.nama}" ditambahkan ke keranjang.`);
  };

  window.toggleCartSelect = function (productId) {
    const cart = getCart();
    const item = cart.find(c => c.id === productId);
    if (item) {
      item.selected = !item.selected;
      saveCart(cart);
      renderCartView();
    }
  };

  window.toggleSelectAllCart = function () {
    const cart = getCart();
    const allSelected = cart.every(c => c.selected);
    cart.forEach(c => c.selected = !allSelected);
    saveCart(cart);
    renderCartView();
  };

  window.updateCartQty = function (productId, delta) {
    const cart = getCart();
    const item = cart.find(c => c.id === productId);
    if (item) {
      item.qty += delta;
      if (item.qty <= 0) {
        const idx = cart.indexOf(item);
        cart.splice(idx, 1);
      }
      saveCart(cart);
      renderCartView();
    }
  };

  window.removeFromCart = function (productId) {
    let cart = getCart();
    cart = cart.filter(c => c.id !== productId);
    saveCart(cart);
    renderCartView();
  };

  function updateCartBadge() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById("cart-badge-count");
    if (badge) badge.textContent = count;
  }

  // Navigation Logic
  window.navigateTo = function (viewName, param) {
    document.querySelectorAll(".page-view").forEach(el => el.style.display = "none");
    document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.remove("active"));

    if (viewName === "catalog") {
      document.getElementById("view-catalog").style.display = "block";
      document.getElementById("nav-catalog").classList.add("active");
      renderCatalog();
    } else if (viewName === "cart") {
      document.getElementById("view-cart").style.display = "block";
      document.getElementById("nav-cart").classList.add("active");
      renderCartView();
    } else if (viewName === "checkout") {
      document.getElementById("view-checkout").style.display = "block";
      renderCheckoutView();
    } else if (viewName === "order-detail") {
      document.getElementById("view-order-detail").style.display = "block";
      renderOrderDetailView(param);
    } else if (viewName === "orders") {
      document.getElementById("view-orders").style.display = "block";
      document.getElementById("nav-orders").classList.add("active");
      renderOrdersTable();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Render Catalog
  function renderCatalog() {
    const grid = document.getElementById("product-grid");
    if (!grid) return;
    grid.innerHTML = produkKuku.map(p => `
      <div class="product-card">
        <div class="product-image" onclick="openProductModal('${p.id}')">
          ${p.badge ? `<span class="badge ${p.badgeTipe}">${p.badge}</span>` : ""}
          <img src="${p.gambar}" alt="${p.nama}">
        </div>
        <div class="product-info">
          <div class="product-category">${p.kategori}</div>
          <div class="product-title">${p.nama}</div>
          <div class="product-desc">${p.deskripsi}</div>
          <div class="product-meta">
            <div class="product-price">${formatRupiah(p.hargaNum)}</div>
            <span class="product-shape">${p.bentuk}</span>
          </div>
          <button class="btn btn-primary btn-block" onclick="addToCart('${p.id}')">
            <i class="fa-solid fa-cart-plus"></i> Tambah ke Keranjang
          </button>
        </div>
      </div>
    `).join("");
  }

  // Render Cart View
  function renderCartView() {
    const container = document.getElementById("cart-items-container");
    const cart = getCart();

    if (cart.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>Keranjang Kosong</h3>
          <p>Belum ada produk kuku yang dimasukkan ke keranjang.</p>
          <button class="btn btn-rose" onclick="navigateTo('catalog')">Lihat Katalog</button>
        </div>`;
      document.getElementById("cart-selected-count").textContent = "0 item";
      document.getElementById("cart-selected-subtotal").textContent = "Rp 0";
      document.getElementById("btn-proceed-checkout").disabled = true;
      return;
    }

    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-select">
          <input type="checkbox" class="cart-checkbox" ${item.selected ? "checked" : ""} onchange="toggleCartSelect('${item.id}')">
        </div>
        <img src="${item.gambar}" class="cart-thumb" alt="${item.nama}">
        <div class="cart-item-info">
          <h3>${item.nama}</h3>
          <div class="cart-item-meta">Bentuk: ${item.bentuk}</div>
          <div class="cart-item-unit-price">${formatRupiah(item.hargaNum)}</div>
        </div>
        <div class="cart-item-actions">
          <div class="cart-item-subtotal">${formatRupiah(item.hargaNum * item.qty)}</div>
          <div class="qty-control">
            <button class="qty-btn" onclick="updateCartQty('${item.id}', -1)">-</button>
            <input type="text" class="qty-input" value="${item.qty}" readonly>
            <button class="qty-btn" onclick="updateCartQty('${item.id}', 1)">+</button>
          </div>
          <button class="btn btn-danger-outline btn-sm" onclick="removeFromCart('${item.id}')">Hapus</button>
        </div>
      </div>
    `).join("");

    const selectedItems = cart.filter(c => c.selected);
    const selectedCount = selectedItems.reduce((sum, item) => sum + item.qty, 0);
    const selectedSubtotal = selectedItems.reduce((sum, item) => sum + (item.hargaNum * item.qty), 0);

    document.getElementById("cart-selected-count").textContent = selectedCount + " item";
    document.getElementById("cart-selected-subtotal").textContent = formatRupiah(selectedSubtotal);
    document.getElementById("btn-proceed-checkout").disabled = selectedItems.length === 0;
  }

  window.proceedToCheckout = function () {
    const cart = getCart();
    const selectedItems = cart.filter(c => c.selected);
    if (selectedItems.length === 0) {
      showToast("Pilih minimal satu item untuk di-checkout!");
      return;
    }
    navigateTo("checkout");
  };

  // Render Checkout View & Recommendation Slider
  function renderCheckoutView() {
    const cart = getCart();
    const selectedItems = cart.filter(c => c.selected);
    const summaryContainer = document.getElementById("checkout-items-summary");

    summaryContainer.innerHTML = selectedItems.map(item => `
      <div class="summary-row" style="margin-bottom: 8px;">
        <span>${item.nama} x${item.qty}</span>
        <strong>${formatRupiah(item.hargaNum * item.qty)}</strong>
      </div>
    `).join("");

    const subtotal = selectedItems.reduce((sum, item) => sum + (item.hargaNum * item.qty), 0);
    const ongkir = 15000;
    const grandTotal = subtotal + ongkir;

    document.getElementById("checkout-subtotal").textContent = formatRupiah(subtotal);
    document.getElementById("checkout-ongkir").textContent = formatRupiah(ongkir);
    document.getElementById("checkout-grandtotal").textContent = formatRupiah(grandTotal);

    renderRecoSlider("checkout-reco-slider", true);
  }

  // Render Slider Produk Rekomendasi
  function renderRecoSlider(trackId, isCheckout) {
    const track = document.getElementById(trackId);
    if (!track) return;

    const cart = getCart();
    const cartIds = cart.map(c => c.id);
    const recoProducts = produkKuku.filter(p => !cartIds.includes(p.id));

    track.innerHTML = recoProducts.map(p => `
      <div class="reco-card">
        <div>
          <img src="${p.gambar}" alt="${p.nama}">
          <div class="reco-card-title">${p.nama}</div>
          <div class="reco-card-price">${formatRupiah(p.hargaNum)}</div>
        </div>
        <button class="btn btn-rose btn-sm btn-block" onclick="addRecoToCart('${p.id}', ${isCheckout})">
          <i class="fa-solid fa-plus"></i> Tambahkan
        </button>
      </div>
    `).join("");
  }

  window.addRecoToCart = function (productId, isCheckout) {
    window.addToCart(productId);
    if (isCheckout) {
      renderCheckoutView();
    } else {
      renderRecoSlider("post-reco-slider", false);
    }
  };

  window.scrollRecoSlider = function (trackId, direction) {
    const track = document.getElementById(trackId);
    if (track) {
      track.scrollBy({ left: direction * 220, behavior: "smooth" });
    }
  };

  // Submit Order / Bayar via QRIS
  window.handlePlaceOrder = function (e) {
    e.preventDefault();
    const cart = getCart();
    const selectedItems = cart.filter(c => c.selected);
    if (selectedItems.length === 0) return;

    const subtotal = selectedItems.reduce((sum, item) => sum + (item.hargaNum * item.qty), 0);
    const ongkir = 15000;
    const grandTotal = subtotal + ongkir;

    const orderId = "INV-NS-" + Date.now().toString().slice(-6);
    const newOrder = {
      id: orderId,
      createdAt: new Date().toISOString(),
      customer: {
        nama: document.getElementById("cust-nama").value,
        telepon: document.getElementById("cust-telepon").value,
        kota: document.getElementById("cust-kota").value,
        alamat: document.getElementById("cust-alamat").value,
        catatan: document.getElementById("cust-catatan").value
      },
      items: selectedItems,
      grandTotal: grandTotal,
      status: "PAID"
    };

    const orders = getOrders();
    orders.unshift(newOrder);
    saveOrders(orders);

    const remainingCart = cart.filter(c => !c.selected);
    saveCart(remainingCart);

    navigateTo("order-detail", orderId);
    showToast("Pembayaran QRIS Berhasil!");
  };

  // Render Order Detail / Post Transaction View
  function renderOrderDetailView(orderId) {
    const orders = getOrders();
    const order = orders.find(o => o.id === orderId) || orders[0];
    const container = document.getElementById("order-detail-content");

    if (!order) return;

    container.innerHTML = `
      <div class="qris-box">
        <div class="status-badge status-paid"><i class="fa-solid fa-circle-check"></i> Pembayaran Berhasil</div>
        <h2 style="margin-top: 10px; font-family: 'Cormorant Garamond', serif;">Terima Kasih Atas Pesanan Anda!</h2>
        <p style="font-size: 0.85rem; color: var(--text-muted);">No. Invoice: <strong>${order.id}</strong></p>
        <div class="qris-frame">
          <div class="qris-header">
            <span>PEMBAYARAN QRIS</span>
            <span style="color: var(--success);"><i class="fa-solid fa-check"></i> LUNAS</span>
          </div>
          <div class="qris-amount">${formatRupiah(order.grandTotal)}</div>
          <p style="font-size: 0.78rem; color: var(--text-muted); margin-top: 6px;">Pesanan Anda sedang diproses oleh tim Nails Studio.</p>
        </div>
      </div>
    `;

    renderRecoSlider("post-reco-slider", false);
  }

  // Render Orders Table
  function renderOrdersTable() {
    const tbody = document.getElementById("orders-table-body");
    const orders = getOrders();

    if (orders.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;">Belum ada riwayat pesanan.</td></tr>`;
      return;
    }

    tbody.innerHTML = orders.map(o => `
      <tr>
        <td><strong>${o.id}</strong></td>
        <td>${new Date(o.createdAt).toLocaleDateString("id-ID")}</td>
        <td>${formatRupiah(o.grandTotal)}</td>
        <td><span class="status-badge status-paid">Lunas</span></td>
        <td><button class="btn btn-outline btn-sm" onclick="navigateTo('order-detail', '${o.id}')">Detail</button></td>
      </tr>
    `).join("");
  }

  // Modal Detail Produk
  window.openProductModal = function (productId) {
    const product = produkKuku.find(p => p.id === productId);
    if (!product) return;
    document.getElementById("modal-img").src = product.gambar;
    document.getElementById("modal-category").textContent = product.kategori;
    document.getElementById("modal-title").textContent = product.nama;
    document.getElementById("modal-desc").textContent = product.deskripsi;
    document.getElementById("modal-price").textContent = formatRupiah(product.hargaNum);
    
    const addBtn = document.getElementById("modal-add-btn");
    addBtn.onclick = function () {
      addToCart(product.id);
      closeProductModal();
    };
    
    document.getElementById("product-modal-backdrop").classList.add("open");
  };

  window.closeProductModal = function () {
    document.getElementById("product-modal-backdrop").classList.remove("open");
  };

  // Init App
  updateCartBadge();
  renderCatalog();
})();

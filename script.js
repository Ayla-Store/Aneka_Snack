// ========================================
// AYLA STORE - JavaScript
// Cart, Checkout, WhatsApp Integration
// ========================================

// ===== Product Data =====
const products = [
  {
    id: 1,
    name: 'Kripik Usus',
    category: 'Keripik',
    price: 13000,
    weight: '200g',
    desc: 'Kripik usus ayam renyah dan gurih Cap Dua Bersaudara. Cocok untuk teman makan atau camilan sehari-hari.',
    image: 'images/product-kripik-usus.jpg',
    rating: 4.9
  },
  {
    id: 2,
    name: 'Tempe Sagu',
    category: 'Keripik',
    price: 13000,
    weight: '2000g',
    desc: 'Keripik tempe sagu renyah dan gurih Dua Bersaudara. Terbuat dari tempe pilihan dengan tepung sagu berkualitas.',
    image: 'images/product-tempe-sagu.jpg',
    rating: 4.8
  },
  {
    id: 3,
    name: 'Krupuk Ikan',
    category: 'Kerupuk',
    price: 13000,
    weight: '200g',
    desc: 'Krupuk ikan asli dengan cita rasa laut yang gurih. Renyah sempurna, cocok untuk teman makan.',
    image: 'images/product-2.jpg',
    rating: 4.9
  },
  {
    id: 4,
    name: 'Krupuk Seblak',
    category: 'Camilan Pedas',
    price: 13000,
    weight: '200g',
    desc: 'Aneka camilan pedas Dua Bersaudara dengan bumbu balado yang bikin nagih. Enak dan gurih!',
    image: 'images/product-aneka-camilan-pedas.jpg',
    rating: 4.9
  },
  {
    id: 5,
    name: 'Aneka Camilan Pastel',
    category: 'Camilan',
    price: 13000,
    weight: '200g',
    desc: 'Aneka camilan pastel gurih Dua Bersaudara. Renyah di luar, lembut di dalam. Enak dan gurih!',
    image: 'images/product-aneka-camilan-pastel.jpg',
    rating: 4.8
  },
  {
    id: 6,
    name: 'Aneka Camilan Gulung',
    category: 'Camilan',
    price: 13000,
    weight: '200g',
    desc: 'Aneka camilan gulung renyah Dua Bersaudara. Bentuk unik dengan rasa gurih yang bikin nagih!',
    image: 'images/product-camilan-gulung.jpg',
    rating: 4.8
  },
  {
    id: 7,
    name: 'Keripik Balado',
    category: 'Camilan Pedas',
    price: 13000,
    weight: '200g',
    desc: 'Keripik singkong balado pedas gurih Dua Bersaudara. Renyah dengan bumbu balado yang meresap sempurna!',
    image: 'images/product-keripik-balado.jpg',
    rating: 4.9
  },
  {
    id: 8,
    name: 'Kerupuk Warna-Warni',
    category: 'Kerupuk',
    price: 13000,
    weight: '200g',
    desc: 'Kerupuk warna-warni aneka bentuk Dua Bersaudara. Favorit anak-anak dan keluarga, enak dan gurih!',
    image: 'images/product-kerupuk-warna-warni.jpg',
    rating: 4.7
  },
  {
    id: 9,
    name: 'Kerupuk Bulat',
    category: 'Kerupuk',
    price: 13000,
    weight: '200g',
    desc: 'Kerupuk bulat putih Dua Bersaudara. Renyah dan ringan, cocok untuk camilan sehari-hari!',
    image: 'images/product-kerupuk-bulat.jpg',
    rating: 4.8
  }
];

// ===== Cart State =====
let cart = JSON.parse(sessionStorage.getItem('aylaCart') || '[]');

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initParticles();
  initScrollReveal();
  updateCartUI();
});

// ===== Navbar =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cart-btn)');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link highlight
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });
}

// ===== Mobile Menu =====
function toggleMobileMenu() {
  const navLinks = document.getElementById('navLinks');
  const btn = document.getElementById('mobileMenuBtn');
  navLinks.classList.toggle('mobile-active');

  const icon = btn.querySelector('i');
  if (navLinks.classList.contains('mobile-active')) {
    icon.className = 'fas fa-times';
  } else {
    icon.className = 'fas fa-bars';
  }
}

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    const navLinks = document.getElementById('navLinks');
    if (navLinks.classList.contains('mobile-active')) {
      toggleMobileMenu();
    }
  });
});

// ===== Particles =====
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
    particle.style.animationDelay = Math.random() * 10 + 's';
    particle.style.width = (Math.random() * 4 + 2) + 'px';
    particle.style.height = particle.style.width;
    container.appendChild(particle);
  }
}

// ===== Scroll Reveal =====
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('active');
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

// ===== Cart Functions =====
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1
    });
  }

  saveCart();
  updateCartUI();
  showToast(`${product.name} ditambahkan ke keranjang!`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

function updateQty(productId, delta) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart();
  updateCartUI();
}

function saveCart() {
  sessionStorage.setItem('aylaCart', JSON.stringify(cart));
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

function getTotalItems() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartUI() {
  const cartCount = document.getElementById('cartCount');
  const cartItems = document.getElementById('cartItems');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartFooter = document.getElementById('cartFooter');
  const cartTotal = document.getElementById('cartTotal');

  // Update count badge
  const totalItems = getTotalItems();
  cartCount.textContent = totalItems;
  cartCount.style.display = totalItems > 0 ? 'flex' : 'none';

  // Update cart items
  if (cart.length === 0) {
    cartEmpty.style.display = 'block';
    cartFooter.style.display = 'none';
    // Remove all items except empty message
    const itemElements = cartItems.querySelectorAll('.cart-item');
    itemElements.forEach(el => el.remove());
  } else {
    cartEmpty.style.display = 'none';
    cartFooter.style.display = 'block';

    // Rebuild cart items
    const itemElements = cartItems.querySelectorAll('.cart-item');
    itemElements.forEach(el => el.remove());

    cart.forEach(item => {
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">Rp ${formatNumber(item.price)}</div>
          <div class="cart-item-qty">
            <button onclick="updateQty(${item.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="updateQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Hapus">
          <i class="fas fa-trash-alt"></i>
        </button>
      `;
      cartItems.appendChild(div);
    });

    cartTotal.textContent = 'Rp ' + formatNumber(getCartTotal());
  }
}

function toggleCart() {
  const overlay = document.getElementById('cartOverlay');
  const sidebar = document.getElementById('cartSidebar');

  overlay.classList.toggle('active');
  sidebar.classList.toggle('active');
  document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
}

// ===== Checkout =====
function openCheckout() {
  if (cart.length === 0) {
    showToast('Keranjang Anda masih kosong!');
    return;
  }

  // Close cart sidebar
  toggleCart();

  // Open checkout modal
  setTimeout(() => {
    const modal = document.getElementById('checkoutModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Build order summary
    updateCheckoutSummary();
  }, 300);
}

function closeCheckout() {
  const modal = document.getElementById('checkoutModal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

function updateCheckoutSummary() {
  const summary = document.getElementById('checkoutSummary');

  let html = '';
  cart.forEach(item => {
    html += `
      <div class="checkout-summary-row">
        <span>${item.name} x${item.qty}</span>
        <span>Rp ${formatNumber(item.price * item.qty)}</span>
      </div>
    `;
  });

  html += `
    <div class="checkout-summary-row total">
      <span>Total Pembayaran</span>
      <span>Rp ${formatNumber(getCartTotal())}</span>
    </div>
  `;

  summary.innerHTML = html;
}

function selectOption(element, type) {
  // Remove selected from siblings
  const parent = element.parentElement;
  parent.querySelectorAll('.checkout-option').forEach(opt => {
    opt.classList.remove('selected');
  });
  element.classList.add('selected');

  // Check the radio
  const radio = element.querySelector('input[type="radio"]');
  radio.checked = true;

  // Show/hide bank details
  if (type === 'payment') {
    const bankDetails = document.getElementById('bankDetails');
    const gopayDetails = document.getElementById('gopayDetails');

    if (radio.value === 'Transfer Bank') {
      bankDetails.classList.add('visible');
      gopayDetails.classList.remove('visible');
    } else if (radio.value === 'Gopay') {
      bankDetails.classList.remove('visible');
      gopayDetails.classList.add('visible');
    } else {
      bankDetails.classList.remove('visible');
      gopayDetails.classList.remove('visible');
    }
  }
}

function confirmOrder() {
  const name = document.getElementById('checkName').value.trim();
  const phone = document.getElementById('checkPhone').value.trim();
  const address = document.getElementById('checkAddress').value.trim();
  const shipping = document.querySelector('input[name="shipping"]:checked');
  const payment = document.querySelector('input[name="payment"]:checked');

  // Validation
  if (!name) { showToast('Mohon isi nama lengkap!'); return; }
  if (!phone) { showToast('Mohon isi nomor HP!'); return; }
  if (!address) { showToast('Mohon isi alamat lengkap!'); return; }
  if (!shipping) { showToast('Mohon pilih metode pengiriman!'); return; }
  if (!payment) { showToast('Mohon pilih metode pembayaran!'); return; }

  // Build WhatsApp message
  let orderItems = '';
  cart.forEach((item, idx) => {
    orderItems += `${idx + 1}. ${item.name} x${item.qty} = Rp ${formatNumber(item.price * item.qty)}\n`;
  });

  const total = getCartTotal();

  let bankInfo = '';
  if (payment.value === 'Transfer Bank') {
    bankInfo = `\n💳 *Rekening Pembayaran:*\n• BCA: 6750849961\n• Mandiri: 1300026357254\n• SeaBank: 901142340654\n(a.n. Aditya Rizky Ferdian)\n`;
  } else if (payment.value === 'Gopay') {
    bankInfo = `\n📱 *Gopay:* 089514830908\n(a.n. Aditya Rizky Ferdian)\n`;
  }

  const message = `Halo Ayla Store! 👋🛒\n\nSaya ingin melakukan pemesanan:\n\n📦 *Detail Pesanan:*\n${orderItems}\n💰 *Total: Rp ${formatNumber(total)}*\n\n🚚 *Pengiriman:* ${shipping.value}\n💳 *Pembayaran:* ${payment.value}\n${bankInfo}\n👤 *Data Pemesan:*\nNama: ${name}\nHP: ${phone}\nAlamat: ${address}\n\nMohon konfirmasi pesanan saya. Terima kasih! 🙏`;

  const encodedMessage = encodeURIComponent(message);
  const waUrl = `https://wa.me/6289514830908?text=${encodedMessage}`;

  // Open WhatsApp
  window.open(waUrl, '_blank');

  // Clear cart
  cart = [];
  saveCart();
  updateCartUI();
  closeCheckout();

  showToast('Pesanan dikirim via WhatsApp! Terima kasih 🎉');
}

// ===== Customer Service Form =====
function submitCSForm(event) {
  event.preventDefault();

  const name = document.getElementById('csName').value.trim();
  const email = document.getElementById('csEmail').value.trim();
  const type = document.getElementById('csType').value;
  const message = document.getElementById('csMessage').value.trim();

  if (!name || !email || !type || !message) {
    showToast('Mohon lengkapi semua field!');
    return;
  }

  const waMessage = `Halo Ayla Store! 👋\n\n📝 *${type} dari Pelanggan*\n\n👤 Nama: ${name}\n📧 Email: ${email}\n📌 Jenis: ${type}\n\n💬 Pesan:\n${message}\n\nTerima kasih atas perhatiannya! 🙏`;

  const encodedMessage = encodeURIComponent(waMessage);
  const waUrl = `https://wa.me/6289514830908?text=${encodedMessage}`;

  window.open(waUrl, '_blank');

  // Reset form
  document.getElementById('csForm').reset();
  showToast('Pesan terkirim via WhatsApp! Terima kasih 💛');
}

// ===== Utility Functions =====
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');

  toastMessage.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

function copyToClipboard(text, element) {
  navigator.clipboard.writeText(text).then(() => {
    const tooltip = element.querySelector('.copy-tooltip');
    if (tooltip) {
      tooltip.classList.add('show');
      setTimeout(() => tooltip.classList.remove('show'), 2000);
    }
    showToast('Nomor rekening tersalin!');
  }).catch(() => {
    // Fallback
    const temp = document.createElement('textarea');
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
    showToast('Nomor rekening tersalin!');
  });
}

// ===== Close modal on overlay click =====
document.getElementById('checkoutModal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('checkoutModal')) {
    closeCheckout();
  }
});

// ===== Keyboard shortcut: Escape to close =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const checkoutModal = document.getElementById('checkoutModal');
    const cartSidebar = document.getElementById('cartSidebar');

    if (checkoutModal.classList.contains('active')) {
      closeCheckout();
    } else if (cartSidebar.classList.contains('active')) {
      toggleCart();
    }
  }
});

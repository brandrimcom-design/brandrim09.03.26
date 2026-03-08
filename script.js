// ======================= JavaScript =======================

// قائمة الهامبرغر
document.querySelector('.hamburger').addEventListener('click', function() {
  document.querySelector('.nav-links').classList.toggle('active');
});

// إغلاق القائمة عند النقر على رابط
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('active');
  });
});

// ===== عداد التنازلي =====
function updateCountdown() {
  document.querySelectorAll('.countdown').forEach(el => {
    const targetDate = new Date(el.dataset.target).getTime();
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff < 0) {
      el.innerHTML = "انتهى العرض!";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (86400000)) / (3600000));
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    el.innerHTML = `${days} يوم ${hours} ساعة ${minutes} دقيقة ${seconds} ثانية`;
  });
}
setInterval(updateCountdown, 1000);
updateCountdown();

// ===== سلة التسوق =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// عناصر DOM
const cartIcon = document.getElementById('cartIcon');
const cartPanel = document.getElementById('cartPanel');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItemsContainer = document.getElementById('cartItems');
const cartCountSpan = document.getElementById('cartCount');
const checkoutBtn = document.getElementById('checkoutBtn');
const notification = document.getElementById('cart-notification');

// تحديث العداد
function updateCartCount() {
  cartCountSpan.textContent = cart.length;
}

// حفظ السلة
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  renderCartItems();
}

// عرض عناصر السلة
function renderCartItems() {
  if (!cartItemsContainer) return;
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty-cart">السلة فارغة</p>';
    return;
  }

  let html = '';
  cart.forEach((item, index) => {
    html += `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.package}</h4>
          <span class="cart-item-price">${item.price || '100 MAD'}</span>
        </div>
        <button class="remove-item" data-index="${index}">🗑️</button>
      </div>
    `;
  });
  cartItemsContainer.innerHTML = html;

  // أحداث الحذف
  document.querySelectorAll('.remove-item').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const index = this.dataset.index;
      cart.splice(index, 1);
      saveCart();
      showNotification('تم حذف المنتج من السلة');
    });
  });
}

// إظهار الإشعار
function showNotification(message) {
  notification.textContent = message;
  notification.classList.add('show');
  setTimeout(() => notification.classList.remove('show'), 3000);
}

// إضافة إلى السلة
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', function() {
    const packageName = this.dataset.package;
    const price = this.dataset.price || '100 MAD';
    
    cart.push({ 
      package: packageName, 
      price: price,
      date: new Date().toISOString() 
    });
    
    saveCart();
    showNotification(`✅ تمت إضافة ${packageName} إلى السلة`);
  });
});

// فتح السلة
if (cartIcon) {
  cartIcon.addEventListener('click', () => {
    cartPanel.classList.add('open');
    cartOverlay.classList.add('active');
  });
}

// إغلاق السلة
function closeCartPanel() {
  cartPanel.classList.remove('open');
  cartOverlay.classList.remove('active');
}

if (closeCart) {
  closeCart.addEventListener('click', closeCartPanel);
}

if (cartOverlay) {
  cartOverlay.addEventListener('click', closeCartPanel);
}

// إتمام الشراء عبر واتساب
if (checkoutBtn) {
  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      showNotification('السلة فارغة!');
      return;
    }

    let message = 'طلب جديد من موقع Brandrim:%0A';
    cart.forEach((item, i) => {
      message += `${i+1}- ${item.package} - ${item.price}%0A`;
    });
    // استخراج الرقم من السعر (إزالة النص)
    const total = cart.reduce((acc, item) => {
      const priceNum = parseInt(item.price.replace(/\D/g, '')) || 0;
      return acc + priceNum;
    }, 0);
    message += `%0Aالإجمالي: ${total} MAD`;

    const phone = '212698490007';
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  });
}

// التهيئة
updateCartCount();
renderCartItems();

// تجعل النقر على روابط الشريط العلوي يتم بسلاسة (scrolling smooth)
document.querySelectorAll('.top-bar a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
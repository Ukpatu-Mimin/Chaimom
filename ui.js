/* ==========================
   CART
========================== */
function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function setCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const countEl = document.getElementById('cartCount');
  if (!countEl) return;
  countEl.textContent = getCart().length;
}

function addToCartById(id) {
  const products = JSON.parse(localStorage.getItem('products')) || [];
  const product = products.find(p => p.id === id);
  if (!product) return;

  const cart = getCart();
  cart.push(product);
  setCart(cart);

  showToast(`${product.name} added to cart`);
}

/* ==========================
   TOAST
========================== */
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className =
    'bg-[#1F1A24] text-[#F5F1FA] px-5 py-3 rounded-full text-sm shadow-lg animate-fadeInUp';
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 2200);
}

/* ==========================
   DARK MODE (UPGRADED)
========================== */
(function initDarkMode() {
  if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.classList.add('dark');
  }
})();

function toggleDark() {
  const html = document.documentElement;
  html.classList.toggle('dark');
  localStorage.setItem(
    'theme',
    html.classList.contains('dark') ? 'dark' : 'light'
  );
}

/* ==========================
   INIT
========================== */
document.addEventListener('DOMContentLoaded', updateCartCount);


function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

  const counter = document.getElementById('cartCount');
  if (counter) {
    counter.textContent = totalQty;
  }
}
document.addEventListener('DOMContentLoaded', updateCartCount);
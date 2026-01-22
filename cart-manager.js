// CHAIMOM Cart Management System - Upgraded with luxury notifications

class CartManager {
    constructor() {
        this.cart = this.loadCart();
        this.updateAllCounters();
    }

    loadCart() {
        const saved = localStorage.getItem('chaimom_cart');
        return saved ? JSON.parse(saved) : [];
    }

    saveCart() {
        localStorage.setItem('chaimom_cart', JSON.stringify(this.cart));
        this.updateAllCounters();
    }

    addItem(product) {
        const existing = this.cart.find(item => item.id === product.id);
        if (existing) existing.quantity += 1;
        else this.cart.push({ ...product, quantity: 1 });
        this.saveCart();
        this.showNotification(`${product.name} added to cart! ✨`);
    }

    removeItem(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
    }

    updateQuantity(productId, quantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) this.removeItem(productId);
            else item.quantity = quantity;
            this.saveCart();
        }
    }

    getItems() {
        return this.cart;
    }

    getTotalItems() {
        return this.cart.reduce((total, item) => total + item.quantity, 0);
    }

    getSubtotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getDeliveryFee() {
        return this.getSubtotal() >= 50000 ? 0 : 3500;
    }

    getTotal() {
        return this.getSubtotal() + this.getDeliveryFee();
    }

    clearCart() {
        this.cart = [];
        this.saveCart();
    }

    updateAllCounters() {
        const counters = document.querySelectorAll('.cart-counter');
        const count = this.getTotalItems();
        counters.forEach(counter => {
            counter.textContent = count;
            counter.classList.toggle('hidden', count === 0);
        });
    }

    showNotification(message) {
        const existing = document.querySelector('.cart-notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = 'cart-notification fixed bottom-20 right-6 bg-gold text-white px-8 py-4 rounded-full shadow-2xl z-50 animate-pulseGlow';
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => notification.remove(), 3000);
    }

    generateWhatsAppMessage() {
        let message = 'Hi Chaimom, I\'d like to place an order:\n\n';
        this.cart.forEach(item => message += `${item.name} x${item.quantity} - ₦${(item.price * item.quantity).toLocaleString()}\n`);
        const subtotal = this.getSubtotal();
        const delivery = this.getDeliveryFee();
        const total = this.getTotal();
        message += `\nSubtotal: ₦${subtotal.toLocaleString()}\nDelivery: ${delivery === 0 ? 'FREE' : '₦' + delivery.toLocaleString()}\nTotal: ₦${total.toLocaleString()}\n\nPlease confirm my order.`;
        return encodeURIComponent(message);
    }
}

window.cartManager = new CartManager();

document.addEventListener('DOMContentLoaded', () => window.cartManager.updateAllCounters());
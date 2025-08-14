// CATEGORY FILTERING
const categoryInputs = document.querySelectorAll('.category-filters input[type="radio"]');
const restaurantCards = document.querySelectorAll('.restaurant-card');

categoryInputs.forEach(input => {
  input.addEventListener('change', () => {
    const selected = document.querySelector('.category-filters input[type="radio"]:checked').id;
    let filter = selected.replace('filter-', '');
    restaurantCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// SEARCH FUNCTIONALITY
const searchInput = document.querySelector('.search-location input[type="search"]');
if (searchInput) {
  searchInput.addEventListener('input', function() {
    const search = this.value.toLowerCase();
    restaurantCards.forEach(card => {
      const name = card.querySelector('h3').textContent.toLowerCase();
      if (name.includes(search)) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

// ===== COMPREHENSIVE CART SYSTEM =====
class CartSystem {
  constructor() {
    this.cartKey = 'foodsoon_cart';
    this.init();
  }

  // Initialize cart system
  init() {
    this.setupCartBadges();
    this.setupCartDropdown();
    this.setupMenuItems();
    this.updateAllBadges();
  }

  // Get cart from localStorage
  getCart() {
    return JSON.parse(localStorage.getItem(this.cartKey) || '[]');
  }

  // Save cart to localStorage
  setCart(cart) {
    localStorage.setItem(this.cartKey, JSON.stringify(cart));
  }

  // Add item to cart
  addToCart(id, name, price, qty = 1) {
    let cart = this.getCart();
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
      existingItem.qty += qty;
    } else {
      cart.push({ id, name, price, qty });
    }
    
    this.setCart(cart);
    this.updateAllBadges();
    this.renderCartDropdown();
    return cart;
  }

  // Remove item from cart
  removeFromCart(id) {
    let cart = this.getCart();
    cart = cart.filter(item => item.id !== id);
    this.setCart(cart);
    this.updateAllBadges();
    this.renderCartDropdown();
    return cart;
  }

  // Update item quantity
  updateQuantity(id, qty) {
    let cart = this.getCart();
    const item = cart.find(item => item.id === id);
    
    if (item) {
      if (qty <= 0) {
        cart = cart.filter(item => item.id !== id);
      } else {
        item.qty = qty;
      }
    }
    
    this.setCart(cart);
    this.updateAllBadges();
    this.renderCartDropdown();
    return cart;
  }

  // Get cart total
  getCartTotal() {
    const cart = this.getCart();
    return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  }

  // Get cart count
  getCartCount() {
    const cart = this.getCart();
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  // Update all cart badges
  updateAllBadges() {
    const total = this.getCartTotal();
    const count = this.getCartCount();
    
    // Update basket badge (total price)
    const basketBadge = document.getElementById('basket-badge');
    if (basketBadge) {
      basketBadge.textContent = total > 0 ? '₹' + total : '';
    }
    
    // Update cart badge (item count)
    const cartBadge = document.getElementById('cart-badge');
    if (cartBadge) {
      cartBadge.textContent = count > 0 ? count : '';
    }
    
    // Update cart value box (for menu pages)
    const cartValue = document.getElementById('cart-value');
    if (cartValue) {
      cartValue.textContent = total;
    }
  }

  // Setup cart dropdown functionality
  setupCartDropdown() {
    const basketIcon = document.getElementById('basket-icon');
    const dropdown = document.getElementById('cart-dropdown');
    
    if (basketIcon && dropdown) {
      basketIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
        this.renderCartDropdown();
      });

      // Close dropdown when clicking outside
      document.body.addEventListener('click', () => {
        if (dropdown) {
          dropdown.style.display = 'none';
        }
      });

      // Prevent dropdown from closing when clicking inside it
      dropdown.addEventListener('click', (e) => {
        e.stopPropagation();
      });

      // Handle remove item clicks
      dropdown.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-cart-item')) {
          const idx = parseInt(e.target.getAttribute('data-idx'), 10);
          let cart = this.getCart();
          cart.splice(idx, 1);
          this.setCart(cart);
          this.updateAllBadges();
          this.renderCartDropdown();
        }
      });
    }
  }

  // Render cart dropdown content
  renderCartDropdown() {
    const dropdown = document.getElementById('cart-dropdown');
    if (!dropdown) return;

    const cart = this.getCart();
    
    if (cart.length === 0) {
      dropdown.innerHTML = '<div class="empty-cart-msg">Your cart is empty.</div>';
      return;
    }

    let html = '';
    cart.forEach((item, idx) => {
      html += `
        <div class="cart-item-row">
          <span class="cart-item-name">${item.name}</span>
          <span class="cart-item-price">₹${item.price} x ${item.qty}</span>
          <button class="remove-cart-item" data-idx="${idx}">&times;</button>
        </div>
      `;
    });

    const total = this.getCartTotal();
    html += `<div class="cart-total-row">Total: ₹${total}</div>`;
    
    dropdown.innerHTML = html;
  }

  // Setup menu items with cart functionality
  setupMenuItems() {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
      const addBtn = item.querySelector('.add-cart-btn');
      const qtyBox = item.querySelector('.qty-box');
      const qtyValue = item.querySelector('.qty-value');
      const qtyBtns = item.querySelectorAll('.qty-btn');
      
      if (addBtn) {
        // Initialize quantity controls
        let currentQty = 1;
        
        // Add to cart button click
        addBtn.addEventListener('click', () => {
          const id = item.dataset.id;
          const name = item.querySelector('h4').textContent;
          const price = parseInt(item.dataset.price, 10);
          
          this.addToCart(id, name, price, currentQty);
          
          // Show quantity controls
          addBtn.style.display = 'none';
          if (qtyBox) {
            qtyBox.style.display = 'flex';
            qtyValue.textContent = currentQty;
          }
        });

        // Quantity button clicks
        qtyBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            const action = btn.dataset.action;
            const id = item.dataset.id;
            
            if (action === 'increase') {
              currentQty++;
            } else if (action === 'decrease' && currentQty > 1) {
              currentQty--;
            }
            
            if (qtyValue) {
              qtyValue.textContent = currentQty;
            }
            
            // Update cart with new quantity
            this.updateQuantity(id, currentQty);
          });
        });
      }
    });
  }

  // Setup cart badges
  setupCartBadges() {
    // This will be called on page load to initialize badges
    this.updateAllBadges();
  }

  // Clear entire cart
  clearCart() {
    this.setCart([]);
    this.updateAllBadges();
    this.renderCartDropdown();
  }
}

// Initialize cart system when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Initialize the cart system
  window.cartSystem = new CartSystem();
  
  // Legacy support for existing cart functionality
  window.getCart = () => window.cartSystem.getCart();
  window.setCart = (cart) => window.cartSystem.setCart(cart);
  window.updateBasketBadge = () => window.cartSystem.updateAllBadges();
  window.updateCartBadge = () => window.cartSystem.updateAllBadges();
  
  // Handle restaurant card menu toggles
  const menuButtons = document.querySelectorAll('.toggle-menu-btn');
  menuButtons.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      var card = btn.closest('.restaurant-card');
      var isOpen = card.classList.contains('show-menu');
      
      // Close all open menus first
      document.querySelectorAll('.restaurant-card.show-menu').forEach(function(openCard) {
        openCard.classList.remove('show-menu');
        var openBtn = openCard.querySelector('.toggle-menu-btn');
        if (openBtn) openBtn.textContent = 'View menu';
      });
      
      if (!isOpen) {
        card.classList.add('show-menu');
        btn.textContent = 'Close menu';
      } else {
        card.classList.remove('show-menu');
        btn.textContent = 'View menu';
      }
    });
  });
});

// Export cart system for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CartSystem;
} 
const products = [
    {
        id: 1,
        title: "Sony WH-1000XM5",
        price: 349.99,
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80",
        description: "Industry-leading noise canceling with two processors and eight microphones. Magnificent sound, tailored to you."
    },
    {
        id: 2,
        title: "Apple Watch Ultra",
        price: 799.00,
        image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=600&q=80",
        description: "The most rugged and capable Apple Watch ever. Designed for exploration, adventure, and endurance."
    },
    {
        id: 3,
        title: "Keychron Q1 Pro",
        price: 199.00,
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80",
        description: "A fully customizable 75% layout mechanical keyboard with QMK/VIA support, designed for all-day typing comfort."
    },
    {
        id: 4,
        title: "Litra Glow Light",
        price: 59.99,
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
        description: "Premium LED streaming light with TrueSoft technology for natural, flattering illumination."
    },
    {
        id: 5,
        title: "Logitech MX Master 3S",
        price: 99.99,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80",
        description: "An iconic mouse remastered for ultimate tactility, performance, and flow. Features quiet clicks and an 8K DPI tracking sensor."
    },
    {
        id: 6,
        title: "Bose SoundLink Flex",
        price: 149.00,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80",
        description: "A waterproof, dustproof, and drop-proof Bluetooth speaker that delivers astonishingly clear sound anywhere."
    }
];

let cart = [];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartBtn = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCartBtn = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');

// Modal Elements
const modal = document.getElementById('product-modal');
const closeModalBtn = document.getElementById('close-product-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalPrice = document.getElementById('modal-price');
const modalDesc = document.getElementById('modal-desc');
const modalAddToCart = document.getElementById('modal-add-to-cart');

let currentProduct = null;

// Render Products
function renderProducts() {
    productGrid.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img-container">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <h3 class="product-title">${product.title}</h3>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <button class="btn secondary-btn add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
        `;
        
        // Open modal on card click (excluding the button)
        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('add-to-cart-btn')) {
                openModal(product);
            }
        });

        const addBtn = card.querySelector('.add-to-cart-btn');
        addBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(product.id);
            
            // Add slight animation to button
            addBtn.innerHTML = 'Added!';
            addBtn.style.background = 'var(--primary)';
            addBtn.style.color = 'white';
            setTimeout(() => {
                addBtn.innerHTML = 'Add to Cart';
                addBtn.style.background = 'transparent';
                addBtn.style.color = 'var(--primary)';
            }, 1000);
        });

        productGrid.appendChild(card);
    });
}

// Modal Logic
function openModal(product) {
    currentProduct = product;
    modalImg.src = product.image;
    modalTitle.textContent = product.title;
    modalPrice.textContent = `$${product.price.toFixed(2)}`;
    modalDesc.textContent = product.description;
    
    modal.classList.add('active');
    overlay.classList.add('active');
}

function closeModal() {
    modal.classList.remove('active');
    overlay.classList.remove('active');
}

modalAddToCart.addEventListener('click', () => {
    if (currentProduct) {
        addToCart(currentProduct.id);
        closeModal();
        openCart();
    }
});

closeModalBtn.addEventListener('click', closeModal);

// Cart Logic
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();
}

// Ensure globally accessible functions for inline onclick handlers
window.updateQuantity = function(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
};

window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
};

function updateCartUI() {
    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Animate badge
    cartCount.style.transform = 'scale(1.3)';
    setTimeout(() => cartCount.style.transform = 'scale(1)', 200);

    // Render items
    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        const cartItemEl = document.createElement('div');
        cartItemEl.className = 'cart-item';
        cartItemEl.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <i class="fa-solid fa-trash remove-btn" onclick="removeFromCart(${item.id})"></i>
        `;
        cartItemsContainer.appendChild(cartItemEl);
    });

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color:var(--text-muted); margin-top:20px;">Your cart is empty.</p>';
    }

    cartTotalPrice.textContent = `$${total.toFixed(2)}`;
}

// Sidebar Logic
function openCart() {
    cartSidebar.classList.add('active');
    overlay.classList.add('active');
}

function closeCart() {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
}

cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
overlay.addEventListener('click', () => {
    closeCart();
    closeModal();
});

// Checkout
document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    alert('Thank you for your purchase! Processing checkout for $' + cartTotalPrice.textContent.substring(1));
    cart = [];
    updateCartUI();
    closeCart();
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.style.padding = '10px 50px';
        header.style.background = 'rgba(15, 23, 42, 0.95)';
    } else {
        header.style.padding = '20px 50px';
        header.style.background = 'rgba(15, 23, 42, 0.8)';
    }
});

// Initialize
renderProducts();
updateCartUI();

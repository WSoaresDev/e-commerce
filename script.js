// 1. Banco de Dados Simulado
const products = [
    { id: 1, name: "Mouse Gamer RGB", price: 159.90, category: "perifericos", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300" },
    { id: 2, name: "Teclado Mecânico", price: 349.00, category: "perifericos", image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=300" },
    { id: 3, name: "Headset 7.1 Surround", price: 289.50, category: "audio", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300" },
    { id: 4, name: "Placa de Vídeo RTX", price: 2499.00, category: "hardware", image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300" },
    { id: 5, name: "Monitor 144Hz 24'", price: 1200.00, category: "hardware", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300" }
];

// 2. Estado da Aplicação
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// 3. Seletores
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeModal = document.querySelector('.close-modal');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalElement = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');

// 4. Funções Principais

// Renderizar Produtos
function displayProducts(productsToRender) {
    productsGrid.innerHTML = productsToRender.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <span class="price">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
            <button class="add-btn" onclick="addToCart(${product.id})">Adicionar ao Carrinho</button>
        </div>
    `).join('');
}

// Carrinho de Compras
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) removeFromCart(productId);
        else updateCart();
    }
}

function updateCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    
    // Atualiza ícone
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCount.innerText = totalItems;
}

function renderCart() {
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>R$ ${item.price.toFixed(2)}</p>
            </div>
            <div class="cart-item-actions">
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
                <i class="fas fa-trash" onclick="removeFromCart(${item.id})"></i>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    cartTotalElement.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// Filtros e Busca
document.getElementById('searchInput').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(term));
    displayProducts(filtered);
});

document.getElementById('categoryFilter').addEventListener('change', (e) => {
    const category = e.target.value;
    const filtered = category === 'all' ? products : products.filter(p => p.category === category);
    displayProducts(filtered);
});

// Eventos de Modal
cartBtn.onclick = () => cartModal.style.display = 'block';
closeModal.onclick = () => cartModal.style.display = 'none';
window.onclick = (e) => { if (e.target == cartModal) cartModal.style.display = 'none'; };

// Inicialização
displayProducts(products);
updateCart();
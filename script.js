
// Product List
const products = [
    {
        id: 1,
        name: "Air Buds",
        price: 1499,
        image: "airbuds.jpg"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        id: 3,
        name: "key stand",
        price: 199,
        image: "keystand.jpg"
    },
    {
        id: 4,
        name: "power Bank",
        price: 999,
        image: "powerbank.jpg"
    }
];

// Shopping Cart
let cart = [];

// Display Products
function displayProducts(productList) {

    const container = document.getElementById("product-container");

    container.innerHTML = "";

    if (productList.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
    }

    productList.forEach(product => {

        container.innerHTML += `
            <div class="product">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p>Price: ₹${product.price}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;
    });
}

// Add Product to Cart
function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

}

// Update Shopping Cart
function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const totalPrice = document.getElementById("total-price");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <span>
                    ${item.name} × ${item.quantity}
                    - ₹${item.price * item.quantity}
                </span>

                <button class="remove-btn"
                    onclick="removeFromCart(${item.id})">
                    Remove
                </button>

            </div>
        `;
    });

    cartCount.innerText = count;

    totalPrice.innerText = total;

}

// Remove Product from Cart
function removeFromCart(id) {

    const item = cart.find(product => product.id === id);

    if (item.quantity > 1) {
        item.quantity--;
    } else {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();

}

// Search Products
document.getElementById("search").addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchValue)
    );

    displayProducts(filteredProducts);

});

// Initial Display
displayProducts(products);

updateCart();

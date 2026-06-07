const productsList = [
    { id: 1, productName: "Эфиопское наследие", productPrice: 1500, countryCode: "ethiopia", countryName: "Эфиопия", imageUrl: "эфиопия кофе.jpg" },
    { id: 2, productName: "Колумбийская классика", productPrice: 1300, countryCode: "colombia", countryName: "Колумбия", imageUrl: "колумбия.jpg" },
    { id: 3, productName: "Индонезийский спешалти", productPrice: 1800, countryCode: "indonesia", countryName: "Индонезия", imageUrl: "индон.jpg" }
];

let shoppingCart = [];

const savedCart = localStorage.getItem("cart");

if (savedCart) {
    shoppingCart = JSON.parse(savedCart);
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(shoppingCart));
}

function displayProducts(productsArray) {
    let htmlCode = '';
    for (let index = 0; index < productsArray.length; index++) {
        let currentProduct = productsArray[index];
        htmlCode += `
            <div class="product-item" data-id="${currentProduct.id}" data-price="${currentProduct.productPrice}" data-country="${currentProduct.countryCode}">
                <img src="${currentProduct.imageUrl}" width="150" height="150">
                <h3>${currentProduct.productName}</h3>
                <p>${currentProduct.productPrice} ₽</p>
                <p>${currentProduct.countryName}</p>
                <a href="${currentProduct.countryCode}.html">Подробнее</a>
                <button onclick="addToCart(${currentProduct.id})">В корзину</button>
            </div>
        `;
    }
    document.getElementById('productsContainer').innerHTML = htmlCode;
}

function addToCart(productId) {
    for (let index = 0; index < productsList.length; index++) {
        if (productsList[index].id === productId) {
            shoppingCart.push(productsList[index]);
            break;
        }
    }

    saveCart();
    displayCart();
}

function displayCart() {
    let cartContainer = document.getElementById('cartItems');
    if (shoppingCart.length === 0) {
        cartContainer.innerHTML = '<p>Корзина пуста</p>';
    } else {
        let htmlCode = '';
        for (let index = 0; index < shoppingCart.length; index++) {
            let cartItem = shoppingCart[index];
            htmlCode += `
                <div>
                    ${cartItem.productName} - ${cartItem.productPrice} ₽
                    <button onclick="removeFromCart(${index})">Удалить</button>
                </div>
            `;
        }
        cartContainer.innerHTML = htmlCode;
    }
    
    let totalSum = 0;
    for (let index = 0; index < shoppingCart.length; index++) {
        totalSum = totalSum + shoppingCart[index].productPrice;
    }
    document.getElementById('cartTotal').innerHTML = 'Итого: ' + totalSum + ' ₽';
}

function removeFromCart(itemIndex) {
    shoppingCart.splice(itemIndex, 1);

    saveCart();
    displayCart();
}

function clearShoppingCart() {
    shoppingCart = [];

    saveCart();
    displayCart();
}

function filterByCountry() {
    let selectedCountry = document.getElementById('countryFilter').value;
    if (selectedCountry === 'all') {
        displayProducts(productsList);
    } else {
        let filteredProducts = [];
        for (let index = 0; index < productsList.length; index++) {
            if (productsList[index].countryCode === selectedCountry) {
                filteredProducts.push(productsList[index]);
            }
        }
        displayProducts(filteredProducts);
    }
}

function processPayment() {
    if (shoppingCart.length === 0) {
        alert('Корзина пуста');
    } else {
        alert('Спасибо за покупку');
        shoppingCart = [];

        saveCart();
        displayCart();
    }
}

displayProducts(productsList);
displayCart();

document.getElementById('countryFilter').onchange = filterByCountry;
document.getElementById('clearCartBtn').onclick = clearShoppingCart;
document.getElementById('payBtn').onclick = processPayment;
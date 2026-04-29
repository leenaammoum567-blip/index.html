// سلة التسوق
let cart = [];
function addToCart(name,price)
{
    console.log("clicked");
    let product  =
    {
        name:name,
        price:price
    };
    cart.push(product);
    alert(name+"تم اضافة المنتج الى السلة بنجاح");
    console.log(cart);
}

// فتح/إغلاق السلة
function toggleCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}

// تحديث عدد العناصر في السلة
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    cartCount.textContent = cart.length;
}


// تحديث عرض السلة
function updateCartDisplay() {
    const cartItems = document.querySelector('.cart-items');
    const totalPrice = document.querySelector('.total-price span:last-child');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align:center; margin-top:20px;">السلة فارغة حالياً</p>';
        totalPrice.textContent = '0.00 JOD';
        return;
    }
    
    let cartHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        cartHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>${item.price} JOD</p>
                </div>
                <button onclick="removeFromCart(${index})" class="remove-btn">×</button>
            </div>
        `;
        total += item.price;
    });
    
    cartItems.innerHTML = cartHTML;
    totalPrice.textContent = total.toFixed(2) + ' JOD';
}

// حذف من السلة
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    updateCartDisplay();
}

// سليدر الصور
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.slider-dots span');

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function changeSlide(direction) {
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    showSlide(currentSlide);
}

// نقاط السليدر
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

// تشغيل تلقائي للسليدر
setInterval(() => {
    changeSlide(1);
}, 5000);

// إغلاق السلة عند الضغط على الخلفية
document.getElementById('cart-overlay').addEventListener('click', toggleCart);

// مثال لإضافة منتجات (يمكنك إضافتها في صفحات المنتجات)
function exampleAddToCart() {
    const exampleProduct = {
        name: 'تطريز فلسطيني تقليدي',
        price: 25.00,
        image: 'image/منوعات/n.jpg'
    };
    addToCart(exampleProduct);
}

// ========================================
// LACOSTE PREMIUM STORE - JAVASCRIPT
// ========================================

// PRODUCT DATABASE

const products = [
  {
    id: 1,
    name: "L.12.12 Classic Polo",
    category: "polo",
    price: 115,
    image: "https://images.unsplash.com/photo-1625910513413-5fc8a2d8e2e1?auto=format&fit=crop&w=700&q=85",
    tag: "BESTSELLER",
    description: "Classic fit cotton polo",
    official: "https://www.lacoste.com/us/lacoste/men/clothing/polos/L1212-51.html"
  },
  {
    id: 2,
    name: "Green Signature Polo",
    category: "polo",
    price: 100,
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&w=700&q=85",
    tag: "NEW",
    description: "Premium cotton collection",
    official: "https://www.lacoste.com/us/lacoste/men/clothing/polos/"
  },
  {
    id: 3,
    name: "Classic White Polo",
    category: "polo",
    price: 110,
    image: "https://images.unsplash.com/photo-1627225924765-552d49cf47ad?auto=format&fit=crop&w=700&q=85",
    tag: "POPULAR",
    description: "Elegant everyday style",
    official: "https://www.lacoste.com/us/lacoste/men/clothing/polos/"
  },
  {
    id: 4,
    name: "Sport Sneakers",
    category: "shoes",
    price: 135,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85",
    tag: "SPORT",
    description: "Sport inspired footwear",
    official: "https://www.lacoste.com/"
  },
  {
    id: 5,
    name: "Urban White Sneakers",
    category: "shoes",
    price: 145,
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=700&q=85",
    tag: "NEW",
    description: "Modern everyday sneakers",
    official: "https://www.lacoste.com/"
  },
  {
    id: 6,
    name: "Classic Shoulder Bag",
    category: "accessories",
    price: 95,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85",
    tag: "TRENDING",
    description: "Minimal everyday bag",
    official: "https://www.lacoste.com/"
  },
  {
    id: 7,
    name: "Premium Backpack",
    category: "accessories",
    price: 125,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85",
    tag: "POPULAR",
    description: "Everyday premium backpack",
    official: "https://www.lacoste.com/"
  },
  {
    id: 8,
    name: "Classic Accessories",
    category: "accessories",
    price: 75,
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=700&q=85",
    tag: "COLLECTION",
    description: "Essential fashion accessory",
    official: "https://www.lacoste.com/"
  }
];

// ========================================
// ELEMENTS
// ========================================

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");

let cart = [];
let activeFilter = "all";
let searchText = "";

// ========================================
// TOAST MESSAGE
// ========================================

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// ========================================
// PRODUCT RENDER
// ========================================

function renderProducts() {
  let filtered = products.filter(product => {
    const matchesCategory =
      activeFilter === "all" ||
      product.category === activeFilter;

    const matchesSearch =
      product.name.toLowerCase().includes(searchText.toLowerCase()) ||
      product.description.toLowerCase().includes(searchText.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = `
      <div class="no-products">
        <h3>Mahsulot topilmadi</h3>
        <p>Boshqa nom bilan qidirib ko‘ring.</p>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">

      <div class="product-image">

        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

        <span class="product-tag">${product.tag}</span>

        <button
          class="add-cart"
          onclick="addToCart(${product.id})"
          aria-label="Savatchaga qo‘shish"
        >+</button>

      </div>

      <div class="product-info">

        <small>${product.category}</small>

        <h3>${product.name}</h3>

        <p class="product-price">
          $${product.price.toFixed(2)}
        </p>

        <a
          href="${product.official}"
          target="_blank"
          rel="noopener noreferrer"
          class="text-link"
        >
          Rasmiy mahsulot sahifasi ↗
        </a>

      </div>

    </article>
  `).join("");
}

renderProducts();

// ========================================
// FILTER BUTTONS
// ========================================

document.querySelectorAll(".filter-btn").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    activeFilter = button.dataset.filter;

    renderProducts();

  });

});

// ========================================
// SEARCH
// ========================================

document.getElementById("searchInput").addEventListener(
  "input",
  event => {
    searchText = event.target.value;
    renderProducts();
  }
);

// ========================================
// CART SYSTEM
// ========================================

function addToCart(id) {

  const product = products.find(item => item.id === id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  updateCart();

  showToast("Mahsulot savatchaga qo‘shildi!");

}

function changeQuantity(id, amount) {

  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  updateCart();

}

function removeFromCart(id) {

  cart = cart.filter(item => item.id !== id);

  updateCart();

  showToast("Mahsulot o‘chirildi");

}

function updateCart() {

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  cartCount.textContent = totalQuantity;

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  cartTotal.textContent = "$" + total.toFixed(2);

  if (cart.length === 0) {

    cartItems.innerHTML = `
      <div class="empty-cart">
        <h3>Savatcha hozircha bo‘sh</h3>
        <p>Mahsulotlarni tanlab, savatchaga qo‘shing.</p>
      </div>
    `;

    return;
  }

  cartItems.innerHTML = cart.map(item => `

    <div class="cart-item">

      <img src="${item.image}" alt="${item.name}">

      <div class="cart-item-info">

        <h4>${item.name}</h4>

        <p>$${(item.price * item.quantity).toFixed(2)}</p>

        <div class="cart-quantity">

          <button onclick="changeQuantity(${item.id}, -1)">−</button>

          <span>${item.quantity}</span>

          <button onclick="changeQuantity(${item.id}, 1)">+</button>

        </div>

      </div>

      <button
        class="remove-item"
        onclick="removeFromCart(${item.id})"
        aria-label="O‘chirish"
      >×</button>

    </div>

  `).join("");

}

// ========================================
// MODAL SYSTEM
// ========================================

function openModal(id) {
  document.getElementById(id).classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  document.getElementById(id).classList.remove("show");

  if (!document.querySelector(".modal.show")) {
    document.body.style.overflow = "";
  }
}

document.querySelectorAll("[data-close]").forEach(button => {

  button.addEventListener("click", () => {
    closeModal(button.dataset.close);
  });

});

document.querySelectorAll(".modal").forEach(modal => {

  modal.addEventListener("click", event => {

    if (event.target === modal) {
      closeModal(modal.id);
    }

  });

});

document.getElementById("accountOpen").addEventListener(
  "click",
  () => openModal("accountModal")
);

document.getElementById("cartOpen").addEventListener(
  "click",
  () => {
    updateCart();
    openModal("cartModal");
  }
);

document.getElementById("checkoutOpen").addEventListener(
  "click",
  () => {

    if (cart.length === 0) {
      showToast("Avval savatchaga mahsulot qo‘shing!");
      return;
    }

    closeModal("cartModal");
    openModal("checkoutModal");

  }
);

// ========================================
// REGISTRATION
// ========================================

document.getElementById("registerForm").addEventListener(
  "submit",
  event => {

    event.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;

    if (!name || !email || password.length < 6) {
      showToast("Ma'lumotlarni to‘g‘ri kiriting!");
      return;
    }

    // Demo registration: do not store passwords.
    document.getElementById("registerMessage").textContent =
      `Xush kelibsiz, ${name}! Demo ro‘yxatdan o‘tish yakunlandi.`;

    document.getElementById("registerForm").reset();

    showToast("Ro‘yxatdan o‘tish muvaffaqiyatli!");

  }
);

// ========================================
// CHECKOUT / ORDER
// ========================================

document.getElementById("checkoutForm").addEventListener(
  "submit",
  event => {

    event.preventDefault();

    if (cart.length === 0) {
      showToast("Savatchangiz bo‘sh!");
      return;
    }

    const name = document.getElementById("orderName").value.trim();
    const phone = document.getElementById("orderPhone").value.trim();
    const address = document.getElementById("orderAddress").value.trim();
    const payment = document.getElementById("paymentMethod").value;

    if (!name || !phone || !address) {
      showToast("Barcha maydonlarni to‘ldiring!");
      return;
    }

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const order = {
      customer: name,
      phone: phone,
      address: address,
      payment: payment,
      items: cart.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price
      })),
      total: total,
      createdAt: new Date().toISOString()
    };

    console.log("DEMO ORDER:", order);

    document.getElementById("orderMessage").textContent =
      "Buyurtmangiz demo rejimida qabul qilindi. Haqiqiy buyurtma yuborilmadi.";

    cart = [];
    updateCart();

    document.getElementById("checkoutForm").reset();

    showToast("Demo buyurtma yakunlandi!");

    setTimeout(() => {
      closeModal("checkoutModal");
    }, 2500);

  }
);

// ========================================
// DARK / LIGHT MODE
// ========================================

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("lacosteTheme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  themeToggle.textContent = isDark ? "☀" : "☾";

  localStorage.setItem(
    "lacosteTheme",
    isDark ? "dark" : "light"
  );

});

// ========================================
// CAROUSEL
// ========================================

const slides = document.querySelectorAll(".hero-slide");
const dotsContainer = document.getElementById("sliderDots");

let currentSlide = 0;
let sliderTimer;

slides.forEach((slide, index) => {

  const dot = document.createElement("button");

  dot.className = "dot";

  dot.setAttribute("aria-label", `Slide ${index + 1}`);

  dot.addEventListener("click", () => {
    showSlide(index);
    restartSlider();
  });

  dotsContainer.appendChild(dot);

});

const dots = dotsContainer.querySelectorAll(".dot");

function showSlide(index) {

  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");

  currentSlide = (index + slides.length) % slides.length;

  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");

}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

function restartSlider() {

  clearInterval(sliderTimer);

  sliderTimer = setInterval(nextSlide, 5000);

}

document.getElementById("nextSlide").addEventListener(
  "click",
  () => {
    nextSlide();
    restartSlider();
  }
);

document.getElementById("prevSlide").addEventListener(
  "click",
  () => {
    prevSlide();
    restartSlider();
  }
);

showSlide(0);
restartSlider();

// ========================================
// MOBILE MENU
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {

  navbar.classList.toggle("open");

  menuToggle.textContent =
    navbar.classList.contains("open") ? "✕" : "☰";

});

navbar.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    navbar.classList.remove("open");
    menuToggle.textContent = "☰";

  });

});

// ========================================
// NEWSLETTER
// ========================================

document.getElementById("newsletterForm").addEventListener(
  "submit",
  event => {

    event.preventDefault();

    showToast("Demo obuna muvaffaqiyatli!");

    event.target.reset();

  }
);

// ========================================
// KEYBOARD ESCAPE
// ========================================

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    document.querySelectorAll(".modal.show").forEach(modal => {
      closeModal(modal.id);
    });

  }

});

// INITIALIZE
updateCart();

console.log("LACOSTE PREMIUM STORE READY");

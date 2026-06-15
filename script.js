const products = [
  {
    id: "chicken-strips",
    name: "原切鸡胸肉条",
    category: "chicken",
    categoryLabel: "鸡肉",
    price: 39,
    sales: 1286,
    size: "80g / 袋",
    pets: "犬猫通用，建议 3 月龄以上",
    tagline: "低温慢烘保留肉香，适合撕成小条做训练奖励。",
    ingredients: "鸡胸肉、少量南瓜粉",
    image: "assets/chicken-strips.jpg",
    tags: ["高蛋白", "可撕条", "低脂"],
  },
  {
    id: "freeze-dried-chicken",
    name: "冻干鸡肉方粒",
    category: "freeze",
    categoryLabel: "冻干",
    price: 49,
    sales: 932,
    size: "60g / 罐",
    pets: "犬猫通用，挑嘴期加餐",
    tagline: "轻盈酥脆，复水后可拌粮，适合敏感口味的小伙伴。",
    ingredients: "鸡肉、鸡肝",
    image: "assets/freeze-dried-chicken.jpg",
    tags: ["冻干", "拌粮", "酥脆"],
  },
  {
    id: "salmon-bites",
    name: "三文鱼训练小粒",
    category: "training",
    categoryLabel: "训练奖励",
    price: 42,
    sales: 1180,
    size: "70g / 袋",
    pets: "犬用为主，小型犬友好",
    tagline: "小颗粒不脏手，外出训练、召回奖励和嗅闻游戏都顺手。",
    ingredients: "三文鱼、燕麦、亚麻籽",
    image: "assets/salmon-bites.jpg",
    tags: ["小颗粒", "欧米伽", "便携"],
  },
  {
    id: "dental-sticks",
    name: "草本洁齿咀嚼棒",
    category: "dental",
    categoryLabel: "洁齿",
    price: 36,
    sales: 856,
    size: "8 支 / 袋",
    pets: "犬用，适合 5kg 以上",
    tagline: "韧性咀嚼口感，搭配薄荷与欧芹粉，饭后更清爽。",
    ingredients: "鸡肉、豌豆粉、薄荷粉、欧芹粉",
    image: "assets/dental-sticks.jpg",
    tags: ["咀嚼", "草本", "饭后"],
  },
  {
    id: "duck-coins",
    name: "鸭肉圆片",
    category: "chicken",
    categoryLabel: "禽肉",
    price: 45,
    sales: 764,
    size: "75g / 袋",
    pets: "犬猫通用，适合换口味",
    tagline: "鸭肉风味更温和，圆片易分掰，适合日常陪伴奖励。",
    ingredients: "鸭胸肉、红薯粉",
    image: "assets/duck-coins.jpg",
    tags: ["温和", "易分掰", "日常"],
  },
  {
    id: "goat-milk-biscuits",
    name: "羊奶酪酥心饼",
    category: "training",
    categoryLabel: "训练奖励",
    price: 32,
    sales: 1424,
    size: "90g / 盒",
    pets: "犬用，适合奖励和互动",
    tagline: "奶香轻盈，酥而不硬，适合做居家互动的小奖励。",
    ingredients: "羊奶粉、鸡蛋、燕麦、山药粉",
    image: "assets/goat-milk-biscuits.jpg",
    tags: ["奶香", "酥脆", "互动"],
  },
];

const state = {
  filter: "all",
  cart: new Map(),
  activeProductId: null,
};

const grid = document.querySelector("[data-product-grid]");
const hotGrid = document.querySelector("[data-hot-grid]");
const filterButtons = document.querySelectorAll("[data-filter]");
const cartDrawer = document.querySelector("[data-cart-drawer]");
const cartItems = document.querySelector("[data-cart-items]");
const cartEmpty = document.querySelector("[data-cart-empty]");
const cartCount = document.querySelector("[data-cart-count]");
const cartTotal = document.querySelector("[data-cart-total]");
const checkoutButton = document.querySelector("[data-checkout]");
const productModal = document.querySelector("[data-product-modal]");
const toast = document.querySelector("[data-toast]");

const modalFields = {
  image: document.querySelector("[data-modal-image]"),
  category: document.querySelector("[data-modal-category]"),
  name: document.querySelector("[data-modal-name]"),
  tagline: document.querySelector("[data-modal-tagline]"),
  size: document.querySelector("[data-modal-size]"),
  pets: document.querySelector("[data-modal-pets]"),
  ingredients: document.querySelector("[data-modal-ingredients]"),
  price: document.querySelector("[data-modal-price]"),
  add: document.querySelector("[data-modal-add]"),
};

const formatCurrency = (value) => `¥${value.toLocaleString("zh-CN")}`;
const formatSales = (value) => `月销 ${value.toLocaleString("zh-CN")}`;

const getProduct = (id) => products.find((product) => product.id === id);

const getBestSellers = () =>
  [...products].sort((first, second) => second.sales - first.sales).slice(0, 3);

const renderHotProducts = () => {
  if (!hotGrid) return;

  hotGrid.innerHTML = getBestSellers()
    .map(
      (product, index) => `
        <article class="hot-card">
          <button class="hot-image-button" type="button" data-open-product="${product.id}" aria-label="查看${product.name}详情">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
          </button>
          <div class="hot-card-body">
            <span class="rank-badge">TOP ${index + 1}</span>
            <div class="hot-title-row">
              <h3>${product.name}</h3>
              <strong>${formatCurrency(product.price)}</strong>
            </div>
            <p>${product.tagline}</p>
            <div class="hot-meta">
              <span>${formatSales(product.sales)}</span>
              <span>${product.size}</span>
            </div>
            <div class="card-actions">
              <button class="detail-button" type="button" data-open-product="${product.id}">查看详情</button>
              <button class="add-button" type="button" data-add-cart="${product.id}" aria-label="加入${product.name}">+</button>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
};

const renderProducts = () => {
  grid.innerHTML = products
    .map(
      (product) => `
        <article class="product-card" data-category="${product.category}" data-product-id="${product.id}">
          <button class="product-image-button" type="button" data-open-product="${product.id}" aria-label="查看${product.name}详情">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            <span class="product-badge">${product.categoryLabel}</span>
          </button>
          <div class="product-body">
            <div class="product-title-row">
              <h3>${product.name}</h3>
              <span class="price">${formatCurrency(product.price)}</span>
            </div>
            <div class="sales-row">
              <span>${formatSales(product.sales)}</span>
              <span>${product.size}</span>
            </div>
            <p>${product.tagline}</p>
            <div class="meta-row">
              ${product.tags.map((tag) => `<span>${tag}</span>`).join("")}
            </div>
            <div class="card-actions">
              <button class="detail-button" type="button" data-open-product="${product.id}">查看详情</button>
              <button class="add-button" type="button" data-add-cart="${product.id}" aria-label="加入${product.name}">+</button>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
};

const applyFilter = (filter) => {
  state.filter = filter;
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  document.querySelectorAll(".product-card").forEach((card) => {
    const shouldShow = filter === "all" || card.dataset.category === filter;
    card.hidden = !shouldShow;
  });
};

const getCartSummary = () => {
  let count = 0;
  let total = 0;
  state.cart.forEach((quantity, id) => {
    const product = getProduct(id);
    count += quantity;
    total += product.price * quantity;
  });
  return { count, total };
};

const renderCart = () => {
  const { count, total } = getCartSummary();
  cartCount.textContent = count;
  cartTotal.textContent = formatCurrency(total);
  checkoutButton.disabled = count === 0;
  cartEmpty.classList.toggle("is-visible", count === 0);

  cartItems.innerHTML = [...state.cart.entries()]
    .map(([id, quantity]) => {
      const product = getProduct(id);
      return `
        <article class="cart-item">
          <img src="${product.image}" alt="${product.name}" />
          <div>
            <h3>${product.name}</h3>
            <p>${formatCurrency(product.price)} · ${product.size}</p>
            <div class="quantity-row">
              <div class="quantity-controls" aria-label="${product.name}数量">
                <button type="button" data-decrease="${product.id}" aria-label="减少${product.name}">−</button>
                <span>${quantity}</span>
                <button type="button" data-increase="${product.id}" aria-label="增加${product.name}">+</button>
              </div>
              <button class="remove-button" type="button" data-remove="${product.id}">移除</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
};

const addToCart = (id, silent = false) => {
  const nextQuantity = (state.cart.get(id) || 0) + 1;
  state.cart.set(id, nextQuantity);
  renderCart();
  if (!silent) {
    showToast(`${getProduct(id).name}已加入购物车`);
  }
};

const changeQuantity = (id, amount) => {
  const nextQuantity = (state.cart.get(id) || 0) + amount;
  if (nextQuantity <= 0) {
    state.cart.delete(id);
  } else {
    state.cart.set(id, nextQuantity);
  }
  renderCart();
};

const openCart = () => {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
};

const closeCart = () => {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
};

const openProductModal = (id) => {
  const product = getProduct(id);
  state.activeProductId = id;
  modalFields.image.src = product.image;
  modalFields.image.alt = product.name;
  modalFields.category.textContent = product.categoryLabel;
  modalFields.name.textContent = product.name;
  modalFields.tagline.textContent = product.tagline;
  modalFields.size.textContent = product.size;
  modalFields.pets.textContent = product.pets;
  modalFields.ingredients.textContent = product.ingredients;
  modalFields.price.textContent = formatCurrency(product.price);
  productModal.classList.add("is-open");
  productModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
};

const closeProductModal = () => {
  productModal.classList.remove("is-open");
  productModal.setAttribute("aria-hidden", "true");
  state.activeProductId = null;
  document.body.classList.remove("is-locked");
};

let toastTimer;
const showToast = (message) => {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 1800);
};

document.addEventListener("click", (event) => {
  const target = event.target.closest("button, a");
  if (!target) return;

  if (target.matches("[data-filter]")) {
    applyFilter(target.dataset.filter);
  }

  if (target.matches("[data-open-product]")) {
    openProductModal(target.dataset.openProduct);
  }

  if (target.matches("[data-add-cart]")) {
    addToCart(target.dataset.addCart);
  }

  if (target.matches("[data-open-cart]")) {
    openCart();
  }

  if (target.matches("[data-close-cart]")) {
    closeCart();
  }

  if (target.matches("[data-close-modal]")) {
    closeProductModal();
  }

  if (target.matches("[data-increase]")) {
    changeQuantity(target.dataset.increase, 1);
  }

  if (target.matches("[data-decrease]")) {
    changeQuantity(target.dataset.decrease, -1);
  }

  if (target.matches("[data-remove]")) {
    state.cart.delete(target.dataset.remove);
    renderCart();
  }
});

cartDrawer.addEventListener("click", (event) => {
  if (event.target === cartDrawer) {
    closeCart();
  }
});

productModal.addEventListener("click", (event) => {
  if (event.target === productModal) {
    closeProductModal();
  }
});

checkoutButton.addEventListener("click", () => {
  const { count } = getCartSummary();
  if (count === 0) {
    showToast("请先选择想购买的零食");
    return;
  }
  state.cart.clear();
  renderCart();
  closeCart();
  showToast("订单已提交，我们会尽快为你打包");
});

modalFields.add.addEventListener("click", () => {
  if (!state.activeProductId) return;
  addToCart(state.activeProductId, true);
  closeProductModal();
  openCart();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (productModal.classList.contains("is-open")) {
    closeProductModal();
  }
  if (cartDrawer.classList.contains("is-open")) {
    closeCart();
  }
});

renderProducts();
renderHotProducts();
applyFilter("all");
renderCart();

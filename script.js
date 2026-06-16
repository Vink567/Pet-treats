const products = [
  {
    id: "chicken-strips",
    name: "原切鸡胸肉条",
    category: "chicken",
    categoryLabel: "鸡肉",
    petTypes: ["cat", "dog"],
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
    petTypes: ["cat", "dog"],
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
    petTypes: ["dog"],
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
    petTypes: ["dog"],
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
    petTypes: ["cat", "dog"],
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
    petTypes: ["dog"],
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
  petFilter: "all",
  foodFilter: "all",
  cart: new Map(),
  activeProductId: null,
  selectedCheckoutAddressId: null,
};

const grid = document.querySelector("[data-product-grid]");
const hotGrid = document.querySelector("[data-hot-grid]");
const petFilterButtons = document.querySelectorAll("[data-pet-filter]");
const foodFilterBar = document.querySelector("[data-food-filter-bar]");
const cartDrawer = document.querySelector("[data-cart-drawer]");
const cartItems = document.querySelector("[data-cart-items]");
const cartEmpty = document.querySelector("[data-cart-empty]");
const cartCount = document.querySelector("[data-cart-count]");
const cartTotal = document.querySelector("[data-cart-total]");
const checkoutButton = document.querySelector("[data-checkout]");
const productModal = document.querySelector("[data-product-modal]");
const checkoutModal = document.querySelector("[data-checkout-modal]");
const checkoutForm = document.querySelector("[data-checkout-form]");
const orderSummary = document.querySelector("[data-order-summary]");
const checkoutTotal = document.querySelector("[data-checkout-total]");
const savedAddressHint = document.querySelector("[data-saved-address-hint]");
const checkoutAddressList = document.querySelector("[data-checkout-address-list]");
const checkoutAddressEditor = document.querySelector("[data-checkout-address-editor]");
const confirmOrderButton = document.querySelector("[data-confirm-order]");
const accountLink = document.querySelector("[data-account-link]");
const accountModal = document.querySelector("[data-account-modal]");
const accountTitle = document.querySelector("[data-account-title]");
const accountSummary = document.querySelector("[data-account-summary]");
const accountAddressForm = document.querySelector("[data-account-address-form]");
const addressList = document.querySelector("[data-address-list]");
const addressSubmit = document.querySelector("[data-address-submit]");
const logoutButton = document.querySelector("[data-logout]");
const toast = document.querySelector("[data-toast]");

const USERS_KEY = "lanhe-users";
const CURRENT_USER_KEY = "lanhe-current-user";
const GUEST_KEY = "lanhe-guest";
const PENDING_CART_KEY = "lanhe-pending-cart";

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
const readUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || {};
  } catch {
    return {};
  }
};
const writeUsers = (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users));
const getCurrentEmail = () => localStorage.getItem(CURRENT_USER_KEY);
const isGuest = () => localStorage.getItem(GUEST_KEY) === "1";
const getLoginUrl = () => "auth.html?redirect=index.html%23top";
const getCurrentUser = () => {
  const email = getCurrentEmail();
  if (!email) return null;
  return normalizeUser(readUsers()[email]);
};
const normalizeUser = (user) => {
  if (!user) return null;
  const legacyAddress = user.address?.receiver ? [{ id: "addr-legacy", ...user.address }] : [];
  const addresses = Array.isArray(user.addresses) ? user.addresses : legacyAddress;
  return {
    ...user,
    addresses,
    defaultAddressId: user.defaultAddressId || addresses[0]?.id || null,
  };
};
const saveCurrentUser = (user) => {
  const email = getCurrentEmail();
  if (!email) return;
  const users = readUsers();
  users[email] = normalizeUser(user);
  delete users[email].address;
  writeUsers(users);
};
const getDefaultAddress = () => {
  const user = getCurrentUser();
  if (!user?.addresses?.length) return null;
  return user.addresses.find((address) => address.id === user.defaultAddressId) || user.addresses[0];
};
const createAddressId = () => `addr-${Date.now()}-${Math.random().toString(16).slice(2)}`;
const ensureEntryAccess = () => {
  if (!getCurrentUser() && !isGuest()) {
    window.location.replace(getLoginUrl());
  }
};
const redirectToLogin = () => {
  sessionStorage.setItem(PENDING_CART_KEY, JSON.stringify([...state.cart.entries()]));
  localStorage.removeItem(GUEST_KEY);
  window.location.replace(getLoginUrl());
};
const updateAccountLink = () => {
  const currentUser = getCurrentUser();
  if (!accountLink) return;
  if (currentUser) {
    accountLink.textContent = "账户中心";
    accountLink.href = "#account";
    accountLink.setAttribute("aria-label", `${currentUser.name}的账户中心`);
    return;
  }
  if (isGuest()) {
    accountLink.textContent = "游客模式";
    accountLink.href = getLoginUrl();
    accountLink.setAttribute("aria-label", "游客模式，登录后可管理地址");
  }
};
const getPetMatches = (product, petFilter) =>
  petFilter === "all" || product.petTypes.includes(petFilter);

const foodCategories = [
  { id: "all", label: "全部食品" },
  { id: "chicken", label: "鸡肉" },
  { id: "freeze", label: "冻干" },
  { id: "dental", label: "洁齿" },
  { id: "training", label: "训练奖励" },
];

const getAvailableFoodCategories = () => {
  const available = new Set(
    products
      .filter((product) => getPetMatches(product, state.petFilter))
      .map((product) => product.category),
  );

  return foodCategories.filter((category) => category.id === "all" || available.has(category.id));
};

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
        <article class="product-card" data-category="${product.category}" data-pet-types="${product.petTypes.join(" ")}" data-product-id="${product.id}">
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

const renderFoodFilters = () => {
  if (!foodFilterBar) return;

  foodFilterBar.innerHTML = getAvailableFoodCategories()
    .map(
      (category) => `
        <button class="filter-chip${category.id === state.foodFilter ? " is-active" : ""}" type="button" data-food-filter="${
          category.id
        }" role="tab" aria-selected="${category.id === state.foodFilter}">
          ${category.label}
        </button>
      `,
    )
    .join("");
};

const setActivePetFilter = () => {
  petFilterButtons.forEach((button) => {
    const isActive = button.dataset.petFilter === state.petFilter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });
};

const applyFilters = () => {
  setActivePetFilter();
  renderFoodFilters();
  document.querySelectorAll(".product-card").forEach((card) => {
    const petTypes = card.dataset.petTypes.split(" ");
    const matchesPet = state.petFilter === "all" || petTypes.includes(state.petFilter);
    const matchesFood = state.foodFilter === "all" || card.dataset.category === state.foodFilter;
    const shouldShow = matchesPet && matchesFood;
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

const restorePendingCart = () => {
  try {
    const savedCart = JSON.parse(sessionStorage.getItem(PENDING_CART_KEY)) || [];
    if (!Array.isArray(savedCart) || !savedCart.length) return;
    state.cart = new Map(savedCart.filter(([id, quantity]) => getProduct(id) && quantity > 0));
    sessionStorage.removeItem(PENDING_CART_KEY);
  } catch {
    sessionStorage.removeItem(PENDING_CART_KEY);
  }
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

const renderCheckoutSummary = () => {
  const { count, total } = getCartSummary();
  orderSummary.textContent = `本次购买共 ${count} 件商品，请确认收货地址。`;
  checkoutTotal.textContent = formatCurrency(total);
};

const closeCheckoutModal = () => {
  checkoutModal.classList.remove("is-open");
  checkoutModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
  resetCheckoutAddressForm();
};

const getSelectedCheckoutAddress = () => {
  const user = getCurrentUser();
  if (!user) return null;
  return user.addresses.find((address) => address.id === state.selectedCheckoutAddressId) || null;
};

const resetCheckoutAddressForm = () => {
  checkoutForm.reset();
  checkoutForm.elements.id.value = "";
  checkoutAddressEditor.hidden = true;
};

const fillCheckoutAddressForm = (address) => {
  checkoutForm.elements.id.value = address.id || "";
  checkoutForm.elements.receiver.value = address.receiver || "";
  checkoutForm.elements.phone.value = address.phone || "";
  checkoutForm.elements.detail.value = address.detail || "";
  checkoutForm.elements.note.value = address.note || "";
  checkoutAddressEditor.hidden = false;
};

const saveAddressForCurrentUser = (address) => {
  const user = getCurrentUser();
  if (!user) return null;
  const normalizedAddress = {
    ...address,
    id: address.id || createAddressId(),
  };
  const existingIndex = user.addresses.findIndex((item) => item.id === normalizedAddress.id);
  if (existingIndex >= 0) {
    user.addresses[existingIndex] = normalizedAddress;
  } else {
    user.addresses.unshift(normalizedAddress);
  }
  user.defaultAddressId = user.defaultAddressId || normalizedAddress.id;
  saveCurrentUser(user);
  return normalizedAddress;
};

const renderCheckoutAddressList = () => {
  const user = getCurrentUser();
  if (!user) return;
  const defaultAddress = getDefaultAddress();
  state.selectedCheckoutAddressId = state.selectedCheckoutAddressId || defaultAddress?.id || user.addresses[0]?.id || null;

  savedAddressHint.hidden = user.addresses.length > 0;
  savedAddressHint.textContent = user.addresses.length ? "" : "还没有收货地址，请先新增一个地址。";
  confirmOrderButton.disabled = !state.selectedCheckoutAddressId;

  if (!user.addresses.length) {
    checkoutAddressList.innerHTML = `<p class="address-empty">暂无收货地址。</p>`;
    fillCheckoutAddressForm({ receiver: user.name });
    return;
  }

  checkoutAddressList.innerHTML = user.addresses
    .map(
      (address) => `
        <article class="checkout-address-card${address.id === state.selectedCheckoutAddressId ? " is-selected" : ""}${
        address.id === user.defaultAddressId ? " is-default" : ""
      }">
          <button class="checkout-address-main" type="button" data-checkout-select-address="${address.id}">
            <span>${address.id === user.defaultAddressId ? "默认地址" : "收货地址"}</span>
            <strong>收货人：${address.receiver}</strong>
            <small>联系电话：${address.phone}</small>
            <p>收货地址：${address.detail}</p>
            ${address.note ? `<em>备注：${address.note}</em>` : ""}
          </button>
          <div class="checkout-address-actions">
            <button class="detail-button" type="button" data-checkout-edit-address="${address.id}">编辑</button>
            <button class="detail-button" type="button" data-checkout-default-address="${address.id}">${
              address.id === user.defaultAddressId ? "默认地址" : "设为默认"
            }</button>
          </div>
        </article>
      `,
    )
    .join("");
};

const openCheckoutModal = () => {
  const user = getCurrentUser();
  if (!user) {
    redirectToLogin();
    return;
  }
  state.selectedCheckoutAddressId = getDefaultAddress()?.id || user.addresses[0]?.id || null;
  renderCheckoutSummary();
  resetCheckoutAddressForm();
  renderCheckoutAddressList();
  checkoutModal.classList.add("is-open");
  checkoutModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
};

const resetAddressForm = () => {
  accountAddressForm.reset();
  accountAddressForm.elements.id.value = "";
  addressSubmit.textContent = "保存地址";
};

const renderAddressList = () => {
  const user = getCurrentUser();
  if (!user) return;

  accountTitle.textContent = `${user.name} 的账户中心`;
  accountSummary.textContent = user.addresses.length
    ? "可以保存多个地址，并选择一个默认地址用于结算预填。"
    : "还没有保存地址，请先填写一个常用收货地址。";

  if (!user.addresses.length) {
    addressList.innerHTML = `<p class="address-empty">暂无收货地址。</p>`;
    resetAddressForm();
    accountAddressForm.elements.receiver.value = user.name || "";
    return;
  }

  addressList.innerHTML = user.addresses
    .map(
      (address) => `
        <article class="address-card${address.id === user.defaultAddressId ? " is-default" : ""}">
          <div>
            <h4>收货人：${address.receiver}</h4>
            <p>联系电话：${address.phone}</p>
            <p>收货地址：${address.detail}</p>
            ${address.note ? `<small>备注：${address.note}</small>` : ""}
          </div>
          <div class="address-card-actions">
            <button class="detail-button" type="button" data-edit-address="${address.id}">编辑</button>
            <button class="detail-button" type="button" data-default-address="${address.id}">${
              address.id === user.defaultAddressId ? "默认地址" : "设为默认"
            }</button>
            <button class="remove-button" type="button" data-delete-address="${address.id}">删除</button>
          </div>
        </article>
      `,
    )
    .join("");
};

const fillAddressForm = (address) => {
  accountAddressForm.elements.id.value = address.id;
  accountAddressForm.elements.receiver.value = address.receiver || "";
  accountAddressForm.elements.phone.value = address.phone || "";
  accountAddressForm.elements.detail.value = address.detail || "";
  accountAddressForm.elements.note.value = address.note || "";
  addressSubmit.textContent = "更新地址";
};

const openAccountModal = () => {
  const user = getCurrentUser();
  if (!user) {
    redirectToLogin();
    return;
  }
  renderAddressList();
  accountModal.classList.add("is-open");
  accountModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
};

const closeAccountModal = () => {
  accountModal.classList.remove("is-open");
  accountModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
  resetAddressForm();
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

  if (target.matches("[data-pet-filter]")) {
    state.petFilter = target.dataset.petFilter;
    state.foodFilter = "all";
    applyFilters();
  }

  if (target.matches("[data-food-filter]")) {
    state.foodFilter = target.dataset.foodFilter;
    applyFilters();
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

  if (target.matches("[data-account-link]")) {
    const currentUser = getCurrentUser();
    if (currentUser) {
      event.preventDefault();
      openAccountModal();
    }
  }

  if (target.matches("[data-close-cart]")) {
    closeCart();
  }

  if (target.matches("[data-close-modal]")) {
    closeProductModal();
  }

  if (target.matches("[data-close-account]")) {
    closeAccountModal();
  }

  if (target.matches("[data-close-checkout]")) {
    closeCheckoutModal();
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

  if (target.matches("[data-new-address]")) {
    resetAddressForm();
    accountAddressForm.elements.receiver.focus();
  }

  if (target.matches("[data-checkout-new-address]")) {
    const user = getCurrentUser();
    resetCheckoutAddressForm();
    fillCheckoutAddressForm({ receiver: user?.name || "" });
    checkoutForm.elements.receiver.focus();
  }

  if (target.matches("[data-cancel-checkout-address]")) {
    resetCheckoutAddressForm();
    renderCheckoutAddressList();
  }

  if (target.matches("[data-checkout-select-address]")) {
    state.selectedCheckoutAddressId = target.dataset.checkoutSelectAddress;
    resetCheckoutAddressForm();
    renderCheckoutAddressList();
  }

  if (target.matches("[data-checkout-edit-address]")) {
    const user = getCurrentUser();
    const address = user?.addresses.find((item) => item.id === target.dataset.checkoutEditAddress);
    if (address) {
      state.selectedCheckoutAddressId = address.id;
      renderCheckoutAddressList();
      fillCheckoutAddressForm(address);
      checkoutForm.elements.receiver.focus();
    }
  }

  if (target.matches("[data-checkout-default-address]")) {
    const user = getCurrentUser();
    if (!user) return;
    user.defaultAddressId = target.dataset.checkoutDefaultAddress;
    state.selectedCheckoutAddressId = target.dataset.checkoutDefaultAddress;
    saveCurrentUser(user);
    renderCheckoutAddressList();
    showToast("默认地址已更新");
  }

  if (target.matches("[data-edit-address]")) {
    const user = getCurrentUser();
    const address = user?.addresses.find((item) => item.id === target.dataset.editAddress);
    if (address) fillAddressForm(address);
  }

  if (target.matches("[data-default-address]")) {
    const user = getCurrentUser();
    if (!user) return;
    user.defaultAddressId = target.dataset.defaultAddress;
    saveCurrentUser(user);
    renderAddressList();
    showToast("默认地址已更新");
  }

  if (target.matches("[data-delete-address]")) {
    const user = getCurrentUser();
    if (!user) return;
    const nextAddresses = user.addresses.filter((address) => address.id !== target.dataset.deleteAddress);
    user.addresses = nextAddresses;
    if (user.defaultAddressId === target.dataset.deleteAddress) {
      user.defaultAddressId = nextAddresses[0]?.id || null;
    }
    saveCurrentUser(user);
    resetAddressForm();
    renderAddressList();
    showToast("地址已删除");
  }

  if (target.matches("[data-reset-address-form]")) {
    resetAddressForm();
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

checkoutModal.addEventListener("click", (event) => {
  if (event.target === checkoutModal) {
    closeCheckoutModal();
  }
});

accountModal.addEventListener("click", (event) => {
  if (event.target === accountModal) {
    closeAccountModal();
  }
});

checkoutButton.addEventListener("click", () => {
  const { count } = getCartSummary();
  if (count === 0) {
    showToast("请先选择想购买的零食");
    return;
  }
  if (!getCurrentUser()) {
    redirectToLogin();
    return;
  }
  closeCart();
  openCheckoutModal();
});

accountAddressForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const user = getCurrentUser();
  if (!user) {
    redirectToLogin();
    return;
  }

  const phone = accountAddressForm.elements.phone.value.trim();
  if (!/^[0-9+\-\s()]{6,20}$/.test(phone)) {
    showToast("请填写有效的联系电话");
    return;
  }

  const address = {
    id: accountAddressForm.elements.id.value || createAddressId(),
    receiver: accountAddressForm.elements.receiver.value.trim(),
    phone,
    detail: accountAddressForm.elements.detail.value.trim(),
    note: accountAddressForm.elements.note.value.trim(),
  };
  const existingIndex = user.addresses.findIndex((item) => item.id === address.id);
  if (existingIndex >= 0) {
    user.addresses[existingIndex] = address;
  } else {
    user.addresses.unshift(address);
  }
  user.defaultAddressId = user.defaultAddressId || address.id;
  saveCurrentUser(user);
  renderAddressList();
  fillAddressForm(address);
  showToast(existingIndex >= 0 ? "地址已更新" : "地址已保存");
});

logoutButton.addEventListener("click", () => {
  localStorage.removeItem(CURRENT_USER_KEY);
  localStorage.removeItem(GUEST_KEY);
  closeAccountModal();
  redirectToLogin();
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const receiver = checkoutForm.elements.receiver.value.trim();
  const phone = checkoutForm.elements.phone.value.trim();
  const detail = checkoutForm.elements.detail.value.trim();

  if (!receiver || !phone || !detail) {
    showToast("请填写联系人、联系电话和收货地址");
    return;
  }

  if (!/^[0-9+\-\s()]{6,20}$/.test(phone)) {
    showToast("请填写有效的联系电话");
    return;
  }

  const savedAddress = saveAddressForCurrentUser({
    id: checkoutForm.elements.id.value,
    receiver,
    phone,
    detail,
    note: checkoutForm.elements.note.value.trim(),
  });
  if (!savedAddress) {
    redirectToLogin();
    return;
  }
  state.selectedCheckoutAddressId = savedAddress.id;
  resetCheckoutAddressForm();
  renderCheckoutAddressList();
  showToast("地址已保存并选中");
});

confirmOrderButton.addEventListener("click", () => {
  const selectedAddress = getSelectedCheckoutAddress();
  if (!selectedAddress) {
    showToast("请先选择或新增收货地址");
    return;
  }

  state.cart.clear();
  renderCart();
  closeCheckoutModal();
  showToast("购买成功，我们会尽快联系你确认配送");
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
  if (checkoutModal.classList.contains("is-open")) {
    closeCheckoutModal();
  }
  if (accountModal.classList.contains("is-open")) {
    closeAccountModal();
  }
  if (cartDrawer.classList.contains("is-open")) {
    closeCart();
  }
});

ensureEntryAccess();
restorePendingCart();
renderProducts();
renderHotProducts();
applyFilters();
renderCart();
updateAccountLink();

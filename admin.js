const demoOrders = [
  {
    id: "demo-1006",
    createdAt: "2026-06-16T10:20:00+08:00",
    status: "待配送",
    customer: { name: "周女士", email: "zhou@example.com" },
    address: {
      receiver: "周女士",
      phone: "13800001111",
      detail: "成都市高新区天府大道 88 号 6 栋 1202",
      note: "家里有猫，工作日下午配送",
    },
    items: [
      { id: "freeze-dried-chicken", name: "冻干鸡肉方粒", price: 49, quantity: 2, subtotal: 98 },
      { id: "chicken-strips", name: "原切鸡胸肉条", price: 39, quantity: 1, subtotal: 39 },
    ],
    total: 137,
  },
  {
    id: "demo-1005",
    createdAt: "2026-06-15T15:44:00+08:00",
    status: "已完成",
    customer: { name: "林先生", email: "lin@example.com" },
    address: {
      receiver: "林先生",
      phone: "13900002222",
      detail: "上海市徐汇区衡山路 18 号 2 单元 801",
      note: "小型犬，包装请轻放",
    },
    items: [
      { id: "goat-milk-biscuits", name: "羊奶酪酥心饼", price: 32, quantity: 3, subtotal: 96 },
      { id: "dental-sticks", name: "草本洁齿咀嚼棒", price: 36, quantity: 2, subtotal: 72 },
    ],
    total: 168,
  },
  {
    id: "demo-1004",
    createdAt: "2026-06-14T09:15:00+08:00",
    status: "待配送",
    customer: { name: "陈同学", email: "chen@example.com" },
    address: {
      receiver: "陈同学",
      phone: "13700003333",
      detail: "杭州市西湖区文三路 66 号 1 幢 502",
      note: "",
    },
    items: [
      { id: "salmon-bites", name: "三文鱼训练小粒", price: 42, quantity: 2, subtotal: 84 },
      { id: "duck-coins", name: "鸭肉圆片", price: 45, quantity: 1, subtotal: 45 },
    ],
    total: 129,
  },
];

const productForm = document.querySelector("[data-product-form]");
const categorySelect = document.querySelector("[data-category-select]");
const imageSelect = document.querySelector("[data-image-select]");
const orderTable = document.querySelector("[data-order-table]");
const salesList = document.querySelector("[data-sales-list]");
const catalogList = document.querySelector("[data-catalog-list]");
const toast = document.querySelector("[data-admin-toast]");

const kpis = {
  totalRevenue: document.querySelector("[data-total-revenue]"),
  orderCount: document.querySelector("[data-order-count]"),
  itemCount: document.querySelector("[data-item-count]"),
  averageOrder: document.querySelector("[data-average-order]"),
  realOrderCount: document.querySelector("[data-real-order-count]"),
  productCount: document.querySelector("[data-product-count]"),
};

const formatCurrency = (value) => `¥${Number(value || 0).toLocaleString("zh-CN")}`;
const formatDate = (value) =>
  new Intl.DateTimeFormat("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const getItemQuantity = (item) => Number(item.quantity ?? item.qty ?? 0);
const getItemSubtotal = (item) => {
  const subtotal = item.subtotal ?? Number(item.price || 0) * getItemQuantity(item);
  return Number(subtotal) || 0;
};
const getOrderTotal = (order) =>
  Number(order.total) || order.items.reduce((sum, item) => sum + getItemSubtotal(item), 0);

const getAllOrders = () =>
  [...LanheStore.readOrders(), ...demoOrders].sort(
    (first, second) => new Date(second.createdAt) - new Date(first.createdAt),
  );

const summarizeOrders = (orders) => {
  const totalRevenue = orders.reduce((sum, order) => sum + getOrderTotal(order), 0);
  const itemCount = orders.reduce(
    (sum, order) => sum + order.items.reduce((itemSum, item) => itemSum + getItemQuantity(item), 0),
    0,
  );
  return {
    totalRevenue,
    orderCount: orders.length,
    itemCount,
    averageOrder: orders.length ? Math.round(totalRevenue / orders.length) : 0,
  };
};

const aggregateSales = (orders) => {
  const products = new Map(LanheStore.getProducts().map((product) => [product.id, product]));
  const sales = new Map();

  orders.forEach((order) => {
    order.items.forEach((item) => {
      const product = products.get(item.id);
      const quantity = getItemQuantity(item);
      const revenue = getItemSubtotal(item);
      const current = sales.get(item.id) || {
        id: item.id,
        name: product?.name || item.name || "未知商品",
        categoryLabel: product?.categoryLabel || item.categoryLabel || "未分类",
        quantity: 0,
        revenue: 0,
      };
      current.quantity += quantity;
      current.revenue += revenue;
      sales.set(item.id, current);
    });
  });

  return [...sales.values()].sort((first, second) => second.revenue - first.revenue);
};

const showToast = (message) => {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 1800);
};

const renderKpis = (orders) => {
  const summary = summarizeOrders(orders);
  kpis.totalRevenue.textContent = formatCurrency(summary.totalRevenue);
  kpis.orderCount.textContent = summary.orderCount.toLocaleString("zh-CN");
  kpis.itemCount.textContent = summary.itemCount.toLocaleString("zh-CN");
  kpis.averageOrder.textContent = formatCurrency(summary.averageOrder);
  kpis.realOrderCount.textContent = `本地订单 ${LanheStore.readOrders().length} 单`;
};

const renderOrders = (orders) => {
  orderTable.innerHTML = orders
    .map((order) => {
      const items = order.items
        .map((item) => `${escapeHtml(item.name)} × ${getItemQuantity(item)}`)
        .join("<br />");
      return `
        <tr>
          <td>
            <strong>${escapeHtml(order.id)}</strong>
            <small>${formatDate(order.createdAt)}</small>
          </td>
          <td>
            <strong>${escapeHtml(order.customer?.name || order.address?.receiver || "访客")}</strong>
            <small>${escapeHtml(order.customer?.email || "本地演示")}</small>
          </td>
          <td>${items}</td>
          <td>
            <strong>${escapeHtml(order.address?.receiver || "")} · ${escapeHtml(order.address?.phone || "")}</strong>
            <small>${escapeHtml(order.address?.detail || "")}</small>
            ${order.address?.note ? `<small>备注：${escapeHtml(order.address.note)}</small>` : ""}
          </td>
          <td><strong>${formatCurrency(getOrderTotal(order))}</strong></td>
          <td><span class="status-pill">${escapeHtml(order.status || "待配送")}</span></td>
        </tr>
      `;
    })
    .join("");
};

const renderSales = (orders) => {
  const sales = aggregateSales(orders);
  const maxRevenue = Math.max(...sales.map((item) => item.revenue), 1);

  salesList.innerHTML = sales
    .map(
      (item, index) => `
        <article class="sales-item">
          <div class="sales-item-head">
            <span>TOP ${index + 1}</span>
            <strong>${escapeHtml(item.name)}</strong>
            <em>${escapeHtml(item.categoryLabel)}</em>
          </div>
          <div class="sales-bar" aria-hidden="true">
            <i style="width: ${(item.revenue / maxRevenue) * 100}%"></i>
          </div>
          <div class="sales-item-meta">
            <span>售出 ${item.quantity} 件</span>
            <strong>${formatCurrency(item.revenue)}</strong>
          </div>
        </article>
      `,
    )
    .join("");
};

const renderCatalog = () => {
  const products = LanheStore.getProducts();
  kpis.productCount.textContent = `${products.length} 个商品`;
  catalogList.innerHTML = products
    .map(
      (product) => `
        <article class="catalog-item">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" />
          <div>
            <div class="catalog-item-title">
              <strong>${escapeHtml(product.name)}</strong>
              <span>${product.source === "admin" ? "后台上架" : "默认商品"}</span>
            </div>
            <p>${escapeHtml(product.categoryLabel)} · ${escapeHtml(product.pets)} · ${escapeHtml(product.size)}</p>
            <small>${formatCurrency(product.price)} · 月销 ${Number(product.sales).toLocaleString("zh-CN")}</small>
          </div>
        </article>
      `,
    )
    .join("");
};

const renderDashboard = () => {
  const orders = getAllOrders();
  renderKpis(orders);
  renderOrders(orders);
  renderSales(orders);
  renderCatalog();
};

const populateFormOptions = () => {
  categorySelect.innerHTML = LanheStore.foodCategories
    .filter((category) => category.id !== "all")
    .map((category) => `<option value="${category.id}">${category.label}</option>`)
    .join("");

  imageSelect.innerHTML = LanheStore.productImages
    .map((image) => `<option value="${image.src}">${image.label}</option>`)
    .join("");
};

productForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(productForm);
  const petTypes = formData.getAll("petTypes");

  if (!petTypes.length) {
    showToast("请至少选择一个宠物分类");
    return;
  }

  const category = formData.get("category");
  const savedProduct = LanheStore.saveCustomProduct({
    name: formData.get("name"),
    category,
    categoryLabel: LanheStore.getCategoryLabel(category),
    petTypes,
    price: formData.get("price"),
    sales: formData.get("sales"),
    size: formData.get("size"),
    pets: formData.get("pets") || LanheStore.getPetCopy(petTypes),
    tagline: formData.get("tagline"),
    ingredients: formData.get("ingredients"),
    image: formData.get("image"),
    tags: formData.get("tags"),
  });

  productForm.reset();
  productForm.elements.sales.value = 0;
  productForm.querySelectorAll('input[name="petTypes"]').forEach((checkbox) => {
    checkbox.checked = true;
  });
  renderDashboard();
  showToast(`${savedProduct.name} 已上架，刷新商城即可选购`);
});

populateFormOptions();
renderDashboard();

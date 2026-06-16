const LanheStore = (() => {
  const PRODUCTS_KEY = "lanhe-products";
  const ORDERS_KEY = "lanhe-orders";

  const productImages = [
    { src: "assets/chicken-strips.jpg", label: "原切鸡胸肉条" },
    { src: "assets/freeze-dried-chicken.jpg", label: "冻干鸡肉方粒" },
    { src: "assets/salmon-bites.jpg", label: "三文鱼训练小粒" },
    { src: "assets/dental-sticks.jpg", label: "草本洁齿咀嚼棒" },
    { src: "assets/duck-coins.jpg", label: "鸭肉圆片" },
    { src: "assets/goat-milk-biscuits.jpg", label: "羊奶酪酥心饼" },
  ];

  const foodCategories = [
    { id: "all", label: "全部食品" },
    { id: "chicken", label: "鸡肉" },
    { id: "freeze", label: "冻干" },
    { id: "dental", label: "洁齿" },
    { id: "training", label: "训练奖励" },
  ];

  const petLabels = {
    cat: "猫猫",
    dog: "狗狗",
  };

  const defaultProducts = [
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

  const readJson = (key, fallback) => {
    try {
      const parsed = JSON.parse(localStorage.getItem(key));
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  };

  const writeJson = (key, value) => localStorage.setItem(key, JSON.stringify(value));

  const getCategoryLabel = (category) =>
    foodCategories.find((item) => item.id === category)?.label || "鸡肉";

  const getPetCopy = (petTypes) => {
    const uniquePets = [...new Set(petTypes)];
    if (uniquePets.includes("cat") && uniquePets.includes("dog")) return "犬猫通用";
    return uniquePets.map((pet) => petLabels[pet]).filter(Boolean).join("、") || "犬猫通用";
  };

  const normalizeTags = (tags) => {
    const source = Array.isArray(tags) ? tags : String(tags || "上新").split(/[，,]/);
    const normalized = source.map((tag) => String(tag).trim()).filter(Boolean);
    return normalized.length ? normalized.slice(0, 4) : ["上新"];
  };

  const normalizePetTypes = (petTypes) => {
    const source = Array.isArray(petTypes) ? petTypes : [];
    const normalized = source.filter((pet) => pet === "cat" || pet === "dog");
    return normalized.length ? [...new Set(normalized)] : ["cat", "dog"];
  };

  const normalizeProduct = (product, index = 0) => {
    const petTypes = normalizePetTypes(product.petTypes);
    const category = product.category || "chicken";
    const categoryLabel = product.categoryLabel || getCategoryLabel(category);
    return {
      id: String(product.id || `admin-product-${Date.now()}-${index}`),
      name: String(product.name || "未命名宠物零食").trim(),
      category,
      categoryLabel,
      petTypes,
      price: Math.max(0, Number(product.price) || 0),
      sales: Math.max(0, Number(product.sales) || 0),
      size: String(product.size || "60g / 袋").trim(),
      pets: String(product.pets || getPetCopy(petTypes)).trim(),
      tagline: String(product.tagline || "温和配方，适合日常奖励。").trim(),
      ingredients: String(product.ingredients || "天然肉源").trim(),
      image: String(product.image || productImages[0].src).trim(),
      tags: normalizeTags(product.tags),
      source: product.source || "admin",
    };
  };

  const readCustomProducts = () => {
    const customProducts = readJson(PRODUCTS_KEY, []);
    if (!Array.isArray(customProducts)) return [];
    const defaultIds = new Set(defaultProducts.map((product) => product.id));
    return customProducts
      .map((product, index) => normalizeProduct(product, index))
      .filter((product) => product.name && !defaultIds.has(product.id));
  };

  const getProducts = () => [...defaultProducts, ...readCustomProducts()];

  const saveCustomProduct = (product) => {
    const normalized = normalizeProduct({
      ...product,
      id: product.id || `admin-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      source: "admin",
    });
    const nextProducts = [
      normalized,
      ...readCustomProducts().filter((item) => item.id !== normalized.id),
    ];
    writeJson(PRODUCTS_KEY, nextProducts);
    return normalized;
  };

  const readOrders = () => {
    const orders = readJson(ORDERS_KEY, []);
    return Array.isArray(orders) ? orders.filter((order) => order?.id && Array.isArray(order.items)) : [];
  };

  const writeOrders = (orders) => writeJson(ORDERS_KEY, orders);

  const saveOrder = (order) => {
    const nextOrders = [order, ...readOrders().filter((item) => item.id !== order.id)];
    writeOrders(nextOrders);
    return order;
  };

  return {
    ORDERS_KEY,
    PRODUCTS_KEY,
    defaultProducts,
    foodCategories,
    getProducts,
    getPetCopy,
    getCategoryLabel,
    productImages,
    readCustomProducts,
    readOrders,
    saveCustomProduct,
    saveOrder,
  };
})();

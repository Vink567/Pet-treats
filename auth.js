const USERS_KEY = "lanhe-users";
const CURRENT_USER_KEY = "lanhe-current-user";
const GUEST_KEY = "lanhe-guest";

const authTabs = document.querySelectorAll("[data-auth-tab]");
const authPanels = document.querySelectorAll("[data-auth-panel]");
const loginForm = document.querySelector("[data-login-form]");
const registerForm = document.querySelector("[data-register-form]");
const guestButton = document.querySelector("[data-guest-entry]");
const toast = document.querySelector("[data-toast]");

const readUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || {};
  } catch {
    return {};
  }
};

const writeUsers = (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users));

const getRedirectTarget = () => {
  const params = new URLSearchParams(window.location.search);
  const target = params.get("redirect") || "index.html#top";
  return /^https?:\/\//i.test(target) ? "index.html#top" : target;
};

const goToStore = () => {
  window.location.href = getRedirectTarget();
};

let toastTimer;
const showToast = (message) => {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 1800);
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

const setActiveTab = (tab) => {
  authTabs.forEach((button) => {
    const isActive = button.dataset.authTab === tab;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  authPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.authPanel === tab);
  });
};

authTabs.forEach((button) => {
  button.addEventListener("click", () => setActiveTab(button.dataset.authTab));
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = loginForm.elements.email.value.trim().toLowerCase();
  const password = loginForm.elements.password.value;
  const user = normalizeUser(readUsers()[email]);

  if (!user || user.password !== password) {
    showToast("邮箱或密码不正确");
    return;
  }

  const users = readUsers();
  users[email] = user;
  writeUsers(users);
  localStorage.setItem(CURRENT_USER_KEY, email);
  localStorage.removeItem(GUEST_KEY);
  loginForm.reset();
  goToStore();
});

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const users = readUsers();
  const name = registerForm.elements.name.value.trim();
  const email = registerForm.elements.email.value.trim().toLowerCase();
  const password = registerForm.elements.password.value;
  const confirmPassword = registerForm.elements.confirmPassword.value;

  if (password.length < 6) {
    showToast("密码至少需要 6 位");
    return;
  }

  if (password !== confirmPassword) {
    showToast("两次输入的密码不一致");
    return;
  }

  if (users[email]) {
    showToast("这个邮箱已经注册过");
    return;
  }

  users[email] = { name, email, password, addresses: [], defaultAddressId: null };
  writeUsers(users);
  localStorage.setItem(CURRENT_USER_KEY, email);
  localStorage.removeItem(GUEST_KEY);
  registerForm.reset();
  goToStore();
});

guestButton.addEventListener("click", () => {
  localStorage.removeItem(CURRENT_USER_KEY);
  localStorage.setItem(GUEST_KEY, "1");
  goToStore();
});

if (localStorage.getItem(CURRENT_USER_KEY)) {
  goToStore();
} else {
  setActiveTab("login");
}

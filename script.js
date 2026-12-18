let catalogData = null;
let products = [];
let categoryButtons = [];
let allCategoryBtn = null;

let selectedCategory = "Все товары";
let sortDirection = "";
let searchQuery = "";
let minPrice = null;
let maxPrice = null;
let selectedProduct = null;
let cart = [];
let profile = null;
let isLoggedIn = false;
let orders = [];
let bank = null;
let orderAdmin = [];
let isAdmin = false;
let editingProductId = null;
let dataError = false;

const GOOGLE_CLIENT_ID = "469964262613-3rqati8cq3ftbpss71q45q7a9d6rhft8.apps.googleusercontent.com";

const catalog = document.querySelector("#catalog");
const counter = document.querySelector("#counter");
const filterMessage = document.querySelector("#filterMessage");
const categoryButtonsBox = document.querySelector("#categoryButtons");

const searchInput = document.querySelector("#searchInput");
const minPriceInput = document.querySelector("#minPriceInput");
const maxPriceInput = document.querySelector("#maxPriceInput");
const applyBtn = document.querySelector("#applyBtn");
const resetBtn = document.querySelector("#resetBtn");

const ascBtn = document.querySelector("#ascBtn");
const descBtn = document.querySelector("#descBtn");
const sortButtons = [ascBtn, descBtn];

const idInput = document.querySelector("#idInput");
const detailsBtn = document.querySelector("#detailsBtn");
const addBtn = document.querySelector("#addBtn");
const productInfo = document.querySelector("#productInfo");
const detailsMessage = document.querySelector("#detailsMessage");

const cartList = document.querySelector("#cartList");
const cartIdInput = document.querySelector("#cartIdInput");
const plusBtn = document.querySelector("#plusBtn");
const minusBtn = document.querySelector("#minusBtn");
const removeBtn = document.querySelector("#removeBtn");
const clearBtn = document.querySelector("#clearBtn");
const cartMessage = document.querySelector("#cartMessage");
const orderSuccess = document.querySelector("#orderSuccess");
const positionsCount = document.querySelector("#positionsCount");
const unitsCount = document.querySelector("#unitsCount");
const totalSum = document.querySelector("#totalSum");
const checkoutBtn = document.querySelector("#checkoutBtn");

const catalogNavBtn = document.querySelector("#catalogNavBtn");
const cartNavBtn = document.querySelector("#cartNavBtn");
const accountNavBtn = document.querySelector("#accountNavBtn");
const bankNavBtn = document.querySelector("#bankNavBtn");
const historyNavBtn = document.querySelector("#historyNavBtn");
const adminNavBtn = document.querySelector("#adminNavBtn");
const navButtons = [catalogNavBtn, cartNavBtn, accountNavBtn, bankNavBtn, historyNavBtn, adminNavBtn];

const catalogSection = document.querySelector("#catalogSection");
const cartSection = document.querySelector("#cartSection");
const checkoutSection = document.querySelector("#checkoutSection");
const accountSection = document.querySelector("#accountSection");
const bankSection = document.querySelector("#bankSection");
const historySection = document.querySelector("#historySection");
const adminSection = document.querySelector("#adminSection");

const authBlock = document.querySelector("#authBlock");
const profileBlock = document.querySelector("#profileBlock");
const profileInfo = document.querySelector("#profileInfo");
const logoutBtn = document.querySelector("#logoutBtn");
const adminModeBtn = document.querySelector("#adminModeBtn");
const registerForm = document.querySelector("#registerForm");
const regNameInput = document.querySelector("#regNameInput");
const regEmailInput = document.querySelector("#regEmailInput");
const loginForm = document.querySelector("#loginForm");
const loginEmailInput = document.querySelector("#loginEmailInput");
const accountMessage = document.querySelector("#accountMessage");
const resetDataBtn = document.querySelector("#resetDataBtn");
const resetMessage = document.querySelector("#resetMessage");

const googleBox = document.querySelector("#googleBox");

const checkoutSummary = document.querySelector("#checkoutSummary");
const checkoutForm = document.querySelector("#checkoutForm");
const recipientInput = document.querySelector("#recipientInput");
const addressInput = document.querySelector("#addressInput");
const paymentInputs = document.querySelectorAll('input[name="payment"]');
const checkoutMessage = document.querySelector("#checkoutMessage");
const backToCartBtn = document.querySelector("#backToCartBtn");

const debitBalanceText = document.querySelector("#debitBalanceText");
const creditAvailableText = document.querySelector("#creditAvailableText");
const creditLimitText = document.querySelector("#creditLimitText");
const creditDebtText = document.querySelector("#creditDebtText");
const topUpForm = document.querySelector("#topUpForm");
const topUpInput = document.querySelector("#topUpInput");
const topUpMessage = document.querySelector("#topUpMessage");
const creditToDebitForm = document.querySelector("#creditToDebitForm");
const creditToDebitInput = document.querySelector("#creditToDebitInput");
const creditToDebitMessage = document.querySelector("#creditToDebitMessage");
const debitToCreditForm = document.querySelector("#debitToCreditForm");
const debitToCreditInput = document.querySelector("#debitToCreditInput");
const debitToCreditMessage = document.querySelector("#debitToCreditMessage");
const bankHistory = document.querySelector("#bankHistory");

const historyMessage = document.querySelector("#historyMessage");
const historyList = document.querySelector("#historyList");

const adminMessage = document.querySelector("#adminMessage");
const adminProductsTabBtn = document.querySelector("#adminProductsTabBtn");
const adminCategoriesTabBtn = document.querySelector("#adminCategoriesTabBtn");
const adminOrdersTabBtn = document.querySelector("#adminOrdersTabBtn");
const adminAnalyticsTabBtn = document.querySelector("#adminAnalyticsTabBtn");
const adminTabButtons = [adminProductsTabBtn, adminCategoriesTabBtn, adminOrdersTabBtn, adminAnalyticsTabBtn];
const adminProductsBlock = document.querySelector("#adminProductsBlock");
const adminCategoriesBlock = document.querySelector("#adminCategoriesBlock");
const adminOrdersBlock = document.querySelector("#adminOrdersBlock");
const adminAnalyticsBlock = document.querySelector("#adminAnalyticsBlock");

const productFormTitle = document.querySelector("#productFormTitle");
const productForm = document.querySelector("#productForm");
const productNameInput = document.querySelector("#productNameInput");
const productCategorySelect = document.querySelector("#productCategorySelect");
const productPriceInput = document.querySelector("#productPriceInput");
const productFormResetBtn = document.querySelector("#productFormResetBtn");
const productFormMessage = document.querySelector("#productFormMessage");
const adminProductsBody = document.querySelector("#adminProductsBody");

const categoryAddForm = document.querySelector("#categoryAddForm");
const categoryAddInput = document.querySelector("#categoryAddInput");
const categoryAddMessage = document.querySelector("#categoryAddMessage");
const categoryRenameForm = document.querySelector("#categoryRenameForm");
const renameCategorySelect = document.querySelector("#renameCategorySelect");
const renameCategoryInput = document.querySelector("#renameCategoryInput");
const categoryRenameMessage = document.querySelector("#categoryRenameMessage");
const adminCategoriesList = document.querySelector("#adminCategoriesList");
const categoryListMessage = document.querySelector("#categoryListMessage");

const adminPaymentFilter = document.querySelector("#adminPaymentFilter");
const adminStageFilter = document.querySelector("#adminStageFilter");
const adminOrdersMessage = document.querySelector("#adminOrdersMessage");
const adminOrdersList = document.querySelector("#adminOrdersList");

const analyticsMessage = document.querySelector("#analyticsMessage");
const analyticsPanel = document.querySelector("#analyticsPanel");
const analyticsRating = document.querySelector("#analyticsRating");

function setActiveButton(buttons, activeButton) {
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  activeButton.classList.add("active");
}

function showSection(section, navButton) {
  catalogSection.classList.add("hidden");
  cartSection.classList.add("hidden");
  checkoutSection.classList.add("hidden");
  accountSection.classList.add("hidden");
  bankSection.classList.add("hidden");
  historySection.classList.add("hidden");
  adminSection.classList.add("hidden");
  section.classList.remove("hidden");
  setActiveButton(navButtons, navButton);
}

function showAdminTab(block, tabButton) {
  adminProductsBlock.classList.add("hidden");
  adminCategoriesBlock.classList.add("hidden");
  adminOrdersBlock.classList.add("hidden");
  adminAnalyticsBlock.classList.add("hidden");
  block.classList.remove("hidden");
  setActiveButton(adminTabButtons, tabButton);
}

function showMessage(element, text, isOk) {
  element.textContent = text;
  if (isOk) {
    element.classList.add("ok");
  } else {
    element.classList.remove("ok");
  }
}

function formatPrice(price) {
  return price.toLocaleString("ru-RU") + " ₽";
}

function formatAverage(value) {
  return value.toLocaleString("ru-RU", { maximumFractionDigits: 2 }) + " ₽";
}

function parseAmount(text) {
  if (text === "") {
    return null;
  }
  let value = Number(text);
  if (!Number.isSafeInteger(value) || value <= 0) {
    return null;
  }
  return value;
}

function readAmount(input) {
  return parseAmount(input.value.trim());
}

function findProductById(id) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      return products[i];
    }
  }
  return null;
}

function findCartItem(productId) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].productId === productId) {
      return cart[i];
    }
  }
  return null;
}

function removeCartItem(productId) {
  let newCart = [];
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].productId !== productId) {
      newCart.push(cart[i]);
    }
  }
  cart = newCart;
}

function calculateTotal() {
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    let product = findProductById(cart[i].productId);
    if (product !== null) {
      total += product.price * cart[i].quantity;
    }
  }
  return total;
}

function nextOrderId() {
  let maxId = 0;
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].id > maxId) {
      maxId = orders[i].id;
    }
  }
  return maxId + 1;
}

function findOrderById(id) {
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].id === id) {
      return orders[i];
    }
  }
  return null;
}

function getStage(orderId) {
  for (let i = 0; i < orderAdmin.length; i++) {
    if (orderAdmin[i].orderId === orderId) {
      return orderAdmin[i].fulfillmentStatus;
    }
  }
  return "NEW";
}

function isOrderPaid(orderId) {
  if (bank === null) {
    return false;
  }
  for (let i = 0; i < bank.transactions.length; i++) {
    let transaction = bank.transactions[i];
    if (transaction.orderId === orderId && (transaction.type === "PAYMENT_DEBIT" || transaction.type === "PAYMENT_CREDIT")) {
      return true;
    }
  }
  return false;
}

function saveProfile() {
  localStorage.setItem("os_profile", JSON.stringify(profile));
}

function saveCart() {
  localStorage.setItem("os_cart", JSON.stringify(cart));
}

function saveOrders() {
  try {
    localStorage.setItem("os_orders", JSON.stringify(orders));
    return true;
  } catch (error) {
    return false;
  }
}

function saveBank(state) {
  try {
    localStorage.setItem("os_bank", JSON.stringify(state));
    return true;
  } catch (error) {
    return false;
  }
}

function saveCatalog(state) {
  try {
    localStorage.setItem("os_catalog", JSON.stringify(state));
    return true;
  } catch (error) {
    return false;
  }
}

function saveOrderAdmin(state) {
  try {
    localStorage.setItem("os_order_admin", JSON.stringify(state));
    return true;
  } catch (error) {
    return false;
  }
}

function loadData() {
  try {
    let profileText = localStorage.getItem("os_profile");
    if (profileText !== null) {
      profile = JSON.parse(profileText);
    }
    let cartText = localStorage.getItem("os_cart");
    if (cartText !== null) {
      cart = JSON.parse(cartText);
    }
    let ordersText = localStorage.getItem("os_orders");
    if (ordersText !== null) {
      orders = JSON.parse(ordersText);
    }
    let adminText = localStorage.getItem("os_order_admin");
    if (adminText !== null) {
      orderAdmin = JSON.parse(adminText);
    }
  } catch (error) {
    dataError = true;
    accountMessage.textContent = "Сохранённые данные повреждены";
  }
}

function loadBank() {
  let text = localStorage.getItem("os_bank");
  if (text === null) {
    bank = {
      userEmail: profile.email,
      debitBalance: 10000,
      creditLimit: 30000,
      creditDebt: 0,
      transactions: []
    };
    saveBank(bank);
    return;
  }
  try {
    let data = JSON.parse(text);
    if (data.userEmail !== profile.email) {
      bank = null;
      showMessage(topUpMessage, "Сохранённые счета принадлежат другому профилю", false);
      return;
    }
    bank = data;
  } catch (error) {
    bank = null;
    dataError = true;
    showMessage(topUpMessage, "Сохранённые счета повреждены", false);
  }
}

async function loadCatalog() {
  let saved = localStorage.getItem("os_catalog");
  if (saved !== null) {
    try {
      let data = JSON.parse(saved);
      if (!Array.isArray(data.products) || !Array.isArray(data.categories)) {
        throw new Error("bad catalog");
      }
      catalogData = data;
    } catch (error) {
      catalogData = null;
      dataError = true;
      catalog.textContent = "Сохранённый каталог повреждён. Он не перезаписан начальными товарами.";
    }
    return;
  }
  try {
    const response = await fetch("./products.json");
    if (!response.ok) {
      throw new Error("HTTP error: " + response.status);
    }
    const data = await response.json();
    let list = [];
    let maxId = 0;
    for (let i = 0; i < data.products.length; i++) {
      let item = data.products[i];
      list.push({ id: item.id, name: item.name, category: item.category, price: item.price, isArchived: false });
      if (item.id > maxId) {
        maxId = item.id;
      }
    }
    catalogData = { products: list, categories: ["Электроника", "Одежда", "Дом"], nextProductId: maxId + 1 };
    saveCatalog(catalogData);
  } catch (error) {
    catalogData = null;
    catalog.textContent = "Не удалось загрузить товары. Откройте страницу через локальный сервер";
    cartList.textContent = "Корзина недоступна: каталог не загружен";
  }
}

function applyCatalog(newCatalog) {
  catalogData = newCatalog;
  products = catalogData.products;
  if (selectedCategory !== "Все товары" && catalogData.categories.indexOf(selectedCategory) === -1) {
    selectedCategory = "Все товары";
  }
  if (selectedProduct !== null) {
    selectedProduct = findProductById(selectedProduct.id);
    if (selectedProduct === null) {
      productInfo.textContent = "Товар не выбран";
    }
  }
  renderCategoryButtons();
  renderCategoryControls();
  updateCatalog();
  updateCart();
  renderAdminProducts();
  renderAdminCategories();
  renderAnalytics();
}

function renderCategoryButtons() {
  categoryButtonsBox.textContent = "";
  categoryButtons = [];
  let names = ["Все товары"];
  if (catalogData !== null) {
    for (let i = 0; i < catalogData.categories.length; i++) {
      names.push(catalogData.categories[i]);
    }
  }
  for (let i = 0; i < names.length; i++) {
    let name = names[i];
    let button = document.createElement("button");
    button.textContent = name;
    if (name === selectedCategory) {
      button.classList.add("active");
    }
    if (name === "Все товары") {
      allCategoryBtn = button;
    }
    button.addEventListener("click", function () {
      selectedCategory = name;
      setActiveButton(categoryButtons, button);
      updateCatalog();
    });
    categoryButtonsBox.appendChild(button);
    categoryButtons.push(button);
  }
}

function renderCategoryControls() {
  let categories = [];
  if (catalogData !== null) {
    categories = catalogData.categories;
  }
  let keptProduct = productCategorySelect.value;
  let keptRename = renameCategorySelect.value;
  productCategorySelect.textContent = "";
  renameCategorySelect.textContent = "";
  for (let i = 0; i < categories.length; i++) {
    let option = document.createElement("option");
    option.value = categories[i];
    option.textContent = categories[i];
    productCategorySelect.appendChild(option);
    let option2 = document.createElement("option");
    option2.value = categories[i];
    option2.textContent = categories[i];
    renameCategorySelect.appendChild(option2);
  }
  if (categories.indexOf(keptProduct) !== -1) {
    productCategorySelect.value = keptProduct;
  }
  if (categories.indexOf(keptRename) !== -1) {
    renameCategorySelect.value = keptRename;
  }
}

function showProducts(list) {
  counter.textContent = "Всего товаров: " + list.length;

  if (list.length === 0) {
    catalog.textContent = "Товары не найдены";
    return;
  }

  let text = "";
  for (let i = 0; i < list.length; i++) {
    text += "ID " + list[i].id + " | " + list[i].name + " | " + list[i].category + " | " + formatPrice(list[i].price) + "\n";
  }
  catalog.textContent = text;
}

function updateCatalog() {
  let visibleProducts = [];

  for (let i = 0; i < products.length; i++) {
    let product = products[i];
    if (product.isArchived) {
      continue;
    }
    let matchesCategory = selectedCategory === "Все товары" || product.category === selectedCategory;
    let matchesSearch = product.name.toLowerCase().includes(searchQuery);
    let matchesMin = minPrice === null || product.price >= minPrice;
    let matchesMax = maxPrice === null || product.price <= maxPrice;

    if (matchesCategory && matchesSearch && matchesMin && matchesMax) {
      visibleProducts.push(product);
    }
  }

  if (sortDirection === "asc") {
    visibleProducts.sort(function (a, b) {
      return a.price - b.price;
    });
  }

  if (sortDirection === "desc") {
    visibleProducts.sort(function (a, b) {
      return b.price - a.price;
    });
  }

  showProducts(visibleProducts);
}

function updateCart() {
  orderSuccess.textContent = "";
  let text = "";
  let units = 0;
  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    let product = findProductById(cart[i].productId);
    if (product === null) {
      continue;
    }
    let lineTotal = product.price * cart[i].quantity;
    text += "ID " + product.id + " | " + product.name + " | " + formatPrice(product.price) + " × " + cart[i].quantity + " = " + formatPrice(lineTotal);
    if (product.isArchived) {
      text += " | недоступен";
    }
    text += "\n";
    units += cart[i].quantity;
    total += lineTotal;
  }

  if (cart.length === 0) {
    cartList.textContent = "Корзина пуста";
  } else {
    cartList.textContent = text;
  }

  positionsCount.textContent = "Позиций: " + cart.length;
  unitsCount.textContent = "Единиц: " + units;
  totalSum.textContent = "ИТОГО: " + formatPrice(total);
}

function renderAccount() {
  if (isLoggedIn && profile !== null) {
    authBlock.classList.add("hidden");
    profileBlock.classList.remove("hidden");
    let count = 0;
    for (let i = 0; i < orders.length; i++) {
      if (orders[i].userEmail === profile.email) {
        count += 1;
      }
    }
    let text = "Имя: " + profile.name + "\nEmail: " + profile.email;
    if (profile.provider === "google") {
      text += "\nВход: Google (OAuth)";
    }
    text += "\nЗаказов: " + count;
    if (count === 0) {
      text += "\nУ вас пока нет заказов";
    }
    if (isAdmin) {
      text += "\nРежим администратора включён";
    }
    profileInfo.textContent = text;
    if (isAdmin) {
      adminModeBtn.textContent = "Выключить режим администратора";
    } else {
      adminModeBtn.textContent = "Режим администратора";
    }
  } else {
    authBlock.classList.remove("hidden");
    profileBlock.classList.add("hidden");
    resetMessage.textContent = "";
  }
}

function renderBank() {
  if (bank === null) {
    debitBalanceText.textContent = "—";
    creditAvailableText.textContent = "—";
    creditLimitText.textContent = "—";
    creditDebtText.textContent = "—";
    bankHistory.textContent = "Операций пока нет";
    return;
  }
  debitBalanceText.textContent = formatPrice(bank.debitBalance);
  creditAvailableText.textContent = formatPrice(bank.creditLimit - bank.creditDebt);
  creditLimitText.textContent = formatPrice(bank.creditLimit);
  creditDebtText.textContent = formatPrice(bank.creditDebt);

  let text = "";
  for (let i = bank.transactions.length - 1; i >= 0; i--) {
    let transaction = bank.transactions[i];
    text += "№" + transaction.id + " " + transaction.type + " | " + new Date(transaction.createdAt).toLocaleString("ru-RU") + "\n";
    text += "Сумма: " + formatPrice(transaction.amount) + " | Проценты: " + formatPrice(transaction.interest);
    if (transaction.orderId !== null) {
      text += " | Заказ №" + transaction.orderId;
    }
    text += "\nПосле: Debit " + formatPrice(transaction.debitAfter) + " | Долг " + formatPrice(transaction.debtAfter) + "\n\n";
  }
  if (text === "") {
    bankHistory.textContent = "Операций пока нет";
  } else {
    bankHistory.textContent = text;
  }
}

function renderHistory() {
  historyList.textContent = "";
  if (profile === null) {
    historyList.textContent = "У вас пока нет заказов";
    return;
  }
  let shown = 0;
  for (let i = orders.length - 1; i >= 0; i--) {
    let order = orders[i];
    if (order.userEmail !== profile.email) {
      continue;
    }
    shown += 1;
    let paid = isOrderPaid(order.id);
    let status = "DEMO_CREATED";
    if (paid) {
      status = "DEMO_PAID";
    }

    let item = document.createElement("div");
    item.className = "order-item";

    let info = document.createElement("div");
    info.className = "panel";
    let text = "Заказ №" + order.id + " | " + new Date(order.createdAt).toLocaleString("ru-RU") + " | " + order.paymentMethod + " | " + status + "\n";
    for (let j = 0; j < order.items.length; j++) {
      let line = order.items[j];
      text += line.name + " × " + line.quantity + " = " + formatPrice(line.price * line.quantity) + "\n";
    }
    text += "Итого: " + formatPrice(order.total) + "\nСтадия: " + getStage(order.id);
    info.textContent = text;
    item.appendChild(info);

    if (!paid) {
      let payButton = document.createElement("button");
      payButton.className = "pay-btn";
      payButton.textContent = "Оплатить";
      let orderId = order.id;
      payButton.addEventListener("click", function () {
        payOrder(orderId);
      });
      item.appendChild(payButton);
    }

    historyList.appendChild(item);
  }
  if (shown === 0) {
    historyList.textContent = "У вас пока нет заказов";
  }
}

function renderCheckoutSummary() {
  let text = "";
  for (let i = 0; i < cart.length; i++) {
    let product = findProductById(cart[i].productId);
    if (product === null) {
      continue;
    }
    text += product.name + " × " + cart[i].quantity + " = " + formatPrice(product.price * cart[i].quantity);
    if (product.isArchived) {
      text += " | недоступен";
    }
    text += "\n";
  }
  text += "Итого: " + formatPrice(calculateTotal());
  checkoutSummary.textContent = text;
}

function nextTransactionId() {
  let maxId = 0;
  for (let i = 0; i < bank.transactions.length; i++) {
    if (bank.transactions[i].id > maxId) {
      maxId = bank.transactions[i].id;
    }
  }
  return maxId + 1;
}

function createTransaction(type, amount, interest, orderId, debitAfter, debtAfter) {
  return {
    id: nextTransactionId(),
    createdAt: new Date().toISOString(),
    type: type,
    amount: amount,
    interest: interest,
    orderId: orderId,
    debitAfter: debitAfter,
    debtAfter: debtAfter
  };
}

function buildBank(newDebit, newDebt, transaction) {
  return {
    userEmail: bank.userEmail,
    debitBalance: newDebit,
    creditLimit: bank.creditLimit,
    creditDebt: newDebt,
    transactions: bank.transactions.concat([transaction])
  };
}

function refreshAdmin() {
  if (!isAdmin) {
    return;
  }
  renderAdminProducts();
  renderAdminCategories();
  renderAdminOrders();
  renderAnalytics();
}

function commitBank(newBank, messageElement, successText) {
  if (!saveBank(newBank)) {
    showMessage(messageElement, "Не удалось сохранить счета", false);
    return false;
  }
  bank = newBank;
  renderBank();
  renderHistory();
  refreshAdmin();
  showMessage(messageElement, successText, true);
  return true;
}

function payOrder(orderId) {
  if (!isLoggedIn || profile === null || bank === null) {
    showMessage(historyMessage, "Сначала войдите в личный кабинет", false);
    return;
  }
  let order = findOrderById(orderId);
  if (order === null || order.userEmail !== profile.email) {
    showMessage(historyMessage, "Заказ не найден", false);
    return;
  }
  if (isOrderPaid(orderId)) {
    showMessage(historyMessage, "Заказ уже оплачен", false);
    return;
  }
  if (order.paymentMethod !== "Debit" && order.paymentMethod !== "Credit") {
    showMessage(historyMessage, "Неверный способ оплаты", false);
    return;
  }
  let total = order.total;
  if (!Number.isSafeInteger(total) || total <= 0) {
    showMessage(historyMessage, "Неверная сумма заказа", false);
    return;
  }

  let newDebit = bank.debitBalance;
  let newDebt = bank.creditDebt;
  let interest = 0;
  let type = "";

  if (order.paymentMethod === "Debit") {
    if (total > bank.debitBalance) {
      showMessage(historyMessage, "Недостаточно средств на Debit", false);
      return;
    }
    newDebit = bank.debitBalance - total;
    type = "PAYMENT_DEBIT";
  } else {
    interest = Math.round(total * 0.1);
    if (total + interest > bank.creditLimit - bank.creditDebt) {
      showMessage(historyMessage, "Недостаточно доступного кредита с учётом процентов", false);
      return;
    }
    newDebt = bank.creditDebt + total + interest;
    type = "PAYMENT_CREDIT";
  }

  let transaction = createTransaction(type, total, interest, orderId, newDebit, newDebt);
  let newBank = buildBank(newDebit, newDebt, transaction);
  if (!saveBank(newBank)) {
    showMessage(historyMessage, "Не удалось сохранить оплату", false);
    return;
  }
  bank = newBank;
  renderBank();
  renderHistory();
  refreshAdmin();
  showMessage(historyMessage, "Учебная оплата выполнена", true);
}

function renderAdminProducts() {
  adminProductsBody.textContent = "";
  if (catalogData === null) {
    return;
  }
  for (let i = 0; i < products.length; i++) {
    let product = products[i];
    let row = document.createElement("tr");

    let cellId = document.createElement("td");
    cellId.textContent = product.id;
    row.appendChild(cellId);

    let cellName = document.createElement("td");
    cellName.textContent = product.name;
    row.appendChild(cellName);

    let cellCategory = document.createElement("td");
    cellCategory.textContent = product.category;
    row.appendChild(cellCategory);

    let cellPrice = document.createElement("td");
    cellPrice.textContent = formatPrice(product.price);
    row.appendChild(cellPrice);

    let cellState = document.createElement("td");
    if (product.isArchived) {
      cellState.textContent = "Архив";
      cellState.className = "badge-warn";
    } else {
      cellState.textContent = "Активен";
      cellState.className = "badge-ok";
    }
    row.appendChild(cellState);

    let cellActions = document.createElement("td");
    let productId = product.id;

    let editButton = document.createElement("button");
    editButton.className = "row-btn";
    editButton.textContent = "Выбрать";
    editButton.addEventListener("click", function () {
      let current = findProductById(productId);
      if (current === null) {
        showMessage(productFormMessage, "Товар не найден", false);
        return;
      }
      editingProductId = productId;
      productFormTitle.textContent = "Редактирование товара ID " + productId;
      productNameInput.value = current.name;
      productCategorySelect.value = current.category;
      productPriceInput.value = current.price;
      showMessage(productFormMessage, "", true);
    });
    cellActions.appendChild(editButton);

    let archiveButton = document.createElement("button");
    archiveButton.className = "row-btn";
    if (product.isArchived) {
      archiveButton.textContent = "Вернуть";
    } else {
      archiveButton.textContent = "Архив";
    }
    archiveButton.addEventListener("click", function () {
      toggleArchive(productId);
    });
    cellActions.appendChild(archiveButton);

    let deleteButton = document.createElement("button");
    deleteButton.className = "row-btn";
    deleteButton.textContent = "Удалить";
    deleteButton.addEventListener("click", function () {
      deleteProduct(productId);
    });
    cellActions.appendChild(deleteButton);

    row.appendChild(cellActions);
    adminProductsBody.appendChild(row);
  }
}

function toggleArchive(productId) {
  if (!isAdmin) {
    showMessage(adminMessage, "Включите режим администратора", false);
    return;
  }
  let list = [];
  let found = false;
  for (let i = 0; i < products.length; i++) {
    let product = products[i];
    if (product.id === productId) {
      list.push({ id: product.id, name: product.name, category: product.category, price: product.price, isArchived: !product.isArchived });
      found = true;
    } else {
      list.push({ id: product.id, name: product.name, category: product.category, price: product.price, isArchived: product.isArchived });
    }
  }
  if (!found) {
    showMessage(adminMessage, "Товар не найден", false);
    return;
  }
  let newCatalog = { products: list, categories: catalogData.categories, nextProductId: catalogData.nextProductId };
  if (!saveCatalog(newCatalog)) {
    showMessage(adminMessage, "Не удалось сохранить каталог", false);
    return;
  }
  applyCatalog(newCatalog);
  showMessage(adminMessage, "Состояние товара изменено", true);
}

function deleteProduct(productId) {
  if (!isAdmin) {
    showMessage(adminMessage, "Включите режим администратора", false);
    return;
  }
  if (findCartItem(productId) !== null) {
    showMessage(adminMessage, "Товар есть в корзине. Удалите позицию или используйте архив", false);
    return;
  }
  for (let i = 0; i < orders.length; i++) {
    for (let j = 0; j < orders[i].items.length; j++) {
      if (orders[i].items[j].productId === productId) {
        showMessage(adminMessage, "Товар встречается в заказах. Используйте архив", false);
        return;
      }
    }
  }
  if (!confirm("Удалить товар ID " + productId + " окончательно?")) {
    return;
  }
  let list = [];
  for (let i = 0; i < products.length; i++) {
    if (products[i].id !== productId) {
      let product = products[i];
      list.push({ id: product.id, name: product.name, category: product.category, price: product.price, isArchived: product.isArchived });
    }
  }
  let newCatalog = { products: list, categories: catalogData.categories, nextProductId: catalogData.nextProductId };
  if (!saveCatalog(newCatalog)) {
    showMessage(adminMessage, "Не удалось сохранить каталог", false);
    return;
  }
  applyCatalog(newCatalog);
  showMessage(adminMessage, "Товар удалён. ID больше не используется", true);
}

function renderAdminCategories() {
  adminCategoriesList.textContent = "";
  if (catalogData === null) {
    return;
  }
  for (let i = 0; i < catalogData.categories.length; i++) {
    let name = catalogData.categories[i];
    let count = 0;
    for (let j = 0; j < products.length; j++) {
      if (products[j].category === name) {
        count += 1;
      }
    }
    let row = document.createElement("div");
    row.className = "category-row";
    let label = document.createElement("span");
    label.textContent = name + " — товаров: " + count;
    row.appendChild(label);
    let deleteButton = document.createElement("button");
    deleteButton.className = "row-btn";
    deleteButton.textContent = "Удалить";
    deleteButton.addEventListener("click", function () {
      deleteCategory(name);
    });
    row.appendChild(deleteButton);
    adminCategoriesList.appendChild(row);
  }
}

function deleteCategory(name) {
  if (!isAdmin) {
    showMessage(categoryListMessage, "Включите режим администратора", false);
    return;
  }
  for (let i = 0; i < products.length; i++) {
    if (products[i].category === name) {
      showMessage(categoryListMessage, "Категория содержит товары. Сначала перенесите их", false);
      return;
    }
  }
  let categories = [];
  for (let i = 0; i < catalogData.categories.length; i++) {
    if (catalogData.categories[i] !== name) {
      categories.push(catalogData.categories[i]);
    }
  }
  let newCatalog = { products: catalogData.products, categories: categories, nextProductId: catalogData.nextProductId };
  if (!saveCatalog(newCatalog)) {
    showMessage(categoryListMessage, "Не удалось сохранить каталог", false);
    return;
  }
  applyCatalog(newCatalog);
  showMessage(categoryListMessage, "Категория удалена", true);
}

function renderAdminOrders() {
  adminOrdersList.textContent = "";
  let paymentFilter = adminPaymentFilter.value;
  let stageFilter = adminStageFilter.value;
  let shown = 0;

  for (let i = orders.length - 1; i >= 0; i--) {
    let order = orders[i];
    let paid = isOrderPaid(order.id);
    let stage = getStage(order.id);

    if (paymentFilter === "PAID" && !paid) {
      continue;
    }
    if (paymentFilter === "UNPAID" && paid) {
      continue;
    }
    if (stageFilter !== "ALL" && stage !== stageFilter) {
      continue;
    }
    shown += 1;

    let item = document.createElement("div");
    item.className = "order-item";
    let info = document.createElement("div");
    info.className = "panel";
    let status = "DEMO_CREATED";
    if (paid) {
      status = "DEMO_PAID";
    }
    let text = "Заказ №" + order.id + " | " + new Date(order.createdAt).toLocaleString("ru-RU") + "\n";
    text += "Покупатель: " + order.userEmail + "\n";
    for (let j = 0; j < order.items.length; j++) {
      let line = order.items[j];
      text += line.name + " × " + line.quantity + " = " + formatPrice(line.price * line.quantity) + "\n";
    }
    text += "Итого: " + formatPrice(order.total) + " | " + order.paymentMethod + " | " + status + " | " + stage;
    info.textContent = text;
    item.appendChild(info);

    let controls = document.createElement("div");
    controls.className = "stage-row";
    let select = document.createElement("select");
    let stages = ["NEW", "PROCESSING", "SHIPPED", "COMPLETED"];
    for (let j = 0; j < stages.length; j++) {
      let option = document.createElement("option");
      option.value = stages[j];
      option.textContent = stages[j];
      select.appendChild(option);
    }
    select.value = stage;
    controls.appendChild(select);

    let applyButton = document.createElement("button");
    applyButton.className = "row-btn";
    applyButton.textContent = "Применить стадию";
    let orderId = order.id;
    applyButton.addEventListener("click", function () {
      changeStage(orderId, select.value);
    });
    controls.appendChild(applyButton);
    item.appendChild(controls);

    adminOrdersList.appendChild(item);
  }

  if (shown === 0) {
    adminOrdersList.textContent = "Заказов не найдено";
  }
}

function changeStage(orderId, target) {
  if (!isAdmin) {
    showMessage(adminOrdersMessage, "Включите режим администратора", false);
    return;
  }
  let order = findOrderById(orderId);
  if (order === null) {
    showMessage(adminOrdersMessage, "Заказ не найден", false);
    return;
  }
  let current = getStage(orderId);
  if (target === current) {
    showMessage(adminOrdersMessage, "Стадия не изменилась", false);
    return;
  }
  if (current === "COMPLETED") {
    showMessage(adminOrdersMessage, "Заказ завершён, обратные переходы запрещены", false);
    return;
  }
  let allowed = "";
  if (current === "NEW") {
    allowed = "PROCESSING";
  }
  if (current === "PROCESSING") {
    allowed = "SHIPPED";
  }
  if (current === "SHIPPED") {
    allowed = "COMPLETED";
  }
  if (target !== allowed) {
    showMessage(adminOrdersMessage, "Переход запрещён: только вперёд на один шаг", false);
    return;
  }
  if (target === "PROCESSING" && !isOrderPaid(orderId)) {
    showMessage(adminOrdersMessage, "Заказ не оплачен, обработка недоступна", false);
    return;
  }

  let list = [];
  let found = false;
  for (let i = 0; i < orderAdmin.length; i++) {
    if (orderAdmin[i].orderId === orderId) {
      list.push({ orderId: orderId, fulfillmentStatus: target });
      found = true;
    } else {
      list.push(orderAdmin[i]);
    }
  }
  if (!found) {
    list.push({ orderId: orderId, fulfillmentStatus: target });
  }
  if (!saveOrderAdmin(list)) {
    showMessage(adminOrdersMessage, "Не удалось сохранить стадию", false);
    return;
  }
  orderAdmin = list;
  renderAdminOrders();
  renderHistory();
  showMessage(adminOrdersMessage, "Стадия обновлена: " + target, true);
}

function renderAnalytics() {
  if (dataError || bank === null || catalogData === null) {
    analyticsMessage.textContent = "Расчёт недоступен: данные магазина или банка повреждены";
    analyticsMessage.classList.remove("ok");
    analyticsPanel.textContent = "Нет достоверных данных для расчёта";
    analyticsRating.textContent = "Продаж пока нет";
    return;
  }
  analyticsMessage.textContent = "";

  let active = 0;
  let archived = 0;
  for (let i = 0; i < products.length; i++) {
    if (products[i].isArchived) {
      archived += 1;
    } else {
      active += 1;
    }
  }

  let paidIds = [];
  for (let i = 0; i < bank.transactions.length; i++) {
    let transaction = bank.transactions[i];
    if (transaction.orderId === null) {
      continue;
    }
    if (transaction.type !== "PAYMENT_DEBIT" && transaction.type !== "PAYMENT_CREDIT") {
      continue;
    }
    if (findOrderById(transaction.orderId) === null) {
      continue;
    }
    if (paidIds.indexOf(transaction.orderId) === -1) {
      paidIds.push(transaction.orderId);
    }
  }

  let totalOrders = orders.length;
  let paidCount = 0;
  let sales = 0;
  let units = 0;
  let groups = [];

  for (let i = 0; i < orders.length; i++) {
    let order = orders[i];
    if (paidIds.indexOf(order.id) === -1) {
      continue;
    }
    paidCount += 1;
    sales += order.total;
    for (let j = 0; j < order.items.length; j++) {
      let line = order.items[j];
      units += line.quantity;
      let group = null;
      for (let k = 0; k < groups.length; k++) {
        if (groups[k].productId === line.productId) {
          group = groups[k];
        }
      }
      if (group === null) {
        groups.push({ productId: line.productId, name: line.name, quantity: line.quantity });
      } else {
        group.quantity += line.quantity;
      }
    }
  }

  let unpaidCount = totalOrders - paidCount;
  let average = 0;
  if (paidCount > 0) {
    average = sales / paidCount;
  }

  let text = "Активные товары: " + active + "\n";
  text += "Архивные товары: " + archived + "\n";
  text += "Всего заказов: " + totalOrders + "\n";
  text += "Оплаченные: " + paidCount + "\n";
  text += "Неоплаченные: " + unpaidCount + "\n";
  text += "Сумма продаж: " + formatPrice(sales) + "\n";
  text += "Средний чек: " + formatAverage(average) + "\n";
  text += "Продано единиц: " + units;
  analyticsPanel.textContent = text;

  groups.sort(function (a, b) {
    if (b.quantity !== a.quantity) {
      return b.quantity - a.quantity;
    }
    return a.productId - b.productId;
  });

  if (groups.length === 0) {
    analyticsRating.textContent = "Продаж пока нет";
    return;
  }
  let ratingText = "";
  let limit = groups.length;
  if (limit > 5) {
    limit = 5;
  }
  for (let i = 0; i < limit; i++) {
    ratingText += "ID " + groups[i].productId + " | " + groups[i].name + " | " + groups[i].quantity + " шт.\n";
  }
  analyticsRating.textContent = ratingText;
}

function decodeGoogleToken(token) {
  let payload = token.split(".")[1];
  let json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
  let bytes = Uint8Array.from(json, function (char) {
    return char.charCodeAt(0);
  });
  return JSON.parse(new TextDecoder().decode(bytes));
}

function handleGoogleCredential(response) {
  let data = decodeGoogleToken(response.credential);
  let email = data.email.toLowerCase();

  if (profile !== null && profile.email !== email) {
    accountMessage.textContent = "Профиль уже создан: " + profile.email + ". Войдите по этому email";
    renderAccount();
    showSection(accountSection, accountNavBtn);
    return;
  }

  if (profile === null) {
    profile = { name: data.name, email: email, provider: "google" };
    saveProfile();
  }

  isLoggedIn = true;
  loadBank();
  accountMessage.textContent = "";
  renderAccount();
  showSection(accountSection, accountNavBtn);
}

function initGoogleLogin() {
  let clientId = GOOGLE_CLIENT_ID.trim();

  if (clientId === "" || clientId.indexOf("ВСТАВЬТЕ") === 0) {
    googleBox.textContent = "Вставьте свой Google Client ID в script.js";
    return;
  }
  if (clientId.indexOf("GOCSPX-") === 0) {
    googleBox.textContent = "Это Client secret. Нужен Client ID, который заканчивается на .apps.googleusercontent.com";
    return;
  }
  if (clientId.indexOf("AIza") === 0) {
    googleBox.textContent = "Это API key. Нужен OAuth Client ID из вкладки Clients";
    return;
  }
  if (!/^[0-9]+-[a-z0-9]+\.apps\.googleusercontent\.com$/i.test(clientId)) {
    googleBox.textContent = "Client ID скопирован неверно: нужна строка вида 1234567890-abc.apps.googleusercontent.com без пробелов и лишних символов";
    return;
  }
  if (typeof google === "undefined" || !google.accounts) {
    googleBox.textContent = "Скрипт Google не загрузился: проверьте интернет";
    return;
  }

  google.accounts.id.initialize({
    client_id: clientId,
    callback: handleGoogleCredential
  });
  google.accounts.id.renderButton(googleBox, {
    theme: "outline",
    size: "medium",
    shape: "rectangular",
    text: "signup_with",
    locale: "ru"
  });
}

function bindEvents() {
  catalogNavBtn.addEventListener("click", function () {
    showSection(catalogSection, catalogNavBtn);
  });

  cartNavBtn.addEventListener("click", function () {
    showSection(cartSection, cartNavBtn);
  });

  accountNavBtn.addEventListener("click", function () {
    renderAccount();
    showSection(accountSection, accountNavBtn);
  });

  bankNavBtn.addEventListener("click", function () {
    if (!isLoggedIn || profile === null) {
      accountMessage.textContent = "Сначала войдите в личный кабинет";
      renderAccount();
      showSection(accountSection, accountNavBtn);
      return;
    }
    renderBank();
    showSection(bankSection, bankNavBtn);
  });

  historyNavBtn.addEventListener("click", function () {
    if (!isLoggedIn || profile === null) {
      accountMessage.textContent = "Сначала войдите в личный кабинет";
      renderAccount();
      showSection(accountSection, accountNavBtn);
      return;
    }
    historyMessage.textContent = "";
    renderHistory();
    showSection(historySection, historyNavBtn);
  });

  adminNavBtn.addEventListener("click", function () {
    if (!isLoggedIn || !isAdmin) {
      accountMessage.textContent = "Войдите и включите режим администратора";
      renderAccount();
      showSection(accountSection, accountNavBtn);
      return;
    }
    adminMessage.textContent = "";
    refreshAdmin();
    showSection(adminSection, adminNavBtn);
  });

  adminModeBtn.addEventListener("click", function () {
    if (!isLoggedIn || profile === null) {
      accountMessage.textContent = "Сначала войдите в личный кабинет";
      return;
    }
    isAdmin = !isAdmin;
    if (isAdmin) {
      adminNavBtn.classList.remove("hidden");
      renderAccount();
      refreshAdmin();
      showSection(adminSection, adminNavBtn);
    } else {
      adminNavBtn.classList.add("hidden");
      renderAccount();
      showSection(accountSection, accountNavBtn);
    }
  });

  adminProductsTabBtn.addEventListener("click", function () {
    renderAdminProducts();
    showAdminTab(adminProductsBlock, adminProductsTabBtn);
  });

  adminCategoriesTabBtn.addEventListener("click", function () {
    renderAdminCategories();
    renderCategoryControls();
    showAdminTab(adminCategoriesBlock, adminCategoriesTabBtn);
  });

  adminOrdersTabBtn.addEventListener("click", function () {
    renderAdminOrders();
    showAdminTab(adminOrdersBlock, adminOrdersTabBtn);
  });

  adminAnalyticsTabBtn.addEventListener("click", function () {
    renderAnalytics();
    showAdminTab(adminAnalyticsBlock, adminAnalyticsTabBtn);
  });

  productForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!isAdmin || catalogData === null) {
      showMessage(productFormMessage, "Включите режим администратора", false);
      return;
    }
    let name = productNameInput.value.trim();
    let category = productCategorySelect.value;
    let price = readAmount(productPriceInput);

    if (name.length < 2) {
      showMessage(productFormMessage, "Название: минимум 2 символа", false);
      return;
    }
    if (catalogData.categories.indexOf(category) === -1) {
      showMessage(productFormMessage, "Выберите существующую категорию", false);
      return;
    }
    if (price === null) {
      showMessage(productFormMessage, "Цена: целое положительное число рублей", false);
      return;
    }

    let list = [];
    let newNext = catalogData.nextProductId;
    let savedId = 0;

    if (editingProductId === null) {
      savedId = newNext;
      newNext = newNext + 1;
      for (let i = 0; i < products.length; i++) {
        let product = products[i];
        list.push({ id: product.id, name: product.name, category: product.category, price: product.price, isArchived: product.isArchived });
      }
      list.push({ id: savedId, name: name, category: category, price: price, isArchived: false });
    } else {
      let found = false;
      for (let i = 0; i < products.length; i++) {
        let product = products[i];
        if (product.id === editingProductId) {
          list.push({ id: product.id, name: name, category: category, price: price, isArchived: product.isArchived });
          savedId = product.id;
          found = true;
        } else {
          list.push({ id: product.id, name: product.name, category: product.category, price: product.price, isArchived: product.isArchived });
        }
      }
      if (!found) {
        showMessage(productFormMessage, "Товар с таким ID не найден", false);
        return;
      }
    }

    let newCatalog = { products: list, categories: catalogData.categories, nextProductId: newNext };
    if (!saveCatalog(newCatalog)) {
      showMessage(productFormMessage, "Не удалось сохранить каталог", false);
      return;
    }
    applyCatalog(newCatalog);

    let note = "Товар сохранён";
    if (findCartItem(savedId) !== null) {
      note = "Товар сохранён. Цена в корзине пересчитана по каталогу";
    }
    showMessage(productFormMessage, note, true);
    editingProductId = null;
    productFormTitle.textContent = "Новый товар";
    productNameInput.value = "";
    productPriceInput.value = "";
  });

  productFormResetBtn.addEventListener("click", function () {
    editingProductId = null;
    productFormTitle.textContent = "Новый товар";
    productNameInput.value = "";
    productPriceInput.value = "";
    showMessage(productFormMessage, "", true);
  });

  categoryAddForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!isAdmin || catalogData === null) {
      showMessage(categoryAddMessage, "Включите режим администратора", false);
      return;
    }
    let name = categoryAddInput.value.trim();
    if (name.length < 2) {
      showMessage(categoryAddMessage, "Название: минимум 2 символа", false);
      return;
    }
    for (let i = 0; i < catalogData.categories.length; i++) {
      if (catalogData.categories[i].toLowerCase() === name.toLowerCase()) {
        showMessage(categoryAddMessage, "Такая категория уже есть", false);
        return;
      }
    }
    let categories = catalogData.categories.concat([name]);
    let newCatalog = { products: catalogData.products, categories: categories, nextProductId: catalogData.nextProductId };
    if (!saveCatalog(newCatalog)) {
      showMessage(categoryAddMessage, "Не удалось сохранить каталог", false);
      return;
    }
    applyCatalog(newCatalog);
    categoryAddInput.value = "";
    showMessage(categoryAddMessage, "Категория добавлена", true);
  });

  categoryRenameForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!isAdmin || catalogData === null) {
      showMessage(categoryRenameMessage, "Включите режим администратора", false);
      return;
    }
    let oldName = renameCategorySelect.value;
    let newName = renameCategoryInput.value.trim();
    if (newName.length < 2) {
      showMessage(categoryRenameMessage, "Название: минимум 2 символа", false);
      return;
    }
    if (catalogData.categories.indexOf(oldName) === -1) {
      showMessage(categoryRenameMessage, "Категория не найдена", false);
      return;
    }
    for (let i = 0; i < catalogData.categories.length; i++) {
      if (catalogData.categories[i] !== oldName && catalogData.categories[i].toLowerCase() === newName.toLowerCase()) {
        showMessage(categoryRenameMessage, "Такая категория уже есть", false);
        return;
      }
    }
    let categories = [];
    for (let i = 0; i < catalogData.categories.length; i++) {
      if (catalogData.categories[i] === oldName) {
        categories.push(newName);
      } else {
        categories.push(catalogData.categories[i]);
      }
    }
    let list = [];
    for (let i = 0; i < products.length; i++) {
      let product = products[i];
      let category = product.category;
      if (category === oldName) {
        category = newName;
      }
      list.push({ id: product.id, name: product.name, category: category, price: product.price, isArchived: product.isArchived });
    }
    if (selectedCategory === oldName) {
      selectedCategory = newName;
    }
    let newCatalog = { products: list, categories: categories, nextProductId: catalogData.nextProductId };
    if (!saveCatalog(newCatalog)) {
      showMessage(categoryRenameMessage, "Не удалось сохранить каталог", false);
      return;
    }
    applyCatalog(newCatalog);
    renameCategoryInput.value = "";
    showMessage(categoryRenameMessage, "Категория переименована, товары обновлены", true);
  });

  adminPaymentFilter.addEventListener("change", function () {
    renderAdminOrders();
  });

  adminStageFilter.addEventListener("change", function () {
    renderAdminOrders();
  });

  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let name = regNameInput.value.trim();
    let email = regEmailInput.value.trim().toLowerCase();

    if (name.length < 2) {
      accountMessage.textContent = "Имя: минимум 2 символа";
      return;
    }
    if (email === "" || !regEmailInput.checkValidity()) {
      accountMessage.textContent = "Введите корректный email";
      return;
    }
    if (profile !== null) {
      accountMessage.textContent = "Профиль уже создан: " + profile.email + ". Войдите по этому email";
      return;
    }

    profile = { name: name, email: email };
    saveProfile();
    isLoggedIn = true;
    loadBank();
    regNameInput.value = "";
    regEmailInput.value = "";
    accountMessage.textContent = "";
    renderAccount();
    showSection(accountSection, accountNavBtn);
  });

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let email = loginEmailInput.value.trim().toLowerCase();

    if (profile === null || email !== profile.email) {
      accountMessage.textContent = "Профиль не найден";
      return;
    }

    isLoggedIn = true;
    loadBank();
    loginEmailInput.value = "";
    accountMessage.textContent = "";
    renderAccount();
    showSection(accountSection, accountNavBtn);
  });

  logoutBtn.addEventListener("click", function () {
    isLoggedIn = false;
    isAdmin = false;
    bank = null;
    adminNavBtn.classList.add("hidden");
    accountMessage.textContent = "";
    renderAccount();
    showSection(accountSection, accountNavBtn);
  });

  resetDataBtn.addEventListener("click", async function () {
    localStorage.removeItem("os_profile");
    localStorage.removeItem("os_cart");
    localStorage.removeItem("os_orders");
    localStorage.removeItem("os_bank");
    localStorage.removeItem("os_catalog");
    localStorage.removeItem("os_order_admin");
    profile = null;
    isLoggedIn = false;
    isAdmin = false;
    bank = null;
    cart = [];
    orders = [];
    orderAdmin = [];
    catalogData = null;
    products = [];
    dataError = false;
    adminNavBtn.classList.add("hidden");
    regNameInput.value = "";
    regEmailInput.value = "";
    loginEmailInput.value = "";
    accountMessage.textContent = "";
    renderAccount();
    updateCart();
    await loadCatalog();
    if (catalogData !== null) {
      products = catalogData.products;
      renderCategoryButtons();
      renderCategoryControls();
      updateCatalog();
      updateCart();
    }
    resetMessage.textContent = "Учебные данные сброшены. Можно зарегистрироваться заново";
  });

  topUpForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!isLoggedIn || bank === null) {
      showMessage(topUpMessage, "Сначала войдите в личный кабинет", false);
      return;
    }
    let amount = readAmount(topUpInput);
    if (amount === null) {
      showMessage(topUpMessage, "Введите целое положительное число рублей", false);
      return;
    }
    let newDebit = bank.debitBalance + amount;
    if (!Number.isSafeInteger(newDebit)) {
      showMessage(topUpMessage, "Сумма слишком большая", false);
      return;
    }
    let transaction = createTransaction("TOP_UP", amount, 0, null, newDebit, bank.creditDebt);
    let newBank = buildBank(newDebit, bank.creditDebt, transaction);
    if (commitBank(newBank, topUpMessage, "Пополнение выполнено")) {
      topUpInput.value = "";
    }
  });

  creditToDebitForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!isLoggedIn || bank === null) {
      showMessage(creditToDebitMessage, "Сначала войдите в личный кабинет", false);
      return;
    }
    let amount = readAmount(creditToDebitInput);
    if (amount === null) {
      showMessage(creditToDebitMessage, "Введите целое положительное число рублей", false);
      return;
    }
    let interest = Math.round(amount * 0.1);
    let available = bank.creditLimit - bank.creditDebt;
    if (amount + interest > available) {
      showMessage(creditToDebitMessage, "Недостаточно доступного кредита с учётом процентов", false);
      return;
    }
    let newDebit = bank.debitBalance + amount;
    let newDebt = bank.creditDebt + amount + interest;
    if (!Number.isSafeInteger(newDebit) || !Number.isSafeInteger(newDebt)) {
      showMessage(creditToDebitMessage, "Сумма слишком большая", false);
      return;
    }
    let transaction = createTransaction("CREDIT_TO_DEBIT", amount, interest, null, newDebit, newDebt);
    let newBank = buildBank(newDebit, newDebt, transaction);
    if (commitBank(newBank, creditToDebitMessage, "Перевод выполнен")) {
      creditToDebitInput.value = "";
    }
  });

  debitToCreditForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!isLoggedIn || bank === null) {
      showMessage(debitToCreditMessage, "Сначала войдите в личный кабинет", false);
      return;
    }
    let amount = readAmount(debitToCreditInput);
    if (amount === null) {
      showMessage(debitToCreditMessage, "Введите целое положительное число рублей", false);
      return;
    }
    if (bank.creditDebt === 0) {
      showMessage(debitToCreditMessage, "Задолженности нет", false);
      return;
    }
    if (amount > bank.creditDebt) {
      showMessage(debitToCreditMessage, "Сумма больше задолженности", false);
      return;
    }
    if (amount > bank.debitBalance) {
      showMessage(debitToCreditMessage, "Недостаточно средств на Debit", false);
      return;
    }
    let newDebit = bank.debitBalance - amount;
    let newDebt = bank.creditDebt - amount;
    let transaction = createTransaction("DEBIT_TO_CREDIT", amount, 0, null, newDebit, newDebt);
    let newBank = buildBank(newDebit, newDebt, transaction);
    if (commitBank(newBank, debitToCreditMessage, "Погашение выполнено")) {
      debitToCreditInput.value = "";
    }
  });

  checkoutBtn.addEventListener("click", function () {
    if (cart.length === 0) {
      cartMessage.textContent = "Добавьте товары в корзину";
      return;
    }
    if (!isLoggedIn || profile === null) {
      cartMessage.textContent = "Сначала войдите в личный кабинет";
      return;
    }
    cartMessage.textContent = "";
    recipientInput.value = profile.name;
    for (let i = 0; i < paymentInputs.length; i++) {
      paymentInputs[i].checked = false;
    }
    checkoutMessage.textContent = "";
    renderCheckoutSummary();
    showSection(checkoutSection, cartNavBtn);
  });

  backToCartBtn.addEventListener("click", function () {
    showSection(cartSection, cartNavBtn);
  });

  checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!isLoggedIn || profile === null) {
      checkoutMessage.textContent = "Сначала войдите в личный кабинет";
      return;
    }
    if (cart.length === 0) {
      checkoutMessage.textContent = "Добавьте товары в корзину";
      return;
    }

    let recipient = recipientInput.value.trim();
    let address = addressInput.value.trim();
    let payment = document.querySelector('input[name="payment"]:checked');

    if (recipient.length < 2) {
      checkoutMessage.textContent = "Имя получателя: минимум 2 символа";
      return;
    }
    if (address.length < 5) {
      checkoutMessage.textContent = "Адрес доставки: минимум 5 символов";
      return;
    }
    if (payment === null) {
      checkoutMessage.textContent = "Выберите способ оплаты";
      return;
    }

    for (let i = 0; i < cart.length; i++) {
      let product = findProductById(cart[i].productId);
      if (product === null || !Number.isInteger(cart[i].quantity) || cart[i].quantity < 1) {
        checkoutMessage.textContent = "В корзине есть неверная позиция";
        return;
      }
      if (product.isArchived) {
        checkoutMessage.textContent = "В корзине недоступный товар ID " + product.id + ". Удалите его или восстановите товар";
        return;
      }
    }

    let items = [];
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
      let product = findProductById(cart[i].productId);
      let quantity = cart[i].quantity;
      items.push({ productId: product.id, name: product.name, price: product.price, quantity: quantity });
      total += product.price * quantity;
    }

    let order = {
      id: nextOrderId(),
      createdAt: new Date().toISOString(),
      userEmail: profile.email,
      items: items,
      total: total,
      paymentMethod: payment.value,
      status: "DEMO_CREATED"
    };

    orders.push(order);
    if (!saveOrders()) {
      orders.pop();
      checkoutMessage.textContent = "Не удалось сохранить историю заказов";
      return;
    }

    cart = [];
    saveCart();
    updateCart();
    renderAccount();
    refreshAdmin();
    checkoutMessage.textContent = "";
    showSection(cartSection, cartNavBtn);
    orderSuccess.textContent = "Заказ №" + order.id + ". Учебный заказ создан. Оплата не выполнялась";
  });

  applyBtn.addEventListener("click", function () {
    let search = searchInput.value.trim().toLowerCase();
    let minText = minPriceInput.value.trim();
    let maxText = maxPriceInput.value.trim();
    let min = null;
    let max = null;

    if (minText !== "") {
      min = Number(minText);
      if (!Number.isFinite(min) || min < 0) {
        filterMessage.textContent = "Неверная минимальная цена";
        return;
      }
    }

    if (maxText !== "") {
      max = Number(maxText);
      if (!Number.isFinite(max) || max < 0) {
        filterMessage.textContent = "Неверная максимальная цена";
        return;
      }
    }

    if (min !== null && max !== null && min > max) {
      filterMessage.textContent = "Минимальная цена больше максимальной";
      return;
    }

    searchQuery = search;
    minPrice = min;
    maxPrice = max;
    filterMessage.textContent = "";
    updateCatalog();
  });

  resetBtn.addEventListener("click", function () {
    searchInput.value = "";
    minPriceInput.value = "";
    maxPriceInput.value = "";
    searchQuery = "";
    minPrice = null;
    maxPrice = null;
    selectedCategory = "Все товары";
    sortDirection = "";
    renderCategoryButtons();
    for (let i = 0; i < sortButtons.length; i++) {
      sortButtons[i].classList.remove("active");
    }
    filterMessage.textContent = "";
    updateCatalog();
  });

  ascBtn.addEventListener("click", function () {
    sortDirection = "asc";
    setActiveButton(sortButtons, ascBtn);
    updateCatalog();
  });

  descBtn.addEventListener("click", function () {
    sortDirection = "desc";
    setActiveButton(sortButtons, descBtn);
    updateCatalog();
  });

  detailsBtn.addEventListener("click", function () {
    let id = Number(idInput.value.trim());
    let product = findProductById(id);

    if (product === null) {
      selectedProduct = null;
      productInfo.textContent = "Товар не выбран";
      detailsMessage.textContent = "Товар с таким ID не найден";
      return;
    }

    selectedProduct = product;
    let text = "ID " + product.id + " | " + product.name + " | " + product.category + " | " + formatPrice(product.price);
    if (product.isArchived) {
      text += "\nСостояние: архив, покупка недоступна";
    }
    productInfo.textContent = text;
    detailsMessage.textContent = "";
  });

  addBtn.addEventListener("click", function () {
    if (selectedProduct === null) {
      detailsMessage.textContent = "Сначала выберите товар через «Подробнее»";
      return;
    }
    if (selectedProduct.isArchived) {
      detailsMessage.textContent = "Товар в архиве и недоступен для покупки";
      return;
    }

    let item = findCartItem(selectedProduct.id);
    if (item === null) {
      cart.push({ productId: selectedProduct.id, quantity: 1 });
    } else {
      item.quantity += 1;
    }

    detailsMessage.textContent = "";
    saveCart();
    updateCart();
  });

  plusBtn.addEventListener("click", function () {
    let id = Number(cartIdInput.value.trim());
    let item = findCartItem(id);

    if (item === null) {
      cartMessage.textContent = "Товара с таким ID нет в корзине";
      return;
    }

    item.quantity += 1;
    cartMessage.textContent = "";
    saveCart();
    updateCart();
  });

  minusBtn.addEventListener("click", function () {
    let id = Number(cartIdInput.value.trim());
    let item = findCartItem(id);

    if (item === null) {
      cartMessage.textContent = "Товара с таким ID нет в корзине";
      return;
    }

    if (item.quantity === 1) {
      removeCartItem(id);
    } else {
      item.quantity -= 1;
    }

    cartMessage.textContent = "";
    saveCart();
    updateCart();
  });

  removeBtn.addEventListener("click", function () {
    let id = Number(cartIdInput.value.trim());
    let item = findCartItem(id);

    if (item === null) {
      cartMessage.textContent = "Товара с таким ID нет в корзине";
      return;
    }

    removeCartItem(id);
    cartMessage.textContent = "";
    saveCart();
    updateCart();
  });

  clearBtn.addEventListener("click", function () {
    cart = [];
    cartMessage.textContent = "";
    saveCart();
    updateCart();
  });
}

async function start() {
  loadData();
  renderAccount();
  catalog.textContent = "Загрузка товаров...";
  cartList.textContent = "Загрузка корзины...";
  await loadCatalog();
  if (catalogData !== null) {
    products = catalogData.products;
    renderCategoryButtons();
    renderCategoryControls();
    updateCatalog();
    updateCart();
  }
}

function showBootError(error) {
  let box = document.querySelector("#catalog");
  let host = document.querySelector(".container");
  if (host === null) {
    host = document.body;
  }
  if (box === null) {
    box = document.createElement("div");
    box.className = "panel";
    host.appendChild(box);
  }
  box.textContent = "Ошибка запуска: " + error.message + ". Замените index.html и script.js целиком файлами одной версии.";
}

try {
  bindEvents();
  start().catch(showBootError);
} catch (error) {
  showBootError(error);
}

window.addEventListener("load", function () {
  initGoogleLogin();
});
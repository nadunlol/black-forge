// Cart button + panel for every page, and LKR prices on the Menu page.
// The cart is kept in the browser as { key: { name, note, image, cents, qty } }.

// Rupees per US dollar. Change this one number to update every LKR price.
const LKR_PER_USD = 333;

document.addEventListener("DOMContentLoaded", function() {
  document.body.insertAdjacentHTML("beforeend", `
    <div class="cart-indicator">
      <button type="button" class="btn btn-light border shadow position-relative" data-bs-toggle="offcanvas" data-bs-target="#cartPanel" aria-controls="cartPanel">
        🛒 Cart
        <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger cart-count">0</span>
      </button>
    </div>
    <div class="offcanvas offcanvas-end" tabindex="-1" id="cartPanel" aria-labelledby="cartTitle">
      <div class="offcanvas-header border-bottom">
        <h5 class="offcanvas-title" id="cartTitle">Your Cart</h5>
        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>
      <div class="offcanvas-body">
        <p class="cart-empty text-center my-5">Your cart is empty.</p>
        <ul class="cart-items list-unstyled mb-0"></ul>
      </div>
      <div class="cart-footer border-top p-3 d-flex justify-content-between fw-bold fs-5">
        <span>Total</span><span class="cart-total text-end"></span>
      </div>
    </div>`);

  const panel = document.getElementById("cartPanel");
  const list = panel.querySelector(".cart-items");
  const products = {};  // what this page sells (Menu page only)
  const controls = {};  // buttons on this page, by item key
  const rows = {};      // lines in the cart panel, by item key
  let cart = {};

  const usd = cents => "$" + (cents / 100).toFixed(2);
  const toLkr = cents => Math.round(cents * LKR_PER_USD / 1000) * 10;  // nearest LKR 10
  const lkr = amount => "LKR " + amount.toLocaleString("en-US");

  function loadCart() {
    let saved;
    try { saved = JSON.parse(localStorage.getItem("cart")); } catch (e) { /* unreadable: start empty */ }
    cart = {};
    Object.entries(saved || {}).forEach(([key, item]) => {
      const qty = typeof item === "number" ? item : item && item.qty;
      // The Menu page has the current name and price; other pages use the saved ones
      const details = products[key] || item;
      if (Number.isInteger(qty) && qty > 0 && details && Number.isInteger(details.cents)) {
        cart[key] = { ...details, qty };
      }
    });
  }

  function changeQty(key, by) {
    loadCart();  // another tab may have changed it
    const item = cart[key] || { ...products[key], qty: 0 };
    item.qty += by;
    if (item.qty > 0) cart[key] = item; else delete cart[key];
    try { localStorage.setItem("cart", JSON.stringify(cart)); } catch (e) { /* cart just isn't remembered */ }
    render();
  }

  function makeRow(key, item) {
    const row = document.createElement("li");
    row.className = "d-flex align-items-center gap-3 py-3 border-bottom";
    row.innerHTML = `
      <div class="flex-grow-1">
        <div class="fw-bold cart-name"></div>
        <div class="small cart-note"></div>
        <div class="d-flex align-items-center mt-1">
          <button type="button" class="btn btn-sm btn-outline-secondary decrease">-</button>
          <span class="mx-2 count"></span>
          <button type="button" class="btn btn-sm btn-outline-secondary increase">+</button>
        </div>
      </div>
      <div class="cart-line-price text-end"></div>`;
    if (item.image) {
      const thumb = document.createElement("img");
      thumb.className = "cart-thumb";
      thumb.alt = "";
      thumb.src = item.image;
      row.prepend(thumb);
    }
    row.querySelector(".cart-name").textContent = item.name;
    row.querySelector(".cart-note").textContent = item.note || "";
    const minus = row.querySelector(".decrease"), plus = row.querySelector(".increase");
    minus.setAttribute("aria-label", "Remove one " + item.name);
    plus.setAttribute("aria-label", "Add one " + item.name);
    minus.addEventListener("click", () => changeQty(key, -1));
    plus.addEventListener("click", () => changeQty(key, 1));
    return row;
  }

  function showPrice(el, cents, rupees) {
    el.innerHTML = '<span class="price-lkr"></span><small class="price-usd"></small>';
    el.firstChild.textContent = lkr(rupees);
    el.lastChild.textContent = usd(cents);
  }

  function render() {
    let count = 0, cents = 0, rupees = 0;
    Object.entries(cart).forEach(([key, item]) => {
      count += item.qty;
      cents += item.qty * item.cents;
      rupees += item.qty * toLkr(item.cents);
      if (!rows[key]) list.appendChild(rows[key] = makeRow(key, item));
      rows[key].querySelector(".count").textContent = item.qty;
      showPrice(rows[key].querySelector(".cart-line-price"), item.qty * item.cents, item.qty * toLkr(item.cents));
    });
    Object.keys(rows).forEach(key => {
      if (!cart[key]) { rows[key].remove(); delete rows[key]; }
    });
    Object.entries(controls).forEach(([key, el]) => {
      const qty = cart[key] ? cart[key].qty : 0;
      el.querySelector(".add-btn").classList.toggle("d-none", qty > 0);
      el.querySelector(".quantity").classList.toggle("d-none", qty === 0);
      el.querySelector(".count").textContent = qty;
    });
    document.querySelector(".cart-count").textContent = count;
    showPrice(panel.querySelector(".cart-total"), cents, rupees);
    panel.querySelector(".cart-empty").classList.toggle("d-none", count > 0);
  }

  // Registers something for sale: adds the LKR price and the cart buttons
  function addProduct(key, name, note, image, priceTag, parent) {
    const cents = Math.round(parseFloat(priceTag.textContent.replace(/[^\d.]/g, "")) * 100);
    products[key] = { name, note, image, cents };
    showPrice(priceTag, cents, toLkr(cents));

    const el = document.createElement("div");
    el.className = "cart-controls text-center";
    el.innerHTML = `
      <button type="button" class="btn btn-sm btn-success add-btn">Add to Cart</button>
      <div class="quantity d-none">
        <button type="button" class="btn btn-sm btn-danger decrease">-</button>
        <span class="mx-2 fw-bold count">1</span>
        <button type="button" class="btn btn-sm btn-primary increase">+</button>
      </div>`;
    el.querySelector(".add-btn").addEventListener("click", () => changeQty(key, 1));
    el.querySelector(".increase").addEventListener("click", () => changeQty(key, 1));
    el.querySelector(".decrease").addEventListener("click", () => changeQty(key, -1));
    parent.appendChild(el);
    controls[key] = el;
  }

  if (document.getElementById("menuTabs")) {
    document.querySelectorAll(".card").forEach(card => {
      const priceTag = card.querySelector(".fw-bold.text-danger");
      if (!priceTag) return;
      const name = card.querySelector(".card-title").textContent.trim();
      // Every page is one folder deep, so this path works from all of them
      const image = "../Menu/" + card.querySelector("img").getAttribute("src");
      addProduct("dish:" + name, name, "", image, priceTag, priceTag.parentElement);
    });

    // Offers are separate items, since some share a name with a dish at another price
    document.querySelectorAll("#offers table").forEach(table => {
      table.querySelector("thead tr").insertAdjacentHTML("beforeend", '<th class="offer-cart text-center">Order</th>');
      table.querySelectorAll("tbody tr").forEach(tr => {
        const name = tr.cells[0].textContent.trim();
        const priceTag = tr.querySelector(".fw-bold.text-danger");
        const cell = tr.insertCell();
        cell.className = "offer-cart";
        addProduct("offer:" + name, name, "Special offer", "", priceTag, cell);
      });
    });
  }

  function refresh() { loadCart(); render(); }
  refresh();
  window.addEventListener("storage", refresh);   // changed in another tab
  window.addEventListener("pageshow", refresh);  // returned with the Back button
});

let cart = [];
let total = 0;

// ADD TO CART
function addToCart(name, price) {
  cart.push({ name, price });
  total += price;

  updateCart();
}

// UPDATE CART DISPLAY
function updateCart() {

  let list = document.getElementById("cart-items");
  let totalEl = document.getElementById("total");

  list.innerHTML = "";

  cart.forEach((item, index) => {

    let li = document.createElement("li");

    li.innerHTML =
      `${item.name} - KSh ${item.price}
       <button onclick="removeItem(${index})">
       ❌
       </button>`;

    list.appendChild(li);
  });

  totalEl.textContent = total;
}

// REMOVE ITEM
function removeItem(index) {

  total -= cart[index].price;

  cart.splice(index, 1);

  updateCart();
}

// SHOW CHECKOUT
function checkout() {

  document
    .getElementById("checkout")
    .classList
    .remove("hidden");
}

// PLACE ORDER
function placeOrder() {

  let name =
    document.getElementById("name").value;

  let phone =
    document.getElementById("phone").value;

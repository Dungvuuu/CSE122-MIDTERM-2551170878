const products = [
  { id: 1, name: "Cà phê sữa đá", price: 35000, image: "assets/images/item-01.jpg" },
  { id: 2, name: "Matcha Latte", price: 55000, image: "assets/images/item-02.jpg" },
  { id: 3, name: "Bánh Tiramisu", price: 65000, image: "assets/images/item-03.jpg" }
];
let cart = [];

function formatMoney(number) {
  return number.toLocaleString("vi-VN") + " đ";
}
function addToCart(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].quantity++;
      renderCart();
      return;
    }
  }
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      cart.push({
        id: id,
        name: products[i].name,
        price: products[i].price,
        image: products[i].image,
        quantity: 1
      });
    }
  }
  renderCart();
}
function renderCart() {
  let html = "";
  let total = 0;
  let count = 0;
  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    const money = item.price * item.quantity;
    total += money;
    count += item.quantity;
    html += `
      <tr>
        <td><img src="${item.image}" class="thumb" alt="${item.name}"> ${item.name}</td>
        <td>${formatMoney(item.price)}</td>
        <td>
          <button type="button" class="btn btn-light btn-sm minus-btn">−</button>
          ${item.quantity}
          <button type="button" class="btn btn-light btn-sm plus-btn">+</button>
        </td>
        <td>${formatMoney(money)}</td>
        <td><button type="button" class="btn btn-sm text-danger remove-btn">Xóa</button></td>
      </tr>`;
  }
  document.getElementById("cart-body").innerHTML = html;
  document.getElementById("total").textContent = formatMoney(total);
  document.getElementById("cart-count").textContent = count;
  const minusButtons = document.querySelectorAll(".minus-btn");
  const plusButtons = document.querySelectorAll(".plus-btn");
  const removeButtons = document.querySelectorAll(".remove-btn");

  for (let i = 0; i < cart.length; i++) {
    minusButtons[i].addEventListener("click", function () {
      changeQuantity(i, -1);
    });
    plusButtons[i].addEventListener("click", function () {
      changeQuantity(i, 1);
    });
    removeButtons[i].addEventListener("click", function () {
      removeItem(i);
    });
  }
}
function changeQuantity(i, step) {
  cart[i].quantity += step;
  if (cart[i].quantity < 1) {
    cart[i].quantity = 1;
  }
  renderCart();
}

function removeItem(i) {
  cart.splice(i, 1);
  renderCart();
}
const addButtons = document.querySelectorAll(".add-btn");
for (let i = 0; i < addButtons.length; i++) {
  addButtons[i].addEventListener("click", function () {
    addToCart(Number(addButtons[i].dataset.id));
  });
}
document.getElementById("clear-btn").addEventListener("click", function () {
  cart = [];
  renderCart();
});
function isPhone(phone) {
  if (phone.length !== 10) {
    return false;
  }
  for (let i = 0; i < phone.length; i++) {
    if (phone[i] < "0" || phone[i] > "9") {
      return false;
    }
  }
  return true;
}
const form = document.getElementById("order-form");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("fullname").value.trim();
  const emailInput = document.getElementById("email");
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message");

  message.className = "mt-3 text-danger";
  if (name === "") {
    message.textContent = "Vui lòng nhập họ và tên.";
  } else if (emailInput.value === "" || !emailInput.checkValidity()) {
    message.textContent = "Email không hợp lệ.";
  } else if (!isPhone(phone)) {
    message.textContent = "Số điện thoại phải gồm 10 chữ số.";
  } else if (cart.length === 0) {
    message.textContent = "Giỏ hàng đang trống.";
  } else {
    message.className = "mt-3 text-success";
    message.textContent = "Đặt hàng thành công!";
    form.reset();
  }
});
// Danh sách giỏ hàng
const cart = [];

// Hàm thêm sản phẩm vào giỏ
function addToCart(name, image, price) {
  const existingProduct = cart.find(item => item.name === name);
  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({ name, image, price, quantity: 1 });
    
  }
  updateCartUI();
}

// Hàm cập nhật giao diện giỏ hàng
function updateCartUI() {
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartCount").textContent = totalQuantity;

  const cartItemsContainer = document.getElementById("cartItems");
  cartItemsContainer.innerHTML = ""; 

  let totalPrice = 0;
  cart.forEach((item, index) => {
    totalPrice += item.price * item.quantity;
    cartItemsContainer.innerHTML += `
      <div class="d-flex align-items-center mb-3">
        <img src="${item.image}" alt="${item.name}" class="img-thumbnail me-2">
        <div class="flex-grow-1">
          <h6 class="mb-1">${item.name}</h6>
          <p class="mb-1">${item.price.toLocaleString()}₫ x ${item.quantity}</p>
          <div class="d-flex align-items-center">
            <button class="btn btn-outline-secondary btn-sm me-1" onclick="updateQuantity(${index}, -1)">-</button>
            <button class="btn btn-outline-secondary btn-sm" onclick="updateQuantity(${index}, 1)">+</button>
          </div>
        </div>
        <button style="background-color: #f2b6b6;" class="btn btn-sm ms-3" onclick="removeFromCart(${index})">Xóa</button>
      </div>
    `;
  });

  document.querySelector(".cart-total").textContent = `Tổng tiền: ${totalPrice.toLocaleString()}₫`;
}

function updateQuantity(index, change) {
  cart[index].quantity += change;
  if (cart[index].quantity <= 0) cart.splice(index, 1);
  updateCartUI();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

// Gắn sự kiện mở modal
document.getElementById("cartButton").addEventListener("click", () => {
  const cartModal = new bootstrap.Modal(document.getElementById("cartModal"));
  cartModal.show();
});
  
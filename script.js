let order = {};
const allItems = document.querySelectorAll('.item');
let currentOrderType = 'Dine in'; // Default order type
let customerName = '';

window.onload = function() {
  displayCurrentDate();
  promptForName();
};

function displayCurrentDate() {
  const dateElement = document.getElementById('current-date');
  const now = new Date();
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  const formattedDate = now.toLocaleDateString('en-US', options);
  dateElement.textContent = formattedDate;
}

function addToCart(name, price, img) {
  if (order[name]) {
    order[name].qty++;
  } else {
    order[name] = { price: price, qty: 1, img: img };
  }
  renderOrder();
}

function updateQty(name, change) {
  if (order[name]) {
    order[name].qty += change;
    if (order[name].qty <= 0) {
      delete order[name];
    }
    renderOrder();
  }
}

function renderOrder() {
  const orderList = document.getElementById("orderList");
  orderList.innerHTML = "";

  let subtotal = 0;

  for (let item in order) {
    let { price, qty, img } = order[item];
    subtotal += price * qty;

    const div = document.createElement("div");
    div.classList.add("order-item");
    div.innerHTML = `
      <div class="order-details">
        <img src="${img}" alt="${item}">
        <span>${item}</span>
      </div>
      <div class="qty-controls">
        <button onclick="updateQty('${item}', -1)">-</button>
        <span>${qty}</span>
        <button onclick="updateQty('${item}', 1)">+</button>
      </div>
      <span>$${(price * qty).toFixed(2)}</span>
    `;
    orderList.appendChild(div);
  }

  const subtotalEl = document.getElementById("subtotal");
  const taxEl = document.getElementById("tax");
  const totalEl = document.getElementById("total");

  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  subtotalEl.textContent = subtotal.toFixed(2);
  taxEl.textContent = tax.toFixed(2);
  totalEl.textContent = total.toFixed(2);
}

function clearOrder() {
  order = {};
  renderOrder();
}

function completeOrder() {
  const orderMessage = document.getElementById('orderMessage');
  const locationInput = document.querySelector('#locationInput input');
  const nameInputDiv = document.getElementById('nameInput');

  if (Object.keys(order).length === 0) {
    alert("Your order is empty. Please add items before completing.");
    return;
  }

  if (!customerName) {
    promptForName();
    return;
  }

  if (currentOrderType === 'Delivery' && !locationInput.value) {
    alert("Please enter your delivery location.");
    return;
  }

  let message = "";
  if (currentOrderType === 'Delivery') {
    message = `Order will be delivered to ${locationInput.value} in 45 minutes.`;
  } else if (currentOrderType === 'Take away') {
    message = `Your order will be ready for pickup in 45 minutes.`;
  } else {
    message = "Order Completed! Thanks for your purchase.";
  }

  orderMessage.textContent = message;
  orderMessage.style.display = 'block';

  setTimeout(() => {
    clearOrder();
    locationInput.value = '';
    orderMessage.style.display = 'none';
    customerName = ''; // Reset customer name
    nameInputDiv.style.display = 'block'; // Show name prompt for next order
    document.getElementById('customerName').textContent = '';
  }, 5000);
}

function selectOption(option, button) {
  const buttons = document.querySelectorAll('.customer-info .options button');
  buttons.forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');
  
  currentOrderType = option;

  const locationInput = document.getElementById('locationInput');
  if (option === 'Delivery' || option === 'Take away') {
    locationInput.style.display = 'block';
  } else {
    locationInput.style.display = 'none';
  }
}

function searchItems() {
  const searchQuery = document.getElementById('searchInput').value.toLowerCase();
  
  allItems.forEach(item => {
    const itemName = item.querySelector('h4').textContent.toLowerCase();
    if (itemName.includes(searchQuery)) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

function filterItems(category, button) {
  const categoryButtons = document.querySelectorAll('.categories button');
  categoryButtons.forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');

  allItems.forEach(item => {
    const itemCategory = item.getAttribute('data-category');
    if (itemCategory === category) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

function promptForName() {
  const nameInputDiv = document.getElementById('nameInput');
  nameInputDiv.style.display = 'block';
}

function updateName() {
  const nameInput = document.getElementById('nameInputField').value;
  if (nameInput) {
    customerName = nameInput;
    document.getElementById('customerName').textContent = customerName;
    document.getElementById('nameInput').style.display = 'none';
  } else {
    alert("Please enter your name.");
  }
}
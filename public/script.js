const API_BASE = "http://localhost:5000";

// --- مدیریت نمایش سکشن‌ها و تب‌ها ---
function showSection(sectionId) {
  document.querySelectorAll(".section").forEach(sec => {
    sec.classList.add("hidden");
    sec.classList.remove("active-section");
  });
  const targetSection = document.getElementById(sectionId);
  targetSection.classList.remove("hidden");
  targetSection.classList.add("active-section");

  document.querySelectorAll(".tab-button").forEach(btn => btn.classList.remove("active"));
  document.querySelector(`.tab-button[data-section="${sectionId}"]`).classList.add("active");
}

// --- تابع کمکی برای نمایش پیام‌ها ---
function displayMessage(listElement, message, type = 'loading') {
  listElement.innerHTML = '';
  const listItem = document.createElement("li");
  listItem.textContent = message;
  listItem.classList.add(type === 'loading' ? 'loading-message' : type === 'empty' ? 'empty-message' : 'error-message');
  listElement.appendChild(listItem);
}

// ------------------- محصولات -------------------
document.getElementById("productForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("productId")?.value;
  const name = document.getElementById("productName").value.trim();
  const price = document.getElementById("productPrice").value;
  const stock = document.getElementById("productStock").value;

  if (!name || price === "" || stock === "") return alert("لطفاً تمام فیلدها را پر کنید.");

  try {
    const method = id ? "PUT" : "POST";
    const url = id ? `${API_BASE}/products/${id}` : `${API_BASE}/products`;
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price: parseFloat(price), stock: parseInt(stock) })
    });
    if (!res.ok) throw new Error("خطا در عملیات محصول");

    document.getElementById("productForm").reset();
    document.getElementById("productId").value = "";
    await loadProducts();
    alert(`محصول با موفقیت ${id ? 'ویرایش شد' : 'اضافه شد'}!`);
  } catch (err) {
    console.error(err);
    alert(err.message);
  }
});

async function loadProducts() {
  const list = document.getElementById("productList");
  displayMessage(list, "در حال بارگذاری محصولات...", 'loading');

  try {
    const res = await fetch(`${API_BASE}/products`);
    const products = await res.json();
    list.innerHTML = '';
    if (!products.length) return displayMessage(list, "هنوز محصولی اضافه نشده است.", 'empty');

    products.forEach((p, index) => {
      const li = document.createElement("li");
      li.style.setProperty('--i', index);
      li.classList.add("flex", "justify-between", "items-center", "p-2", "bg-white", "rounded", "shadow");
      li.innerHTML = `
        <div>
          <span>[${p._id}]</span> <strong>${p.name}</strong> | $${p.price.toFixed(2)} | موجودی: ${p.stock}
        </div>
        <div class="flex gap-2">
          <button class="edit-btn px-2 py-1 bg-yellow-400 rounded text-white">ویرایش</button>
          <button class="delete-btn px-2 py-1 bg-red-500 rounded text-white">حذف</button>
        </div>
      `;
      list.appendChild(li);

      li.querySelector(".edit-btn").addEventListener("click", () => {
        document.getElementById("productId").value = p._id;
        document.getElementById("productName").value = p.name;
        document.getElementById("productPrice").value = p.price;
        document.getElementById("productStock").value = p.stock;
      });
      li.querySelector(".delete-btn").addEventListener("click", async () => {
        if (confirm("آیا مطمئن هستید می‌خواهید این محصول حذف شود؟")) {
          await fetch(`${API_BASE}/products/${p._id}`, { method: "DELETE" });
          await loadProducts();
        }
      });
    });
  } catch (err) {
    displayMessage(list, `خطا: ${err.message}`, 'error');
  }
}

// ------------------- مشتریان -------------------
document.getElementById("customerForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("customerId")?.value;
  const name = document.getElementById("customerName").value.trim();
  const email = document.getElementById("customerEmail").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  if (!name || !email || !phone) return alert("تمام فیلدها را پر کنید.");

  try {
    const method = id ? "PUT" : "POST";
    const url = id ? `${API_BASE}/customers/${id}` : `${API_BASE}/customers`;
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone })
    });
    if (!res.ok) throw new Error("خطا در عملیات مشتری");

    document.getElementById("customerForm").reset();
    document.getElementById("customerId").value = "";
    await loadCustomers();
    alert(`مشتری با موفقیت ${id ? 'ویرایش شد' : 'اضافه شد'}!`);
  } catch (err) {
    console.error(err);
    alert(err.message);
  }
});

async function loadCustomers() {
  const list = document.getElementById("customerList");
  displayMessage(list, "در حال بارگذاری مشتریان...", 'loading');

  try {
    const res = await fetch(`${API_BASE}/customers`);
    const customers = await res.json();
    list.innerHTML = '';
    if (!customers.length) return displayMessage(list, "هنوز مشتری‌ای اضافه نشده است.", 'empty');

    customers.forEach((c, index) => {
      const li = document.createElement("li");
      li.style.setProperty('--i', index);
      li.classList.add("flex", "justify-between", "items-center", "p-2", "bg-white", "rounded", "shadow");
      li.innerHTML = `
        <div>
          <span>[${c._id}]</span> <strong>${c.name}</strong> | ${c.email} | ${c.phone}
        </div>
        <div class="flex gap-2">
          <button class="edit-btn px-2 py-1 bg-yellow-400 rounded text-white">ویرایش</button>
          <button class="delete-btn px-2 py-1 bg-red-500 rounded text-white">حذف</button>
        </div>
      `;
      list.appendChild(li);

      li.querySelector(".edit-btn").addEventListener("click", () => {
        document.getElementById("customerId").value = c._id;
        document.getElementById("customerName").value = c.name;
        document.getElementById("customerEmail").value = c.email;
        document.getElementById("customerPhone").value = c.phone;
      });
      li.querySelector(".delete-btn").addEventListener("click", async () => {
        if (confirm("آیا مطمئن هستید می‌خواهید این مشتری حذف شود؟")) {
          await fetch(`${API_BASE}/customers/${c._id}`, { method: "DELETE" });
          await loadCustomers();
        }
      });
    });
  } catch (err) {
    displayMessage(list, `خطا: ${err.message}`, 'error');
  }
}

// ------------------- سفارشات -------------------
document.getElementById("orderForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const customerId = document.getElementById("orderCustomerId").value.trim();
  const productId = document.getElementById("orderProductId").value.trim();
  const quantity = parseInt(document.getElementById("orderQuantity").value);
  if (!customerId || !productId || quantity < 1) return alert("تمام فیلدها را صحیح پر کنید.");

  try {
    const res = await fetch(`${API_BASE}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customer: customerId, products: [{ product: productId, quantity }] })
    });
    if (!res.ok) throw new Error("خطا در ثبت سفارش");

    document.getElementById("orderForm").reset();
    await loadOrders();
    await loadProducts(); // به‌روز کردن موجودی
    alert("سفارش با موفقیت ثبت شد!");
  } catch (err) {
    console.error(err);
    alert(err.message);
  }
});

async function loadOrders() {
  const list = document.getElementById("orderList");
  displayMessage(list, "در حال بارگذاری سفارشات...", 'loading');

  try {
    const res = await fetch(`${API_BASE}/orders`);
    const orders = await res.json();
    list.innerHTML = '';
    if (!orders.length) return displayMessage(list, "هنوز سفارشی ثبت نشده است.", 'empty');

    orders.forEach((o, index) => {
      const li = document.createElement("li");
      li.style.setProperty('--i', index);
      li.classList.add("flex", "justify-between", "items-center", "p-2", "bg-white", "rounded", "shadow");
      const customerName = o.customer?.name || 'نامشخص';
      const productsSummary = o.products.map(item => `${item.product?.name || 'ناشناس'} (x${item.quantity})`).join(', ');
      const totalPrice = o.totalPrice ? `$${o.totalPrice.toFixed(2)}` : '$0.00';
      const status = o.status || 'نامشخص';

      li.innerHTML = `
        <div>
          <span>[${o._id}]</span> مشتری: <strong>${customerName}</strong><br>
          محصولات: ${productsSummary}
        </div>
        <div class="flex gap-2 items-center">
          <span>${totalPrice}</span>
          <span class="px-2 py-1 rounded ${status==='تکمیل‌شده'?'bg-green-500':status==='در حال پردازش'?'bg-yellow-500':'bg-red-500'} text-white text-sm">${status}</span>
          <button class="delete-btn px-2 py-1 bg-red-500 rounded text-white">حذف</button>
        </div>
      `;
      list.appendChild(li);

      li.querySelector(".delete-btn").addEventListener("click", async () => {
        if (confirm("آیا مطمئن هستید می‌خواهید این سفارش حذف شود؟")) {
          await fetch(`${API_BASE}/orders/${o._id}`, { method: "DELETE" });
          await loadOrders();
          await loadProducts();
        }
      });
    });
  } catch (err) {
    displayMessage(list, `خطا: ${err.message}`, 'error');
  }
}

// ------------------- بارگذاری اولیه -------------------
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  loadCustomers();
  loadOrders();
  showSection("products");
});

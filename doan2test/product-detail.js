function formatVND(value) {
  return new Intl.NumberFormat("vi-VN").format(value) + " ₫";
}

function getProductIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id"); // ví dụ: product-detail.html?id=mu1
}

function findProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function renderProduct(product) {
  const root = document.getElementById("productRoot");

  if (!product) {
    root.innerHTML = `
      <div style="max-width: 1200px; margin: 40px auto; background:#fff; padding:30px; border-radius:8px;">
        <h2>Không tìm thấy sản phẩm</h2>
        <p>Vui lòng kiểm tra lại đường dẫn. Ví dụ: <b>product-detail.html?id=mu1</b></p>
      </div>
    `;
    return;
  }

  const thumbnailsHTML = (product.images || [])
    .slice(1)
    .map(
      (img, idx) => `
      <div class="thumbnail ${idx === 0 ? "active" : ""}" data-img="${img}">
        <img src="${img}" alt="">
      </div>
    `
    )
    .join("");

  const specsHTML = (product.specs || []).map((s) => `<li>${s}</li>`).join("");
  const descHTML = (product.description || [])
    .map((p) => `<p>${p}</p>`)
    .join("");

  // ✅ ĐÃ LOẠI BỎ: discount-badge, oldPrice, discountPercent
  root.innerHTML = `
    <div class="product-container">
      <div class="product-images">
        <div class="main-image">
          <img id="mainImage" src="${product.images?.[0] || ""}" alt="${
    product.title || ""
  }">
        </div>
        <div class="thumbnail-images" id="thumbs">
          ${thumbnailsHTML}
        </div>
      </div>

      <div class="product-info">
        <div class="breadcrumb">TRANG CHỦ / ${(
          product.category || ""
        ).toUpperCase()}</div>
        <h1 class="product-title">${product.title || ""}</h1>

        <div class="price-section">
          <span class="current-price">${formatVND(
            Number(product.price || 0)
          )}</span>
        </div>

        <div class="product-details">
          <ul>${specsHTML}</ul>
        </div>

        <div class="quantity-section">
          <div class="quantity-control">
            <button type="button" id="btnDec">-</button>
            <input type="number" id="quantity" value="1" min="1" readonly>
            <button type="button" id="btnInc">+</button>
          </div>
          <button class="btn btn-add-cart" id="btnAddCart">Thêm vào giỏ hàng</button>
          <button class="btn btn-buy-now" id="btnBuyNow">Mua ngay</button>
        </div>
      </div>

      <div class="description-section">
        <h2 class="description-title">Mô Tả Sản Phẩm</h2>
        <div class="description-content">
          ${descHTML}
        </div>
      </div>
    </div>
  `;

  // ====== Thumbnail đổi ảnh ======
  const mainImage = document.getElementById("mainImage");
  const thumbs = document.getElementById("thumbs");

  if (thumbs) {
    thumbs.addEventListener("click", (e) => {
      const thumb = e.target.closest(".thumbnail");
      if (!thumb) return;

      const img = thumb.getAttribute("data-img");
      if (img) mainImage.src = img;

      thumbs
        .querySelectorAll(".thumbnail")
        .forEach((t) => t.classList.remove("active"));
      thumb.classList.add("active");
    });
  }

  // ====== Tăng/giảm số lượng ======
  const quantityInput = document.getElementById("quantity");
  document.getElementById("btnInc").onclick = () => {
    quantityInput.value = String(Number(quantityInput.value) + 1);
  };
  document.getElementById("btnDec").onclick = () => {
    quantityInput.value = String(Math.max(1, Number(quantityInput.value) - 1));
  };

  // ====== Giỏ hàng (ĐỒNG BỘ với code giỏ hàng của bạn) ======
  function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
  }
  function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  function addToCart(qtyToAdd) {
    const cart = getCart();

    const name = product.title; // field name
    const price = Number(product.price); // field price
    const image = product.images?.[0] || ""; // field image

    const existing = cart.find((item) => item.name === name);
    if (existing) {
      existing.quantity += qtyToAdd; // field quantity
    } else {
      cart.push({ name, price, quantity: qtyToAdd, image });
    }

    saveCart(cart);
  }

  document.getElementById("btnAddCart").onclick = () => {
    addToCart(Number(quantityInput.value));
    alert("Đã thêm vào giỏ hàng!");
  };

  document.getElementById("btnBuyNow").onclick = () => {
    addToCart(Number(quantityInput.value));
    window.location.href = "giohang.html";
  };
}

// ====== Chạy trang ======
const id = getProductIdFromURL() || "bong1";
const product = findProductById(id);
renderProduct(product);

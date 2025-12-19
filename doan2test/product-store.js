// product-store.js
// ====== KHO DỮ LIỆU SẢN PHẨM (localStorage) ======
export const PRODUCT_KEY = "dongluc_products"; // 1 key duy nhất

// ====== Helpers ======
export function formatPriceVND(value) {
  const n = Number(value || 0);
  return n.toLocaleString("vi-VN") + " VNĐ";
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// ====== CRUD storage ======
export function getProducts() {
  try {
    const raw = localStorage.getItem(PRODUCT_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    console.error("getProducts JSON error:", e);
    return [];
  }
}

export function saveProducts(products) {
  localStorage.setItem(PRODUCT_KEY, JSON.stringify(products));
}

export function addProduct(p) {
  const products = getProducts();

  // chống trùng id
  if (products.some((x) => x.id === p.id)) {
    p.id = "p_" + Date.now() + "_" + Math.random().toString(16).slice(2);
  }

  products.push(p);
  saveProducts(products);
  return p;
}

export function updateProduct(patch) {
  const products = getProducts();
  const idx = products.findIndex((x) => x.id === patch.id);
  if (idx === -1) return false;

  products[idx] = { ...products[idx], ...patch };
  saveProducts(products);
  return true;
}

export function removeProduct(id) {
  const products = getProducts().filter((x) => x.id !== id);
  saveProducts(products);
}

// ====== UI: tạo card sản phẩm (dùng cho HOME) ======
export function createProductCard(p) {
  const col = document.createElement("div");
  col.className = "col-m-6 col-x-3 pro";

  const product = document.createElement("div");
  product.className = "product";

  const a = document.createElement("a");
  a.href = `product-detail.html?id=${encodeURIComponent(p.id)}`;

  const img = document.createElement("img");
  img.className = "product-photo";
  img.alt = p.name || "Sản phẩm";
  img.src = p.image || "bong1.jpg";

  const name = document.createElement("span");
  name.className = "product-name";
  name.textContent = p.name || "";

  const price = document.createElement("span");
  price.className = "price";
  price.textContent = formatPriceVND(p.price);

  a.appendChild(img);
  a.appendChild(document.createElement("br"));
  a.appendChild(name);
  a.appendChild(document.createElement("br"));
  a.appendChild(price);

  const btn = document.createElement("button");
  btn.className = "add-to-cart";
  btn.setAttribute("data-name", p.name || "");
  btn.setAttribute("data-price", String(p.price || 0));
  btn.textContent = "Thêm vào giỏ";

  product.appendChild(a);
  product.appendChild(btn);
  col.appendChild(product);
  return col;
}

// ====== Render sản phẩm về đúng DANH MỤC trên trang chủ ======
const categoryIdMap = {
  "Bóng chuyền da": "bong-chuyen-da",
  "Bóng chuyền hơi": "bong-chuyen-hoi",
  "Giày bóng chuyền": "giay-bong-chuyen",
  "Quần áo bóng chuyền": "quan-ao-bong-chuyen",

  // hỗ trợ cả dấu "-" và "–"
  "Bó gối – Bảo vệ gối": "bo-goi",
  "Bó gối - Bảo vệ gối": "bo-goi",
  "Bó gối bóng chuyền": "bo-goi",

  "Phụ kiện bóng chuyền": "phu-kien-bong-chuyen",
  "Lưới bóng chuyền": "luoi-bong-chuyen",
};

function getGridForCategory(cat) {
  const anchorId = categoryIdMap[cat] || categoryIdMap["Bóng chuyền da"];
  const titleBlock = document
    .getElementById(anchorId)
    ?.closest(".content-list-hat");

  if (!titleBlock) return document.querySelector(".content-product-hat");

  let node = titleBlock.nextElementSibling;
  let lastGrid = null;

  while (node) {
    if (node.classList?.contains("content-list-hat")) break;
    if (node.classList?.contains("content-product-hat")) lastGrid = node;
    node = node.nextElementSibling;
  }

  // ✅ FIX ưu tiên toán tử ?: (bọc ngoặc rõ ràng)
  return (
    lastGrid ||
    (titleBlock.nextElementSibling?.classList?.contains("content-product-hat")
      ? titleBlock.nextElementSibling
      : document.querySelector(".content-product-hat"))
  );
}

export function renderNewProductsOnHome() {
  const products = getProducts();
  if (!products.length) return;

  products.slice(-40).forEach((p) => {
    const grid = getGridForCategory(p.category);
    if (grid) grid.prepend(createProductCard(p));
  });
}

// ====== ADMIN: render bảng từ localStorage ======
export function renderAdminTableFromStorage() {
  const tbody = document.getElementById("productTableBody");
  if (!tbody) return;

  const products = getProducts();
  tbody.innerHTML = "";

  if (products.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align:center; padding: 16px; color:#777;">
          Chưa có sản phẩm nào. Hãy bấm “Thêm Sản Phẩm”.
        </td>
      </tr>
    `;
    return;
  }

  for (const p of products) {
    const tr = document.createElement("tr");
    tr.dataset.id = p.id;

    const imgSrc = p.image || "https://via.placeholder.com/60x60?text=No+Img";

    tr.innerHTML = `
      <td>
        <img src="${imgSrc}" alt="${escapeHtml(p.name)}"
          style="width:60px;height:60px;object-fit:cover;border-radius:8px;" />
      </td>
      <td>${escapeHtml(p.name)}</td>
      <td>${escapeHtml(p.category || "")}</td>
      <td>${formatPriceVND(p.price)}</td>
      <td>${Number(p.qty ?? 0)}</td>
      <td>
        <span style="color:${Number(p.qty ?? 0) > 0 ? "green" : "red"}">
          ${Number(p.qty ?? 0) > 0 ? "Còn hàng" : "Hết hàng"}
        </span>
      </td>
      <td class="action-buttons">
        <button class="btn-edit" type="button" data-action="edit">Sửa</button>
        <button class="btn-delete" type="button" data-action="delete">Xóa</button>
      </td>
    `;

    tbody.appendChild(tr);
  }
}

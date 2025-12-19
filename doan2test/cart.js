
document.addEventListener('DOMContentLoaded', () => {
    // XỬ LÝ THÊM SẢN PHẨM VÀO GIỎ
    const buttons = document.querySelectorAll('.add-to-cart');
    if (buttons.length > 0) {
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                const name = button.getAttribute('data-name');
                const price = parseInt(button.getAttribute('data-price'));
                const productElement = button.closest('.product');
                const img = productElement.querySelector('img');
                const imgSrc = img.getAttribute('src');

                let cart = JSON.parse(localStorage.getItem('cart')) || [];

                const existing = cart.find(item => item.name === name);
                if (existing) {
                    existing.quantity += 1;
                } else {
                    cart.push({ name, price, quantity: 1, image: imgSrc });
                }

                localStorage.setItem('cart', JSON.stringify(cart));
                alert('Đã thêm vào giỏ hàng!');
            });
        });
    }

    // HIỂN THỊ GIỎ HÀNG TRONG giohang.html
    const cartTableBody = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');

    if (cartTableBody && totalPriceElement) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        let total = 0;

        if (cart.length === 0) {
            cartTableBody.innerHTML = '<p style="text-align:center;">🛒 Giỏ hàng trống</p>';
            return;
        }

        cartTableBody.innerHTML = '';

        cart.forEach((item, index) => {
            const container = document.createElement('div');
            container.style.display = 'flex';
            container.style.alignItems = 'center';
            container.style.gap = '20px';
            container.style.borderBottom = '1px solid #ccc';
            container.style.padding = '15px 0';

            const img = document.createElement('img');
            img.src = item.image;
            img.style.width = '100px';
            img.style.height = '100px';
            img.style.objectFit = 'cover';

            const info = document.createElement('div');
            info.innerHTML = `
                <div><strong>${item.name}</strong></div>
                <div>Giá: ${item.price.toLocaleString()} VND</div>
                <div>Số lượng: ${item.quantity}</div>
                <div>Thành tiền: ${(item.price * item.quantity).toLocaleString()} VND</div>
            `;

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Xoá';
            deleteBtn.style.padding = '6px 12px';
            deleteBtn.style.backgroundColor = 'red';
            deleteBtn.style.color = 'white';
            deleteBtn.style.border = 'none';
            deleteBtn.style.cursor = 'pointer';

            deleteBtn.addEventListener('click', () => {
                cart.splice(index, 1);
                localStorage.setItem('cart', JSON.stringify(cart));
                location.reload(); // Tải lại trang để cập nhật hiển thị
            });

            container.appendChild(img);
            container.appendChild(info);
            container.appendChild(deleteBtn);

            cartTableBody.appendChild(container);

            total += item.price * item.quantity;
        });

        totalPriceElement.textContent = '🧾 Tổng cộng: ' + total.toLocaleString() + ' VND';
        totalPriceElement.style.marginTop = '30px';

        totalPriceElement.textContent = '🧾 Tổng cộng: ' + total.toLocaleString() + ' VND';
        totalPriceElement.style.marginTop = '30px';
    }
});

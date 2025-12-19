// File: login.js - Thêm vào cuối file dangnhap.html trước thẻ </body>

document.addEventListener('DOMContentLoaded', function() {
  const loginForm = document.querySelector('form');
  
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      
      // Kiểm tra đăng nhập admin
      if (email === 'admin' && password === 'admin123') {
        // Lưu trạng thái đăng nhập admin
        sessionStorage.setItem('isAdmin', 'true');
        sessionStorage.setItem('adminUser', 'Administrator');
        
        // Hiển thị thông báo
        alert('Đăng nhập Admin thành công!');
        
        // Chuyển hướng đến trang admin
        window.location.href = 'admin.html';
      } 
      // Kiểm tra đăng nhập người dùng thường
      else if (email && password) {
        // Lưu trạng thái đăng nhập người dùng
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('userEmail', email);
        
        alert('Đăng nhập thành công!');
        
        // Chuyển về trang chủ
        window.location.href = 'index.html';
      } 
      else {
        alert('Vui lòng nhập đầy đủ thông tin!');
      }
    });
  }
});

// Kiểm tra trạng thái đăng nhập khi load trang
window.addEventListener('load', function() {
  const isAdmin = sessionStorage.getItem('isAdmin');
  const isLoggedIn = sessionStorage.getItem('isLoggedIn');
  
  // Nếu đã đăng nhập admin và đang ở trang đăng nhập, chuyển về admin
  if (isAdmin === 'true' && window.location.pathname.includes('dangnhap.html')) {
    window.location.href = 'admin.html';
  }
  
  // Nếu đã đăng nhập user và đang ở trang đăng nhập, chuyển về trang chủ
  if (isLoggedIn === 'true' && window.location.pathname.includes('dangnhap.html')) {
    window.location.href = 'index.html';
  }
});
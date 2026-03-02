// js/layout.js

// Hàm load header
function loadHeader() {
    const headerHTML = `
        <!-- NAVBAR -->
        <nav class="navbar" id="navbar">
            <div class="logo">MK.</div>
            <ul class="nav-links">
                <li><a href="../index.html">Trang chủ</a></li>
                <li><a href="../about.html">Giới thiệu</a></li>
                <li><a href="../services.html">Dịch vụ</a></li>
                <li><a href="../portfolio.html">Dự án</a></li>
                <li><a href="../blog.html">Blog</a></li>
                <li><a href="../contact.html">Liên hệ</a></li>
            </ul>
            <a href="../contact.html" class="nav-btn">Tư vấn</a>
        </nav>
    `;
    document.getElementById('header-placeholder').innerHTML = headerHTML;
}

// Hàm load footer
function loadFooter() {
    const footerHTML = `
        <!-- FOOTER -->
        <footer>
            <div class="footer-grid">
                <div class="footer-col">
                    <h4>MK.</h4>
                    <p style="color: #c7b2aa; margin-top: 1rem;">Web & SEO Specialist <br>Đà Nẵng - Việt Nam</p>
                </div>
                <div class="footer-col">
                    <h4>Dịch vụ</h4>
                    <ul>
                        <li><a href="../services.html">Thiết kế web</a></li>
                        <li><a href="../services.html">SEO tổng thể</a></li>
                        <li><a href="../services.html">Web bán hàng</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Liên hệ</h4>
                    <ul>
                        <li><i class="fas fa-phone"></i> 0989 123 456</li>
                        <li><i class="fas fa-envelope"></i> hello@minhkhang.dev</li>
                        <li><i class="fas fa-map-marker-alt"></i> Đà Nẵng</li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Theo dõi</h4>
                    <div class="social-links">
                        <a href="#"><i class="fab fa-facebook-f"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-linkedin-in"></i></a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <div class="copyright">© 2026 Minh Khang. All rights reserved.</div>
            </div>
        </footer>
    `;
    document.getElementById('footer-placeholder').innerHTML = footerHTML;
}

// Gọi hàm khi trang load
document.addEventListener('DOMContentLoaded', function() {
    loadHeader();
    loadFooter();
    
    // Active menu
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage.includes(currentPage)) {
            link.classList.add('active');
        }
    });
});
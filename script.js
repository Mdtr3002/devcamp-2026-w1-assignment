/* Atropos JS Initialization */
document.addEventListener('DOMContentLoaded', () => {
    Atropos({
        el: '.my-atropos',
        activeOffset: 40,
        shadow: true,
        shadowScale: 1.05,
        onRotate(x, y) {
            console.log('Rotate', x, y);
        }
    });
});

/*  Chạy đến phần tử tên ID khi nhấp vào liên kết */
    const sections = document.querySelectorAll('section[id], footer[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const footer = document.querySelector('footer');
    const header = document.querySelector('nav');
    // Nếu có các phần tử sections và navLinks thì mới thêm sự kiện cuộn
    if (sections.length > 0 && navLinks.length > 0) {
        window.addEventListener('scroll', () => {
            let current = '';

            // Kiểm tra xem đã cuộn đến cuối trang chưa
            const isAtBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 50;

            if (isAtBottom && footer.id) {
                // Nếu ở cuối trang, ưu tiên active mục của footer
                current = footer.id;
            } else {
                // Nếu không, tính toán như bình thường
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    if (pageYOffset >= sectionTop - (header.offsetHeight * 1.5)) {
                        current = section.getAttribute('id');
                    }
                });
            }

            // Gán class 'active' cho link tương ứng
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').substring(1) === current) {
                    link.classList.add('active');
                }
            });
        });
    }
// 等待 DOM 加载完成
document.addEventListener('DOMContentLoaded', () => {
    console.log("OpenGV System Initialized...");

    // 1. 滚动渐入动画 (Intersection Observer API)
    const observerOptions = {
        threshold: 0.1, // 元素出现 10% 时触发
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // 观察一次后停止，避免反复闪烁
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 选取所有带有 fade-in 类的元素
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // 2. 导航栏平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
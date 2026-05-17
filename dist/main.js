
// import gsap from "gsap";
// fade-sectionを全部取得
const fadeSections = document.querySelectorAll(".fade-section");
//Intersection Observer 作成
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        //画面内に入ったら
        if (entry.isIntersecting) {
            //HTMLElementに型変換
            const target = entry.target;
            target.classList.add("show");
        }
    });
}, { threshold: 0.2, });
// 監視開始
fadeSections.forEach((section) => {
    observer.observe(section);
});
// section取得
const shootingSection = document.querySelector(".shooting-section");
// 流れ星生成関数
const createShootingStar = () => {
    //div生成
    const shootingStar = document.createElement("div");
    shootingStar.classList.add("shooting-star");
    //開始位置ランダム
    const startX = Math.random() * window.innerWidth;
    const startY = Math.random() * 300;
    shootingStar.style.left = `${startX}px`;
    shootingStar.style.top = `${startY}px`;
    // sectionへ追加
    shootingSection.appendChild(shootingStar);
    //GSAP animation
    gsap.fromTo(shootingStar, {
        x: 0,
        y: 0,
        opacity: 0,
    }, {
        x: -400,
        y: 250,
        opacity: 1,
        duration: 1.2,
        ease: "power2.out",
        onComplete: () => {
            shootingStar.remove();
        }
    });
};
// 一定時間ごとに生成
setInterval(() => {
    createShootingStar();
}, 1000);

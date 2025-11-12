document.addEventListener('DOMContentLoaded', () => {

    /* ------------------------------------- */
    /* 1. Navigation Hover (주메뉴 hover 시 서브메뉴 전체 보이기) */
    /* ------------------------------------- */
    const gnb = document.getElementById('gnb');
    const subMenus = document.querySelectorAll('.sub-menu');
    const header = document.getElementById('header');

    // 마우스를 GNB 영역에 올렸을 때
    gnb.addEventListener('mouseenter', () => {
        // 모든 서브 메뉴를 보이게 함
        subMenus.forEach(menu => {
            menu.style.display = 'block';
        });
        // 헤더 배경을 확실하게 덮기 위해 높이 확장 또는 배경 변경 필요 시 추가
        header.classList.add('nav-active');
    });

    // 마우스를 GNB 영역에서 벗어났을 때
    gnb.addEventListener('mouseleave', () => {
        // 모든 서브 메뉴를 숨김
        subMenus.forEach(menu => {
            menu.style.display = 'none';
        });
        header.classList.remove('nav-active');
    });


    /* ------------------------------------- */
    /* 2. Swiper Gallery 초기화 (첫부분, 베스트 제품, 리뷰) */
    /* ------------------------------------- */

    // Main Swiper (메인 비주얼)
    const mainSwiper = new Swiper(".mainSwiper", {
        loop: true,
        speed: 1000,
        autoplay: {
            delay: 4500,
            disableOnInteraction: false,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        effect: "fade", // 페이드 효과
        fadeEffect: {
            crossFade: true,
        },
    });

    // Flavor Swiper (베스트 제품)
    const flavorSwiper = new Swiper(".flavorSwiper", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: true,
        },
        navigation: {
            nextEl: ".flavor-list-wrap .swiper-button-next",
            prevEl: ".flavor-list-wrap .swiper-button-prev",
        },
        breakpoints: {
            // 768px 이상일 때
            768: {
                slidesPerView: 3,
                spaceBetween: 30
            },
            // 1024px 이상일 때
            1024: {
                slidesPerView: 4,
                spaceBetween: 40
            }
        }
    });

    // Review Swiper (고객 후기)
    const reviewSwiper = new Swiper(".reviewSwiper", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        centeredSlides: true,
        pagination: {
            el: ".review-pagination",
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 3,
                spaceBetween: 30,
                centeredSlides: false,
            }
        }
    });


    /* ------------------------------------- */
    /* 3. ScrollReveal 애니메이션 초기화 */
    /* ------------------------------------- */
    // ScrollReveal 기본 설정
    ScrollReveal({ 
        distance: '60px', // 애니메이션 시작 거리
        duration: 1200,   // 애니메이션 지속 시간
        easing: 'cubic-bezier(0.6, 0.2, 0.1, 1)', // 부드러운 가속도
        interval: 0,      
        reset: false      
    });

    // 섹션 타이틀
    ScrollReveal().reveal('#best-flavor h2, #best-flavor .subtitle, #story h2, #how-to-enjoy h2, #review h2', { 
        origin: 'top', 
        delay: 100 
    });

    // Best Flavor Section (제품 하나하나)
    ScrollReveal().reveal('.flavor-item', { 
        origin: 'bottom', 
        interval: 150,
        delay: 200
    });
    
    // Promotion Section (좌우 분할)
    ScrollReveal().reveal('#promotion .text-area', { 
        origin: 'left', 
        delay: 200 
    });
    ScrollReveal().reveal('#promotion .image-area', { 
        origin: 'right', 
        delay: 300 
    });

    // Brand Story Section (좌우 분할)
    ScrollReveal().reveal('#story .text-box', { 
        origin: 'left', 
        delay: 200 
    });
    ScrollReveal().reveal('#story .image-box', { 
        origin: 'right', 
        delay: 300 
    });

    // How To Enjoy Section
    ScrollReveal().reveal('.enjoy-item', { 
        origin: 'bottom', 
        interval: 150, 
        delay: 200 
    });

    // Customer Review Section
    ScrollReveal().reveal('.review-item', { 
        origin: 'bottom', 
        interval: 150, 
        delay: 200 
    });
    ScrollReveal().reveal('.social-links', { 
        origin: 'top', 
        delay: 500 
    });

});

document.addEventListener('DOMContentLoaded', () => {
    
    /* ================================== */
    /* 📌 1. Swiper Gallery 초기화 (수정됨) */
    /* ================================== */
    
    // '.mySwiper' 요소가 페이지에 *존재할 때만* Swiper를 실행
    const swiperElement = document.querySelector(".mySwiper");
    if (swiperElement) {
        const swiper = new Swiper(swiperElement, {
            loop: true, // 무한 루프
            autoplay: {
                delay: 5000, // 5초마다 자동 재생
                disableOnInteraction: false, // 사용자 상호작용 후에도 자동 재생 지속
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
        });
    }

    /* ================================== */
    /* 📌 2. ScrollReveal 애니메이션 설정 (유지) */
    /* ================================== */
    
    // 이 코드는 변경할 필요가 없습니다.
    // 'scroll-reveal' 클래스를 가진 모든 요소를 자동으로 찾아 애니메이션을 적용합니다.

    const sr = ScrollReveal({
        duration: 1000,
        delay: 200,
        distance: '50px',
        easing: 'ease-in-out',
        origin: 'bottom',
        reset: false 
    });

    sr.reveal('.scroll-reveal');

    // (기존) 제품 카드 애니메이션 (메인 페이지에서만 작동)
    sr.reveal('.product-card', { 
        interval: 100, 
        scale: 0.95,
        duration: 800
    });

    // (추가) 서브페이지 특징 아이템 애니메이션
    sr.reveal('.feature-item', { 
        interval: 150, // 0.15초 간격으로 순차 등장
        scale: 0.9,
    });

    sr.reveal('.series-item', { 
        interval: 150,
        origin: 'top',
        distance: '30px'
    });

});

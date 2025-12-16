// Основная инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт Полины Баданиной загружен');
    
    // Инициализация слайдера
    initSlider();
    
    // Инициализация прогресс-баров
    initSkillBars();
    
    // Инициализация формы
    initFormSubmit();
    
    // Инициализация кнопки "Наверх"
    initBackToTop();
    
    // Инициализация навигации
    initNavigation();
    
    // Инициализация анимаций при скролле
    initScrollAnimations();
    
    // Инициализация эффектов при наведении
    initHoverEffects();
});

// 1. КРАСИВЫЙ СЛАЙДЕР
function initSlider() {
    console.log('Инициализация слайдера...');
    
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const dotsContainer = document.querySelector('.slider-dots');
    
    if (!slider || slides.length === 0) {
        console.warn('Слайдер не найден');
        return;
    }
    
    let currentIndex = 0;
    const slideCount = slides.length;
    let autoSlideInterval;
    
    // Создаем точки навигации
    function createDots() {
        dotsContainer.innerHTML = '';
        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('slider-dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
    }
    
    // Функция перехода к слайду
    function goToSlide(index) {
        // Корректируем индекс
        if (index < 0) index = slideCount - 1;
        if (index >= slideCount) index = 0;
        
        // Плавное переключение
        slider.style.transform = `translateX(-${index * 100}%)`;
        currentIndex = index;
        
        // Обновляем точки
        updateDots();
        
        // Добавляем эффект появления
        slides.forEach((slide, i) => {
            slide.style.opacity = i === index ? '1' : '0.7';
            slide.style.transform = i === index ? 'scale(1)' : 'scale(0.98)';
        });
        
        // Перезапуск автопрокрутки
        resetAutoSlide();
    }
    
    // Обновление активной точки
    function updateDots() {
        const dots = document.querySelectorAll('.slider-dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }
    
    // Автопрокрутка
    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, 5000);
    }
    
    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }
    
    // Инициализация
    createDots();
    startAutoSlide();
    
    // Устанавливаем первый слайд
    slides[0].style.opacity = '1';
    slides[0].style.transform = 'scale(1)';
    
    // Кнопки навигации
    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            goToSlide(currentIndex + 1);
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            goToSlide(currentIndex - 1);
        });
    }
    
    // Свайп на мобильных
    let touchStartX = 0;
    let touchEndX = 0;
    
    slider.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        clearInterval(autoSlideInterval);
    }, { passive: true });
    
    slider.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].clientX;
        const diff = touchEndX - touchStartX;
        const threshold = 50;
        
        if (Math.abs(diff) > threshold) {
            if (diff < 0) {
                goToSlide(currentIndex + 1); // Свайп влево
            } else {
                goToSlide(currentIndex - 1); // Свайп вправо
            }
        }
        
        startAutoSlide();
    }, { passive: true });
    
    // Клавиатурная навигация
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            goToSlide(currentIndex - 1);
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            goToSlide(currentIndex + 1);
        }
    });
    
    // Пауза при наведении
    slider.addEventListener('mouseenter', () => {
        clearInterval(autoSlideInterval);
    });
    
    slider.addEventListener('mouseleave', () => {
        startAutoSlide();
    });
    
    console.log(`Слайдер инициализирован: ${slideCount} фото`);
}

// 2. ПРОГРЕСС-БАРЫ НАВЫКОВ
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-level');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const level = skillBar.getAttribute('data-level') || '80';
                
                // Анимируем заполнение
                setTimeout(() => {
                    skillBar.style.width = `${level}%`;
                    
                    // Эффект пульсации
                    skillBar.style.boxShadow = '0 0 15px rgba(255, 0, 0, 0.5)';
                    setTimeout(() => {
                        skillBar.style.boxShadow = 'none';
                    }, 500);
                }, 300);
                
                observer.unobserve(skillBar);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => observer.observe(bar));
}

// 3. ФОРМА ОБРАТНОЙ СВЯЗИ
function initFormSubmit() {
    const form = document.getElementById('messageForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        const name = formData.get('name') || '';
        const email = formData.get('email') || '';
        const message = formData.get('message') || '';
        
        // Валидация
        if (!name.trim() || !email.trim() || !message.trim()) {
            showNotification('Пожалуйста, заполните все поля', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Введите корректный email', 'error');
            return;
        }
        
        // Показываем индикатор загрузки
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
        submitBtn.disabled = true;
        
        // Имитация отправки
        setTimeout(() => {
            showNotification('Сообщение отправлено! Я свяжусь с вами в ближайшее время.', 'success');
            form.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Анимация успешной отправки
            form.classList.add('sent');
            setTimeout(() => form.classList.remove('sent'), 2000);
        }, 1500);
    });
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Красивые уведомления
function showNotification(message, type = 'info') {
    // Удаляем старые уведомления
    const oldNotification = document.querySelector('.notification');
    if (oldNotification) oldNotification.remove();
    
    // Создаем новое уведомление
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // Добавляем стили
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(26, 26, 26, 0.95);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 0, 0, 0.3);
        border-radius: 10px;
        padding: 15px 20px;
        color: white;
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-width: 300px;
        max-width: 400px;
        z-index: 10000;
        transform: translateX(120%);
        transition: transform 0.3s ease;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
    `;
    
    if (type === 'success') {
        notification.style.borderColor = 'rgba(0, 255, 0, 0.3)';
    } else if (type === 'error') {
        notification.style.borderColor = 'rgba(255, 0, 0, 0.3)';
    }
    
    document.body.appendChild(notification);
    
    // Показываем с анимацией
    setTimeout(() => notification.style.transform = 'translateX(0)', 10);
    
    // Автоматическое скрытие
    setTimeout(() => {
        notification.style.transform = 'translateX(120%)';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
    
    // Закрытие по клику
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.transform = 'translateX(120%)';
        setTimeout(() => notification.remove(), 300);
    });
}

// 4. КНОПКА "НАВЕРХ"
function initBackToTop() {
    const backToTopBtn = document.querySelector('.back-to-top');
    if (!backToTopBtn) return;
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 5. НАВИГАЦИЯ
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // Подсветка активного раздела при скролле
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.pageYOffset + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Подсветка активной ссылки
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}

// 6. АНИМАЦИИ ПРИ СКРОЛЛЕ
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Добавляем задержку для элементов внутри
                const childElements = entry.target.querySelectorAll('.skill-item, .timeline-item, .stat-item');
                childElements.forEach((el, index) => {
                    setTimeout(() => {
                        el.classList.add('animate-in');
                    }, index * 100);
                });
            }
        });
    }, observerOptions);
    
    // Наблюдаем за секциями
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });
}

// 7. ЭФФЕКТЫ ПРИ НАВЕДЕНИИ
function initHoverEffects() {
    // Эффекты для карточек опыта
    const experienceItems = document.querySelectorAll('.experience-item');
    
    experienceItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            // Добавляем свечение
            item.style.boxShadow = '0 10px 30px rgba(255, 0, 0, 0.3)';
            item.style.transform = 'translateY(-10px) scale(1.02)';
            
            // Анимируем иконку
            const icon = item.querySelector('.timeline-icon i');
            if (icon) {
                icon.style.transform = 'rotate(15deg) scale(1.2)';
            }
        });
        
        item.addEventListener('mouseleave', () => {
            // Убираем эффекты
            item.style.boxShadow = '';
            item.style.transform = '';
            
            // Возвращаем иконку
            const icon = item.querySelector('.timeline-icon i');
            if (icon) {
                icon.style.transform = '';
            }
        });
    });
    
    // Эффекты для фотографий в слайдере
    const slideImages = document.querySelectorAll('.slide img');
    
    slideImages.forEach(img => {
        img.addEventListener('mouseenter', () => {
            img.style.transform = 'scale(1.05)';
            img.style.transition = 'transform 0.3s ease';
        });
        
        img.addEventListener('mouseleave', () => {
            img.style.transform = 'scale(1)';
        });
    });
}

// 8. ОБНОВЛЕНИЕ ГОДА В ФУТЕРЕ
window.addEventListener('load', function() {
    // Обновляем год в футере
    const yearSpan = document.querySelector('footer p');
    if (yearSpan && yearSpan.textContent.includes('2025')) {
        const currentYear = new Date().getFullYear();
        if (currentYear > 2025) {
            yearSpan.textContent = yearSpan.textContent.replace('2025', `2025-${currentYear}`);
        }
    }
    
    // Показываем приветственное уведомление
    setTimeout(() => {
        showNotification('Добро пожаловать на сайт Полины Баданиной!', 'info');
    }, 1000);
});

// Экспортируем функции для глобального доступа
window.PolinaSite = {
    initSlider,
    showNotification,
    goToSlide: function(index) {
        const slider = document.querySelector('.slider');
        const slides = document.querySelectorAll('.slide');
        if (slider && slides.length > 0) {
            if (index >= 0 && index < slides.length) {
                slider.style.transform = `translateX(-${index * 100}%)`;
                
                const dots = document.querySelectorAll('.slider-dot');
                dots.forEach((dot, i) => {
                    dot.classList.toggle('active', i === index);
                });
            }
        }
    }
};

console.log('Все скрипты инициализированы успешно! Красивые эффекты активны!');
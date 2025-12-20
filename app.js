document.addEventListener('DOMContentLoaded', () => {

    // ———— 1. АНИМАЦИЯ ПОЯВЛЕНИЯ КАРТОЧЕК (Features) ————
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('features__item--animate');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.features__item').forEach(item => {
        observer.observe(item);
    });

    // ———— 2. ВЫПАДАЮЩЕЕ МЕНЮ (NAV) ————
    // Hover на десктопе
    document.querySelectorAll('.nav__item--dropdown').forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.querySelector('.nav__dropdown')?.classList.add('nav__dropdown--visible');
        });
        item.addEventListener('mouseleave', () => {
            item.querySelector('.nav__dropdown')?.classList.remove('nav__dropdown--visible');
        });
    });

    // Focus / Tab navigation (для accessibility)
    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('focus', () => {
            const dropdown = link.closest('.nav__item--dropdown')?.querySelector('.nav__dropdown');
            if (dropdown) dropdown.classList.add('nav__dropdown--visible');
        });
    });

    // ———— 3. КНОПКИ HERO — HOVER И АНИМАЦИЯ ————
    document.querySelectorAll('.hero__btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            // Уже есть CSS-анимация — JS может добавить звук/логику при необходимости
        });
    });

    // ———— 4. ПОДЧЁРКИВАНИЕ "ОТ ЦЕНТРА" — уже работает через CSS — не нужен JS

    // ———— 5. СКРИПТ ДЛЯ ПОДДЕРЖКИ ОБРАТНОЙ СОВМЕСТИМОСТИ (если нужно) ————
    // Например, если SVG требует инициализации:
    const svgs = document.querySelectorAll('svg');
    svgs.forEach(svg => {
        if (!svg.hasAttribute('focusable')) {
            svg.setAttribute('focusable', 'false');
        }
    });

    // ———— 6. ПЛАВНАЯ ПРОКРУТКА ПО ЯКОРЯМ ————
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

});





// Анимация появления карточек при прокрутке
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.features-section__card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                entry.target.style.transitionDelay = `${index * 0.1}s`;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => observer.observe(card));
});




// Анимация появления карточек при прокрутке
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.features-section__card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        observer.observe(card);
    });
});







document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.features-section__card').forEach(card => {
        observer.observe(card);
    });
});









// Тестимониал слайдер
document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.testimonial-section__track');
    const slides = document.querySelectorAll('.testimonial-section__slide');
    const prevBtn = document.querySelector('.testimonial-section__btn--prev');
    const nextBtn = document.querySelector('.testimonial-section__btn--next');

    if (!track || slides.length === 0) return;

    let currentIndex = 0;
    const slideWidth = slides[0].offsetWidth + 30; // + gap

    // Функция прокрутки
    const goToSlide = (index) => {
        currentIndex = index;
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    };

    // Стрелки
    prevBtn?.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        goToSlide(currentIndex);
    });

    nextBtn?.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % slides.length;
        goToSlide(currentIndex);
    });

    // Автопрокрутка (каждые 5 сек)
    setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        goToSlide(currentIndex);
    }, 5000);
});







document.addEventListener('DOMContentLoaded', () => {
    const monthlyButton = document.querySelector('.pricing-period-button--monthly');
    const yearlyButton = document.querySelector('.pricing-period-button--yearly');
    const priceElements = document.querySelectorAll('.pricing-card-price-value');

    monthlyButton.classList.add('active');

    monthlyButton.addEventListener('click', () => {
        monthlyButton.classList.add('active');
        yearlyButton.classList.remove('active');
        updatePrices('monthly');
    });

    yearlyButton.addEventListener('click', () => {
        yearlyButton.classList.add('active');
        monthlyButton.classList.remove('active');
        updatePrices('yearly');
    });

    function updatePrices(period) {
        priceElements.forEach(priceEl => {
            const monthlyPrice = parseFloat(priceEl.dataset.monthly);
            const yearlyPrice = parseFloat(priceEl.dataset.yearly);

            if (period === 'monthly') {
                priceEl.textContent = monthlyPrice.toFixed(2);
                priceEl.nextElementSibling.textContent = '/mo';
            } else if (period === 'yearly') {
                priceEl.textContent = yearlyPrice.toFixed(2);
                priceEl.nextElementSibling.textContent = '/yr';
            }
        });
    }

    document.querySelectorAll('.toggle-icon').forEach(icon => {
        icon.addEventListener('click', () => {
            const featureId = icon.getAttribute('data-toggle');
            const details = document.getElementById(featureId);
            const isVisible = details.style.display === 'block';

            // Скрыть все другие
            document.querySelectorAll('.pricing-card-feature-details').forEach(d => {
                d.style.display = 'none';
            });

            // Показать текущий
            if (!isVisible) {
                details.style.display = 'block';
            }
        });
    });

    document.querySelectorAll('.pricing-card-signup-button').forEach(button => {
        button.addEventListener('click', () => {
            const plan = button.getAttribute('data-plan');
            showModal(plan);
        });
    });

    document.querySelector('.modal-close').addEventListener('click', () => {
        document.querySelector('.modal-overlay').style.display = 'none';
    });

    document.querySelector('.modal-overlay').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) {
            document.querySelector('.modal-overlay').style.display = 'none';
        }
    });

    document.querySelectorAll('.modal-button').forEach(btn => {
        btn.addEventListener('click', () => {
            alert(`You clicked ${btn.classList.contains('modal-button--signup') ? 'Sign Up' : 'Log In'} for ${currentPlan} plan.`);
            document.querySelector('.modal-overlay').style.display = 'none';
        });
    });

    let currentPlan = 'free'; // Для передачи в модальное окно

    function showModal(plan) {
        currentPlan = plan;
        document.querySelector('.modal-overlay').style.display = 'flex';
    }
});
document.addEventListener('DOMContentLoaded', () => {
    let currentPlan = 'free';

    const loginTab = document.querySelector('.modal-tab-button--login');
    const signupTab = document.querySelector('.modal-tab-button--signup');
    const loginForm = document.querySelector('.modal-form-container--login');
    const signupForm = document.querySelector('.modal-form-container--signup');

    loginTab.addEventListener('click', () => {
        setActiveTab(loginTab, signupTab);
        setActiveForm(loginForm, signupForm);
    });

    signupTab.addEventListener('click', () => {
        setActiveTab(signupTab, loginTab);
        setActiveForm(signupForm, loginForm);
    });

    function setActiveTab(active, inactive) {
        active.classList.add('active');
        inactive.classList.remove('active');
    }

    function setActiveForm(active, inactive) {
        active.classList.add('active');
        inactive.classList.remove('active');
    }

    const contactTypeRadios = document.querySelectorAll('input[name="contact-type"]');
    const emailInputLogin = document.querySelector('.modal-input-field--email');
    const phoneInputLogin = document.querySelector('.modal-input-field--phone');

    contactTypeRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.value === 'email') {
                emailInputLogin.style.display = 'block';
                phoneInputLogin.style.display = 'none';
                emailInputLogin.focus();
            } else {
                phoneInputLogin.style.display = 'block';
                emailInputLogin.style.display = 'none';
                phoneInputLogin.focus();
            }
        });
    });

    const contactTypeRadiosSignup = document.querySelectorAll('input[name="contact-type-signup"]');
    const emailInputSignup = document.querySelector('.modal-input-field--email-signup');
    const phoneInputSignup = document.querySelector('.modal-input-field--phone-signup');

    contactTypeRadiosSignup.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.value === 'email') {
                emailInputSignup.style.display = 'block';
                phoneInputSignup.style.display = 'none';
                emailInputSignup.focus();
            } else {
                phoneInputSignup.style.display = 'block';
                emailInputSignup.style.display = 'none';
                phoneInputSignup.focus();
            }
        });
    });

    document.querySelectorAll('.pricing-card-signup-button').forEach(button => {
        button.addEventListener('click', () => {
            currentPlan = button.getAttribute('data-plan') === 'premium' ? 'Premium' : 'Free';
            document.querySelector('.modal-plan-name').textContent = currentPlan;
            document.querySelector('.modal-overlay-container').style.display = 'flex';
        });
    });

    document.querySelector('.modal-close-button').addEventListener('click', () => {
        document.querySelector('.modal-overlay-container').style.display = 'none';
    });

    document.querySelector('.modal-overlay-container').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) {
            document.querySelector('.modal-overlay-container').style.display = 'none';
        }
    });

    document.querySelectorAll('.modal-form-container').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const isLogin = form.classList.contains('modal-form-container--login');
            const plan = currentPlan;
            alert(`${isLogin ? 'Login' : 'Sign Up'} submitted for ${plan} plan!`);
            document.querySelector('.modal-overlay-container').style.display = 'none';
        });
    });
});
document.addEventListener('DOMContentLoaded', () => {
    // Находим все иконки-переключатели
    const toggleIcons = document.querySelectorAll('.toggle-icon');

    toggleIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            const faqId = icon.getAttribute('data-toggle');
            const answerContent = document.getElementById(faqId);
            const item = icon.closest('.faq-question-item');

            // Скрываем все другие ответы
            document.querySelectorAll('.faq-answer-content').forEach(content => {
                if (content !== answerContent) {
                    content.style.display = 'none';
                }
            });

            document.querySelectorAll('.faq-question-item').forEach(i => {
                if (i !== item) {
                    i.classList.remove('faq-question-item--active');
                }
            });

            // Меняем иконку и показываем/скрываем ответ
            const isHidden = answerContent.style.display === 'none';

            if (isHidden) {
                answerContent.style.display = 'block';
                icon.src = './img/plus.png'; // меняем на минус
                item.classList.add('faq-question-item--active');
            } else {
                answerContent.style.display = 'none';
                icon.src = './img/plus.png'; // меняем на плюс
                item.classList.remove('faq-question-item--active');
            }
        });
    });
});









// FAQ: открытие/закрытие по клику на весь блок
document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-section__item');

    faqItems.forEach(item => {
        const header = item.querySelector('.faq-section__item-header');

        header.addEventListener('click', () => {
            item.classList.toggle('is-open');
        });
    });
});
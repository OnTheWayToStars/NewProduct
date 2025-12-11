// ПЛАВНЫЙ СКРОЛЛ ДЛЯ ВСЕХ БРАУЗЕРОВ
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80;
                    
                    // Поддержка старых браузеров
                    if ('scrollBehavior' in document.documentElement.style) {
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    } else {
                        // Фоллбэк для старых браузеров
                        const scrollDuration = 500;
                        const scrollStep = -window.scrollY / (scrollDuration / 15);
                        
                        const scrollInterval = setInterval(function() {
                            if (window.scrollY !== offsetTop) {
                                window.scrollBy(0, scrollStep);
                            } else {
                                clearInterval(scrollInterval);
                            }
                        }, 15);
                    }
                }
            });
        });
        
        // АНИМАЦИЯ ПОЯВЛЕНИЯ ЭЛЕМЕНТОВ
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.fade-in').forEach(function(el) {
            el.style.opacity = '0';
            observer.observe(el);
        });
        
        // СТАТУС РАБОТЫ В РЕАЛЬНОМ ВРЕМЕНИ
        function updateWorkHours() {
            const now = new Date();
            const day = now.getDay(); // 0 - воскресенье, 1 - понедельник
            const hours = now.getHours();
            const minutes = now.getMinutes();
            
            const isWorking = (day >= 1 && day <= 7) && 
                             ((hours > 9) || (hours === 9 && minutes >= 0)) && 
                             (hours < 21);
            
            const statusText = isWorking ? 'СЕЙЧАС ОТКРЫТО' : 'СЕЙЧАС ЗАКРЫТО';
            const statusColor = isWorking ? '#4CAF50' : '#ff4444';
            
            const statusElement = document.getElementById('work-status');
            if (statusElement) {
                statusElement.textContent = statusText;
                statusElement.style.color = statusColor;
            }
        }
        
        updateWorkHours();
        setInterval(updateWorkHours, 60000); // Обновление каждую минуту
        
        // ОБРАБОТКА ОШИБКИ ЗАГРУЗКИ ИЗОБРАЖЕНИЯ
        const productImage = document.querySelector('.product-image');
        if (productImage) {
            productImage.addEventListener('error', function() {
                this.onerror = null; // Предотвращаем бесконечный цикл
                this.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"%3E%3Crect width="600" height="400" fill="%231a2980"/%3E%3Ctext x="300" y="180" font-family="Arial" font-size="24" fill="white" text-anchor="middle"%3E%F0%9F%91%9E Ортопедические стельки%3C/text%3E%3Ctext x="300" y="220" font-family="Arial" font-size="16" fill="%23ccc" text-anchor="middle"%3EPremium качество%3C/text%3E%3C/svg%3E';
            });
        }
        
        // ОПТИМИЗАЦИЯ ДЛЯ МОБИЛЬНЫХ УСТРОЙСТВ
        function handleTouchEvents() {
            // Предотвращение масштабирования при дабл-тапе
            let lastTouchEnd = 0;
            document.addEventListener('touchend', function(event) {
                const now = (new Date()).getTime();
                if (now - lastTouchEnd <= 300) {
                    event.preventDefault();
                }
                lastTouchEnd = now;
            }, false);
            
            // Улучшение отзывчивости кнопок на мобильных
            document.querySelectorAll('.order-btn, .form-btn').forEach(btn => {
                btn.addEventListener('touchstart', function() {
                    this.style.transform = 'translateY(-2px)';
                });
                
                btn.addEventListener('touchend', function() {
                    this.style.transform = '';
                });
            });
        }
        
        // Запуск оптимизаций для мобильных
        if ('ontouchstart' in window || navigator.maxTouchPoints) {
            handleTouchEvents();
        }
        
        // ФИКС ДЛЯ iOS ВВОДА
        if (/iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream) {
            document.querySelectorAll('input, textarea').forEach(input => {
                input.addEventListener('focus', function() {
                    window.setTimeout(function() {
                        document.body.scrollTop = document.body.scrollHeight;
                    }, 0);
                });
            });
        }
        
        // ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ
        document.addEventListener('DOMContentLoaded', function() {
            // Добавляем класс для анимаций после загрузки
            setTimeout(function() {
                document.body.classList.add('loaded');
            }, 100);
            
            // Проверяем, загрузилось ли изображение
            if (productImage && productImage.complete && productImage.naturalHeight === 0) {
                productImage.dispatchEvent(new Event('error'));
            }
        });
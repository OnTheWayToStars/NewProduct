// КРОССБРАУЗЕРНЫЙ КОД
        
        // ТАЙМЕР ОБРАТНОГО ОТСЧЕТА
        let totalSeconds = 59 * 60;
        
        function updateTimer() {
            if (totalSeconds <= 0) {
                document.getElementById('timer').textContent = '00:00';
                const badge = document.querySelector('.discount-badge');
                badge.textContent = 'АКЦИЯ ЗАКОНЧИЛАСЬ';
                badge.style.background = '#777';
                badge.style.animation = 'none';
                
                const orderBtn = document.querySelector('.order-btn');
                orderBtn.textContent = 'АКЦИЯ ЗАВЕРШЕНА';
                orderBtn.style.background = '#777';
                orderBtn.style.pointerEvents = 'none';
                orderBtn.style.cursor = 'not-allowed';
                
                const formBtn = document.querySelector('.form-btn');
                formBtn.textContent = 'АКЦИЯ ЗАВЕРШЕНА';
                formBtn.style.background = '#777';
                formBtn.style.pointerEvents = 'none';
                formBtn.style.cursor = 'not-allowed';
                
                return;
            }
            
            const minutes = Math.floor(totalSeconds / 60);
            const seconds = totalSeconds % 60;
            
            document.getElementById('timer').textContent = 
                String(minutes).padStart(2, '0') + ':' + 
                String(seconds).padStart(2, '0');
            
            // Обновляем прогресс бар
            const progressPercent = ((59*60 - totalSeconds) / (59*60)) * 100;
            document.querySelector('.progress').style.width = progressPercent + '%';
            
            totalSeconds--;
        }
        
        // Запуск таймера
        setInterval(updateTimer, 1000);
        updateTimer(); // Первоначальный вызов
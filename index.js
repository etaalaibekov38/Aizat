// Ждем загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // Приветствие в консоли
    console.log('Добро пожаловать, Айзат эже! Сайт создан специально для вас! 🌙');
    
    // Массив с пожеланиями для Айзат
    const wishes = [
        "🌙 Айзат эже! Пусть ваша жизнь будет светлой как луна и чистой как утренняя роса!",
        "🌸 Желаю вам цвести как весенний сад и радовать всех своей красотой!",
        "💫 Пусть каждый день приносит радость, а удача всегда будет рядом!",
        "🌟 Айзат — сияйте ярче звезд и согревайте всех своим теплом!",
        "💖 Пусть в доме будет уют, в сердце — любовь, а в делах — успех!",
        "🌺 Будьте счастливы каждую минуту, каждый час, каждый день!",
        "✨ Пусть все мечты сбываются, а цели достигаются легко!",
        "🕊️ Мира вам, добра и благополучия, Айзат эже!",
        "👑 Вы королева своего счастья — пусть корона всегда сияет!",
        "🎵 Пусть жизнь звучит как прекрасная мелодия, Айзат эже!"
    ];

    // Объект с сообщениями для характеристик
    const traitMessages = {
        красота: "🌙 Айзат эже, ваша красота сияет ярче луны! Вы прекрасны!",
        мудрость: "📚 Айзат эже, ваша мудрость достойна восхищения! Умница и красавица!",
        нежность: "🌸 Айзат эже, ваша нежность согревает сердца! Ангел во плоти!",
        сила: "💫 Айзат эже, у вас удивительная внутренняя сила! Так держать!",
        честь: "👑 Айзат эже, вы всегда держитесь с достоинством! Гордость семьи!",
        вдохновение: "✨ Айзат эже, вы вдохновляете всех вокруг! Спасибо вам!"
    };

    // Находим элементы
    const wishBtn = document.getElementById('wishBtn');
    const wishDisplay = document.getElementById('wishDisplay');
    const traitCards = document.querySelectorAll('.trait-card');
    const symbolItems = document.querySelectorAll('.symbol-item');

    // Функция для генерации случайного пожелания
    function generateWish() {
        // Эффект загрузки
        wishDisplay.style.opacity = '0';
        wishDisplay.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * wishes.length);
            wishDisplay.textContent = wishes[randomIndex];
            wishDisplay.style.opacity = '1';
            wishDisplay.style.transform = 'scale(1)';
            
            // Добавляем блестки
            createConfetti();
        }, 200);
    }

    // Функция для создания конфетти
    function createConfetti() {
        for (let i = 0; i < 20; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                width: 10px;
                height: 10px;
                background: ${randomColor()};
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                animation: confettiFall ${Math.random() * 2 + 1}s ease-out forwards;
            `;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                document.body.removeChild(confetti);
            }, 3000);
        }
    }

    function randomColor() {
        const colors = ['#f093fb', '#f5576c', '#ff9a9e', '#fad0c4', '#a18cd1', '#fbc2eb'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    // Добавляем стиль для анимации конфетти
    const style = document.createElement('style');
    style.textContent = `
        @keyframes confettiFall {
            0% {
                transform: translate(-50%, -50%) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translate(calc(-50% + ${Math.random() * 200 - 100}px), calc(-50% + 500px)) rotate(720deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Функция для показа сообщения о характеристике
    function showTraitMessage(trait) {
        const message = traitMessages[trait] || "Айзат эже — вы прекрасны во всем!";
        
        // Создаем красивое уведомление
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #f093fb, #f5576c);
            color: white;
            padding: 20px 30px;
            border-radius: 15px;
            font-size: 1.1em;
            font-weight: bold;
            z-index: 1000;
            animation: slideInRight 0.5s ease;
            box-shadow: 0 10px 30px rgba(240, 147, 251, 0.5);
            border-left: 5px solid white;
            max-width: 300px;
        `;
        
        document.body.appendChild(notification);
        
        // Удаляем уведомление через 3 секунды
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease';
            notification.style.transform = 'translateX(100%)';
            notification.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 3000);
    }

    // Создаем луну на фоне
    function createMoon() {
        const moon = document.createElement('div');
        moon.className = 'moon';
        moon.textContent = '🌙';
        document.body.appendChild(moon);
    }

    // Создаем звезды на фоне
    function createStars() {
        for (let i = 0; i < 30; i++) {
            const star = document.createElement('div');
            star.style.cssText = `
                position: fixed;
                width: ${Math.random() * 4 + 1}px;
                height: ${Math.random() * 4 + 1}px;
                background: white;
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                pointer-events: none;
                z-index: -1;
                opacity: ${Math.random() * 0.5 + 0.3};
                animation: twinkleStar ${Math.random() * 3 + 2}s ease-in-out infinite;
                box-shadow: 0 0 10px white;
            `;
            document.body.appendChild(star);
        }
    }

    // Стиль для мерцания звезд
    const starStyle = document.createElement('style');
    starStyle.textContent = `
        @keyframes twinkleStar {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 0.8; transform: scale(1.2); }
        }
    `;
    document.head.appendChild(starStyle);

    // Обработчики событий

    // Клик по кнопке пожеланий
    if (wishBtn) {
        wishBtn.addEventListener('click', generateWish);
        
        // Эффекты при наведении
        wishBtn.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        wishBtn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }

    // Клик по карточкам характеристик
    traitCards.forEach(card => {
        card.addEventListener('click', function() {
            const trait = this.getAttribute('data-trait');
            showTraitMessage(trait);
            
            // Добавляем эффект пульсации
            this.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
            
            // Создаем маленькие сердечки
            for (let i = 0; i < 5; i++) {
                setTimeout(() => {
                    createHeart(this);
                }, i * 100);
            }
        });
    });

    // Функция создания сердечек
    function createHeart(element) {
        const rect = element.getBoundingClientRect();
        const heart = document.createElement('div');
        heart.textContent = '🌸';
        heart.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top}px;
            font-size: 20px;
            pointer-events: none;
            z-index: 1000;
            animation: floatHeart 1s ease-out forwards;
        `;
        document.body.appendChild(heart);
        
        setTimeout(() => {
            document.body.removeChild(heart);
        }, 1000);
    }

    const heartStyle = document.createElement('style');
    heartStyle.textContent = `
        @keyframes floatHeart {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) rotate(20deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(heartStyle);

    // Клик по символам
    symbolItems.forEach(item => {
        item.addEventListener('click', function() {
            const symbol = this.querySelector('.symbol').textContent;
            const name = this.querySelector('p').textContent;
            
            const message = document.createElement('div');
            message.style.cssText = `
                position: fixed;
                bottom: 20px;
                left: 50%;
                transform: translateX(-50%);
                background: linear-gradient(45deg, #f093fb, #f5576c);
                color: white;
                padding: 15px 30px;
                border-radius: 50px;
                font-size: 1.2em;
                z-index: 1000;
                animation: slideUpFade 2s ease forwards;
                box-shadow: 0 5px 20px rgba(240, 147, 251, 0.5);
            `;
            message.textContent = `${symbol} ${name} — символ имени Айзат!`;
            
            document.body.appendChild(message);
            
            setTimeout(() => {
                document.body.removeChild(message);
            }, 2000);
        });
    });

    // Стиль для сообщения
    const messageStyle = document.createElement('style');
    messageStyle.textContent = `
        @keyframes slideUpFade {
            0% {
                bottom: 0;
                opacity: 0;
            }
            20% {
                bottom: 20px;
                opacity: 1;
            }
            80% {
                bottom: 20px;
                opacity: 1;
            }
            100% {
                bottom: 50px;
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(messageStyle);

    // Создаем луну и звезды
    createMoon();
    createStars();

    // Добавляем анимацию появления при скролле
    const sections = document.querySelectorAll('section');
    
    function checkScroll() {
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (sectionTop < windowHeight - 100) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    }

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'all 0.8s ease';
    });

    window.addEventListener('scroll', checkScroll);
    setTimeout(checkScroll, 100);

    // Добавляем интерактивности языковым карточкам
    const langItems = document.querySelectorAll('.lang-item');
    langItems.forEach(item => {
        item.addEventListener('click', function() {
            const lang = this.querySelector('span').textContent;
            const country = this.textContent.trim().split('\n')[0];
            
            const speech = new SpeechSynthesisUtterance(lang);
            speech.lang = 'ru-RU';
            speech.rate = 0.8;
            window.speechSynthesis.speak(speech);
            
            // Показываем уведомление
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                bottom: 20px;
                left: 20px;
                background: rgba(255,255,255,0.9);
                color: #f5576c;
                padding: 10px 20px;
                border-radius: 10px;
                font-size: 1em;
                z-index: 1000;
                animation: fadeInOut 2s ease;
                border-left: 3px solid #f093fb;
            `;
            notification.textContent = `${country} — ${lang} прекрасно звучит!`;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 2000);
        });
    });

    console.log('Все готово, Айзат эже! Пусть сайт вам понравится! 🌙');
});
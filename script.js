// Search functionality, category filter, modal, like buttons, animations, spinner, interactive header
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('search');
    const categoryFilter = document.getElementById('categoryFilter');
    const dishes = document.querySelectorAll('.dish');
    const modal = document.getElementById('dishModal');
    const modalContent = document.getElementById('modalContent');
    const closeBtn = document.getElementsByClassName('close')[0];
    const spinner = document.getElementById('loadingSpinner');
    const header = document.querySelector('header');

    // Show spinner on load
    spinner.style.display = 'block';
    setTimeout(() => {
        spinner.style.display = 'none';
    }, 1000);





    // Function to filter dishes
    function filterDishes() {
        const query = searchInput.value.toLowerCase();
        const category = categoryFilter.value;

        dishes.forEach(dish => {
            const name = dish.getAttribute('data-name').toLowerCase();
            const cat = dish.getAttribute('data-category');
            const matchesSearch = name.includes(query);
            const matchesCategory = category === 'all' || cat === category;

            if (matchesSearch && matchesCategory) {
                dish.style.display = 'block';
            } else {
                dish.style.display = 'none';
            }
        });
    }

    // Search functionality
    searchInput.addEventListener('input', filterDishes);

    // Category filter
    categoryFilter.addEventListener('change', filterDishes);

    // Like button functionality
    dishes.forEach(dish => {
        const likeBtn = dish.querySelector('.like-btn');
        likeBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            if (this.textContent === '🤍') {
                this.textContent = '❤️';
            } else {
                this.textContent = '🤍';
            }
        });
    });

    // Scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    });

    dishes.forEach(dish => {
        dish.classList.add('fade-in');
        observer.observe(dish);
    });

    // Modal functionality with expanded info
    dishes.forEach(dish => {
        dish.addEventListener('click', function() {
            const name = this.querySelector('h3').textContent;
            const description = this.querySelector('p').textContent;
            const imgSrc = this.querySelector('img').src;
            const rating = this.querySelector('.rating').textContent;

            // Mock additional info
            const ingredients = getIngredients(name);
            const recipeLink = getRecipeLink(name);

            modalContent.innerHTML = `
                <img src="${imgSrc}" alt="${name}" style="width: 100%; height: auto; border-radius: 8px; margin-bottom: 15px;">
                <h2>${name}</h2>
                <div class="rating">${rating}</div>
                <p>${description}</p>
                <h3>Bahan-bahan:</h3>
                <ul>${ingredients}</ul>
                <p><a href="${recipeLink}" target="_blank">Lihat Resep Lengkap</a></p>
            `;

            modal.style.display = 'block';

            // Add interactive background to modal when it's open
            const handleModalMouseMove = function(e) {
                const rect = modal.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const width = rect.width;
                const height = rect.height;

                // Calculate brown shades based on mouse position
                const lightBrown = Math.floor((x / width) * 100) + 100; // Light brown range
                const mediumBrown = Math.floor((y / height) * 50) + 100; // Medium brown range
                const darkBrown = Math.floor(((x + y) / (width + height)) * 50) + 50; // Dark brown range

                modal.style.background = `linear-gradient(135deg, rgb(${lightBrown}, ${lightBrown - 20}, ${lightBrown - 40}) 0%, rgb(${mediumBrown}, ${mediumBrown - 20}, ${mediumBrown - 40}) 50%, rgb(${darkBrown}, ${darkBrown - 20}, ${darkBrown - 40}) 100%)`;
            };

            modal.addEventListener('mousemove', handleModalMouseMove);

            // Remove the event listener when modal is closed
            const closeModal = function() {
                modal.style.display = 'none';
                modal.removeEventListener('mousemove', handleModalMouseMove);
                modal.removeEventListener('click', closeModal);
            };

            closeBtn.onclick = closeModal;
            window.onclick = function(event) {
                if (event.target == modal) {
                    closeModal();
                }
            };
        });
    });



    // Helper functions for modal
    function getIngredients(name) {
        const ingredients = {
            'Rendang': '<li>Daging sapi</li><li>Santan</li><li>Rempah-rempah</li>',
            'Nasi Goreng': '<li>Nasi</li><li>Bawang</li><li>Kecap</li>',
            'Sate': '<li>Daging ayam</li><li>Bumbu kacang</li><li>Tusuk sate</li>',
            'Gudeg': '<li>Nangka muda</li><li>Santan</li><li>Gula jawa</li>',
            'Ayam Goreng': '<li>Ayam</li><li>Bumbu rempah</li><li>Minyak</li>'
        };
        return ingredients[name] || '<li>Bahan umum</li>';
    }

    function getRecipeLink(name) {
        return `https://www.google.com/search?q=resep+${encodeURIComponent(name)}`;
    }

    // Quiz functionality
    let currentQuestionIndex = 0;
    let score = 0;
    let questions = [
        {
            question: "Dari daerah mana asal makanan Rendang?",
            options: ["Jawa", "Sumatra", "Bali", "Kalimantan"],
            answer: "Sumatra"
        },
        {
            question: "Apa bahan utama Gudeg?",
            options: ["Daging sapi", "Nangka muda", "Ayam", "Ikan"],
            answer: "Nangka muda"
        },
        {
            question: "Sate biasanya berasal dari daerah mana?",
            options: ["Aceh", "Jawa", "Papua", "Sulawesi"],
            answer: "Jawa"
        },
        {
            question: "Apa filosofi dari Nasi Goreng?",
            options: ["Kesabaran", "Kreativitas", "Kebersamaan", "Keseimbangan"],
            answer: "Kreativitas"
        },
        {
            question: "Ayam Goreng khas daerah mana?",
            options: ["Sumatra", "Jawa", "Bali", "Nusa Tenggara"],
            answer: "Bali"
        },
        {
            question: "Berapa jumlah provinsi di Indonesia?",
            options: ["32", "33", "34", "35"],
            answer: "34"
        },
        {
            question: "Apa ibu kota Indonesia?",
            options: ["Jakarta", "Bandung", "Surabaya", "Medan"],
            answer: "Jakarta"
        },
        {
            question: "Apa nama gunung tertinggi di Indonesia?",
            options: ["Gunung Semeru", "Gunung Rinjani", "Gunung Kerinci", "Gunung Jayawijaya"],
            answer: "Gunung Jayawijaya"
        }
    ];

    const startQuizBtn = document.getElementById('start-quiz');
    const nextQuestionBtn = document.getElementById('next-question');
    const restartQuizBtn = document.getElementById('restart-quiz');
    const questionContainer = document.getElementById('question-container');
    const resultContainer = document.getElementById('result-container');
    const questionEl = document.getElementById('question');
    const optionsEl = document.getElementById('options');
    const scoreEl = document.getElementById('score');

    startQuizBtn.addEventListener('click', startQuiz);
    nextQuestionBtn.addEventListener('click', nextQuestion);
    restartQuizBtn.addEventListener('click', restartQuiz);

    function startQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        startQuizBtn.style.display = 'none';
        resultContainer.style.display = 'none';
        questionContainer.style.display = 'block';
        showQuestion();
    }

    function showQuestion() {
        const currentQuestion = questions[currentQuestionIndex];
        questionEl.textContent = currentQuestion.question;
        optionsEl.innerHTML = '';

        currentQuestion.options.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option;
            button.classList.add('option-btn');
            button.addEventListener('click', () => selectAnswer(option));
            optionsEl.appendChild(button);
        });

        nextQuestionBtn.style.display = 'none';
    }

    function selectAnswer(selectedOption) {
        const currentQuestion = questions[currentQuestionIndex];
        if (selectedOption === currentQuestion.answer) {
            score++;
        }

        nextQuestionBtn.style.display = 'block';
    }

    function nextQuestion() {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }

    function showResult() {
        questionContainer.style.display = 'none';
        resultContainer.style.display = 'block';
        scoreEl.textContent = `Skor Anda: ${score} dari ${questions.length}`;
    }

    function restartQuiz() {
        startQuiz();
    }

    // Language toggle functionality
    const languageToggle = document.getElementById('languageToggle');
    let currentLanguage = 'id'; // Default to Indonesian

    // Check for saved language preference
    if (localStorage.getItem('language') === 'en') {
        currentLanguage = 'en';
        languageToggle.textContent = 'ID';
        switchToEnglish();
    }

    languageToggle.addEventListener('click', () => {
        if (currentLanguage === 'id') {
            currentLanguage = 'en';
            languageToggle.textContent = 'ID';
            localStorage.setItem('language', 'en');
            switchToEnglish();
        } else {
            currentLanguage = 'id';
            languageToggle.textContent = 'EN';
            localStorage.setItem('language', 'id');
            switchToIndonesian();
        }
    });

    function switchToEnglish() {
        // Header
        document.querySelector('h1').textContent = 'Explore Flavor';
        document.querySelector('header p').textContent = 'Encyclopedia of Indonesian Cuisine & Its Philosophy';

        // Navigation
        document.getElementById('search').placeholder = 'Search dishes...';
        document.querySelector('#categoryFilter option[value="all"]').textContent = 'All Categories';
        document.querySelector('#categoryFilter option[value="sumatra"]').textContent = 'Sumatra';
        document.querySelector('#categoryFilter option[value="java"]').textContent = 'Java';
        document.querySelector('#categoryFilter option[value="bali"]').textContent = 'Bali';

        // Introduction section
        document.querySelector('#introduction h2').textContent = 'Welcome to Explore Flavor';
        document.querySelector('#introduction p').textContent = 'Indonesian cuisine is a rich cultural heritage, reflecting the diversity of ethnic groups, geography, and history of Indonesia. Each dish is not just about taste, but also the philosophy of life: togetherness, balance, and respect for nature.';

        // Dishes section
        document.querySelector('#dishes h2').textContent = 'Popular Dishes';

        // Dish descriptions
        const dishes = document.querySelectorAll('.dish');
        dishes.forEach(dish => {
            const name = dish.getAttribute('data-name');
            const description = dish.querySelector('p');
            if (name === 'rendang') {
                description.textContent = 'Rendang is beef cooked slowly with coconut milk and spices. Philosophy: Patience and perseverance in achieving deliciousness.';
            } else if (name === 'nasi goreng') {
                description.textContent = 'Nasi goreng is rice fried with spices and additional ingredients. Philosophy: Creativity in combining leftover ingredients into something new and delicious.';
            } else if (name === 'sate') {
                description.textContent = 'Sate is skewered and grilled meat, served with peanut sauce. Philosophy: Togetherness, as sate is often enjoyed with family and friends.';
            } else if (name === 'gudeg') {
                description.textContent = 'Gudeg is young jackfruit cooked with coconut milk and palm sugar. Philosophy: Balance between sweet and savory, reflecting harmony in life.';
            } else if (name === 'ayam goreng') {
                description.textContent = 'Ayam goreng is chicken fried with spices. Philosophy: Simplicity and deliciousness from simple ingredients cooked with heart.';
            }
        });

        // Quiz section
        document.querySelector('#quiz h2').textContent = 'Indonesian Cuisine Quiz';
        document.querySelector('#quiz p').textContent = 'Test your knowledge about Indonesian cuisine! Answer the following questions.';

        // Quiz questions
        questions = [
            {
                question: "From which region does Rendang originate?",
                options: ["Java", "Sumatra", "Bali", "Kalimantan"],
                answer: "Sumatra"
            },
            {
                question: "What is the main ingredient of Gudeg?",
                options: ["Beef", "Young jackfruit", "Chicken", "Fish"],
                answer: "Young jackfruit"
            },
            {
                question: "Where does Sate usually originate from?",
                options: ["Aceh", "Java", "Papua", "Sulawesi"],
                answer: "Java"
            },
            {
                question: "What is the philosophy of Nasi Goreng?",
                options: ["Patience", "Creativity", "Togetherness", "Balance"],
                answer: "Creativity"
            },
            {
                question: "From which region does Ayam Goreng originate?",
                options: ["Sumatra", "Java", "Bali", "Nusa Tenggara"],
                answer: "Bali"
            },
            {
                question: "How many provinces are there in Indonesia?",
                options: ["32", "33", "34", "35"],
                answer: "34"
            },
            {
                question: "What is the capital of Indonesia?",
                options: ["Jakarta", "Bandung", "Surabaya", "Medan"],
                answer: "Jakarta"
            },
            {
                question: "What is the name of Indonesia's highest mountain?",
                options: ["Mount Semeru", "Mount Rinjani", "Mount Kerinci", "Mount Jayawijaya"],
                answer: "Mount Jayawijaya"
            }
        ];

        // Footer
        document.querySelector('footer p').textContent = '&copy; 2023 Explore Flavor. Made with love for Indonesian cuisine.';
    }

    function switchToIndonesian() {
        // Header
        document.querySelector('h1').textContent = 'Jelajah Rasa';
        document.querySelector('header p').textContent = 'Ensiklopedia Kuliner Nusantara & Filosofinyaa';

        // Navigation
        document.getElementById('search').placeholder = 'Cari hidangan...';
        document.querySelector('#categoryFilter option[value="all"]').textContent = 'Semua Kategori';
        document.querySelector('#categoryFilter option[value="sumatra"]').textContent = 'Sumatra';
        document.querySelector('#categoryFilter option[value="java"]').textContent = 'Jawa';
        document.querySelector('#categoryFilter option[value="bali"]').textContent = 'Bali';

        // Introduction section
        document.querySelector('#introduction h2').textContent = 'Selamat Datang di Jelajah Rasa';
        document.querySelector('#introduction p').textContent = 'Kuliner Nusantara adalah warisan budaya yang kaya, mencerminkan keberagaman etnis, geografi, dan sejarah Indonesia. Setiap hidangan bukan hanya tentang rasa, tetapi juga filosofi kehidupan: kebersamaan, keseimbangan, dan penghormatan terhadap alam.';

        // Dishes section
        document.querySelector('#dishes h2').textContent = 'Hidangan Populer';

        // Dish descriptions
        const dishes = document.querySelectorAll('.dish');
        dishes.forEach(dish => {
            const name = dish.getAttribute('data-name');
            const description = dish.querySelector('p');
            if (name === 'rendang') {
                description.textContent = 'Rendang adalah hidangan daging sapi yang dimasak lama dengan santan dan rempah-rempah. Filosofi: Kesabaran dan ketekunan dalam mencapai kelezatan.';
            } else if (name === 'nasi goreng') {
                description.textContent = 'Nasi goreng adalah nasi yang digoreng dengan bumbu dan bahan tambahan. Filosofi: Kreativitas dalam menggabungkan sisa bahan menjadi sesuatu yang baru dan lezat.';
            } else if (name === 'sate') {
                description.textContent = 'Sate adalah daging yang ditusuk dan dipanggang, disajikan dengan bumbu kacang. Filosofi: Kebersamaan, karena sate sering dinikmati bersama keluarga dan teman.';
            } else if (name === 'gudeg') {
                description.textContent = 'Gudeg adalah nangka muda yang dimasak dengan santan dan gula jawa. Filosofi: Keseimbangan antara manis dan gurih, mencerminkan harmoni dalam hidup.';
            } else if (name === 'ayam goreng') {
                description.textContent = 'Ayam goreng adalah ayam yang digoreng dengan bumbu rempah. Filosofi: Kesederhanaan dan kelezatan dari bahan sederhana yang dimasak dengan hati.';
            }
        });

        // Quiz section
        document.querySelector('#quiz h2').textContent = 'Kuis Kuliner Nusantara';
        document.querySelector('#quiz p').textContent = 'Test pengetahuanmu tentang kuliner Indonesia! Jawab pertanyaan-pertanyaan berikut.';

        // Quiz questions
        questions = [
            {
                question: "Dari daerah mana asal makanan Rendang?",
                options: ["Jawa", "Sumatra", "Bali", "Kalimantan"],
                answer: "Sumatra"
            },
            {
                question: "Apa bahan utama Gudeg?",
                options: ["Daging sapi", "Nangka muda", "Ayam", "Ikan"],
                answer: "Nangka muda"
            },
            {
                question: "Sate biasanya berasal dari daerah mana?",
                options: ["Aceh", "Jawa", "Papua", "Sulawesi"],
                answer: "Jawa"
            },
            {
                question: "Apa filosofi dari Nasi Goreng?",
                options: ["Kesabaran", "Kreativitas", "Kebersamaan", "Keseimbangan"],
                answer: "Kreativitas"
            },
            {
                question: "Ayam Goreng khas daerah mana?",
                options: ["Sumatra", "Jawa", "Bali", "Nusa Tenggara"],
                answer: "Bali"
            },
            {
                question: "Berapa jumlah provinsi di Indonesia?",
                options: ["32", "33", "34", "35"],
                answer: "34"
            },
            {
                question: "Apa ibu kota Indonesia?",
                options: ["Jakarta", "Bandung", "Surabaya", "Medan"],
                answer: "Jakarta"
            },
            {
                question: "Apa nama gunung tertinggi di Indonesia?",
                options: ["Gunung Semeru", "Gunung Rinjani", "Gunung Kerinci", "Gunung Jayawijaya"],
                answer: "Gunung Jayawijaya"
            }
        ];

        // Footer
        document.querySelector('footer p').textContent = '&copy; 2023 Jelajah Rasa. Dibuat dengan cinta untuk kuliner Nusantara.';
    }

    // Dark mode functionality
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;

    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
        darkModeToggle.textContent = '☀️';
    }

    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('darkMode', 'enabled');
            darkModeToggle.textContent = '☀️';
        } else {
            localStorage.setItem('darkMode', 'disabled');
            darkModeToggle.textContent = '🌙';
        }
    });

    // Navbar toggle functionality
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
            }
        });
    }
});

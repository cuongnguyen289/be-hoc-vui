/* js/app.js */

// --- Dữ liệu ---
const ALPHABET = "A Ă Â B C D Đ E Ê G H I K L M N O Ô Ơ P Q R S T U Ư V X Y".split(" ");
const WORDS = [
    { word: "CHÓ", parts: ["C", "H", "Ó"], missingIndex: 0, options: ["C", "Đ", "M"], img: "🐶" },
    { word: "MÈO", parts: ["M", "È", "O"], missingIndex: 1, options: ["A", "È", "Ê"], img: "🐱" },
    { word: "CÁ", parts: ["C", "Á"], missingIndex: 0, options: ["B", "C", "D"], img: "🐟" },
    { word: "GÀ", parts: ["G", "À"], missingIndex: 0, options: ["G", "L", "H"], img: "🐔" },
    { word: "BÒ", parts: ["B", "Ò"], missingIndex: 0, options: ["M", "B", "N"], img: "🐮" },
    { word: "LỢN", parts: ["L", "Ợ", "N"], missingIndex: 1, options: ["A", "Ợ", "Y"], img: "🐷" },
    { word: "ONG", parts: ["O", "N", "G"], missingIndex: 0, options: ["O", "A", "U"], img: "🐝" },
    { word: "XE", parts: ["X", "E"], missingIndex: 0, options: ["X", "S", "M"], img: "🚗" },
    { word: "HOA", parts: ["H", "O", "A"], missingIndex: 0, options: ["H", "C", "V"], img: "🌻" }
];
const COUNTING_EMOJIS = ["🍎", "🚗", "🌟", "🎈", "⚽", "🧸", "🦋", "🍄"];

// --- State & App Logic ---
const app = {
    currentScreen: 'main-menu',
    
    // Web Speech API
    speak: function(text) {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'vi-VN'; 
            utterance.rate = 0.8; // Chậm lại để bé nghe rõ
            utterance.pitch = 1.2; // Giọng cao dễ thương
            window.speechSynthesis.speak(utterance);
        }
    },

    // Navigation
    showScreen: function(screenId) {
        document.querySelectorAll('main > section').forEach(sec => sec.classList.add('hidden'));
        const activeScreen = document.getElementById('screen-' + screenId);
        activeScreen.classList.remove('hidden');
        activeScreen.classList.add('animate-pop');
        
        const backBtn = document.getElementById('back-btn');
        if(screenId === 'main-menu') {
            backBtn.classList.add('hidden');
        } else {
            backBtn.classList.remove('hidden');
        }
        this.currentScreen = screenId;
    },

    // Hiệu ứng ăn mừng
    celebrate: function() {
        confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#88D49E', '#7048e8']
        });
        this.speak("Đúng rồi, giỏi quá!");
    },
    
    showWrong: function(element) {
        element.classList.add('animate-shake');
        element.classList.replace('bg-white', 'bg-red-200');
        this.speak("Sai rồi, thử lại nhé!");
        setTimeout(() => {
            element.classList.remove('animate-shake');
            element.classList.replace('bg-red-200', 'bg-white');
        }, 600);
    },

    // --- Module 1: Chữ cái ---
    startAlphabet: function() {
        this.showScreen('alphabet');
        const grid = document.getElementById('alphabet-grid');
        grid.innerHTML = '';
        
        ALPHABET.forEach(letter => {
            const btn = document.createElement('button');
            btn.className = "text-2xl sm:text-3xl md:text-5xl font-black bg-white rounded-xl md:rounded-2xl shadow-[0_4px_0_#cbd5e1] hover:shadow-[0_2px_0_#cbd5e1] hover:mt-1 hover:mb-[-4px] transition-all p-2 md:p-6 text-blue-600 border-2 border-blue-100 flex items-center justify-center";
            btn.textContent = letter;
            btn.onclick = () => {
                const big = document.getElementById('big-letter');
                big.textContent = letter;
                const colors = ['text-primary', 'text-secondary', 'text-accent', 'text-success', 'text-purple-500'];
                big.className = `text-8xl md:text-[200px] font-black transition-all duration-300 transform scale-125 flex items-center justify-center h-full animate-pop ${colors[Math.floor(Math.random()*colors.length)]}`;
                
                setTimeout(() => big.classList.remove('scale-125'), 300);
                
                this.speak(letter.toLowerCase());
            };
            grid.appendChild(btn);
        });
        
        document.getElementById('big-letter').textContent = "A";
        document.getElementById('big-letter').className = "text-8xl md:text-[200px] font-black text-primary flex items-center justify-center h-full";
        this.speak("A");
    },

    // --- Module 2: Ghép chữ ---
    currentWord: null,
    startWordMatch: function() {
        this.showScreen('word-match');
        this.nextWord();
    },
    nextWord: function() {
        this.currentWord = WORDS[Math.floor(Math.random() * WORDS.length)];
        
        document.getElementById('word-image').textContent = this.currentWord.img;
        
        const wordDisplay = document.getElementById('word-display');
        wordDisplay.innerHTML = '';
        
        this.currentWord.parts.forEach((part, index) => {
            const span = document.createElement('span');
            if (index === this.currentWord.missingIndex) {
                span.className = "w-12 md:w-24 text-center pb-1 md:pb-2 border-b-4 md:border-b-8 border-dashed border-purple-300 text-purple-400";
                span.textContent = "?";
                span.id = "missing-letter";
            } else {
                span.className = "text-gray-700";
                span.textContent = part;
            }
            wordDisplay.appendChild(span);
        });

        const optionsDiv = document.getElementById('word-options');
        optionsDiv.innerHTML = '';
        
        const shuffledOptions = [...this.currentWord.options].sort(() => Math.random() - 0.5);
        
        shuffledOptions.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = "text-3xl md:text-5xl font-black bg-white select-none rounded-[1.5rem] md:rounded-[2rem] shadow-[0_6px_0_#cbd5e1] hover:shadow-[0_2px_0_#cbd5e1] hover:mt-2 transition-all w-16 h-16 md:w-28 md:h-28 text-purple-600 border-4 border-purple-100 flex items-center justify-center";
            btn.textContent = opt;
            btn.onclick = () => {
                if(opt === this.currentWord.parts[this.currentWord.missingIndex]) {
                    document.getElementById('missing-letter').textContent = opt;
                    document.getElementById('missing-letter').className = "text-green-500 animate-pop text-center w-auto border-none";
                    this.celebrate();
                    this.speak(this.currentWord.word.toLowerCase());
                    setTimeout(() => this.nextWord(), 2500);
                } else {
                    this.showWrong(btn);
                }
            };
            optionsDiv.appendChild(btn);
        });
    },

    // --- Module 3: Làm Toán ---
    currentMath: null,
    startMathCalc: function() {
        this.showScreen('math-calc');
        this.nextMath();
    },
    nextMath: function() {
        document.getElementById('math-answer').textContent = "?";
        document.getElementById('math-answer').className = "text-blue-500 w-12 md:w-24 text-center pb-1 border-b-4 md:border-b-8 border-dashed border-blue-200";
        
        const isAdd = Math.random() > 0.5;
        let num1, num2, target;
        
        if (isAdd) {
            num1 = Math.floor(Math.random() * 11); // 0-10
            num2 = Math.floor(Math.random() * 11); // 0-10
            target = num1 + num2;
            document.getElementById('math-op').textContent = "+";
            document.getElementById('math-op').className = "text-green-500 mx-1 md:mx-0";
        } else {
            num1 = Math.floor(Math.random() * 11) + 10; // 10-20
            num2 = Math.floor(Math.random() * 11); 
            target = num1 - num2;
            document.getElementById('math-op').textContent = "-";
            document.getElementById('math-op').className = "text-red-500 mx-1 md:mx-0";
        }
        
        document.getElementById('math-num1').textContent = num1;
        document.getElementById('math-num2').textContent = num2;
        this.currentMath = target;

        let options = [target];
        while(options.length < 3) {
            let offset = Math.floor(Math.random() * 4) + 1;
            let fake = Math.random() > 0.5 ? target + offset : target - offset;
            if (fake >= 0 && !options.includes(fake)) options.push(fake);
        }
        options.sort(() => Math.random() - 0.5);
        
        const optsDiv = document.getElementById('math-options');
        optsDiv.innerHTML = '';
        const colorsInner = ['text-blue-600', 'text-teal-600', 'text-indigo-600'];
        const borderColors = ['border-blue-100', 'border-teal-100', 'border-indigo-100'];
        
        options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = `text-3xl md:text-6xl font-black bg-white flex justify-center items-center rounded-2xl md:rounded-[2rem] shadow-[0_6px_0_#cbd5e1] md:shadow-[0_8px_0_#cbd5e1] hover:mt-2 hover:shadow-[0_2px_0_#cbd5e1] transition-all py-4 md:py-8 ${colorsInner[idx]} border-4 ${borderColors[idx]}`;
            btn.textContent = opt;
            btn.onclick = () => {
                if(opt === this.currentMath) {
                    document.getElementById('math-answer').textContent = opt;
                    document.getElementById('math-answer').className = "text-green-500 animate-pop text-center w-auto border-none pb-0";
                    this.celebrate();
                    setTimeout(() => this.nextMath(), 2500);
                } else {
                    this.showWrong(btn);
                }
            };
            optsDiv.appendChild(btn);
        });
    },

    // --- Module 4: Tập đếm ---
    currentCount: 0,
    startMathCount: function() {
        this.showScreen('math-count');
        this.nextCount();
    },
    nextCount: function() {
        this.currentCount = Math.floor(Math.random() * 9) + 2; // 2 -> 10 đồ vật
        const emoji = COUNTING_EMOJIS[Math.floor(Math.random() * COUNTING_EMOJIS.length)];
        
        const container = document.getElementById('count-items-container');
        container.innerHTML = '';
        
        let countTracker = 0;
        
        for(let i=0; i<this.currentCount; i++) {
            const item = document.createElement('span');
            item.className = "text-4xl md:text-7xl item-count animate-pop select-none";
            item.style.animationDelay = `${i * 0.05}s`;
            item.textContent = emoji;
            item.onclick = function() {
                if(!this.classList.contains('item-counted')) {
                    this.classList.add('item-counted');
                    countTracker++;
                    app.speak(countTracker.toString());
                }
            };
            container.appendChild(item);
        }

        let options = [this.currentCount];
        while(options.length < 3) {
            let offset = Math.floor(Math.random() * 3) + 1;
            let fake = Math.random() > 0.5 ? this.currentCount + offset : this.currentCount - offset;
            if (fake > 0 && !options.includes(fake)) options.push(fake);
        }
        options.sort(() => Math.random() - 0.5);

        const optsDiv = document.getElementById('count-options');
        optsDiv.innerHTML = '';
        
        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = "text-3xl md:text-5xl font-black flex justify-center items-center bg-white rounded-2xl md:rounded-3xl shadow-[0_4px_0_#cbd5e1] md:shadow-[0_6px_0_#cbd5e1] hover:mt-1 hover:shadow-[0_2px_0_#cbd5e1] transition-all py-3 md:py-6 text-pink-600 border-2 border-pink-100";
            btn.textContent = opt;
            btn.onclick = () => {
                if(opt === this.currentCount) {
                    this.celebrate();
                    setTimeout(() => this.nextCount(), 2500);
                } else {
                    this.showWrong(btn);
                }
            };
            optsDiv.appendChild(btn);
        });
    }
};

window.onload = () => {
    app.showScreen('main-menu');
};

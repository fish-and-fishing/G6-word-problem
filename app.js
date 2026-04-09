let currentTab = 'review';
let currentDifficulty = 1;
let currentAnswer = null;
let score = 0;

// Handle UI Tab Switching
function switchTab(tab) {
    currentTab = tab;
    document.getElementById('section-review').classList.toggle('hidden', tab !== 'review');
    document.getElementById('section-practice').classList.toggle('hidden', tab !== 'practice');
    document.getElementById('section-vocabulary').classList.toggle('hidden', tab !== 'vocabulary');
    
    const reviewTab = document.getElementById('tab-review');
    const practiceTab = document.getElementById('tab-practice');
    const vocabTab = document.getElementById('tab-vocabulary');
    
    const activeClass = "pb-2 tab-active text-lg transition-colors";
    const inactiveClass = "pb-2 tab-inactive text-lg transition-colors";

    reviewTab.className = tab === 'review' ? activeClass : inactiveClass;
    practiceTab.className = tab === 'practice' ? activeClass : inactiveClass;
    vocabTab.className = tab === 'vocabulary' ? activeClass : inactiveClass;

    if (tab === 'practice' && !currentAnswer) {
        generateQuestion();
    } else if (tab === 'vocabulary' && vocabCards.length === 0) {
        initVocabGame();
    }
}

// Handle Difficulty Selection
function setDifficulty(level) {
    currentDifficulty = level;
    
    const styles = {
        1: { active: "bg-green-500 text-white shadow-lg transform hover:scale-105 hover:bg-green-600", default: "bg-gray-100 text-gray-600 shadow hover:bg-green-500 hover:text-white" },
        2: { active: "bg-amber-500 text-white shadow-lg transform hover:scale-105 hover:bg-amber-600", default: "bg-gray-100 text-gray-600 shadow hover:bg-amber-500 hover:text-white" },
        3: { active: "bg-rose-500 text-white shadow-lg transform hover:scale-105 hover:bg-rose-600", default: "bg-gray-100 text-gray-600 shadow hover:bg-rose-500 hover:text-white" }
    };
    
    for(let i=1; i<=3; i++) {
        const btn = document.getElementById(`btn-lvl-${i}`);
        let baseClass = "px-8 py-3 rounded-full font-bold transition focus:outline-none focus:ring-4 ";
        
        if (i === level) {
            btn.className = baseClass + styles[i].active + (i===1 ? " focus:ring-green-200" : i===2 ? " focus:ring-amber-200" : " focus:ring-rose-200");
        } else {
            btn.className = baseClass + styles[i].default;
        }
    }
    
    generateQuestion();
}

// Math Utility
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Generate Dynamic Question
function generateQuestion() {
    // Reset UI State
    document.getElementById('feedback').classList.add('hidden');
    document.getElementById('next-btn').classList.add('hidden');
    document.getElementById('options-area').classList.remove('hidden');
    document.getElementById('hint-btn').classList.remove('hidden');
    document.getElementById('q-hint').classList.add('hidden');
    document.getElementById('q-hint').innerHTML = '';
    document.getElementById('options-area').innerHTML = '';
    
    // Choose Topic Randomly
    const topics = ['basic_equation', 'direct_prop', 'inverse_prop', 'word_problem'];
    const topic = topics[Math.floor(Math.random() * topics.length)];
    
    let qText = '';
    let qTopic = '';
    let qHint = '';
    
    if (topic === 'basic_equation') {
        qTopic = "🏷️ 基础：解一元一次方程";
        if (currentDifficulty === 1) {
            let a = rand(2, 12);
            let ans = rand(3, 15);
            let b = a * ans;
            qText = `解方程： \\( ${a}x = ${b} \\)，求 \\( x \\) 的值。`;
            currentAnswer = ans.toFixed(2);
            qHint = `提示：方程两边同时除以 ${a} 即可得到 x 的值。<br>数学等式：\\( \\frac{${a}x}{${a}} = \\frac{${b}}{${a}} \\)`;
        } else if (currentDifficulty === 2) {
            let a = rand(2, 9);
            let ans = rand(2, 12);
            let b = rand(5, 30);
            let c = a * ans + b;
            qText = `解方程： \\( ${a}x + ${b} = ${c} \\)，求 \\( x \\) 的值。`;
            currentAnswer = ans.toFixed(2);
            qHint = `提示：第一步，方程两边先同时减去 ${b}。第二步，两边再同时除以 ${a}。<br>数学等式：\\( ${a}x = ${c} - ${b} \\)`;
        } else {
            let a = rand(2, 8);
            let ans = rand(2, 10);
            let b = rand(2, 10);
            let c = a * (ans + b);
            qText = `解方程： \\( ${a}(x + ${b}) = ${c} \\)，求 \\( x \\) 的值。`;
            currentAnswer = ans.toFixed(2);
            qHint = `提示：先将方程两边同时除以 ${a}，然后再解出 x。<br>数学等式：\\( x + ${b} = \\frac{${c}}{${a}} \\)`;
        }
    } 
    else if (topic === 'direct_prop') {
        qTopic = "🏷️ 应用：正比例应用题";
        if (currentDifficulty === 1) {
            let hours1 = rand(2, 6);
            let perHour = rand(10, 50);
            let parts1 = hours1 * perHour;
            let hours2 = rand(7, 12);
            qText = `工厂生产一批零件，${hours1} 小时生产了 ${parts1} 个。照这样的速度，${hours2} 小时可以生产多少个零件？`;
            currentAnswer = (hours2 * perHour).toFixed(2);
            qHint = `提示：设 ${hours2} 小时可以生产 x 个零件。每小时生产的个数一定（正比例）。<br>数学等式：\\( \\frac{${parts1}}{${hours1}} = \\frac{x}{${hours2}} \\)`;
        } else if (currentDifficulty === 2) {
            let price = rand(5, 15);
            let amount1 = rand(3, 8);
            let cost1 = price * amount1;
            let amount2 = rand(9, 15);
            let cost2 = price * amount2;
            qText = `买 ${amount1} 本同样的笔记本需要 ${cost1} 元。如果花 ${cost2} 元，可以买几本这样的笔记本？`;
            currentAnswer = amount2.toFixed(2);
            qHint = `提示：设可以买 x 本笔记本。笔记本的单价一定（正比例）。<br>数学等式：\\( \\frac{${cost1}}{${amount1}} = \\frac{${cost2}}{x} \\)`;
        } else {
            let perLiter = rand(10, 15); // km per liter
            let liter1 = rand(8, 12);
            let dist1 = liter1 * perLiter;
            let dist2 = rand(20, 40) * 10;
            qText = `一辆汽车行驶 ${dist1} 千米耗油 ${liter1} 升。照这样计算，行驶 ${dist2} 千米需要耗油多少升？(保留两位小数)`;
            currentAnswer = (dist2 / perLiter).toFixed(2);
            qHint = `提示：设需要耗油 x 升。行驶距离和耗油量的比值一定（正比例）。<br>数学等式：\\( \\frac{${dist1}}{${liter1}} = \\frac{${dist2}}{x} \\)`;
        }
    } 
    else if (topic === 'inverse_prop') {
        qTopic = "🏷️ 应用：反比例应用题";
        if (currentDifficulty === 1) {
            let speed1 = rand(4, 8) * 10;
            let time1 = rand(3, 6);
            let time2 = time1 - 1;
            qText = `一辆汽车从甲地开往乙地，每小时行 ${speed1} 千米，${time1} 小时到达。如果想要 ${time2} 小时到达，每小时需要行多少千米？(保留两位小数)`;
            currentAnswer = ((speed1 * time1) / time2).toFixed(2);
            qHint = `提示：设每小时需要行 x 千米。总路程一定（速度和时间成反比例）。<br>数学等式：\\( ${time2} \\times x = ${speed1} \\times ${time1} \\)`;
        } else if (currentDifficulty === 2) {
            let workers1 = rand(10, 20);
            let days1 = rand(15, 30);
            let addWorkers = rand(5, 10);
            let workers2 = workers1 + addWorkers;
            qText = `修一条路，原计划每天由 ${workers1} 人修，${days1} 天可以修完。如果增加 ${addWorkers} 人，需要多少天才能修完？(保留两位小数)`;
            currentAnswer = ((workers1 * days1) / workers2).toFixed(2);
            qHint = `提示：设需要 x 天才能修完。总工作量一定（人数和天数成反比例）。注意现在有 ${workers2} 人。<br>数学等式：\\( ${workers2} \\times x = ${workers1} \\times ${days1} \\)`;
        } else {
            let price1 = rand(10, 20);
            let amount1 = rand(15, 30);
            let price2 = price1 + rand(2, 8);
            qText = `用一笔钱买文具，如果买单价 ${price1} 元的钢笔，可以买 ${amount1} 支。如果改买单价 ${price2} 元的钢笔，可以买多少支？(保留两位小数)`;
            currentAnswer = ((price1 * amount1) / price2).toFixed(2);
            qHint = `提示：设可以买 x 支钢笔。总钱数一定（单价和数量成反比例）。<br>数学等式：\\( ${price2} \\times x = ${price1} \\times ${amount1} \\)`;
        }
    } 
    else if (topic === 'word_problem') {
        qTopic = "🏷️ 综合：行程与工程问题";
        if (currentDifficulty === 1) {
            let v1 = rand(3, 6) * 10;
            let v2 = rand(4, 7) * 10;
            let hours = rand(2, 5);
            let totalDist = (v1 + v2) * hours;
            qText = `甲、乙两车同时从相距 ${totalDist} 千米的两地相向而行。甲车每小时行 ${v1} 千米，乙车每小时行 ${v2} 千米。经过几小时两车相遇？`;
            currentAnswer = hours.toFixed(2);
            qHint = `提示：设经过 x 小时两车相遇。相遇公式：(甲速 + 乙速) × 相遇时间 = 总路程。<br>数学等式：\\( (${v1} + ${v2})x = ${totalDist} \\)`;
        } else if (currentDifficulty === 2) {
            let days1 = rand(10, 15);
            let days2 = rand(20, 30);
            qText = `一项工程，甲队单独做需要 ${days1} 天完成，乙队单独做需要 ${days2} 天完成。如果两队合作，需要多少天完成？(保留两位小数)`;
            currentAnswer = (1 / (1/days1 + 1/days2)).toFixed(2);
            qHint = `提示：设合作需要 x 天完成。把总工程量看作单位"1"。<br>数学等式：\\( (\\frac{1}{${days1}} + \\frac{1}{${days2}})x = 1 \\)`;
        } else {
            let v1 = rand(4, 6) * 10;
            let ratio = rand(11, 15) / 10; // 1.1 to 1.5
            let v2 = Math.round(v1 * ratio);
            let hours = rand(3, 6);
            let totalDist = (v1 + v2) * hours;
            qText = `甲、乙两地相距 ${totalDist} 千米，两车同时相向开出。甲车每小时行 ${v1} 千米，乙车速度是甲车的 ${ratio.toFixed(1)} 倍。相遇时，乙车行驶了多少千米？(保留两位小数)`;
            currentAnswer = (v2 * hours).toFixed(2);
            qHint = `提示：先求出乙车速度 (${v1} × ${ratio.toFixed(1)} = ${v2})。设经过 x 小时相遇，求出 x 后，再计算乙车的路程（${v2}x）。<br>数学等式（求时间）：\\( (${v1} + ${v2})x = ${totalDist} \\)`;
        }
    }
    
    // Update DOM
    document.getElementById('q-topic').innerHTML = qTopic;
    document.getElementById('q-text').innerHTML = qText;
    document.getElementById('q-hint').innerHTML = qHint;
    
    // Generate Options
    generateOptions(currentAnswer);
    
    // Typeset MathJax
    if (window.MathJax) {
        MathJax.typesetPromise();
    }
}

function toggleHint() {
    const hintEl = document.getElementById('q-hint');
    hintEl.classList.toggle('hidden');
}

function generateOptions(correctAnswer) {
    const optionsArea = document.getElementById('options-area');
    let options = new Set();
    options.add(correctAnswer);
    
    // Generate 3 plausible wrong answers
    let baseVal = parseFloat(correctAnswer);
    let isInteger = baseVal % 1 === 0;
    
    while(options.size < 4) {
        let offset = (Math.random() - 0.5) * baseVal * 0.5; // +/- 25% variance
        // Make sure offset is not 0
        if (Math.abs(offset) < 0.1) offset = baseVal > 10 ? 2 : 0.5; 
        
        let wrongAns = baseVal + offset;
        
        // Ensure some logical wrong answers (e.g., adding instead of multiplying)
        if (options.size === 1) wrongAns = baseVal * 2;
        if (options.size === 2 && baseVal > 5) wrongAns = baseVal / 2;
        
        // Format properly
        if (wrongAns <= 0) wrongAns = Math.abs(wrongAns) + 1; // Prevent negative/zero if not applicable
        
        let formattedWrong = isInteger && (wrongAns % 1 === 0 || Math.random() > 0.5) 
            ? Math.round(wrongAns).toFixed(2) 
            : wrongAns.toFixed(2);
            
        options.add(formattedWrong);
    }
    
    // Convert to array and shuffle
    let optionsArray = Array.from(options);
    shuffleArray(optionsArray);
    
    // Create Buttons
    const letters = ['A', 'B', 'C', 'D'];
    optionsArray.forEach((opt, index) => {
        // Remove trailing .00 if all options are integers logically, or just display as is
        let displayOpt = opt.endsWith('.00') ? opt.substring(0, opt.length - 3) : opt;
        
        const btn = document.createElement('button');
        btn.className = "p-4 text-xl font-medium bg-white border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition text-gray-700 shadow-sm text-left flex items-center";
        btn.innerHTML = `<span class="bg-gray-100 text-gray-600 font-bold w-8 h-8 rounded-lg flex items-center justify-center mr-4">${letters[index]}</span> ${displayOpt}`;
        btn.onclick = () => checkAnswer(opt, btn);
        optionsArea.appendChild(btn);
    });
}

// Handle Submit Answer
function checkAnswer(selectedAns, btnElement) {
    let correctAns = parseFloat(currentAnswer).toFixed(2);
    let userAns = parseFloat(selectedAns).toFixed(2);
    
    const feedback = document.getElementById('feedback');
    feedback.classList.remove('hidden');
    document.getElementById('next-btn').classList.remove('hidden');
    document.getElementById('hint-btn').classList.add('hidden');
    document.getElementById('q-hint').classList.add('hidden');
    
    // Disable all option buttons
    const allBtns = document.getElementById('options-area').querySelectorAll('button');
    allBtns.forEach(b => {
        b.disabled = true;
        b.classList.remove('hover:border-blue-500', 'hover:bg-blue-50', 'cursor-pointer');
        b.classList.add('opacity-70', 'cursor-not-allowed');
    });
    
    // Allow small float tolerance (e.g. 0.05)
    if (Math.abs(userAns - correctAns) < 0.05) {
        btnElement.classList.remove('border-gray-200');
        btnElement.classList.add('border-green-500', 'bg-green-50', 'text-green-800', 'opacity-100');
        btnElement.querySelector('span').classList.replace('bg-gray-100', 'bg-green-500');
        btnElement.querySelector('span').classList.replace('text-gray-600', 'text-white');
        
        feedback.innerHTML = "✅ 回答正确！太棒了！继续保持！";
        feedback.className = "mt-6 font-bold text-xl px-6 py-4 rounded-xl text-center w-full max-w-2xl bg-green-100 text-green-700 border border-green-200";
        score += currentDifficulty * 10;
        
        // Animate score update
        const scoreEl = document.getElementById('score');
        scoreEl.innerText = score;
        scoreEl.classList.add('scale-125', 'text-green-500');
        setTimeout(() => scoreEl.classList.remove('scale-125', 'text-green-500'), 300);
        
    } else {
        btnElement.classList.remove('border-gray-200');
        btnElement.classList.add('border-red-500', 'bg-red-50', 'text-red-800', 'opacity-100');
        btnElement.querySelector('span').classList.replace('bg-gray-100', 'bg-red-500');
        btnElement.querySelector('span').classList.replace('text-gray-600', 'text-white');
        
        // Highlight correct answer
        let displayCorrect = correctAns.endsWith('.00') ? correctAns.substring(0, correctAns.length - 3) : correctAns;
        
        feedback.innerHTML = `❌ 回答错误。<br><span class="text-lg font-normal mt-2 block">正确答案是：<strong>${displayCorrect}</strong></span>`;
        feedback.className = "mt-6 font-bold text-xl px-6 py-4 rounded-xl text-center w-full max-w-2xl bg-red-100 text-red-700 border border-red-200";
    }
}

// --- Vocabulary Game Logic ---
const vocabDictionary = {
    1: [ // Level 1: Basic Algebra & Equation Terms
        { zh: "方程", en: "Equation" },
        { zh: "未知数", en: "Unknown" },
        { zh: "等式", en: "Equality" },
        { zh: "变量", en: "Variable" },
        { zh: "解", en: "Solution" },
        { zh: "常数", en: "Constant" },
        { zh: "代数", en: "Algebra" },
        { zh: "比例", en: "Proportion" },
        { zh: "比", en: "Ratio" },
        { zh: "加", en: "Add" },
        { zh: "减", en: "Subtract" },
        { zh: "乘", en: "Multiply" },
        { zh: "除", en: "Divide" },
        { zh: "等于", en: "Equal" }
    ],
    2: [ // Level 2 & 3: Word Problem Core Vocabulary (6th Grade Appropriate)
        { zh: "速度", en: "Speed" },
        { zh: "时间", en: "Time" },
        { zh: "距离", en: "Distance" },
        { zh: "工作", en: "Work" },
        { zh: "总数", en: "Total" },
        { zh: "价格", en: "Price" },
        { zh: "成本", en: "Cost" },
        { zh: "增加", en: "Increase" },
        { zh: "减少", en: "Decrease" },
        { zh: "部分", en: "Part" },
        { zh: "一半", en: "Half" },
        { zh: "数量", en: "Amount" },
        { zh: "相遇", en: "Meet" },
        { zh: "买", en: "Buy" },
        { zh: "卖", en: "Sell" },
        { zh: "天数", en: "Days" },
        { zh: "小时", en: "Hours" },
        { zh: "每", en: "Each" },
        { zh: "分享", en: "Share" },
        { zh: "改变", en: "Change" }
    ],
    3: [ // Synchronized with Level 2 for spelling
        { zh: "速度", en: "Speed" },
        { zh: "时间", en: "Time" },
        { zh: "距离", en: "Distance" },
        { zh: "工作", en: "Work" },
        { zh: "总数", en: "Total" },
        { zh: "价格", en: "Price" },
        { zh: "成本", en: "Cost" },
        { zh: "增加", en: "Increase" },
        { zh: "减少", en: "Decrease" },
        { zh: "部分", en: "Part" },
        { zh: "一半", en: "Half" },
        { zh: "数量", en: "Amount" },
        { zh: "相遇", en: "Meet" },
        { zh: "买", en: "Buy" },
        { zh: "卖", en: "Sell" },
        { zh: "天数", en: "Days" },
        { zh: "小时", en: "Hours" },
        { zh: "每", en: "Each" },
        { zh: "分享", en: "Share" },
        { zh: "改变", en: "Change" }
    ]
};

let currentVocabLevel = 1;
let vocabCards = [];
let firstCard = null;
let secondCard = null;
let matchedPairs = 0;
let lockBoard = false;
let gameTimer = null;
let gameSeconds = 0;
let PAIRS_PER_GAME = 8; // Number of pairs to show

// Spelling game state
let spellingWords = [];
let currentSpellIndex = 0;
let spellScore = 0;

function setVocabDifficulty(level) {
    currentVocabLevel = level;
    
    const styles = {
        1: { active: "bg-green-500 text-white shadow-lg transform hover:scale-105 hover:bg-green-600", default: "bg-gray-100 text-gray-600 shadow hover:bg-green-500 hover:text-white" },
        2: { active: "bg-amber-500 text-white shadow-lg transform hover:scale-105 hover:bg-amber-600", default: "bg-gray-100 text-gray-600 shadow hover:bg-amber-500 hover:text-white" },
        3: { active: "bg-rose-500 text-white shadow-lg transform hover:scale-105 hover:bg-rose-600", default: "bg-gray-100 text-gray-600 shadow hover:bg-rose-500 hover:text-white" }
    };
    
    for(let i=1; i<=3; i++) {
        const btn = document.getElementById(`btn-vocab-lvl-${i}`);
        let baseClass = "px-6 py-2 rounded-full font-bold transition focus:outline-none focus:ring-4 text-sm md:text-base ";
        
        if (i === level) {
            btn.className = baseClass + styles[i].active + (i===1 ? " focus:ring-green-200" : i===2 ? " focus:ring-amber-200" : " focus:ring-rose-200");
        } else {
            btn.className = baseClass + styles[i].default;
        }
    }
    
    // Level 1: 6 pairs, Level 2: 10 pairs (dynamic), Level 3: 10 words (spelling)
    PAIRS_PER_GAME = level === 1 ? 6 : 10;
    
    initVocabGame();
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function initVocabGame() {
    const board = document.getElementById('vocab-board');
    const spellingBoard = document.getElementById('spelling-board');
    const overlay = document.getElementById('game-overlay');
    const progressContainer = document.getElementById('progress-container');
    const toast = document.getElementById('vocab-toast');
    
    overlay.classList.add('hidden');
    overlay.classList.remove('flex');
    toast.classList.add('hidden');
    
    // Timer setup
    clearInterval(gameTimer);
    gameSeconds = 0;
    document.getElementById('game-timer').innerText = `0s`;
    gameTimer = setInterval(() => {
        gameSeconds++;
        document.getElementById('game-timer').innerText = `${gameSeconds}s`;
    }, 1000);

    if (currentVocabLevel === 3) {
        // --- LEVEL 3: Spelling Mode ---
        board.classList.add('hidden');
        spellingBoard.classList.remove('hidden');
        spellingBoard.classList.add('flex');
        progressContainer.classList.add('hidden'); // Hide matching progress
        
        // Pick random words for spelling
        let shuffledDict = [...vocabDictionary[3]];
        shuffleArray(shuffledDict);
        spellingWords = shuffledDict.slice(0, PAIRS_PER_GAME);
        
        currentSpellIndex = 0;
        spellScore = 0;
        document.getElementById('spell-score').innerText = '0';
        document.getElementById('spell-feedback').classList.add('hidden');
        
        loadNextSpellingWord();
        
    } else {
        // --- LEVEL 1 & 2: Matching Mode ---
        board.classList.remove('hidden');
        spellingBoard.classList.add('hidden');
        spellingBoard.classList.remove('flex');
        progressContainer.classList.remove('hidden');
        board.innerHTML = '';
        
        // Adjust grid based on pairs
        if (PAIRS_PER_GAME === 6) {
            board.className = "grid grid-cols-2 md:grid-cols-3 gap-4 p-4 bg-slate-50 rounded-xl min-h-[400px] max-w-3xl mx-auto";
        } else {
            // 10 pairs (20 cards)
            board.className = "grid grid-cols-4 md:grid-cols-5 gap-3 p-4 bg-slate-50 rounded-xl min-h-[400px]";
        }

        // Reset state
        matchedPairs = 0;
        firstCard = null;
        secondCard = null;
        lockBoard = false;
        document.getElementById('game-progress').innerText = `0 / ${PAIRS_PER_GAME}`;
        
        // Pick random words
        let shuffledDict = [...vocabDictionary[currentVocabLevel]];
        shuffleArray(shuffledDict);
        let selectedWords = shuffledDict.slice(0, PAIRS_PER_GAME);
        
        renderCards(selectedWords);
    }
}

function renderCards(wordsList) {
    const board = document.getElementById('vocab-board');
    board.innerHTML = '';
    vocabCards = [];
    
    wordsList.forEach((word, index) => {
        vocabCards.push({ id: word.en + '_zh', text: word.zh, type: 'zh', matchId: word.en });
        vocabCards.push({ id: word.en + '_en', text: word.en, type: 'en', matchId: word.en });
    });
    
    shuffleArray(vocabCards);
    
    vocabCards.forEach(card => {
        const cardEl = document.createElement('div');
        const textSize = PAIRS_PER_GAME === 10 ? 'text-sm md:text-base' : 'text-lg';
        
        if (currentVocabLevel === 2) {
            // Memory Match (Face down initially)
            cardEl.className = `vocab-card memory-card bg-indigo-500 h-20 md:h-24 rounded-xl shadow-sm border-2 border-indigo-600 flex items-center justify-center ${textSize} font-bold text-transparent cursor-pointer transition transform hover:-translate-y-1 hover:shadow-md select-none text-center px-2 relative`;
            // Add a pattern or icon to the back
            cardEl.innerHTML = `<span class="card-back absolute inset-0 flex items-center justify-center text-indigo-200 text-3xl opacity-50">?</span><span class="card-front relative z-10 opacity-0 transition-opacity duration-300">${card.text}</span>`;
        } else {
            // Level 1: Face up
            cardEl.className = `vocab-card bg-white h-20 md:h-24 rounded-xl shadow-sm border-2 border-slate-200 flex items-center justify-center ${textSize} font-bold text-gray-700 cursor-pointer transition transform hover:-translate-y-1 hover:shadow-md select-none text-center px-2`;
            cardEl.innerText = card.text;
        }
        
        cardEl.dataset.id = card.id;
        cardEl.dataset.matchId = card.matchId;
        cardEl.dataset.type = card.type;
        
        cardEl.addEventListener('click', flipCard);
        board.appendChild(cardEl);
    });
}

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;
    if (this.classList.contains('matched')) return;

    if (currentVocabLevel === 2) {
        // Reveal card
        this.classList.remove('bg-indigo-500', 'border-indigo-600', 'text-transparent');
        this.classList.add('bg-blue-100', 'border-blue-400', 'text-blue-800');
        this.querySelector('.card-back').classList.add('hidden');
        this.querySelector('.card-front').classList.remove('opacity-0');
        this.querySelector('.card-front').classList.add('opacity-100');
    } else {
        this.classList.add('bg-blue-100', 'border-blue-400', 'text-blue-800');
    }

    if (!firstCard) {
        firstCard = this;
        return;
    }

    secondCard = this;
    checkForMatch();
}

function checkForMatch() {
    let isMatch = firstCard.dataset.matchId === secondCard.dataset.matchId;

    if (isMatch) {
        disableCards();
    } else {
        unflipCards();
    }
}

function disableCards() {
    firstCard.classList.remove('bg-blue-100', 'border-blue-400', 'text-blue-800');
    secondCard.classList.remove('bg-blue-100', 'border-blue-400', 'text-blue-800');
    
    firstCard.classList.add('matched', 'bg-green-100', 'border-green-400', 'text-green-700');
    secondCard.classList.add('matched', 'bg-green-100', 'border-green-400', 'text-green-700');
    
    matchedPairs++;
    document.getElementById('game-progress').innerText = `${matchedPairs} / ${PAIRS_PER_GAME}`;
    
    // Show success toast with matched word
    let matchId = firstCard.dataset.matchId;
    let matchedDictItem = vocabDictionary[currentVocabLevel].find(w => w.en === matchId);
    if (matchedDictItem) {
        const successToast = document.getElementById('vocab-success-toast');
        successToast.innerHTML = `✅ 配对成功！ <strong>${matchedDictItem.zh} = ${matchedDictItem.en}</strong>`;
        successToast.classList.remove('hidden');
        
        // Hide it after a delay
        setTimeout(() => {
            successToast.classList.add('hidden');
        }, 1500);
    }
    
    // Wait a moment so user can see they matched correctly before fading them out
    let card1 = firstCard;
    let card2 = secondCard;
    setTimeout(() => {
        card1.classList.add('opacity-0', 'pointer-events-none');
        card2.classList.add('opacity-0', 'pointer-events-none');
    }, 1000);
    
    resetBoard();
    
    if (matchedPairs === PAIRS_PER_GAME) {
        gameOver();
    }
}

function unflipCards() {
    lockBoard = true;
    
    firstCard.classList.remove('bg-blue-100', 'border-blue-400', 'text-blue-800');
    secondCard.classList.remove('bg-blue-100', 'border-blue-400', 'text-blue-800');
    
    firstCard.classList.add('bg-red-100', 'border-red-400', 'text-red-800');
    secondCard.classList.add('bg-red-100', 'border-red-400', 'text-red-800');

    setTimeout(() => {
        firstCard.classList.remove('bg-red-100', 'border-red-400', 'text-red-800');
        secondCard.classList.remove('bg-red-100', 'border-red-400', 'text-red-800');
        
        if (currentVocabLevel === 2) {
            // Flip back face down
            firstCard.classList.add('bg-indigo-500', 'border-indigo-600', 'text-transparent');
            secondCard.classList.add('bg-indigo-500', 'border-indigo-600', 'text-transparent');
            
            firstCard.querySelector('.card-back').classList.remove('hidden');
            firstCard.querySelector('.card-front').classList.remove('opacity-100');
            firstCard.querySelector('.card-front').classList.add('opacity-0');
            
            secondCard.querySelector('.card-back').classList.remove('hidden');
            secondCard.querySelector('.card-front').classList.remove('opacity-100');
            secondCard.querySelector('.card-front').classList.add('opacity-0');
        }
        
        resetBoard();
    }, 800);
}
    
// --- Level 3 Spelling Logic ---
function loadNextSpellingWord() {
    if (currentSpellIndex >= PAIRS_PER_GAME) {
        gameOver();
        return;
    }
    
    const wordObj = spellingWords[currentSpellIndex];
    document.getElementById('spell-zh-word').innerText = wordObj.zh;
    
    // Add hint indicating letter count
    const letterCount = wordObj.en.length;
    document.getElementById('spell-hint').innerText = `(${letterCount} 个字母)`;
    
    document.getElementById('spell-input').value = '';
    document.getElementById('spell-input').disabled = false;
    document.getElementById('spell-submit-btn').classList.remove('hidden');
    document.getElementById('spell-next-btn').classList.add('hidden');
    document.getElementById('spell-input').focus();
    document.getElementById('spell-feedback').classList.add('hidden');
}

function checkSpelling() {
    const inputEl = document.getElementById('spell-input');
    const userSpelling = inputEl.value.trim().toLowerCase();
    
    if (!userSpelling) return;
    
    const currentWord = spellingWords[currentSpellIndex];
    const correctSpelling = currentWord.en.toLowerCase();
    
    const feedback = document.getElementById('spell-feedback');
    feedback.classList.remove('hidden');
    
    // Disable input and hide submit button
    inputEl.disabled = true;
    document.getElementById('spell-submit-btn').classList.add('hidden');
    document.getElementById('spell-next-btn').classList.remove('hidden');
    
    if (userSpelling === correctSpelling) {
        feedback.innerHTML = "✅ 拼写正确！";
        feedback.className = "mt-6 font-bold text-xl px-6 py-4 rounded-xl text-center w-full max-w-md bg-green-100 text-green-700 border border-green-200";
        spellScore += 10;
        
        // Animate score update
        const scoreEl = document.getElementById('spell-score');
        scoreEl.innerText = spellScore;
        scoreEl.classList.add('scale-125', 'text-green-500');
        setTimeout(() => scoreEl.classList.remove('scale-125', 'text-green-500'), 300);
        
    } else {
        feedback.innerHTML = `❌ 拼写错误。<br><span class="text-lg font-normal mt-2 block">正确拼写是：<strong>${currentWord.en}</strong></span>`;
        feedback.className = "mt-6 font-bold text-xl px-6 py-4 rounded-xl text-center w-full max-w-md bg-red-100 text-red-700 border border-red-200";
    }
}

function nextSpellingWord() {
    currentSpellIndex++;
    loadNextSpellingWord();
}

document.getElementById('spell-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkSpelling();
    }
});

function resetBoard() {
    [firstCard, secondCard, lockBoard] = [null, null, false];
}

function gameOver() {
    clearInterval(gameTimer);
    setTimeout(() => {
        document.getElementById('vocab-board').classList.add('hidden');
        document.getElementById('spelling-board').classList.add('hidden');
        document.getElementById('spelling-board').classList.remove('flex');
        
        const overlay = document.getElementById('game-overlay');
        overlay.classList.remove('hidden');
        overlay.classList.add('flex');
        
        const levelNames = { 1: "「级别 1 (基础配对)」", 2: "「级别 2 (进阶配对)」", 3: "「级别 3 (拼写挑战)」" };
        document.getElementById('final-level').innerText = levelNames[currentVocabLevel];
        document.getElementById('final-time').innerText = gameSeconds;
        
        // Optionally show spell score
        if (currentVocabLevel === 3) {
            document.getElementById('final-time').parentElement.innerHTML = `你用时 <span id="final-time" class="font-bold text-blue-600">${gameSeconds}</span> 秒完成了 <span id="final-level" class="font-bold">${levelNames[3]}</span>。<br>得分：<span class="text-2xl text-rose-600 font-bold mt-2 inline-block">${spellScore}</span> / ${PAIRS_PER_GAME * 10}`;
        } else {
            document.getElementById('final-time').parentElement.innerHTML = `你用时 <span id="final-time" class="font-bold text-blue-600">${gameSeconds}</span> 秒完成了 <span id="final-level" class="font-bold">${levelNames[currentVocabLevel]}</span> 的词汇匹配。`;
        }
    }, 500);
}
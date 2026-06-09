/* ==========================================================================
   TerraExplorer JavaScript Logic (app.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initMobileNav();
    initHeaderScroll();
    initEarthLayers();
    initSpheresSwitcher();
    initQuizEngine();
    initEcoCalculator();
});

/* ==========================================================================
   1. UI Elements & Theme Switcher
   ========================================================================== */
function initThemeToggle() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check local storage for preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        
        if (document.body.classList.contains('light-theme')) {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'dark');
        }
    });
}

function initMobileNav() {
    const mobileToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const toggleIcon = mobileToggle.querySelector('i');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const isActive = navMenu.classList.contains('active');
        toggleIcon.className = isActive ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            toggleIcon.className = 'fa-solid fa-bars';
            
            // Set active class
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

function initHeaderScroll() {
    const header = document.getElementById('main-header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Sticky shadow and background
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Link tracking on scroll
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}


/* ==========================================================================
   2. Interactive Earth Layers (SVG & Tab synchronisation)
   ========================================================================== */
function initEarthLayers() {
    const layerButtons = document.querySelectorAll('.layer-btn');
    const layerCards = document.querySelectorAll('.layer-info-card');
    const svgLayerGroups = document.querySelectorAll('.svg-layer-group');

    // Function to activate a layer
    function activateLayer(layerId) {
        // 1. Update Buttons
        layerButtons.forEach(btn => {
            if (btn.dataset.layer === layerId) {
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');
            } else {
                btn.classList.remove('active');
                btn.setAttribute('aria-selected', 'false');
            }
        });

        // 2. Update Info Cards
        layerCards.forEach(card => {
            if (card.id === `card-${layerId}`) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        });

        // 3. Update SVG highlight
        svgLayerGroups.forEach(group => {
            if (group.dataset.layer === layerId) {
                group.classList.add('active');
            } else {
                group.classList.remove('active');
            }
        });
    }

    // Attach events to buttons
    layerButtons.forEach(button => {
        button.addEventListener('click', () => {
            const layerId = button.dataset.layer;
            activateLayer(layerId);
        });
    });

    // Attach events to SVG elements directly
    svgLayerGroups.forEach(group => {
        group.addEventListener('click', () => {
            const layerId = group.dataset.layer;
            activateLayer(layerId);
        });
    });
}


/* ==========================================================================
   3. The Four Spheres Switcher
   ========================================================================== */
function initSpheresSwitcher() {
    const sphereTabs = document.querySelectorAll('.sphere-tab');
    const sphereContents = document.querySelectorAll('.sphere-content');

    sphereTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const sphereId = tab.dataset.sphere;

            // Update tabs active status
            sphereTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            // Update contents display
            sphereContents.forEach(content => {
                if (content.id === `sphere-${sphereId}`) {
                    content.classList.add('active');
                } else {
                    content.classList.remove('active');
                }
            });
        });
    });
}


/* ==========================================================================
   4. Earth Quiz Engine
   ========================================================================== */
const quizQuestions = [
    {
        question: "โลกของเรามีอายุโดยประมาณกี่ปี?",
        options: [
            "1.5 พันล้านปี",
            "4.54 พันล้านปี",
            "10.2 พันล้านปี",
            "200 ล้านปี"
        ],
        answer: 1, // Index of correct option (4.54 Billion Years)
        explanation: "โลกก่อกำเนิดขึ้นพร้อมๆ กับระบบสุริยะเมื่อประมาณ 4.54 พันล้านปีก่อน จากการรวมตัวของฝุ่นและแก๊สที่หมุนวนรอบดวงอาทิตย์ในวัยแรกเริ่ม"
    },
    {
        question: "แก๊สชนิดใดมีปริมาณหนาแน่นและพบได้มากที่สุดในบรรยากาศของโลก?",
        options: [
            "แก๊สออกซิเจน (Oxygen)",
            "แก๊สไนโตรเจน (Nitrogen)",
            "แก๊สคาร์บอนไดออกไซด์ (Carbon Dioxide)",
            "แก๊สอาร์กอน (Argon)"
        ],
        answer: 1, // Nitrogen
        explanation: "บรรยากาศชั้นล่างของโลกประกอบด้วยแก๊สไนโตรเจน (N₂) สูงถึงประมาณ 78% ตามด้วยออกซิเจน (O₂) ประมาณ 21% และที่เหลืออีก 1% เป็นไอน้ำและแก๊สเฉื่อยอื่นๆ"
    },
    {
        question: "ชั้นโครงสร้างใดของโลกที่มีสถานะเป็นโลหะเหลวร้อนจัด และช่วยสร้างสนามแม่เหล็กโลก?",
        options: [
            "เปลือกโลก (Crust)",
            "เนื้อโลก (Mantle)",
            "แกนโลกชั้นนอก (Outer Core)",
            "แกนโลกชั้นใน (Inner Core)"
        ],
        answer: 2, // Outer Core
        explanation: "แกนโลกชั้นนอกประกอบด้วยเหล็กและนิกเกิลที่หลอมละลายเป็นของเหลวร้อนระอุ การเคลื่อนที่หมุนเวียนของโลหะเหลวนี้ก่อให้เกิดกระแสไฟฟ้าและกลายเป็นเกราะสนามแม่เหล็กโลกปกป้องชั้นบรรยากาศจากลมสุริยะ"
    },
    {
        question: "น้ำทั้งหมดที่ปกคลุมอยู่บนโลกนั้น คิดเป็นน้ำเค็มในมหาสมุทรประมาณร้อยละเท่าใด?",
        options: [
            "ร้อยละ 50",
            "ร้อยละ 70.8",
            "ร้อยละ 85.5",
            "ร้อยละ 97.5"
        ],
        answer: 3, // 97.5%
        explanation: "น้ำทั้งหมดบนโลกเป็นน้ำเค็มสูงถึง 97.5% ส่วนน้ำจืดมีเพียง 2.5% เท่านั้น ซึ่งกว่า 68% ของน้ำจืดทั้งหมดถูกกักเก็บอยู่ในรูปของธารน้ำแข็งและแผ่นน้ำแข็งขั้วโลก"
    },
    {
        question: "ชั้นบรรยากาศสตราโตสเฟียร์ (Stratosphere) มีความสำคัญและบทบาทหลักอย่างไรต่อโลก?",
        options: [
            "เกิดปรากฏการณ์ลมฟ้าอากาศ เช่น พายุ เมฆหมอก และฝน",
            "มีก๊าซโอโซนช่วยดูดซับรังสีอัลตราไวโอเลต (UV) จากดวงอาทิตย์",
            "เป็นจุดที่อุกกาบาตส่วนใหญ่ถูกเสียดสีและเผาไหม้จนหมดสิ้น",
            "เป็นชั้นที่อยู่ห่างไกลที่สุดที่ไม่มีชั้นแรงดึงดูดกระทำอยู่เลย"
        ],
        answer: 1, // Ozone UV protection
        explanation: "ชั้นสตราโตสเฟียร์มีก๊าซโอโซนเข้มข้น (Ozone layer) ทำหน้าที่สำคัญเหมือนแว่นกันแดดของโลก โดยช่วยกรองรังสีอัลตราไวโอเลตบี (UV-B) ที่เป็นอันตรายต่อรหัสพันธุกรรมและเนื้อเยื่อของสิ่งมีชีวิตบนดิน"
    }
];

function initQuizEngine() {
    let currentQuestionIndex = 0;
    let score = 0;
    let hasAnswered = false;

    // DOM Elements
    const startScreen = document.getElementById('quiz-start-screen');
    const playScreen = document.getElementById('quiz-play-screen');
    const resultScreen = document.getElementById('quiz-result-screen');
    
    const btnStart = document.getElementById('btn-start-quiz');
    const btnNext = document.getElementById('btn-next-question');
    const btnRestart = document.getElementById('btn-restart-quiz');
    
    const progressText = document.getElementById('question-progress-text');
    const progressBarFill = document.getElementById('quiz-progress-bar');
    const questionText = document.getElementById('quiz-question-text');
    const optionsList = document.getElementById('quiz-options-list');
    
    const explanationBox = document.getElementById('quiz-explanation-box');
    const explanationText = document.getElementById('quiz-explanation-text');
    
    const resultBadgeContainer = document.getElementById('result-badge-container');
    const resultTitle = document.getElementById('quiz-result-title');
    const scoreNum = document.getElementById('quiz-score-num');
    const resultFeedback = document.getElementById('quiz-result-feedback');

    // Button actions
    btnStart.addEventListener('click', startQuiz);
    btnNext.addEventListener('click', goToNextQuestion);
    btnRestart.addEventListener('click', startQuiz);

    function startQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        hasAnswered = false;
        
        startScreen.classList.remove('active');
        resultScreen.classList.remove('active');
        playScreen.classList.add('active');
        
        loadQuestion(currentQuestionIndex);
    }

    function loadQuestion(index) {
        hasAnswered = false;
        btnNext.classList.add('hidden');
        explanationBox.classList.add('hidden');
        
        const currentQ = quizQuestions[index];
        
        // Progress text and progress bar animation
        progressText.textContent = `คำถามที่ ${index + 1} จาก ${quizQuestions.length}`;
        const progressPercentage = ((index + 1) / quizQuestions.length) * 100;
        progressBarFill.style.width = `${progressPercentage}%`;
        
        // Load texts
        questionText.textContent = currentQ.question;
        
        // Clear previous options
        optionsList.innerHTML = '';
        
        // Load options dynamically
        currentQ.options.forEach((optionText, optIndex) => {
            const optionBtn = document.createElement('button');
            optionBtn.className = 'quiz-option';
            optionBtn.innerHTML = `
                <span>${optIndex + 1}. ${optionText}</span>
                <span class="option-indicator-icon"></span>
            `;
            
            optionBtn.addEventListener('click', () => {
                if (!hasAnswered) {
                    checkAnswer(optIndex, optionBtn);
                }
            });
            
            optionsList.appendChild(optionBtn);
        });
    }

    function checkAnswer(selectedIndex, selectedBtn) {
        hasAnswered = true;
        const currentQ = quizQuestions[currentQuestionIndex];
        const isCorrect = selectedIndex === currentQ.answer;
        
        const optionButtons = optionsList.querySelectorAll('.quiz-option');
        
        // Disable all buttons, add class styling
        optionButtons.forEach((btn, optIndex) => {
            btn.classList.add('disabled');
            
            // Mark correct answer
            if (optIndex === currentQ.answer) {
                btn.classList.add('correct');
                btn.querySelector('.option-indicator-icon').innerHTML = '<i class="fa-solid fa-circle-check"></i>';
            }
            
            // Mark selected incorrect answer
            if (optIndex === selectedIndex && !isCorrect) {
                btn.classList.add('incorrect');
                btn.querySelector('.option-indicator-icon').innerHTML = '<i class="fa-solid fa-circle-xmark"></i>';
            }
        });

        if (isCorrect) {
            score++;
        }

        // Display explanation
        explanationText.textContent = currentQ.explanation;
        explanationBox.classList.remove('hidden');
        
        // Reveal Next or Done button
        btnNext.classList.remove('hidden');
        if (currentQuestionIndex === quizQuestions.length - 1) {
            btnNext.innerHTML = `ดูคะแนนผลลัพธ์ <i class="fa-solid fa-square-poll-vertical"></i>`;
        } else {
            btnNext.innerHTML = `คำถามถัดไป <i class="fa-solid fa-arrow-right"></i>`;
        }
    }

    function goToNextQuestion() {
        currentQuestionIndex++;
        
        if (currentQuestionIndex < quizQuestions.length) {
            loadQuestion(currentQuestionIndex);
        } else {
            showResults();
        }
    }

    function showResults() {
        playScreen.classList.remove('active');
        resultScreen.classList.add('active');
        
        scoreNum.textContent = score;
        
        // Render custom badge and text based on score
        let badgeIconHtml = '';
        let titleText = '';
        let feedbackText = '';
        
        if (score === 5) {
            badgeIconHtml = '<i class="fa-solid fa-crown result-large-icon text-yellow"></i>';
            titleText = 'สุดยอดผู้พิทักษ์โลก! (Earth Guardian)';
            feedbackText = 'คุณตอบถูกครบ 5 ข้อ! คุณมีความรู้ความเข้าใจเกี่ยวกับระบบและโครงสร้างโลกของเราในระดับดีเยี่ยมอย่างแท้จริง มาร่วมส่งต่อความรู้และช่วยปกป้องสิ่งแวดล้อมเพื่อรักษาโลกสีน้ำเงินดวงนี้กันนะครับ';
        } else if (score >= 3) {
            badgeIconHtml = '<i class="fa-solid fa-user-astronaut result-large-icon text-cyan"></i>';
            titleText = 'นักสำรวจดาวเคราะห์ (Planet Explorer)';
            feedbackText = 'ทำคะแนนได้ดีมาก! คุณมีความคุ้นเคยกับธรรมชาติและวิทยาศาตร์เกี่ยวกับโลกอย่างดี ลองศึกษาเรื่องที่ตอบผิดอีกสักนิด คุณจะเป็นผู้พิทักษ์โลกชั้นนำได้อย่างแน่นอน!';
        } else {
            badgeIconHtml = '<i class="fa-solid fa-compass-drafting result-large-icon text-orange"></i>';
            titleText = 'นักเรียนรู้วัยเริ่มต้น (Novice Learner)';
            feedbackText = 'ไม่ต้องเสียใจไปนะครับ ความรู้เกี่ยวกับโลกมีความกว้างขวางและน่าทึ่งเสมอ คุณสามารถกดทวนอ่านหัวข้อ "โครงสร้างภายในโลก" และ "ระบบทั้ง 4 ของโลก" ข้างต้น แล้วมาท้าทายใหม่อีกรอบได้ทุกเมื่อเลยครับ!';
        }
        
        resultBadgeContainer.innerHTML = badgeIconHtml;
        resultTitle.textContent = titleText;
        resultFeedback.textContent = feedbackText;
    }
}


/* ==========================================================================
   5. Eco-Footprint Calculator
   ========================================================================== */
function initEcoCalculator() {
    const form = document.getElementById('footprint-form');
    const checkboxes = form.querySelectorAll('input[type="checkbox"]');
    const scoreText = document.getElementById('calc-score');
    const gaugeOuter = document.querySelector('.score-circle-outer');
    
    const badgePoor = document.getElementById('badge-poor');
    const badgeGood = document.getElementById('badge-good');
    const badgeExcellent = document.getElementById('badge-excellent');
    
    const treesOffsetLabel = document.getElementById('calc-trees-offset');
    const adviceList = document.getElementById('calc-advice-list');

    // Mapping checklist items to specific improvements if NOT selected
    const improvementAdvices = {
        'habit-plant-based': 'ลดบริโภคเนื้อสัตว์ใหญ่/หันมากินมังสวิรัติในบางมื้อ ช่วยลดการปล่อยคาร์บอนจากการปศุสัตว์ขนาดใหญ่ได้มาก',
        'habit-reusable': 'พกแก้วส่วนตัวหรือถุงผ้าเมื่อออกจากบ้าน ลดขยะพลาสติกที่เป็นอันตรายต่อทะเลและสัตว์น้ำในระบบนิเวศ',
        'habit-unplug': 'พยายามปิดและถอดปลั๊กเครื่องไฟฟ้ารอบตัวเมื่อไม่ใช้งาน ช่วยขจัดกระแสไฟแฝง (Standby Power) ที่สูญเสียโดยเปล่าประโยชน์',
        'habit-transport': 'สลับมาเดิน ปั่นจักรยาน หรือใช้รถโดยสารรถไฟฟ้าในวันหยุด ช่วยลดการเผาไหม้เชื้อเพลิงฟอสซิลอันเป็นสาเหตุหลักของฝุ่นควันและคาร์บอน',
        'habit-waste': 'ฝึกคัดแยกขยะอาหาร (ขยะเปียก) ออกจากพลาสติกและกระดาษในบ้าน เพื่อเพิ่มขีดความสามารถการนำกลับมารีไซเคิล',
        'habit-ac': 'ปรับอุณหภูมิแอร์ขึ้นเป็น 25-26 องศาเซลเซียส พร้อมเปิดพัดลมควบคู่ หรือตั้งเวลาเปิด-ปิดแอร์เพื่อประหยัดไฟ',
        'habit-local': 'เลือกอุดหนุนผักผลไม้ และของใช้ที่ผลิตในท้องถิ่นเพื่อเลี่ยงระบบการขนส่งข้ามทวีปที่มีการเผาน้ำมันมหาศาล'
    };

    function calculateFootprint() {
        let totalScore = 0;
        let uncheckedIds = [];

        checkboxes.forEach(chk => {
            if (chk.checked) {
                totalScore += parseInt(chk.value, 10);
            } else {
                uncheckedIds.push(chk.id);
            }
        });

        // Cap score at 100 just in case
        totalScore = Math.min(totalScore, 100);

        // Update score display
        scoreText.textContent = totalScore;

        // Animate gauge border using conic gradient
        // Conic gradient colors can represent the transition: poor (red/orange) to excellent (teal/green)
        let primaryColor = '#00f2fe'; // Default teal
        if (totalScore < 40) {
            primaryColor = '#ff3d00'; // red
        } else if (totalScore < 75) {
            primaryColor = '#ffb300'; // orange/gold
        } else {
            primaryColor = '#00e676'; // green
        }

        gaugeOuter.style.background = `conic-gradient(${primaryColor} ${totalScore}%, rgba(255, 255, 255, 0.05) ${totalScore}%)`;
        scoreText.style.color = primaryColor;

        // Update rating badge
        badgePoor.classList.remove('active');
        badgeGood.classList.remove('active');
        badgeExcellent.classList.remove('active');

        if (totalScore < 40) {
            badgePoor.classList.add('active');
        } else if (totalScore < 75) {
            badgeGood.classList.add('active');
        } else {
            badgeExcellent.classList.add('active');
        }

        // Calculate equivalents: e.g., points correlated with carbon footprint reduction equivalence
        // Max 100 points = ~18 trees equivalent carbon absorbed per year (approx. 162 kg of CO2/year)
        const treesOffset = Math.round(totalScore * 0.18);
        const co2Reduction = Math.round(totalScore * 1.62);
        treesOffsetLabel.innerHTML = `ลดก๊าซเสียเทียบเท่าปลูกต้นไม้ <strong>${treesOffset} ต้น/ปี</strong> <span style="font-size:0.85rem;color:var(--text-muted);display:block;margin-top:2px;">(ลดคาร์บอนได้ประมาณ ${co2Reduction} กิโลกรัมต่อปี)</span>`;

        // Update customized advice list
        adviceList.innerHTML = '';
        
        if (uncheckedIds.length === 0) {
            const li = document.createElement('li');
            li.innerHTML = `<strong>สุดยอดมาก!</strong> คุณปฏิบัติครบทุกข้อความมีส่วนร่วมแบบกรีนไลฟ์สไตล์อย่างสมบูรณ์แบบ คุณคือฮีโร่ตัวจริงของโลก!`;
            adviceList.appendChild(li);
        } else {
            // Pick up to 3 advice items based on what user has not checked
            const numTipsToShow = Math.min(uncheckedIds.length, 3);
            
            // Shuffle or just grab the first few unchecked
            for (let i = 0; i < numTipsToShow; i++) {
                const uncheckedId = uncheckedIds[i];
                const adviceText = improvementAdvices[uncheckedId];
                if (adviceText) {
                    const li = document.createElement('li');
                    li.textContent = adviceText;
                    adviceList.appendChild(li);
                }
            }
        }
    }

    // Attach listeners
    checkboxes.forEach(chk => {
        chk.addEventListener('change', calculateFootprint);
    });

    // Initial calculation
    calculateFootprint();
}

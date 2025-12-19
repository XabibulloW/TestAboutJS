const questions = [
    {
        question: "When was JavaScript created?",
        options: ["March 1994", "May 1995", "April 2000", "August 1995"],
        correct: 1
    },
    {
        question: 'How to print "Hello world" in JavaScript?',
        options: [
            'console.log("Hello world")',
            'print("Hello world")',
            'echo "Hello world"',
            'System.out.println("Hello world")'
        ],
        correct: 0
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Home Tool Markup Language",
            "Hyperlinks and Text Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Microsoft", "Netscape", "Google", "Apple"],
        correct: 1
    },
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "22"],
        correct: 1
    },
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function loadQuestions() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (questions.length > 0) {
                resolve(questions);
            } else {
                reject(new Error("No questions available"));
            }
        }, 1500);
    });
}

function initQuiz() {
    const container = document.getElementById('container');
    container.innerHTML = '<div class="loading">Loading questions...</div>';

    loadQuestions()
        .then((loadedQuestions) => {
            renderQuestion();
        })
        .catch((error) => {
            container.innerHTML = `
                <div class="error">
                    <h2>Error Loading Questions</h2>
                    <p>${error.message}</p>
                </div>
            `;
        });
}

function renderQuestion() {
    const container = document.getElementById('container');
    const q = questions[currentQuestion];
    answered = false;

    container.innerHTML = `
        <div>
            <div class="progress">Question ${currentQuestion + 1} of ${questions.length}</div>
            <div class="question-section">
                <h1>${q.question}</h1>
            </div>
        </div>
        <div class="buttons">
            ${q.options.map((option, index) => `
                <button class="option-btn" data-index="${index}">
                    ${String.fromCharCode(65 + index)}: ${option}
                </button>
            `).join('')}
        </div>
        <div class="error" id="error-msg"></div>
    `;

    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', handleAnswer);
    });
}

function handleAnswer(e) {
    if (answered) return;

    const errorMsg = document.getElementById('error-msg');
    errorMsg.textContent = '';

    const selectedIndex = parseInt(e.target.dataset.index);
    const correctIndex = questions[currentQuestion].correct;
    const buttons = document.querySelectorAll('.option-btn');

    answered = true;

    buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === correctIndex) {
            btn.classList.add('correct');
        }
        if (index === selectedIndex && index !== correctIndex) {
            btn.classList.add('incorrect');
        }
    });

    if (selectedIndex === correctIndex) {
        score++;
    }

    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            renderQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function showResults() {
    const container = document.getElementById('container');
    const percentage = Math.round((score / questions.length) * 100);

    container.innerHTML = `
        <div class="score-section">
            <h2>Quiz Complete! 🎉</h2>
            <p>Your Score: ${score} out of ${questions.length}</p>
            <h2>${percentage}%</h2>
            <button class="restart-btn" onclick="restartQuiz()">Restart Quiz</button>
        </div>
    `;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    answered = false;
    initQuiz();
}

initQuiz();
const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Trainer Marking Language",
            "Hyper Text Markup Language",
            "Hyper Text Marketing Language",
            "Hyper Tool Multi Language"
        ],
        correct: 1
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        correct: 2
    },
    {
        question: "Which is not a JavaScript framework?",
        options: ["Python Script", "JQuery", "Django", "NodeJS"],
        correct: 2
    },
    {
        question: "Which symbol is used for comments in HTML?",
        options: ["//", "<!-- -->", "#", "/* */"],
        correct: 1
    },
    {
        question: "Which method is used to select element by ID?",
        options: [
            "querySelector()",
            "getElementById()",
            "getElementsByClassName()",
            "getElementsByTagName()"
        ],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;
let answered = false;

const questionEl = document.getElementById("question");
const optionBtns = document.querySelectorAll(".option-btn");
const submitBtn = document.getElementById("submitBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const resultEl = document.getElementById("result");

function loadQuestion() {
    const current = quizData[currentQuestion];
    questionEl.textContent = current.question;

    optionBtns.forEach((btn, index) => {
        btn.textContent = current.options[index];
        btn.classList.remove("correct", "wrong");
        btn.disabled = false;
        btn.style.backgroundColor = "";
    });

    selectedOption = null;
    answered = false;
}

optionBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        if (answered) return;

        selectedOption = index;

        optionBtns.forEach(b => b.style.backgroundColor = "");
        btn.style.backgroundColor = "#cce5ff";
    });
});

submitBtn.addEventListener("click", () => {
    if (selectedOption === null || answered) return;

    answered = true;

    const correctIndex = quizData[currentQuestion].correct;

    optionBtns.forEach((btn, index) => {
        btn.disabled = true;

        if (index === correctIndex) {
            btn.classList.add("correct");
        }

        if (index === selectedOption && selectedOption !== correctIndex) {
            btn.classList.add("wrong");
        }
    });

    if (selectedOption === correctIndex) {
        score++;
    }
});

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        questionEl.textContent = "Quiz Completed!";
        resultEl.textContent = "Your Score: " + score + " / " + quizData.length;
        submitBtn.style.display = "none";
        nextBtn.style.display = "none";
    }
});

restartBtn.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    submitBtn.style.display = "inline-block";
    nextBtn.style.display = "inline-block";
    resultEl.textContent = "";
    loadQuestion();
});

loadQuestion();



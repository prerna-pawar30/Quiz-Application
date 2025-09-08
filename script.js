const quizData = [
    {
        question: "What is the capital of France?",
        choices: ["Berlin", "Madrid", "Paris", "Lisbon"],
        correct: 2
    },
    {
        question: "Who is the author of 'Harry Potter'?",
        choices: ["J.K. Rowling", "J.R.R. Tolkien", "George R.R. Martin", "Agatha Christie"],
        correct: 0
    },
    {
        question: "What is 2 + 2?",
        choices: ["3", "4", "5", "6"],
        correct: 1
    },
    {
        question: "What is the largest planet in our solar system?",
        choices: ["Earth", "Jupiter", "Mars", "Venus"],
        correct: 1
    }
];

const quiz = document.getElementById('quiz');
const questionEl = document.getElementById('question');
const choicesEl = document.getElementById('choices');
const submitBtn = document.getElementById('submit');
const resultEl = document.getElementById('result');
const scoreEl = document.getElementById('score');
const restartBtn = document.getElementById('restart');

let currentQuiz = 0;
let score = 0;

function loadQuiz() {
    const currentData = quizData[currentQuiz];
    questionEl.textContent = currentData.question;
    choicesEl.innerHTML = '';
    
    currentData.choices.forEach((choice, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <label>
                <input type="radio" name="answer" value="${index}">
                ${choice}
            </label>
        `;
        choicesEl.appendChild(li);
    });
}

function getSelected() {
    const answers = document.querySelectorAll('input[name="answer"]');
    for (const answer of answers) {
        if (answer.checked) {
            return parseInt(answer.value);
        }
    }
    return null;
}

submitBtn.addEventListener('click', () => {
    const selected = getSelected();
    if (selected !== null) {
        if (selected === quizData[currentQuiz].correct) {
            score++;
        }
        currentQuiz++;
        if (currentQuiz < quizData.length) {
            loadQuiz();
        } else {
            quiz.classList.add('hidden');
            resultEl.classList.remove('hidden');
            scoreEl.textContent = `${score} / ${quizData.length}`;
        }
    } else {
        alert("Please select an answer!");
    }
});

restartBtn.addEventListener('click', () => {
    score = 0;
    currentQuiz = 0;
    quiz.classList.remove('hidden');
    resultEl.classList.add('hidden');
    loadQuiz();
});

// Initialize the quiz
loadQuiz();

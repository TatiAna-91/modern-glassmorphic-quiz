const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            { text: "Hyper Text Markup Language", correct: true },
            { text: "Hyperlinks and Text Markup Language", correct: false },
            { text: "Home Tool Markup Language", correct: false },
            { text: "Hyperlinking Text Marking Language", correct: false }
        ]
    },
    {
        question: "What does CSS stand for?",
        answers: [
            { text: "Cascading Style Sheets", correct: true },
            { text: "Colorful Style Sheets", correct: false },
            { text: "Computer Style Sheets", correct: false },
            { text: "Creative Style Sheets", correct: false }
        ]
    },
    {
        question: "Is JavaScript a programming language or a markup language?",
        answers: [
            { text: "Programming language", correct: true },
            { text: "Markup language", correct: false },
            { text: "Both", correct: false },
            { text: "Neither", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answers");
const nextButton = document.getElementById("next-btn");
const backButton = document.getElementById("back-btn");
const progressBar = document.getElementById("progress-bar");

let currentQuestionIndex = 0;
let userAnswers = Array(questions.length).fill(null);

function startQuiz() {
    currentQuestionIndex = 0;
    userAnswers = Array(questions.length).fill(null);
    backButton.style.display = "inline-block";
    nextButton.style.display = "inline-block";
    showQuestion();
}

function resetState() {
    answerButtons.innerHTML = "";
    nextButton.style.display = "none";
}

function updateProgressBar() {
    const progress = (currentQuestionIndex / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
}

function showQuestion() {
    resetState();
    updateProgressBar();

    if (currentQuestionIndex === questions.length) {
        // Quiz completed
        const score = userAnswers.reduce((total, answerIndex, questionIndex) => {
            return total + (answerIndex !== null && questions[questionIndex].answers[answerIndex].correct ? 1 : 0);
        }, 0);

        questionElement.innerHTML = `🎉 Quiz Completed!`;
        
        let summaryHtml = `
            <div class="score-display">
                Your Score
                <strong>${score} / ${questions.length}</strong>
            </div>
            <div class="summary-list">
        `;
        
        questions.forEach((q, idx) => {
            const chosenAnsIdx = userAnswers[idx];
            const chosenAns = chosenAnsIdx !== null ? q.answers[chosenAnsIdx] : null;
            const isCorrect = chosenAns ? chosenAns.correct : false;
            const statusText = isCorrect ? "Correct" : "Wrong";
            const statusClass = isCorrect ? "correct" : "wrong";
            
            summaryHtml += `
                <div class="summary-item">
                    <span>Q${idx + 1}: ${q.question}</span>
                    <span class="summary-status ${statusClass}">${statusText}</span>
                </div>
            `;
        });
        
        summaryHtml += `</div>`;
        answerButtons.innerHTML = summaryHtml;

        backButton.style.display = "none";
        nextButton.innerHTML = "Restart Quiz";
        nextButton.style.display = "inline-block";
        progressBar.style.width = "100%";
        return;
    }

    const currentQuestion = questions[currentQuestionIndex];
    const questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = `${questionNo}. ${currentQuestion.question}`;

    backButton.disabled = currentQuestionIndex === 0;
    const answeredIndex = userAnswers[currentQuestionIndex];

    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");

        if (answeredIndex !== null) {
            // Already answered
            button.disabled = true;
            if (index === answeredIndex) {
                button.classList.add(answer.correct ? "correct" : "wrong");
            } else if (answer.correct) {
                button.classList.add("correct");
            }
        } else {
            // Not answered yet
            button.addEventListener("click", () => selectAnswer(index));
        }
        answerButtons.appendChild(button);
    });

    if (answeredIndex !== null) {
        nextButton.innerHTML = (currentQuestionIndex === questions.length - 1) ? "Finish" : "Next";
        nextButton.style.display = "inline-block";
    }
}

function selectAnswer(selectedIndex) {
    userAnswers[currentQuestionIndex] = selectedIndex;

    const currentQuestion = questions[currentQuestionIndex];

    Array.from(answerButtons.children).forEach((button, index) => {
        button.disabled = true;
        const answer = currentQuestion.answers[index];
        if (index === selectedIndex) {
            button.classList.add(answer.correct ? "correct" : "wrong");
        } else if (answer.correct) {
            button.classList.add("correct");
        }
    });

    nextButton.innerHTML = (currentQuestionIndex === questions.length - 1) ? "Finish" : "Next";
    nextButton.style.display = "inline-block";
}

function nextQuestion() {
    if (currentQuestionIndex < questions.length) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        startQuiz();
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
    }
}

nextButton.addEventListener("click", nextQuestion);
backButton.addEventListener("click", previousQuestion);

startQuiz();


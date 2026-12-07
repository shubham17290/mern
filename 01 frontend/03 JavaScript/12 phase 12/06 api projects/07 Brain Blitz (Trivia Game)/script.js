// 1. DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const endScreen = document.getElementById("end-screen");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const scoreDisplay = document.getElementById("score");
const questionProgress = document.getElementById("question-progress");
const finalScore = document.getElementById("final-score");
const timerBar = document.getElementById("timer-bar");

// 2. State Variables
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let timerInterval;
const TIME_PER_QUESTION = 15; // Seconds

// 3. The Challenge: Decode HTML Entities
// The API returns things like "&quot;" and "&#039;". This function fixes them.
function decodeHTML(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

// 4. Fetch Questions
async function fetchQuestions() {
  try {
    startBtn.textContent = "Loading...";
    startBtn.disabled = true;

    const response = await fetch(
      "https://opentdb.com/api.php?amount=10&type=multiple"
    );
    const data = await response.json();

    questions = data.results;

    startQuiz();
  } catch (error) {
    alert("Failed to load questions. Please try again.");
    startBtn.textContent = "Start Quiz";
    startBtn.disabled = false;
  }
}

// 5. Start the Game
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  scoreDisplay.textContent = `Score: ${score}`;

  startScreen.classList.add("hidden");
  endScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  showQuestion();
}

// 6. Display Question
function showQuestion() {
  // Reset timer UI
  clearInterval(timerInterval);
  timerBar.style.width = "100%";
  timerBar.style.backgroundColor = "var(--accent)";

  const currentQuestion = questions[currentQuestionIndex];

  // Update Progress
  questionProgress.textContent = `Question ${currentQuestionIndex + 1} / ${questions.length}`;

  // Decode Question Text
  questionText.textContent = decodeHTML(currentQuestion.question);

  // Prepare Answers (Combine correct + incorrect, then shuffle)
  const correctAnswer = currentQuestion.correct_answer;
  const incorrectAnswers = currentQuestion.incorrect_answers;
  const allAnswers = [...incorrectAnswers, correctAnswer].sort(
    () => Math.random() - 0.5
  );

  // Clear previous answers
  answersContainer.innerHTML = "";

  // Create Buttons
  allAnswers.forEach((answer) => {
    const button = document.createElement("button");
    button.classList.add("answer-btn");
    button.textContent = decodeHTML(answer); // Decode answer text too!
    button.addEventListener("click", () =>
      handleAnswer(button, answer, correctAnswer)
    );
    answersContainer.appendChild(button);
  });

  // The Challenge: Start the Timer
  startTimer();
}

// 7. Timer Logic
function startTimer() {
  let timeLeft = TIME_PER_QUESTION;
  const totalTime = TIME_PER_QUESTION;

  timerInterval = setInterval(() => {
    timeLeft--;

    // Update width of the timer bar
    const percentage = (timeLeft / totalTime) * 100;
    timerBar.style.width = `${percentage}%`;

    // Change color when time is running out
    if (timeLeft <= 5) {
      timerBar.style.backgroundColor = "var(--wrong)";
    }

    // Time is up!
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timeUp();
    }
  }, 1000);
}

// 8. Handle Answer Click
function handleAnswer(selectedBtn, selectedAnswer, correctAnswer) {
  clearInterval(timerInterval); // Stop timer immediately

  // Disable all buttons
  const allButtons = document.querySelectorAll(".answer-btn");
  allButtons.forEach((btn) => (btn.disabled = true));

  // Check if correct
  if (selectedAnswer === correctAnswer) {
    selectedBtn.classList.add("correct");
    score++;
    scoreDisplay.textContent = `Score: ${score}`;
  } else {
    selectedBtn.classList.add("wrong");
    // Highlight the correct one
    allButtons.forEach((btn) => {
      if (btn.textContent === decodeHTML(correctAnswer)) {
        btn.classList.add("correct");
      }
    });
  }

  // Move to next question after 2 seconds
  setTimeout(nextQuestion, 2000);
}

// 9. Time Up Logic
function timeUp() {
  const allButtons = document.querySelectorAll(".answer-btn");
  const correctAnswer = questions[currentQuestionIndex].correct_answer;

  allButtons.forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === decodeHTML(correctAnswer)) {
      btn.classList.add("correct"); // Show the right answer
    }
  });

  setTimeout(nextQuestion, 2000);
}

// 10. Next Question
function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    endQuiz();
  }
}

// 11. End Quiz
function endQuiz() {
  clearInterval(timerInterval);
  quizScreen.classList.add("hidden");
  endScreen.classList.remove("hidden");
  finalScore.textContent = score;
}

// 12. Event Listeners
startBtn.addEventListener("click", fetchQuestions);
restartBtn.addEventListener("click", () => {
  startBtn.textContent = "Start Quiz";
  startBtn.disabled = false;
  startScreen.classList.remove("hidden");
  endScreen.classList.add("hidden");
});

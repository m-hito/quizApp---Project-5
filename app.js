const questions = [
  {
    question: "What is the capital of France?",
    choices: ["Paris", "London", "Berlin", "Madrid"],
    marks: 2,
    answer: "Paris",
  },
  {
    question: "Which planet is known as the Red Planet?",
    choices: ["Mars", "Venus", "Jupiter", "Saturn"],
    marks: 3,
    answer: "Mars",
  },
  {
    question: "Who wrote 'Hamlet'?",
    choices: [
      "Charles Dickens",
      "Jane Austen",
      "William Shakespeare",
      "Mark Twain",
    ],
    marks: 5,
    answer: "William Shakespeare",
  },
]

document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  const nextBtn = document.getElementById("next-btn");
  const restartBtn = document.getElementById("restart-btn");
  const questionContainer = document.getElementById("question-container");
  const questionText = document.getElementById("question-text");
  const choicesList = document.getElementById("choices-list");
  const resultContainer = document.getElementById("result-container");
  const scoreDisplay = document.getElementById("score");

  let currentQuestion = 0;
  let score = 0
  let totalMarks = 0;
  let userAnswers = []

  questions.forEach(question => { totalMarks += question.marks})
  startBtn.addEventListener("click", startQuiz)

  nextBtn.addEventListener("click", (prevQuestion) => {
    nextBtn.classList.add("hidden")
    if (currentQuestion < questions.length - 1) {
      currentQuestion++
      startQuiz()
    } else {
      showResult()
    }
  })

  function startQuiz() {
      startBtn.classList.add("hidden");
      questionContainer.classList.remove("hidden");
      resultContainer.classList.add("hidden");
      showQuestion()
  }

  function showResult() {
    questionContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");
    scoreDisplay.innerText = `${score} out of ${totalMarks}`;
    score = 0;
    currentQuestion = 0;
    restartBtn.addEventListener("click", startQuiz)
  }

  function showQuestion() {
      questionText.innerText = questions[currentQuestion].question
      choicesList.innerHTML = ""; // clear previous choices
      questions[currentQuestion].choices.forEach((option) => {
        const questionChoice = document.createElement("li")
        questionChoice.innerText = option
        questionChoice.addEventListener("click", () => selectAnswer(option, currentQuestion)) //here we need function selectAnswer to not be called instantly so we call it when required with parameter
        choicesList.appendChild(questionChoice)
      })
  }

  function selectAnswer(option) {
    let correctAnswer = questions[currentQuestion].answer;
    if (correctAnswer === option) {
      score += questions[currentQuestion].marks
    }
    nextBtn.classList.remove("hidden")
  }

})
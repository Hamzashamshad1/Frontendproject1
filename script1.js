// Screen elements
const startscreen = document.getElementById("quizstarter");
const quizscreen = document.getElementById("quiz1screen");
const resultscreen = document.getElementById("screen");

// Buttons
const startbtn = document.getElementById("startbutton");
const restartbtn = document.getElementById("restartbutton");

// Quiz elements
const qtext = document.getElementById("questiontxt");
const answercontainer = document.getElementById("answercontainer");
const currentquestiospan = document.getElementById("questionstart");
const totalquestionspan = document.getElementById("questionend");
const scoree = document.getElementById("scorechanges");
const finalscorespan = document.getElementById("0");
const maxscorespan = document.getElementById("5");
const progressbar = document.getElementById("progress");

// Quiz data
const quiz = [
  {
    question: "Which HTML tag is used to define the largest heading?",
    options: [
      { text: "<h1>", correct: true },
      { text: "<h6>", correct: false },
      { text: "<heading>", correct: false },
      { text: "<head>", correct: false }
    ]
  },
  {
    question: "Which CSS property is used to change text color?",
    options: [
      { text: "font-color", correct: false },
      { text: "text-style", correct: false },
      { text: "color", correct: true },
      { text: "background-color", correct: false }
    ]
  },
  {
    question: "Inside which HTML element do we put JavaScript?",
    options: [
      { text: "<script>", correct: true },
      { text: "<javascript>", correct: false },
      { text: "<js>", correct: false },
      { text: "<code>", correct: false }
    ]
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: [
      { text: "/* comment */", correct: false },
      { text: "// comment", correct: true },
      { text: "<!-- comment -->", correct: false },
      { text: "# comment", correct: false }
    ]
  },
  {
    question: "Which HTML attribute is used to provide an alternative text for an image?",
    options: [
      { text: "title", correct: false },
      { text: "alt", correct: true },
      { text: "src", correct: false },
      { text: "longdesc", correct: false }
    ]
  }
];

let currentIndex = 0;
let score = 0;
let answerDisabled = false;

// Initial setup
totalquestionspan.textContent = quiz.length;
maxscorespan.textContent = quiz.length;
scoree.textContent = 0;

// Event listeners
startbtn.addEventListener("click", startQuiz);
restartbtn.addEventListener("click", restartQuiz);

function startQuiz() {
  currentIndex = 0;
  score = 0;
  scoree.textContent = 0;

  startscreen.style.display = "none";
  resultscreen.style.display = "none";
  quizscreen.style.display = "block";

  showQuestion();
}

function restartQuiz() {
  resultscreen.style.display = "none";
  startscreen.style.display = "block";
}

function showQuestion() {
  answerDisabled = false;
  const currentQ = quiz[currentIndex];

  // Update question text and progress
  currentquestiospan.textContent = currentIndex + 1;
  qtext.textContent = currentQ.question;
  progressbar.style.width = ((currentIndex) / quiz.length) * 100 + "%";

  // Render answer buttons
  answercontainer.innerHTML = "";
  currentQ.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option.text;
    button.classList.add("answer-btn");
    button.dataset.correct = option.correct;
    button.addEventListener("click", selectAnswer);
    answercontainer.appendChild(button);
  });
}

function selectAnswer(e) {
  if (answerDisabled) return;
  answerDisabled = true;

  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";

  // Mark answers
  Array.from(answercontainer.children).forEach(btn => {
    if (btn.dataset.correct === "true") {
      btn.classList.add("correct");
    } else {
      btn.classList.add("incorrect");
    }
  });

  // Update score
  if (isCorrect) {
    score++;
    scoree.textContent = score;
  }

  // Move to next question or show results
  setTimeout(() => {
    currentIndex++;
    if (currentIndex < quiz.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizscreen.style.display = "none";
  resultscreen.style.display = "block";
  finalscorespan.textContent = score;
}
t1.js
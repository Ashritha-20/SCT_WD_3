let questions = [
  {
    type: "single",
    question: "Capital of India?",
    options: ["Delhi", "Mumbai", "Chennai", "Kolkata"],
    answer: "Delhi"
  },
  {
    type: "multiple",
    question: "Select programming languages",
    options: ["HTML", "Python", "CSS", "JavaScript"],
    answer: ["Python", "JavaScript"]
  },
  {
    type: "fill",
    question: "_____ is used for styling web pages",
    answer: "CSS"
  },
  {
    type: "single",
    question: "JavaScript created by?",
    options: ["Microsoft", "Netscape", "Google", "Oracle"],
    answer: "Netscape"
  }
];

// shuffle questions (advanced feature)
questions.sort(() => Math.random() - 0.5);

let index = 0;
let score = 0;
let timer;
let timeLeft = 15;

function startTimer() {
  timeLeft = 15;
  document.getElementById("timer").innerText = `⏱️ ${timeLeft}`;

  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = `⏱️ ${timeLeft}`;

    if (timeLeft === 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function loadQuestion() {
  clearInterval(timer);
  startTimer();

  const q = questions[index];
  document.getElementById("question").innerText = q.question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  // progress bar
  let progress = (index / questions.length) * 100;
  document.querySelector("#progress::after");

  if (q.type === "single") {
    q.options.forEach(opt => {
      optionsDiv.innerHTML += `
        <label class="option">
          <input type="radio" name="opt" value="${opt}"> ${opt}
        </label>
      `;
    });
  }

  else if (q.type === "multiple") {
    q.options.forEach(opt => {
      optionsDiv.innerHTML += `
        <label class="option">
          <input type="checkbox" name="opt" value="${opt}"> ${opt}
        </label>
      `;
    });
  }

  else if (q.type === "fill") {
    optionsDiv.innerHTML = `
      <input type="text" id="fill" placeholder="Type answer">
    `;
  }
}

function nextQuestion() {
  const q = questions[index];

  if (q.type === "single") {
    let selected = document.querySelector('input[name="opt"]:checked');
    if (selected && selected.value === q.answer) score++;
  }

  else if (q.type === "multiple") {
    let selected = [...document.querySelectorAll('input[name="opt"]:checked')]
      .map(e => e.value)
      .sort();

    if (selected.toString() === q.answer.sort().toString()) score++;
  }

  else if (q.type === "fill") {
    let ans = document.getElementById("fill").value.trim().toLowerCase();
    if (ans === q.answer.toLowerCase()) score++;
  }

  index++;

  if (index < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  clearInterval(timer);

  document.getElementById("quiz-card").classList.add("hidden");
  document.getElementById("result-card").classList.remove("hidden");

  document.getElementById("score").innerText =
    `Score: ${score} / ${questions.length}`;

  // high score system
  let high = localStorage.getItem("highScore") || 0;

  if (score > high) {
    localStorage.setItem("highScore", score);
    high = score;
  }

  document.getElementById("highScore").innerText =
    `🏆 High Score: ${high}`;
}

function restartQuiz() {
  index = 0;
  score = 0;
  questions.sort(() => Math.random() - 0.5);

  document.getElementById("quiz-card").classList.remove("hidden");
  document.getElementById("result-card").classList.add("hidden");

  loadQuestion();
}

loadQuestion();
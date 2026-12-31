
const quizData = {
  general: [
    ["What is the capital city of Australia?", ["Sydney", "Melbourne", "Canberra", "Perth"], 2],
    ["Which is the largest ocean on Earth?", ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], 3],
    ["How many colours are traditionally seen in a rainbow?", ["Five", "Six", "Seven", "Eight"], 2],
    ["Which planet is known as the Red Planet?", ["Venus", "Mars", "Jupiter", "Mercury"], 1],
    ["What is the currency of Japan?", ["Won", "Yuan", "Yen", "Ringgit"], 2],
    ["Who wrote the play Romeo and Juliet?", ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], 1],
    ["Which is the largest continent by area?", ["Africa", "Europe", "Asia", "South America"], 2],
    ["What is the national animal of India?", ["Lion", "Bengal tiger", "Elephant", "Peacock"], 1],
    ["How many sides does a hexagon have?", ["Five", "Six", "Seven", "Eight"], 1],
    ["Which gas do plants absorb from the atmosphere?", ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], 2]
  ],

  science: [
    ["What is the chemical symbol for gold?", ["Ag", "Au", "Gd", "Go"], 1],
    ["Which part of a plant mainly absorbs water from soil?", ["Leaf", "Stem", "Flower", "Root"], 3],
    ["What is the approximate speed of light in a vacuum?", ["300,000 km/s", "30,000 km/s", "3,000 km/s", "3 million km/s"], 0],
    ["Which organ pumps blood around the human body?", ["Lungs", "Brain", "Heart", "Liver"], 2],
    ["What is the boiling point of water at sea level?", ["50°C", "75°C", "100°C", "125°C"], 2],
    ["Which force pulls objects toward Earth?", ["Friction", "Gravity", "Magnetism", "Tension"], 1],
    ["What is the basic unit of life?", ["Atom", "Tissue", "Organ", "Cell"], 3],
    ["Which vitamin can the body produce with sunlight exposure?", ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], 3],
    ["Which gas is most abundant in Earth's atmosphere?", ["Oxygen", "Nitrogen", "Carbon dioxide", "Argon"], 1],
    ["What is the centre of an atom called?", ["Nucleus", "Electron", "Molecule", "Proton"], 0]
  ],

  computers: [
    ["Which language is used to create the structure of a web page?", ["CSS", "HTML", "JavaScript", "Python"], 1],
    ["What does CPU stand for?", ["Central Processing Unit", "Computer Power Utility", "Core Program Unit", "Central Performance User"], 0],
    ["Which of these is an operating system?", ["Google Chrome", "Linux", "HTML", "MySQL"], 1],
    ["What does URL stand for?", ["Universal Reading Link", "Uniform Resource Locator", "Unified Reference Line", "User Route Link"], 1],
    ["Which data structure follows FIFO order?", ["Stack", "Tree", "Queue", "Graph"], 2],
    ["Which language is primarily used to style web pages?", ["HTML", "CSS", "SQL", "C"], 1],
    ["What is the binary representation of decimal 5?", ["100", "101", "110", "111"], 1],
    ["Which one is a relational database management system?", ["Photoshop", "MySQL", "PowerPoint", "Git"], 1],
    ["What does Git help developers do?", ["Edit images", "Track code changes", "Design websites", "Compress files"], 1],
    ["Which symbol is commonly used for a single-line comment in JavaScript?", ["<!-- -->", "//", "##", "**"], 1]
  ],

  math: [
    ["What is 12 × 8?", ["86", "92", "96", "108"], 2],
    ["What is the square root of 144?", ["10", "11", "12", "14"], 2],
    ["How many degrees are in a right angle?", ["45°", "90°", "180°", "360°"], 1],
    ["What is 15% of 200?", ["15", "20", "30", "35"], 2],
    ["Which is the first prime number?", ["0", "1", "2", "3"], 2],
    ["What is the perimeter of a square with side 5 cm?", ["10 cm", "15 cm", "20 cm", "25 cm"], 2],
    ["What is 3² + 4²?", ["12", "25", "36", "49"], 1],
    ["How many metres are in one kilometre?", ["100", "500", "1,000", "10,000"], 2],
    ["What is the value of π approximately?", ["2.14", "3.14", "4.13", "3.41"], 1],
    ["If x + 7 = 15, what is x?", ["6", "7", "8", "9"], 2]
  ],

  sports: [
    ["How many players from one football team are on the field at a time?", ["9", "10", "11", "12"], 2],
    ["In which sport is the term 'love' used for a zero score?", ["Cricket", "Tennis", "Hockey", "Basketball"], 1],
    ["How many rings are there in the Olympic symbol?", ["Four", "Five", "Six", "Seven"], 1],
    ["Which country hosted the first modern Olympic Games in 1896?", ["France", "Greece", "Italy", "United Kingdom"], 1],
    ["How many players are on court for one basketball team?", ["Five", "Six", "Seven", "Eight"], 0],
    ["The FIFA World Cup is associated with which sport?", ["Rugby", "Cricket", "Football", "Tennis"], 2],
    ["Which piece moves in an L-shape in chess?", ["Bishop", "Rook", "Knight", "Queen"], 2],
    ["How many balls are there in one over in standard cricket?", ["Four", "Five", "Six", "Eight"], 2],
    ["Wimbledon is a major tournament in which sport?", ["Golf", "Tennis", "Badminton", "Squash"], 1],
    ["What is the national sport traditionally associated with Japan?", ["Karate", "Sumo wrestling", "Judo", "Baseball"], 1]
  ]
};

const categoryNames = {
  general: "General Knowledge",
  science: "Science",
  computers: "Computer Science",
  math: "Mathematics",
  sports: "Sports"
};

let selectedCategory = "general";
let questions = [];
let answers = [];
let currentQuestion = 0;
let timeLeft = 300;
let timerId = null;
let submitted = false;

const $ = id => document.getElementById(id);

const screens = [
  "welcome-screen",
  "quiz-screen",
  "result-screen"
];

function showScreen(id) {
  screens.forEach(s =>
    $(s).classList.toggle("hidden", s !== id)
  );

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(message) {
  const t = $("toast");
  t.textContent = message;
  t.classList.add("show");

  setTimeout(() => t.classList.remove("show"), 2200);
}

document.querySelectorAll(".category-card").forEach(card =>
  card.addEventListener("click", () => {
    document.querySelectorAll(".category-card").forEach(c =>
      c.classList.remove("selected")
    );

    card.classList.add("selected");
    selectedCategory = card.dataset.category;
  })
);

$("start-btn").addEventListener("click", startQuiz);

function startQuiz() {
  questions = quizData[selectedCategory].map((q, i) => ({
    text: q[0],
    options: q[1],
    correct: q[2]
  }));

  answers = Array(questions.length).fill(null);
  currentQuestion = 0;
  timeLeft = 300;
  submitted = false;

  $("quiz-category-title").textContent =
    categoryNames[selectedCategory];

  $("question-category").textContent =
    categoryNames[selectedCategory].toUpperCase();

  showScreen("quiz-screen");
  renderQuestion();
  renderMap();
  updateTimer();

  clearInterval(timerId);

  timerId = setInterval(() => {
    timeLeft--;
    updateTimer();

    if (timeLeft <= 0) {
      clearInterval(timerId);
      finishQuiz(true);
    }
  }, 1000);
}

function updateTimer() {
  const m = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const s = String(timeLeft % 60).padStart(2, "0");

  $("timer").textContent = `${m}:${s}`;

  $("timer").parentElement.parentElement
    .classList.toggle("warning", timeLeft <= 60);
}

function renderQuestion() {
  const q = questions[currentQuestion];

  $("progress-label").textContent =
    `QUESTION ${currentQuestion + 1} OF ${questions.length}`;

  $("question-number").textContent =
    `${String(currentQuestion + 1).padStart(2, "0")} / ${questions.length}`;

  $("question-text").textContent = q.text;

  $("answered-label").textContent =
    `${answers.filter(a => a !== null).length} answered`;

  $("progress-fill").style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  $("options-list").innerHTML = "";

  q.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className =
      "option" +
      (answers[currentQuestion] === index ? " selected" : "");

    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.textContent = String.fromCharCode(65 + index);

    const text = document.createElement("span");
    text.className = "option-text";
    text.textContent = option;

    const check = document.createElement("span");
    check.className = "option-check";
    check.textContent = "✓";

    button.append(letter, text, check);

    button.addEventListener("click", () => {
      answers[currentQuestion] = index;
      renderQuestion();
      renderMap();
    });

    $("options-list").appendChild(button);
  });

  $("prev-btn").disabled = currentQuestion === 0;

  $("next-btn").innerHTML =
    currentQuestion === questions.length - 1
      ? 'Review answers <span>→</span>'
      : 'Next question <span>→</span>';

  renderMap();
}

function renderMap() {
  $("question-map").innerHTML = "";

  answers.forEach((answer, index) => {
    const b = document.createElement("button");

    b.type = "button";

    b.className =
      "map-btn" +
      (index === currentQuestion ? " current" : "") +
      (answer !== null ? " done" : "");

    b.textContent = index + 1;

    b.setAttribute(
      "aria-label",
      `Go to question ${index + 1}${answer !== null ? ", answered" : ""}`
    );

    b.addEventListener("click", () => {
      currentQuestion = index;
      renderQuestion();
    });

    $("question-map").appendChild(b);
  });
}

$("prev-btn").addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
});

$("next-btn").addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    const unanswered = answers.filter(a => a === null).length;

    if (unanswered) {
      showToast(
        `${unanswered} question(s) still unanswered. Review before submitting.`
      );
    } else {
      showToast("All questions answered. Submit when ready.");
    }
  }
});

$("submit-btn").addEventListener("click", () => {
  const unanswered = answers.filter(a => a === null).length;

  if (
    unanswered &&
    !confirm(`You have ${unanswered} unanswered question(s). Submit anyway?`)
  ) return;

  finishQuiz(false);
});

function finishQuiz(timesUp) {
  if (submitted) return;

  submitted = true;
  clearInterval(timerId);

  const correct = answers.filter(
    (a, i) => a === questions[i].correct
  ).length;

  const wrong = answers.filter(
    (a, i) => a !== null && a !== questions[i].correct
  ).length;

  const skipped = answers.filter(a => a === null).length;

  const percent = Math.round(
    correct / questions.length * 100
  );

  $("score-value").textContent =
    `${correct}/${questions.length}`;

  $("score-percent").textContent =
    `${percent}% score`;

  $("correct-count").textContent = correct;
  $("wrong-count").textContent = wrong;
  $("skipped-count").textContent = skipped;

  $("result-heading").textContent =
    percent >= 80
      ? "Excellent work!"
      : percent >= 50
        ? "Good effort!"
        : "Keep learning!";

  $("result-message").textContent =
    timesUp
      ? "Time is up. Here is your final result."
      : `You completed ${categoryNames[selectedCategory]}. Here is your performance summary.`;

  $("result-icon").textContent =
    percent >= 80 ? "🏆" : percent >= 50 ? "🎯" : "📚";

  $("review-panel").classList.add("hidden");
  $("review-btn").textContent = "Review answers";

  buildReview();
  showScreen("result-screen");
}

function buildReview() {
  $("review-list").innerHTML = "";

  questions.forEach((q, i) => {
    const item = document.createElement("div");
    item.className = "review-item";

    const title = document.createElement("h3");
    title.textContent = `${i + 1}. ${q.text}`;

    const chosen = document.createElement("p");

    chosen.textContent =
      answers[i] === null
        ? "Your answer: Not answered"
        : `Your answer: ${q.options[answers[i]]}`;

    chosen.className =
      answers[i] === q.correct
        ? "review-correct"
        : answers[i] === null
          ? ""
          : "review-wrong";

    const correct = document.createElement("p");
    correct.className = "review-correct";

    correct.textContent =
      `Correct answer: ${q.options[q.correct]}`;

    item.append(title, chosen, correct);

    $("review-list").appendChild(item);
  });
}

$("review-btn").addEventListener("click", () => {
  const panel = $("review-panel");

  panel.classList.toggle("hidden");

  $("review-btn").textContent =
    panel.classList.contains("hidden")
      ? "Review answers"
      : "Hide review";

  if (!panel.classList.contains("hidden")) {
    panel.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
});

$("restart-btn").addEventListener("click", () => {
  clearInterval(timerId);
  showScreen("welcome-screen");
});

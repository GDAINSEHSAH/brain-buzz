const questions = {
  easy: [
    { question: "What is the capital of France?", options: ["Paris", "London", "Berlin", "Madrid"], answer: "Paris" },
    { question: "How many continents are there?", options: ["5", "6", "7", "8"], answer: "7" },
    { question: "What is the boiling point of water?", options: ["90°C", "100°C", "110°C", "120°C"], answer: "100°C" },
    { question: "Which animal is known as the king of the jungle?", options: ["Elephant", "Tiger", "Lion", "Leopard"], answer: "Lion" },
    { question: "What color is the sky on a clear day?", options: ["Green", "Blue", "Red", "Yellow"], answer: "Blue" },
    { question: "Which fruit is yellow and curved?", options: ["Apple", "Banana", "Orange", "Grapes"], answer: "Banana" },
    { question: "How many legs does a spider have?", options: ["6", "8", "10", "12"], answer: "8" },
    { question: "Which planet is closest to the sun?", options: ["Earth", "Venus", "Mercury", "Mars"], answer: "Mercury" },
    { question: "What do bees make?", options: ["Wax", "Honey", "Oil", "Sugar"], answer: "Honey" },
    { question: "Which is the fastest land animal?", options: ["Lion", "Cheetah", "Tiger", "Horse"], answer: "Cheetah" },
    { question: "What shape has three sides?", options: ["Circle", "Triangle", "Square", "Rectangle"], answer: "Triangle" },
    { question: "Which ocean is the biggest?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: "Pacific" },
    { question: "Which day comes after Friday?", options: ["Saturday", "Sunday", "Monday", "Thursday"], answer: "Saturday" },
    { question: "Which bird can mimic human speech?", options: ["Crow", "Parrot", "Sparrow", "Owl"], answer: "Parrot" },
    { question: "How many days in a leap year?", options: ["364", "365", "366", "367"], answer: "366" },
    { question: "What is H2O?", options: ["Oxygen", "Hydrogen", "Water", "Salt"], answer: "Water" },
    { question: "What color are apples usually?", options: ["Purple", "Red", "Blue", "Black"], answer: "Red" },
    { question: "Which country has the Great Wall?", options: ["India", "China", "Japan", "Korea"], answer: "China" },
    { question: "How many hours in a day?", options: ["12", "24", "36", "48"], answer: "24" },
    { question: "What is 10 + 5?", options: ["10", "15", "20", "25"], answer: "15" }
  ],
  medium: [
    { question: "Which gas do plants absorb?", options: ["Oxygen", "Carbon dioxide", "Hydrogen", "Nitrogen"], answer: "Carbon dioxide" },
    { question: "Which continent is Egypt in?", options: ["Asia", "Africa", "Europe", "Australia"], answer: "Africa" },
    { question: "How many planets in the solar system?", options: ["7", "8", "9", "10"], answer: "8" },
    { question: "What is the largest mammal?", options: ["Elephant", "Blue Whale", "Shark", "Giraffe"], answer: "Blue Whale" },
    { question: "What is the square root of 64?", options: ["6", "7", "8", "9"], answer: "8" },
    { question: "Who wrote 'Romeo and Juliet'?", options: ["Shakespeare", "Milton", "Dickens", "Twain"], answer: "Shakespeare" },
    { question: "Which country is Tokyo in?", options: ["Korea", "China", "Japan", "Thailand"], answer: "Japan" },
    { question: "Which element has symbol O?", options: ["Gold", "Oxygen", "Silver", "Iron"], answer: "Oxygen" },
    { question: "What color is chlorophyll?", options: ["Red", "Green", "Yellow", "Blue"], answer: "Green" },
    { question: "How many vowels in English?", options: ["4", "5", "6", "7"], answer: "5" },
    { question: "How many hours in 2 days?", options: ["24", "36", "48", "72"], answer: "48" },
    { question: "What is the capital of Canada?", options: ["Toronto", "Vancouver", "Ottawa", "Montreal"], answer: "Ottawa" },
    { question: "What is heavier: gold or silver?", options: ["Gold", "Silver", "Same", "None"], answer: "Gold" },
    { question: "What part of plant absorbs water?", options: ["Root", "Stem", "Leaf", "Flower"], answer: "Root" },
    { question: "Which ocean is on India's east?", options: ["Pacific", "Atlantic", "Arctic", "Indian"], answer: "Indian" },
    { question: "Who invented the lightbulb?", options: ["Newton", "Einstein", "Edison", "Tesla"], answer: "Edison" },
    { question: "Which bird lays the largest eggs?", options: ["Chicken", "Eagle", "Ostrich", "Duck"], answer: "Ostrich" },
    { question: "What is the capital of Italy?", options: ["Rome", "Paris", "Berlin", "Lisbon"], answer: "Rome" },
    { question: "Which is a primary color?", options: ["Green", "Purple", "Red", "Pink"], answer: "Red" },
    { question: "What is frozen water called?", options: ["Steam", "Snow", "Ice", "Hail"], answer: "Ice" }
  ],
  hard: [
    { question: "Who discovered gravity?", options: ["Einstein", "Newton", "Tesla", "Galileo"], answer: "Newton" },
    { question: "What is the currency of Japan?", options: ["Dollar", "Yuan", "Yen", "Won"], answer: "Yen" },
    { question: "Which planet has rings?", options: ["Mars", "Earth", "Saturn", "Venus"], answer: "Saturn" },
    { question: "What is the longest river?", options: ["Amazon", "Yangtze", "Nile", "Mississippi"], answer: "Nile" },
    { question: "Who painted the Mona Lisa?", options: ["Van Gogh", "Picasso", "Da Vinci", "Rembrandt"], answer: "Da Vinci" },
    { question: "Which gas is in air most?", options: ["Oxygen", "Hydrogen", "Carbon Dioxide", "Nitrogen"], answer: "Nitrogen" },
    { question: "Which country has most people?", options: ["USA", "China", "India", "Russia"], answer: "China" },
    { question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Brisbane"], answer: "Canberra" },
    { question: "What is the chemical symbol for gold?", options: ["Ag", "Au", "Gd", "Go"], answer: "Au" },
    { question: "Which instrument has keys and pedals?", options: ["Drum", "Piano", "Violin", "Guitar"], answer: "Piano" },
    { question: "Which is smallest planet?", options: ["Mars", "Mercury", "Venus", "Earth"], answer: "Mercury" },
    { question: "What do you call a scientist who studies rocks?", options: ["Botanist", "Geologist", "Chemist", "Physicist"], answer: "Geologist" },
    { question: "Which is the biggest desert?", options: ["Gobi", "Sahara", "Kalahari", "Arctic"], answer: "Sahara" },
    { question: "What is the hardest natural substance?", options: ["Iron", "Gold", "Diamond", "Platinum"], answer: "Diamond" },
    { question: "Which country has Eiffel Tower?", options: ["Italy", "Spain", "France", "Germany"], answer: "France" },
    { question: "How many chambers in human heart?", options: ["2", "3", "4", "5"], answer: "4" },
    { question: "Who is author of 'Harry Potter'?", options: ["Rowling", "Tolkien", "Lewis", "Martin"], answer: "Rowling" },
    { question: "What is 12 × 12?", options: ["144", "124", "134", "154"], answer: "144" },
    { question: "Which animal has hump?", options: ["Horse", "Cow", "Camel", "Elephant"], answer: "Camel" },
    { question: "Which vitamin comes from sunlight?", options: ["A", "B", "C", "D"], answer: "D" }
  ]
};



let currentQuestionIndex = 0;
let selectedLevel = "easy";
let quizData = [];
let score = 0;

// Timer
let timerInterval;
let totalTime = 5 * 60; // 5 minutes in seconds
const timerDisplay = document.getElementById("timer");

// Sound Effects
const correctSound = new Audio("correct.mp3.wav");
const wrongSound = new Audio("wrong.mp3.wav");
const endSound = new Audio("end.mp3.wav");


// DOM Elements
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options");
const questionCount = document.getElementById("question-count");

function startGame() {
  selectedLevel = document.getElementById("difficulty").value;
  quizData = [...questions[selectedLevel]];
  shuffleArray(quizData);
  currentQuestionIndex = 0;
  score = 0;

  document.getElementById("start-screen").style.display = "none";
  document.getElementById("quiz-screen").style.display = "block";

  startTimer();
  loadQuestion();
}

function startTimer() {
  let timeLeft = totalTime;

  function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.innerText = `⏳ Time Left: ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      showResult(); // Time up
    } else {
      timeLeft--;
    }
  }

  updateTimer();
  clearInterval(timerInterval);
  timerInterval = setInterval(updateTimer, 1000);
}

function loadQuestion() {
  const current = quizData[currentQuestionIndex];
  questionText.innerText = current.question;
  questionCount.innerText = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
  optionsContainer.innerHTML = "";

  current.options.forEach(option => {
    const btn = document.createElement("button");
    btn.innerText = option;
    btn.classList.add("option-button");
    btn.onclick = () => checkAnswer(option, btn);
    optionsContainer.appendChild(btn);
  });
}

function checkAnswer(selected, selectedBtn) {
  const correct = quizData[currentQuestionIndex].answer;
  const allButtons = document.querySelectorAll(".option-button");

  allButtons.forEach(btn => btn.disabled = true);

  if (selected === correct) {
    score++;
    selectedBtn.classList.add("correct");
    correctSound.play();
  } else {
    selectedBtn.classList.add("wrong");
    wrongSound.play();
    allButtons.forEach(btn => {
      if (btn.innerText === correct) {
        btn.classList.add("correct");
      }
    });
  }

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
      loadQuestion();
    } else {
      showResult();
    }
  }, 1000);
}

function showResult() {
  clearInterval(timerInterval);
  endSound.play();

  document.getElementById("quiz-screen").style.display = "none";
  document.getElementById("result-screen").style.display = "block";
  document.getElementById("final-score-text").innerText =
    `🎉 You scored ${score} out of ${quizData.length} (${selectedLevel.toUpperCase()} level)`;
}

function restartGame() {
  document.getElementById("result-screen").style.display = "none";
  startGame();
}

function goToHome() {
  clearInterval(timerInterval);
  document.getElementById("quiz-screen").style.display = "none";
  document.getElementById("result-screen").style.display = "none";
  document.getElementById("start-screen").style.display = "block";
  quizData = [];
  currentQuestionIndex = 0;
  score = 0;
  timerDisplay.innerText = "⏳ Time Left: 05:00";
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

window.startGame = startGame;
window.restartGame = restartGame;
window.goToHome = goToHome;

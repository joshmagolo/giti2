
const readline = require("readline");

// Create CLI interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Questions
const questions = [
  {
    question: "What is the capital of France?",
    options: ["A. Berlin", "B. Madrid", "C. Paris", "D. Rome"],
    answer: "C"
  },
  {
    question: "Which language runs in a web browser?",
    options: ["A. Python", "B. Java", "C. C++", "D. JavaScript"],
    answer: "D"
  },
  {
    question: "Who developed JavaScript?",
    options: ["A. Microsoft", "B. Netscape", "C. Google", "D. Apple"],
    answer: "B"
  }
];

let score = 0;
let currentQuestion = 0;

// Ask question with timer
function askQuestion() {
  if (currentQuestion >= questions.length) {
    endGame();
    return;
  }

  const q = questions[currentQuestion];

  console.log(`\nQuestion ${currentQuestion + 1}: ${q.question}`);
  q.options.forEach(opt => console.log(opt));

  let timeLeft = 10;

  process.stdout.write(`⏳ Time left: ${timeLeft}s\r`);

  const timer = setInterval(() => {
    timeLeft--;
    process.stdout.write(`⏳ Time left: ${timeLeft}s\r`);

    if (timeLeft <= 0) {
      clearInterval(timer);
      console.log("\n⏰ Time's up!");
      currentQuestion++;
      askQuestion();
    }
  }, 1000);

  rl.question("\nYour answer: ", (input) => {
    clearInterval(timer);

    if (input.toUpperCase() === q.answer) {
      console.log("✅ Correct!");
      score++;
    } else {
      console.log(`❌ Wrong! Correct answer: ${q.answer}`);
    }

    currentQuestion++;
    askQuestion();
  });
}

// End game
function endGame() {
  console.log("\n🎉 Game Over!");
  console.log(`Your score: ${score}/${questions.length}`);

  const percentage = (score / questions.length) * 100;

  console.log(`Percentage: ${percentage.toFixed(2)}%`);

  if (percentage === 100) {
    console.log("🏆 Perfect score!");
  } else if (percentage >= 60) {
    console.log("👍 Good job!");
  } else {
    console.log("📚 Keep practicing!");
  }

  rl.close();
}

// Start game
console.log("🎮 Welcome to CLI Trivia Game!");
askQuestion();
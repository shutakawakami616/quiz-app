const allQuestions = [
  {
    question: "日本の首都はどこでしょう？",
    choices: ["大阪", "東京", "京都", "名古屋"],
    answer: 1,
  },
  {
    question: "1時間は何分でしょう？",
    choices: ["50分", "100分", "60分", "120分"],
    answer: 2,
  },
  {
    question: "水は摂氏何度で凍るでしょう？",
    choices: ["0度", "10度", "-5度", "100度"],
    answer: 0,
  },
  {
    question: "1週間は何日でしょう？",
    choices: ["5日", "6日", "7日", "8日"],
    answer: 2,
  },
  {
    question: "信号機で「止まれ」を表す色は何色でしょう？",
    choices: ["青", "黄", "白", "赤"],
    answer: 3,
  },
  {
    question: "富士山は何県と何県にまたがっているでしょう？",
    choices: [
      "静岡県と山梨県",
      "長野県と山梨県",
      "静岡県と神奈川県",
      "山梨県と群馬県",
    ],
    answer: 0,
  },
  {
    question: "1年には季節がいくつあるでしょう？",
    choices: ["3つ", "4つ", "5つ", "6つ"],
    answer: 1,
  },
  {
    question: "人間の心臓は体のどのあたりにあるでしょう？",
    choices: ["胸のやや左側", "胸のやや右側", "腹部", "背中"],
    answer: 0,
  },
  {
    question: "1ダースはいくつでしょう？",
    choices: ["10", "12", "15", "20"],
    answer: 1,
  },
  {
    question: "満月から次の満月までの周期はおよそ何日でしょう？",
    choices: ["約15日", "約29日", "約45日", "約60日"],
    answer: 1,
  },
];

let questions = [];
let currentIndex = 0;
let score = 0;

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function shuffleChoices(question) {
  const correctText = question.choices[question.answer];
  const shuffledChoices = shuffle(question.choices);
  return {
    question: question.question,
    choices: shuffledChoices,
    answer: shuffledChoices.indexOf(correctText),
  };
}

function prepareQuestions() {
  questions = shuffle(allQuestions).map(shuffleChoices);
  questionTotalEl.textContent = questions.length;
}

const questionNumberEl = document.getElementById("question-number");
const questionTotalEl = document.getElementById("question-total");
const questionTextEl = document.getElementById("question-text");
const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");

const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const scoreTextEl = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");

function renderQuestion() {
  const q = questions[currentIndex];

  questionNumberEl.textContent = currentIndex + 1;
  questionTextEl.textContent = q.question;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  nextBtn.hidden = true;

  choicesEl.innerHTML = "";
  q.choices.forEach((choiceText, index) => {
    const btn = document.createElement("button");
    btn.textContent = choiceText;
    btn.className = "choice-btn";
    btn.addEventListener("click", () => selectAnswer(index));
    choicesEl.appendChild(btn);
  });
}

function selectAnswer(selectedIndex) {
  const q = questions[currentIndex];
  const buttons = choicesEl.querySelectorAll(".choice-btn");

  buttons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === q.answer) {
      btn.classList.add("correct");
    } else if (index === selectedIndex) {
      btn.classList.add("incorrect");
    }
  });

  if (selectedIndex === q.answer) {
    score++;
    feedbackEl.textContent = "正解です！";
    feedbackEl.classList.add("correct");
  } else {
    feedbackEl.textContent = "不正解です。";
    feedbackEl.classList.add("incorrect");
  }

  nextBtn.hidden = false;
}

function showResult() {
  quizScreen.hidden = true;
  resultScreen.hidden = false;
  scoreTextEl.textContent = `${questions.length}問中${score}問正解しました！`;
}

function restartQuiz() {
  currentIndex = 0;
  score = 0;
  prepareQuestions();
  resultScreen.hidden = true;
  quizScreen.hidden = false;
  renderQuestion();
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
});

restartBtn.addEventListener("click", restartQuiz);

prepareQuestions();
renderQuestion();

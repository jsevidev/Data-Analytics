/* ============================================================
   Data Analytics Practice Quiz
   All logic lives here: question bank, shuffling, quiz flow,
   scoring, and review mode.
   ============================================================ */

/* ------------------------------------------------------------
   1. QUESTION DATABASE
   50 questions, sourced only from the provided practice set.
   Add more questions later by pushing new objects into this
   array — the app will pick them up automatically.
   ------------------------------------------------------------ */
const QUESTION_BANK = [
  {
    id: 1,
    question: "What is the science of extracting trends, patterns, and relevant information from raw data to draw conclusions?",
    choices: ["Data Mining", "Data Analytics", "Data Science", "Business Intelligence"],
    answer: "Data Analytics",
    explanation: "Data Analytics is defined as the science of extracting trends, patterns, and relevant information from raw data to draw conclusions."
  },
  {
    id: 2,
    question: "Why is data analytics primarily used in business?",
    choices: ["To replace all manual human labor", "For scientific decision-making and effective business operations", "Solely for historical record-keeping", "For purely academic research"],
    answer: "For scientific decision-making and effective business operations",
    explanation: "Businesses use data analytics to support scientific decision-making and run operations more effectively."
  },
  {
    id: 3,
    question: "Which of the following is NOT one of the six steps in the data analytics process flow?",
    choices: ["Define goals", "Identify measurable metrics", "Predict specific competitor moves", "Infer data for decision-making"],
    answer: "Predict specific competitor moves",
    explanation: "Predicting specific competitor moves is not part of the six-step data analytics process flow."
  },
  {
    id: 4,
    question: "Which step in the data analytics process involves gathering data from various sources?",
    choices: ["Explore and analyze data", "Identify measurable metrics", "List, collect, and extract data", "Interpret and visualize data"],
    answer: "List, collect, and extract data",
    explanation: "Gathering data from various sources happens in the 'list, collect, and extract data' step."
  },
  {
    id: 5,
    question: "In the data analytics life cycle, which step involves learning about the business domain and assessing resources?",
    choices: ["Data Preparation", "Discovery", "Model Planning", "Operationalize"],
    answer: "Discovery",
    explanation: "The Discovery stage covers learning the business domain and assessing available resources."
  },
  {
    id: 6,
    question: "What does the acronym ELT stand for in the context of the Data Preparation stage?",
    choices: ["Enter, List, Transfer", "Evaluate, Load, Track", "Extract, Load, and Transform", "Execute, Link, Test"],
    answer: "Extract, Load, and Transform",
    explanation: "ELT in the Data Preparation stage stands for Extract, Load, and Transform."
  },
  {
    id: 7,
    question: "Which life cycle stage involves identifying techniques and data to understand variable relationships?",
    choices: ["Model Planning", "Model Building", "Data Preparation", "Communicate Results"],
    answer: "Model Planning",
    explanation: "Model Planning is where techniques and data are identified to understand relationships between variables."
  },
  {
    id: 8,
    question: "In which stage of the data analytics life cycle are data sets developed for testing, training, and production?",
    choices: ["Discovery", "Model Building", "Operationalize", "Communicate Results"],
    answer: "Model Building",
    explanation: "The Model Building stage develops data sets for testing, training, and production."
  },
  {
    id: 9,
    question: "Developing narratives for stakeholders is a key part of which life cycle stage?",
    choices: ["Discovery", "Communicate Results", "Operationalize", "Model Planning"],
    answer: "Communicate Results",
    explanation: "Communicate Results is the stage where narratives are developed for stakeholders."
  },
  {
    id: 10,
    question: "Which stage involves delivering final reports, briefs, codes, and technical documents?",
    choices: ["Discovery", "Model Building", "Operationalize", "Data Preparation"],
    answer: "Operationalize",
    explanation: "Operationalize is the stage where final reports, briefs, codes, and technical documents are delivered."
  },
  {
    id: 11,
    question: "Which type of analytics asks 'What happened?'",
    choices: ["Descriptive Analytics", "Diagnostic Analytics", "Predictive Analytics", "Prescriptive Analytics"],
    answer: "Descriptive Analytics",
    explanation: "Descriptive Analytics is the type that answers 'What happened?'"
  },
  {
    id: 12,
    question: "Diagnostic analytics is primarily concerned with answering which question?",
    choices: ["What will happen?", "Why did this happen?", "How can we make it happen?", "What happened?"],
    answer: "Why did this happen?",
    explanation: "Diagnostic analytics focuses on answering 'Why did this happen?'"
  },
  {
    id: 13,
    question: "Predictive analytics focuses on which question?",
    choices: ["Why did this happen?", "How can we make it happen?", "What will happen?", "What happened?"],
    answer: "What will happen?",
    explanation: "Predictive analytics focuses on answering 'What will happen?'"
  },
  {
    id: 14,
    question: "Which stage is considered the 'final frontier' of advanced analytics?",
    choices: ["Descriptive Analytics", "Diagnostic Analytics", "Predictive Analytics", "Prescriptive Analytics"],
    answer: "Prescriptive Analytics",
    explanation: "Prescriptive Analytics is described as the final frontier of advanced analytics."
  },
  {
    id: 15,
    question: "What is the primary purpose of descriptive analytics?",
    choices: ["To suggest solutions", "To summarize findings and access information about the past", "To identify root causes", "To predict future probability"],
    answer: "To summarize findings and access information about the past",
    explanation: "Descriptive analytics summarizes findings and gives access to information about the past."
  },
  {
    id: 16,
    question: "Data aggregation and data mining are techniques commonly used in which type of analytics?",
    choices: ["Descriptive", "Predictive", "Prescriptive", "Diagnostic"],
    answer: "Descriptive",
    explanation: "Data aggregation and data mining are common techniques used in descriptive analytics."
  },
  {
    id: 17,
    question: "Which technique helps identify why something happened by looking at causal relationships?",
    choices: ["Data Aggregation", "Diagnostic Analytics", "Descriptive Analytics", "Forecasting"],
    answer: "Diagnostic Analytics",
    explanation: "Diagnostic Analytics examines causal relationships to identify why something happened."
  },
  {
    id: 18,
    question: "Which of the following is NOT listed as a core technique for diagnostic analytics?",
    choices: ["Drill-down", "Data Discovery", "Correlation", "Recommendation engines"],
    answer: "Recommendation engines",
    explanation: "Recommendation engines are not listed among the core diagnostic analytics techniques."
  },
  {
    id: 19,
    question: "Prescriptive analytics updates the relationship between action and outcome using what kind of system?",
    choices: ["Manual reporting", "Feedback system", "Static system", "Transaction system"],
    answer: "Feedback system",
    explanation: "Prescriptive analytics relies on a feedback system to update the relationship between action and outcome."
  },
  {
    id: 20,
    question: "Predictive models are typically built on which preliminary analytics stage?",
    choices: ["Diagnostic analytics", "Prescriptive analytics", "Descriptive analytics", "Discovery"],
    answer: "Descriptive analytics",
    explanation: "Predictive models are typically built on the groundwork laid by descriptive analytics."
  },
  {
    id: 21,
    question: "Which tool is listed as a common data visualization tool in the sources?",
    choices: ["Power BI", "Python", "SQL", "MS Excel"],
    answer: "Power BI",
    explanation: "Power BI is listed as a common data visualization tool."
  },
  {
    id: 22,
    question: "How do auditors use data analytics?",
    choices: ["To find behavioral patterns in consumer sales", "To deploy continuous monitoring and verify large data sets", "To analyze complex taxations", "To identify new marketing opportunities"],
    answer: "To deploy continuous monitoring and verify large data sets",
    explanation: "Auditors use data analytics to deploy continuous monitoring and verify large data sets."
  },
  {
    id: 23,
    question: "Which professional uses big data to find behavioral patterns and identify investment opportunities?",
    choices: ["Auditors", "Tax accountants", "Investment advisors", "Data scientists"],
    answer: "Investment advisors",
    explanation: "Investment advisors use big data to find behavioral patterns and identify investment opportunities."
  },
  {
    id: 24,
    question: "What was a major problem with traditional accounting methods mentioned in the sources?",
    choices: ["They were too automated", "They were cumbersome and tedious, as they were done in notebooks", "They were too digital", "They only used excel sheets"],
    answer: "They were cumbersome and tedious, as they were done in notebooks",
    explanation: "Traditional accounting methods were cumbersome and tedious since they were done in notebooks."
  },
  {
    id: 25,
    question: "According to the sources, how does data analytics specifically benefit e-commerce?",
    choices: ["Managing inventory", "Forecasting demands", "Deciding optimum prices", "All of the above"],
    answer: "All of the above",
    explanation: "Data analytics benefits e-commerce through managing inventory, forecasting demands, and deciding optimum prices — all of the above."
  },
  {
    id: 26,
    question: "What is defined as a 'single row or a record of data from the database'?",
    choices: ["Variable", "Data Set", "Observation", "Sample"],
    answer: "Observation",
    explanation: "An observation is defined as a single row or a record of data from the database."
  },
  {
    id: 27,
    question: "Data sampling is used to select a representative subset of data points from what?",
    choices: ["The Sample Size", "The Target Population", "The Metadata", "The Database Table"],
    answer: "The Target Population",
    explanation: "Data sampling selects a representative subset of data points from the target population."
  },
  {
    id: 28,
    question: "Why is data sampling considered beneficial for data scientists?",
    choices: ["It is slower and more thorough", "It is cost-effective", "It analyzes every single data point in a database", "It avoids the use of statistics"],
    answer: "It is cost-effective",
    explanation: "Data sampling is beneficial because it is cost-effective."
  },
  {
    id: 29,
    question: "What is a 'collection of data or the total data captured about a particular use case'?",
    choices: ["Observation", "Variable", "Data Set", "Pattern"],
    answer: "Data Set",
    explanation: "A data set is defined as a collection of data, or the total data captured about a particular use case."
  },
  {
    id: 30,
    question: "What is the goal of prediction?",
    choices: ["To stay focused only on historical facts", "To move from what has happened to providing an assessment of what will happen", "To explain exactly why things happened in the past", "To replace descriptive analytics entirely"],
    answer: "To move from what has happened to providing an assessment of what will happen",
    explanation: "Prediction aims to move from what has happened to providing an assessment of what will happen."
  },
  {
    id: 31,
    question: "Which type of data is processed, stored, and retrieved in a fixed format, like salaries?",
    choices: ["Unstructured Data", "Semi-Structured Data", "Structured Data", "Qualitative Data"],
    answer: "Structured Data",
    explanation: "Structured data is processed, stored, and retrieved in a fixed format, such as salary figures."
  },
  {
    id: 32,
    question: "Emails are an example of which type of data?",
    choices: ["Structured", "Unstructured", "Semi-Structured", "Continuous"],
    answer: "Unstructured",
    explanation: "Emails are given as an example of unstructured data."
  },
  {
    id: 33,
    question: "Approximately what percentage of business data is unstructured?",
    choices: ["20%", "50%", "80%", "95%"],
    answer: "80%",
    explanation: "Roughly 80% of business data is unstructured."
  },
  {
    id: 34,
    question: "CSV and JSON documents are examples of which type of data?",
    choices: ["Structured", "Unstructured", "Semi-Structured", "Nominal"],
    answer: "Semi-Structured",
    explanation: "CSV and JSON documents are examples of semi-structured data."
  },
  {
    id: 35,
    question: "Unstructured data is primarily used for BI and analytics but NOT for:",
    choices: ["Visualizations", "Transaction processing applications", "Identifying trends", "Gathering facts"],
    answer: "Transaction processing applications",
    explanation: "Unstructured data supports BI and analytics work, but it is not used for transaction processing applications."
  },
  {
    id: 36,
    question: "Which type of data is classified based on attributes and properties, such as skin softness?",
    choices: ["Quantitative", "Qualitative", "Continuous", "Discrete"],
    answer: "Qualitative",
    explanation: "Qualitative data is classified based on attributes and properties, such as skin softness."
  },
  {
    id: 37,
    question: "Quantitative data is all about:",
    choices: ["Why something happened", "How much or how many", "Unstructured collections", "Non-statistical properties"],
    answer: "How much or how many",
    explanation: "Quantitative data is concerned with how much or how many."
  },
  {
    id: 38,
    question: "Which type of qualitative data is unordered, such as a 'Pass/Fail' result?",
    choices: ["Nominal data", "Ordinal data", "Discrete data", "Ratio data"],
    answer: "Nominal data",
    explanation: "Nominal data is unordered qualitative data, like a Pass/Fail result."
  },
  {
    id: 39,
    question: "Feedback ranking a product from 1 to 5 stars is an example of which qualitative data type?",
    choices: ["Nominal", "Ordinal", "Continuous", "Unstructured"],
    answer: "Ordinal",
    explanation: "A 1-to-5 star ranking is ordinal data, since it carries a meaningful order."
  },
  {
    id: 40,
    question: "What type of quantitative data can only take certain specific values, like the number of students in a class?",
    choices: ["Discrete data", "Continuous data", "Nominal data", "Qualitative data"],
    answer: "Discrete data",
    explanation: "Discrete data can only take specific values, such as the number of students in a class."
  },
  {
    id: 41,
    question: "Share prices of a company are an example of which type of quantitative data?",
    choices: ["Discrete", "Continuous", "Nominal", "Ordinal"],
    answer: "Continuous",
    explanation: "Share prices are given as an example of continuous quantitative data."
  },
  {
    id: 42,
    question: "Which level of measurement uses words, letters, or symbols only to classify data (e.g., M/F for gender)?",
    choices: ["Ordinal", "Interval", "Nominal", "Ratio"],
    answer: "Nominal",
    explanation: "The nominal level of measurement uses words, letters, or symbols only to classify data, like M/F for gender."
  },
  {
    id: 43,
    question: "Which level of measurement depicts an ordered relationship and indicates a rank among observations?",
    choices: ["Nominal", "Ordinal", "Interval", "Ratio"],
    answer: "Ordinal",
    explanation: "The ordinal level of measurement depicts an ordered relationship and indicates rank among observations."
  },
  {
    id: 44,
    question: "Temperature in centigrade is an example of which level of measurement?",
    choices: ["Nominal", "Ordinal", "Interval", "Ratio"],
    answer: "Interval",
    explanation: "Temperature in centigrade is an example of the interval level of measurement."
  },
  {
    id: 45,
    question: "What makes the ratio level of measurement different from the interval level?",
    choices: ["It cannot be ordered", "It uses words instead of numbers", "It includes a true zero value", "It doesn't have equivalent distances between intervals"],
    answer: "It includes a true zero value",
    explanation: "The ratio level of measurement differs from interval because it includes a true zero value."
  },
  {
    id: 46,
    question: "According to the sources, which are basic statistical parameters?",
    choices: ["ELT, SQL, and Python", "Mean, variance, and standard deviation", "Discrete and Continuous", "Discovery and Operationalize"],
    answer: "Mean, variance, and standard deviation",
    explanation: "Mean, variance, and standard deviation are listed as basic statistical parameters."
  },
  {
    id: 47,
    question: "What is the most important probability distribution in statistics?",
    choices: ["Binomial distribution", "Poisson distribution", "Normal distribution", "Exponential distribution"],
    answer: "Normal distribution",
    explanation: "The normal distribution is described as the most important probability distribution in statistics."
  },
  {
    id: 48,
    question: "Diagnostic analytics helps identify what in day-to-day operations?",
    choices: ["Future revenue forecasts", "Why a sales representative has sold fewer items than usual", "Total items sold in the previous decade", "The optimum price for a new product"],
    answer: "Why a sales representative has sold fewer items than usual",
    explanation: "Diagnostic analytics helps identify why a sales representative sold fewer items than usual."
  },
  {
    id: 49,
    question: "In the context of Amazon, spending $20M on training is an example of which analytics?",
    choices: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"],
    answer: "Descriptive",
    explanation: "Reporting that Amazon spent $20M on training is a descriptive analytics example — it simply states what happened."
  },
  {
    id: 50,
    question: "Which stage of analytics identifies that Amazon's revenue increased specifically due to increased spending on sales training?",
    choices: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"],
    answer: "Diagnostic",
    explanation: "Linking the revenue increase to the spending on sales training is diagnostic analytics — it explains why the increase happened."
  }
];

/* ------------------------------------------------------------
   2. APP STATE
   ------------------------------------------------------------ */
const state = {
  quizQuestions: [],   // questions selected + shuffled for this attempt
  currentIndex: 0,     // which question is showing
  userAnswers: []       // parallel array of selected choice strings (or null)
};

const QUIZ_SIZE = 10; // number of questions pulled from the bank per attempt

/* ------------------------------------------------------------
   3. DOM REFERENCES
   ------------------------------------------------------------ */
const screens = {
  home: document.getElementById("home-screen"),
  quiz: document.getElementById("quiz-screen"),
  results: document.getElementById("results-screen"),
  review: document.getElementById("review-screen")
};

const startBtn = document.getElementById("start-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const quizRestartBtn = document.getElementById("quiz-restart-btn");
const quizHomeBtn = document.getElementById("quiz-home-btn");
const progressFill = document.getElementById("progress-fill");
const questionCounter = document.getElementById("question-counter");
const questionText = document.getElementById("question-text");
const choicesList = document.getElementById("choices-list");

const scoreValue = document.getElementById("score-value");
const scorePercent = document.getElementById("score-percent");
const performanceMessage = document.getElementById("performance-message");
const reviewBtn = document.getElementById("review-btn");
const retakeBtn = document.getElementById("retake-btn");

const reviewList = document.getElementById("review-list");
const homeBtn = document.getElementById("home-btn");

/* ------------------------------------------------------------
   4. UTILITIES
   ------------------------------------------------------------ */

// Fisher-Yates shuffle. Returns a new shuffled array, original is untouched.
function shuffleArray(sourceArray) {
  const array = [...sourceArray];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  screens[name].classList.add("active");
}

/* ------------------------------------------------------------
   5. QUIZ SETUP
   ------------------------------------------------------------ */
function buildQuiz() {
  const selectedQuestions = shuffleArray(QUESTION_BANK).slice(0, QUIZ_SIZE);

  // Independently shuffle the choices for each question, keeping the
  // correct answer text intact so scoring still works after shuffling.
  state.quizQuestions = selectedQuestions.map((q) => ({
    ...q,
    choices: shuffleArray(q.choices)
  }));

  state.currentIndex = 0;
  state.userAnswers = new Array(state.quizQuestions.length).fill(null);
}

function startQuiz() {
  buildQuiz();
  showScreen("quiz");
  renderQuestion();
}

/* ------------------------------------------------------------
   6. QUIZ SCREEN RENDERING
   ------------------------------------------------------------ */
function renderQuestion() {
  const total = state.quizQuestions.length;
  const index = state.currentIndex;
  const question = state.quizQuestions[index];
  const selected = state.userAnswers[index];

  questionCounter.textContent = `Question ${index + 1} of ${total}`;
  progressFill.style.width = `${((index + 1) / total) * 100}%`;
  questionText.textContent = question.question;

  choicesList.innerHTML = "";
  question.choices.forEach((choice) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-btn";
    button.textContent = choice;
    if (choice === selected) {
      button.classList.add("selected");
    }
    button.addEventListener("click", () => selectChoice(choice));
    li.appendChild(button);
    choicesList.appendChild(li);
  });

  prevBtn.disabled = index === 0;
  nextBtn.textContent = index === total - 1 ? "Submit Quiz" : "Next";
  updateNextButtonState();
}

function selectChoice(choice) {
  state.userAnswers[state.currentIndex] = choice;
  renderQuestion();
}

function updateNextButtonState() {
  const answered = state.userAnswers[state.currentIndex] !== null;
  nextBtn.disabled = !answered;
}

/* ------------------------------------------------------------
   7. NAVIGATION
   ------------------------------------------------------------ */
function goPrevious() {
  if (state.currentIndex > 0) {
    state.currentIndex -= 1;
    renderQuestion();
  }
}

function goNext() {
  const isLastQuestion = state.currentIndex === state.quizQuestions.length - 1;
  if (isLastQuestion) {
    submitQuiz();
  } else {
    state.currentIndex += 1;
    renderQuestion();
  }
}

/* ------------------------------------------------------------
   7b. MID-QUIZ CONTROLS (new set / exit to home)
   ------------------------------------------------------------ */
function hasProgress() {
  return state.userAnswers.some((answer) => answer !== null);
}

function handleQuizRestart() {
  if (hasProgress() && !confirm("Start a new random set of questions? Your current progress will be lost.")) {
    return;
  }
  startQuiz();
}

function handleQuizExitHome() {
  if (hasProgress() && !confirm("Return to the home screen? Your current progress will be lost.")) {
    return;
  }
  showScreen("home");
}

/* ------------------------------------------------------------
   8. SCORING + RESULTS
   ------------------------------------------------------------ */
function calculateScore() {
  return state.quizQuestions.reduce((score, question, index) => {
    return state.userAnswers[index] === question.answer ? score + 1 : score;
  }, 0);
}

function getPerformanceMessage(score, total) {
  const percent = (score / total) * 100;
  if (percent >= 90) return "Excellent";
  if (percent >= 70) return "Great Job";
  if (percent >= 50) return "Good Start";
  return "Needs More Review";
}

function submitQuiz() {
  const total = state.quizQuestions.length;
  const score = calculateScore();
  const percent = Math.round((score / total) * 100);

  scoreValue.textContent = `${score} / ${total}`;
  scorePercent.textContent = `${percent}%`;
  performanceMessage.textContent = getPerformanceMessage(score, total);
  performanceMessage.className = "performance-message " + getPerformanceClass(score, total);

  showScreen("results");
}

function getPerformanceClass(score, total) {
  const percent = (score / total) * 100;
  if (percent >= 90) return "tier-excellent";
  if (percent >= 70) return "tier-great";
  if (percent >= 50) return "tier-good";
  return "tier-needs-review";
}

/* ------------------------------------------------------------
   9. REVIEW MODE
   ------------------------------------------------------------ */
function renderReview() {
  reviewList.innerHTML = "";

  state.quizQuestions.forEach((question, index) => {
    const userAnswer = state.userAnswers[index];
    const isCorrect = userAnswer === question.answer;

    const card = document.createElement("article");
    card.className = "review-card " + (isCorrect ? "is-correct" : "is-incorrect");

    const heading = document.createElement("h3");
    heading.className = "review-question";
    heading.textContent = `${index + 1}. ${question.question}`;
    card.appendChild(heading);

    const userAnswerRow = document.createElement("p");
    userAnswerRow.className = "review-row";
    userAnswerRow.innerHTML = `<span class="review-label">Your answer:</span> <span class="${isCorrect ? "text-correct" : "text-incorrect"}">${userAnswer ?? "No answer"}</span>`;
    card.appendChild(userAnswerRow);

    if (!isCorrect) {
      const correctAnswerRow = document.createElement("p");
      correctAnswerRow.className = "review-row";
      correctAnswerRow.innerHTML = `<span class="review-label">Correct answer:</span> <span class="text-correct">${question.answer}</span>`;
      card.appendChild(correctAnswerRow);
    }

    const explanationRow = document.createElement("p");
    explanationRow.className = "review-explanation";
    explanationRow.textContent = question.explanation;
    card.appendChild(explanationRow);

    reviewList.appendChild(card);
  });

  showScreen("review");
}

/* ------------------------------------------------------------
   10. EVENT LISTENERS
   ------------------------------------------------------------ */
startBtn.addEventListener("click", startQuiz);
prevBtn.addEventListener("click", goPrevious);
nextBtn.addEventListener("click", goNext);
quizRestartBtn.addEventListener("click", handleQuizRestart);
quizHomeBtn.addEventListener("click", handleQuizExitHome);
reviewBtn.addEventListener("click", renderReview);
retakeBtn.addEventListener("click", startQuiz);
homeBtn.addEventListener("click", () => showScreen("home"));

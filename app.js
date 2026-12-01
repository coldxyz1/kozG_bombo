(() => {
  const questions = window.quizQuestions;
  const quizPanel = document.getElementById("quiz-panel");
  const allQuizPanel = document.getElementById("all-quiz-panel");
  const resultsPanel = document.getElementById("results");
  const questionForm = document.getElementById("question-form");
  const allQuestionForm = document.getElementById("all-question-form");
  const questionCount = document.getElementById("question-count");
  const questionTotal = document.getElementById("question-total");
  const progress = document.getElementById("progress");
  const progressLabel = document.getElementById("progress-label");
  const progressFill = document.getElementById("progress-fill");
  const questionText = document.getElementById("question-text");
  const answerOptions = document.getElementById("answer-options");
  const feedback = document.getElementById("feedback");
  const actionButton = document.getElementById("action-button");
  const allQuestions = document.getElementById("all-questions");
  const allStatus = document.getElementById("all-status");
  const allSubmitButton = document.getElementById("all-submit-button");
  const singleModeButton = document.getElementById("single-mode-button");
  const allModeButton = document.getElementById("all-mode-button");
  const scoreOutput = document.getElementById("score");
  const scoreTotal = document.getElementById("score-total");
  const resultMessage = document.getElementById("result-message");
  const reviewList = document.getElementById("answer-review");
  const restartButton = document.getElementById("restart-button");

  if (!Array.isArray(questions) || questions.length === 0) {
    throw new Error("A kvíz kérdésbankja nem lehet üres.");
  }
  questions.forEach((question, index) => {
    if (!question.text || !question.explanation || !Array.isArray(question.options) ||
      question.options.length < 2 || !Number.isInteger(question.answer) ||
      question.answer < 0 || question.answer >= question.options.length) {
      throw new Error(`Hibás kérdésadat: ${index + 1}. kérdés.`);
    }
  });

  questionTotal.textContent = String(questions.length);
  progress.setAttribute("aria-valuemax", String(questions.length));

  let currentMode = null;
  let currentIndex = 0;
  let answers = Array(questions.length).fill(null);
  let checked = Array(questions.length).fill(false);

  function renderQuestion() {
    const question = questions[currentIndex];
    questionCount.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${questions.length}`;
    progressLabel.textContent = question.topic;
    progress.setAttribute("aria-valuenow", String(currentIndex + 1));
    progressFill.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
    questionText.textContent = question.text;
    answerOptions.replaceChildren();
    feedback.hidden = true;
    feedback.className = "feedback";

    question.options.forEach((option, index) => {
      const label = document.createElement("label");
      label.className = "answer-option";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "answer";
      input.value = String(index);
      input.checked = answers[currentIndex] === index;
      input.disabled = checked[currentIndex];
      input.addEventListener("change", () => {
        answers[currentIndex] = index;
        actionButton.disabled = false;
      });

      const marker = document.createElement("span");
      marker.className = "option-marker";
      marker.setAttribute("aria-hidden", "true");
      const text = document.createElement("span");
      text.className = "option-text";
      text.textContent = option;
      label.append(input, marker, text);
      answerOptions.append(label);
    });

    if (checked[currentIndex]) {
      showSingleFeedback();
      actionButton.disabled = false;
      actionButton.textContent = currentIndex === questions.length - 1 ? "Eredmény megtekintése" : "Következő kérdés";
    } else {
      actionButton.disabled = answers[currentIndex] === null;
      actionButton.textContent = "Válasz ellenőrzése";
    }
  }

  function renderAllQuestions() {
    allQuestions.replaceChildren();
    questions.forEach((question, questionIndex) => {
      const fieldset = document.createElement("fieldset");
      fieldset.className = "all-question";
      const legend = document.createElement("legend");
      const number = document.createElement("span");
      number.className = "all-question-number";
      number.textContent = `${questionIndex + 1}. kérdés · ${question.topic}`;
      const prompt = document.createElement("span");
      prompt.textContent = question.text;
      legend.append(number, prompt);

      const options = document.createElement("div");
      options.className = "answer-options";
      question.options.forEach((option, optionIndex) => {
        const label = document.createElement("label");
        label.className = "answer-option";
        const input = document.createElement("input");
        input.type = "radio";
        input.name = `answer-${questionIndex}`;
        input.value = String(optionIndex);
        input.checked = answers[questionIndex] === optionIndex;
        input.addEventListener("change", () => {
          answers[questionIndex] = optionIndex;
          updateAllStatus();
        });

        const marker = document.createElement("span");
        marker.className = "option-marker";
        marker.setAttribute("aria-hidden", "true");
        const text = document.createElement("span");
        text.className = "option-text";
        text.textContent = option;
        label.append(input, marker, text);
        options.append(label);
      });

      fieldset.append(legend, options);
      allQuestions.append(fieldset);
    });
    updateAllStatus();
  }

  function updateAllStatus() {
    const answered = answers.filter((answer) => answer !== null).length;
    allStatus.textContent = `${answered} / ${questions.length} kérdés megválaszolva`;
    allSubmitButton.disabled = answered !== questions.length;
  }

  function showSingleFeedback() {
    const question = questions[currentIndex];
    const isCorrect = answers[currentIndex] === question.answer;
    feedback.hidden = false;
    feedback.className = `feedback ${isCorrect ? "feedback-correct" : "feedback-incorrect"}`;
    feedback.replaceChildren();

    const heading = document.createElement("strong");
    heading.textContent = isCorrect ? "Helyes válasz!" : "Most nem talált.";
    const detail = document.createElement("p");
    detail.textContent = `${isCorrect ? "" : `A helyes válasz: ${question.options[question.answer]}. `}${question.explanation}`;
    feedback.append(heading, detail);

    answerOptions.querySelectorAll(".answer-option").forEach((label, index) => {
      if (index === question.answer) label.classList.add("option-correct");
      if (index === answers[currentIndex] && !isCorrect) label.classList.add("option-incorrect");
    });
  }

  function showResults(selectedAnswers) {
    const score = selectedAnswers.reduce(
      (total, answer, index) => total + (answer === questions[index].answer ? 1 : 0),
      0
    );
    const ratio = score / questions.length;
    scoreOutput.textContent = String(score);
    scoreTotal.textContent = String(questions.length);
    resultMessage.textContent = score === questions.length
      ? "Hibátlan eredmény — remekül átlátod az alapfogalmakat!"
      : ratio >= 0.72
        ? "Nagyszerű eredmény! Már csak néhány fogalomra érdemes ránézned."
        : ratio >= 0.5
          ? "Jó alap! A válaszok áttekintésével tovább erősítheted a tudásod."
          : "Ez most egy hasznos ismétlés volt — nézd át a magyarázatokat, majd próbáld újra!";
    reviewList.replaceChildren();

    questions.forEach((question, index) => {
      const item = document.createElement("li");
      const isCorrect = selectedAnswers[index] === question.answer;
      item.className = isCorrect ? "review-correct" : "review-incorrect";
      const prompt = document.createElement("strong");
      prompt.textContent = question.text;
      const response = document.createElement("span");
      response.textContent = selectedAnswers[index] === null
        ? "Válaszod: nem válaszoltál"
        : `Válaszod: ${question.options[selectedAnswers[index]]}`;
      const correct = document.createElement("span");
      correct.textContent = `Helyes válasz: ${question.options[question.answer]}`;
      const explanation = document.createElement("span");
      explanation.textContent = question.explanation;
      item.append(prompt, response, correct, explanation);
      reviewList.append(item);
    });

    quizPanel.hidden = true;
    allQuizPanel.hidden = true;
    resultsPanel.hidden = false;
    document.getElementById("results-title").focus();
  }

  function startMode(mode) {
    currentMode = mode;
    currentIndex = 0;
    answers = Array(questions.length).fill(null);
    checked = Array(questions.length).fill(false);
    resultsPanel.hidden = true;
    quizPanel.hidden = mode !== "single";
    allQuizPanel.hidden = mode !== "all";
    singleModeButton.setAttribute("aria-pressed", String(mode === "single"));
    allModeButton.setAttribute("aria-pressed", String(mode === "all"));

    if (mode === "single") {
      renderQuestion();
    } else {
      renderAllQuestions();
      document.getElementById("all-mode-title").focus();
    }
  }

  questionForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (answers[currentIndex] === null) return;

    if (!checked[currentIndex]) {
      checked[currentIndex] = true;
      showSingleFeedback();
      actionButton.textContent = currentIndex === questions.length - 1 ? "Eredmény megtekintése" : "Következő kérdés";
      return;
    }

    if (currentIndex === questions.length - 1) {
      showResults(answers);
      return;
    }

    currentIndex += 1;
    renderQuestion();
    questionText.focus();
  });

  allQuestionForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (answers.some((answer) => answer === null)) {
      updateAllStatus();
      return;
    }
    showResults(answers);
  });

  singleModeButton.addEventListener("click", () => {
    if (currentMode !== "single") startMode("single");
  });
  allModeButton.addEventListener("click", () => {
    if (currentMode !== "all") startMode("all");
  });
  restartButton.addEventListener("click", () => startMode(currentMode));

  startMode("single");
})();

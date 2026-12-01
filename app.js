(() => {
  const questions = window.quizQuestions;
  const quizPanel = document.getElementById("quiz-panel");
  const resultsPanel = document.getElementById("results");
  const form = document.getElementById("question-form");
  const count = document.getElementById("question-count");
  const progress = document.getElementById("progress");
  const progressLabel = document.getElementById("progress-label");
  const progressFill = document.getElementById("progress-fill");
  const questionText = document.getElementById("question-text");
  const optionsContainer = document.getElementById("answer-options");
  const feedback = document.getElementById("feedback");
  const actionButton = document.getElementById("action-button");
  const scoreOutput = document.getElementById("score");
  const resultMessage = document.getElementById("result-message");
  const reviewList = document.getElementById("answer-review");
  const restartButton = document.getElementById("restart-button");

  if (!Array.isArray(questions) || questions.length !== 18) {
    throw new Error("A kvíznek pontosan 18 kérdést kell tartalmaznia.");
  }

  let currentIndex = 0;
  let answers = Array(questions.length).fill(null);
  let checked = Array(questions.length).fill(false);

  function renderQuestion() {
    const question = questions[currentIndex];
    count.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${questions.length}`;
    progressLabel.textContent = question.topic;
    progress.setAttribute("aria-valuenow", String(currentIndex + 1));
    progressFill.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
    questionText.textContent = question.text;
    optionsContainer.replaceChildren();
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
      optionsContainer.append(label);
    });

    if (checked[currentIndex]) {
      showFeedback();
      actionButton.disabled = false;
      actionButton.textContent = currentIndex === questions.length - 1 ? "Eredmény megtekintése" : "Következő kérdés";
    } else {
      actionButton.disabled = answers[currentIndex] === null;
      actionButton.textContent = "Válasz ellenőrzése";
    }
  }

  function showFeedback() {
    const question = questions[currentIndex];
    const correct = answers[currentIndex] === question.answer;
    feedback.hidden = false;
    feedback.className = `feedback ${correct ? "feedback-correct" : "feedback-incorrect"}`;
    feedback.replaceChildren();

    const heading = document.createElement("strong");
    heading.textContent = correct ? "Helyes válasz!" : "Most nem talált.";
    const detail = document.createElement("p");
    detail.textContent = `${correct ? "" : `A helyes válasz: ${question.options[question.answer]}. `}${question.explanation}`;
    feedback.append(heading, detail);

    optionsContainer.querySelectorAll(".answer-option").forEach((label, index) => {
      if (index === question.answer) label.classList.add("option-correct");
      if (index === answers[currentIndex] && !correct) label.classList.add("option-incorrect");
    });
  }

  function showResults() {
    const score = answers.reduce((total, answer, index) => total + (answer === questions[index].answer ? 1 : 0), 0);
    scoreOutput.textContent = String(score);
    resultMessage.textContent = score === questions.length
      ? "Hibátlan eredmény — remekül átlátod az alapfogalmakat!"
      : score >= 13
        ? "Nagyszerű eredmény! Már csak néhány fogalomra érdemes ránézned."
        : score >= 9
          ? "Jó alap! A válaszok áttekintésével tovább erősítheted a tudásod."
          : "Ez most egy hasznos ismétlés volt — nézd át a magyarázatokat, majd próbáld újra!";
    reviewList.replaceChildren();

    questions.forEach((question, index) => {
      const item = document.createElement("li");
      item.className = answers[index] === question.answer ? "review-correct" : "review-incorrect";
      const prompt = document.createElement("strong");
      prompt.textContent = question.text;
      const response = document.createElement("span");
      response.textContent = `Válaszod: ${question.options[answers[index]]}`;
      const correct = document.createElement("span");
      correct.textContent = `Helyes válasz: ${question.options[question.answer]}`;
      item.append(prompt, response, correct);
      reviewList.append(item);
    });

    quizPanel.hidden = true;
    resultsPanel.hidden = false;
    document.getElementById("results-title").focus();
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (answers[currentIndex] === null) return;

    if (!checked[currentIndex]) {
      checked[currentIndex] = true;
      showFeedback();
      actionButton.textContent = currentIndex === questions.length - 1 ? "Eredmény megtekintése" : "Következő kérdés";
      return;
    }

    if (currentIndex === questions.length - 1) {
      showResults();
      return;
    }

    currentIndex += 1;
    renderQuestion();
    questionText.focus();
  });

  restartButton.addEventListener("click", () => {
    currentIndex = 0;
    answers = Array(questions.length).fill(null);
    checked = Array(questions.length).fill(false);
    resultsPanel.hidden = true;
    quizPanel.hidden = false;
    renderQuestion();
    questionText.focus();
  });

  renderQuestion();
})();

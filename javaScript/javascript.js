
    const categoryNames = {
        fundamentos: "Fundamentos",
        logica: "Lógica",
        javascript_navegador: "JavaScript",
        javascript_modulos: "JavaScript",
        backend: "Backend",
        banco_de_dados: "Banco de dados",
        testes: "Testes",
        leitura_de_codigo: "Leitura de código",
        questoes_complementares: "Questões complementares",
        revisao: "Revisão"
    };
    const difficultyNames = {
        basico: "Básico",
        intermediario: "Intermediário",
        avancado: "Avançado"
    };
    const questionTitle = document.getElementById("question-title");
    const answerList = document.getElementById("answer-list");
    const confirmButton = document.getElementById("confirm-button");
    const hintButton = document.getElementById("hint-button");
    const hintPanel = document.getElementById("hint-panel");
    const feedback = document.getElementById("feedback");
    const modeSelect = document.getElementById("quiz-mode");
    const dataNotice = document.getElementById("data-notice");
    const quizCard = document.getElementById("quiz-card");
    const resultsCard = document.getElementById("results-card");
    const questionBrowser = document.getElementById("question-browser");
    const questionList = document.getElementById("question-list");
    const practiceCard = document.getElementById("practice-card");
    const practiceAnswer = document.getElementById("practice-answer");

    let questions = [];
    let allQuestions = [];
    let practiceExercises = [];
    let questionIndex = 0;
    let practiceIndex = 0;
    let selectedAnswer = null;
    let currentMode = modeSelect.value;
    let answers = [];
    let previousView = "quiz";
    let browserAnswersVisible = true;
    const practiceDrafts = new Map();

    function appendInlineCode(element, text) {
        const parts = String(text).split(/(`[^`]+`)/g);
        parts.forEach((part) => {
            if (part.startsWith("`") && part.endsWith("`")) {
                const code = document.createElement("code");
                code.textContent = part.slice(1, -1);
                element.append(code);
            } else {
                element.append(document.createTextNode(part));
            }
        });
    }

    function updateProgress() {
        const total = questions.length;
        const current = total ? questionIndex + 1 : 0;
        const percent = total ? Math.round((current / total) * 100) : 0;
        document.getElementById("progress-count").textContent = `${current} / ${total}`;
        document.getElementById("progress-fill").style.width = `${percent}%`;
        document.getElementById("progress-track").setAttribute("aria-valuenow", String(percent));
    }

    function setConfirmButton(label, iconText) {
        const icon = document.createElement("span");
        icon.className = "button-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = iconText;

        const text = document.createElement("span");
        text.textContent = label;
        confirmButton.replaceChildren(icon, text);
    }

    function createOption(option) {
        const label = document.createElement("label");
        label.className = "answer-option";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "answer";
        input.value = option.id;
        input.addEventListener("change", () => {
            selectedAnswer = option.id;
            confirmButton.disabled = false;
        });

        const content = document.createElement("span");
        content.className = "answer-content";

        const radio = document.createElement("span");
        radio.className = "answer-radio";
        radio.setAttribute("aria-hidden", "true");

        const letter = document.createElement("span");
        letter.className = "answer-letter";
        letter.textContent = `${option.id}.`;

        const text = document.createElement("span");
        text.className = "answer-text";
        appendInlineCode(text, option.texto);

        content.append(radio, letter, text);
        label.append(input, content);
        return label;
    }

    function renderQuestion() {
        const question = questions[questionIndex];
        if (!question) {
            return;
        }

        selectedAnswer = null;
        confirmButton.disabled = true;
        confirmButton.dataset.phase = "answer";
        setConfirmButton("Confirmar resposta", "✓");
        hintPanel.hidden = true;
        feedback.hidden = true;
        feedback.className = "feedback";
        hintButton.hidden = currentMode !== "study";
        document.getElementById("category-label").textContent =
            categoryNames[question.area] || question.area;
        document.getElementById("difficulty-label").textContent =
            difficultyNames[question.dificuldade] || question.dificuldade;
        questionTitle.replaceChildren();
        appendInlineCode(questionTitle, question.enunciado);

        answerList.replaceChildren();
        question.alternativas.forEach((option) => answerList.append(createOption(option)));
        updateProgress();
    }

    function showHint() {
        const question = questions[questionIndex];
        hintPanel.textContent =
            `Dica: releia o conceito “${question.habilidade_avaliada}” no material e relacione-o com o que cada alternativa afirma.`;
        hintPanel.hidden = false;
    }

    function showFeedback(question, answer) {
        const isCorrect = answer === question.resposta_correta;
        feedback.className = `feedback ${isCorrect ? "is-correct" : "is-incorrect"}`;
        feedback.replaceChildren();

        const heading = document.createElement("strong");
        heading.textContent = isCorrect ? "Resposta correta." : "Resposta incorreta.";
        const explanation = document.createElement("p");
        explanation.textContent =
            `Alternativa correta: ${question.resposta_correta}. ${question.explicacao}`;
        feedback.append(heading, explanation);
        feedback.hidden = false;
    }

    function goToNextQuestion() {
        questionIndex += 1;
        if (questionIndex >= questions.length) {
            showResults();
            return;
        }
        renderQuestion();
        questionTitle.focus();
    }

    function makeElement(tag, className, text) {
        const element = document.createElement(tag);
        if (className) {
            element.className = className;
        }
        if (text !== undefined) {
            element.textContent = text;
        }
        return element;
    }

    function renderQuestionBrowser() {
        questionList.replaceChildren();
        document.getElementById("question-browser-count").textContent =
            `${allQuestions.length} perguntas disponíveis para consulta · ${questions.length} questões objetivas no quiz`;

        allQuestions.forEach((question) => {
            const details = document.createElement("details");
            details.className = "question-entry";
            details.open = true;

            const summary = document.createElement("summary");
            summary.append(
                makeElement("span", "question-entry-id", question.id),
                makeElement("span", "question-entry-title", question.enunciado)
            );
            details.append(summary);

            const content = makeElement("div", "question-entry-content");
            const detailLevel = question.tipo === "resposta_aberta"
                ? "Resposta aberta"
                : difficultyNames[question.dificuldade] || question.dificuldade;
            content.append(
                makeElement(
                    "p",
                    "question-entry-meta",
                    `${categoryNames[question.area] || question.area} · ${detailLevel}`
                )
            );

            if (question.codigo) {
                const code = makeElement("pre", "question-entry-code");
                code.textContent = question.codigo;
                content.append(code);
            }

            if (Array.isArray(question.alternativas)) {
                const options = makeElement("ul", "question-entry-options");
                question.alternativas.forEach((option) => {
                    const isCorrect = option.id === question.resposta_correta;
                    const item = makeElement("li", "", `${option.id}. ${option.texto}`);
                    item.dataset.isCorrect = String(isCorrect);
                    if (option.id === question.resposta_correta) {
                        const correctLabel = makeElement(
                            "strong",
                            "question-correct-label",
                            " — Resposta correta"
                        );
                        item.append(correctLabel);
                    }
                    options.append(item);
                });
                content.append(options);
            }

            const expectedAnswer = question.resposta_correta || question.resposta_esperada;
            if (expectedAnswer) {
                content.append(
                    makeElement(
                        "p",
                        "question-entry-answer question-answer",
                        `${question.alternativas ? "Resposta correta" : "Resposta sugerida"}: ${expectedAnswer}`
                    )
                );
            }
            if (question.explicacao) {
                content.append(
                    makeElement("p", "question-entry-explanation question-answer", question.explicacao)
                );
            }

            details.append(content);
            questionList.append(details);
        });
        updateBrowserAnswerVisibility();
    }

    function updateBrowserAnswerVisibility() {
        questionList.querySelectorAll(".question-answer").forEach((answer) => {
            answer.hidden = !browserAnswersVisible;
        });
        questionList.querySelectorAll(".question-entry-options li").forEach((option) => {
            option.classList.toggle("is-correct", browserAnswersVisible && option.dataset.isCorrect === "true");
        });
        questionList.querySelectorAll(".question-correct-label").forEach((label) => {
            label.hidden = !browserAnswersVisible;
        });
        document.getElementById("toggle-browser-answers-button").textContent =
            browserAnswersVisible ? "Ocultar respostas" : "Mostrar respostas";
    }

    function openQuestionBrowser() {
        previousView = resultsCard.hidden ? "quiz" : "results";
        quizCard.hidden = true;
        resultsCard.hidden = true;
        questionBrowser.hidden = false;
        renderQuestionBrowser();
        document.getElementById("question-browser-title").focus();
    }

    function closeQuestionBrowser() {
        questionBrowser.hidden = true;
        const returnToResults = previousView === "results";
        quizCard.hidden = returnToResults;
        resultsCard.hidden = !returnToResults;
        document.getElementById(returnToResults ? "results-title" : "question-title").focus();
    }

    function renderPracticeExercise() {
        const exercise = practiceExercises[practiceIndex];
        if (!exercise) {
            return;
        }

        const current = practiceIndex + 1;
        const percentage = Math.round((current / practiceExercises.length) * 100);
        document.getElementById("progress-count").textContent =
            `${current} / ${practiceExercises.length}`;
        document.getElementById("progress-fill").style.width = `${percentage}%`;
        document.getElementById("progress-track").setAttribute("aria-valuenow", String(percentage));
        document.getElementById("practice-count").textContent =
            `${current} / ${practiceExercises.length}`;
        document.getElementById("practice-area").textContent =
            categoryNames[exercise.area] || exercise.area;
        document.getElementById("practice-kind").textContent =
            exercise.tipo === "corrigir" ? "Corrigir código" : "Completar código";
        document.getElementById("practice-prompt").textContent = exercise.enunciado;
        document.getElementById("practice-code").textContent = exercise.codigo;
        document.getElementById("practice-solution-code").textContent = exercise.solucao;
        document.getElementById("practice-explanation").textContent = exercise.explicacao;
        practiceAnswer.value = practiceDrafts.get(exercise.id) || "";
        document.getElementById("practice-solution").hidden = true;
        document.getElementById("show-practice-solution-button").textContent = "Ver solução";
        document.getElementById("previous-practice-button").disabled = practiceIndex === 0;
        document.getElementById("next-practice-button").disabled =
            practiceIndex === practiceExercises.length - 1;
    }

    function openPractice() {
        previousView = resultsCard.hidden ? "quiz" : "results";
        quizCard.hidden = true;
        resultsCard.hidden = true;
        questionBrowser.hidden = true;
        practiceCard.hidden = false;
        renderPracticeExercise();
        document.getElementById("practice-title").focus();
    }

    function closePractice() {
        practiceCard.hidden = true;
        const returnToResults = previousView === "results";
        quizCard.hidden = returnToResults;
        resultsCard.hidden = !returnToResults;
        if (returnToResults) {
            document.getElementById("progress-count").textContent =
                `${questions.length} / ${questions.length}`;
            document.getElementById("progress-fill").style.width = "100%";
            document.getElementById("progress-track").setAttribute("aria-valuenow", "100");
        } else {
            updateProgress();
        }
        document.getElementById(returnToResults ? "results-title" : "question-title").focus();
    }

    function saveResult(summary) {
        try {
            const raw = localStorage.getItem("project-wheat-results") || "[]";
            const history = JSON.parse(raw);
            if (!Array.isArray(history)) {
                throw new Error("O histórico salvo não está em formato de lista.");
            }
            history.push(summary);
            localStorage.setItem("project-wheat-results", JSON.stringify(history.slice(-20)));
        } catch (error) {
            console.error("Não foi possível salvar o resultado localmente:", error);
            dataNotice.textContent =
                "O resultado foi calculado, mas não foi possível salvá-lo neste navegador.";
            dataNotice.hidden = false;
        }
    }

    function showResults() {
        quizCard.hidden = true;
        resultsCard.hidden = false;
        document.getElementById("progress-count").textContent = `${questions.length} / ${questions.length}`;
        document.getElementById("progress-fill").style.width = "100%";
        document.getElementById("progress-track").setAttribute("aria-valuenow", "100");

        const correctCount = answers.filter((answer) =>
            answer.selected === answer.question.resposta_correta
        ).length;
        const total = answers.length;
        const percentage = total ? Math.round((correctCount / total) * 100) : 0;
        document.getElementById("results-intro").textContent =
            currentMode === "study"
                ? "Fim da sessão de estudo. Revise as explicações e retome os assuntos que quiser praticar."
                : "Confira seu resultado e revise as explicações depois de concluir todas as questões.";
        document.getElementById("score-value").textContent = `${percentage}%`;
        document.getElementById("score-detail").textContent =
            `${correctCount} acertos de ${total} questões`;

        const categoryResults = document.getElementById("category-results");
        categoryResults.replaceChildren();
        const areas = new Map();
        answers.forEach(({ question, selected }) => {
            const category = categoryNames[question.area] || question.area;
            const area = areas.get(category) || { total: 0, correct: 0 };
            area.total += 1;
            if (selected === question.resposta_correta) {
                area.correct += 1;
            }
            areas.set(category, area);
        });
        areas.forEach((area, category) => {
            const item = makeElement("div", "category-result");
            item.append(
                makeElement("strong", "", category),
                makeElement("span", "", `${area.correct}/${area.total} acertos`)
            );
            categoryResults.append(item);
        });

        const review = document.getElementById("answer-review");
        review.replaceChildren();
        answers.forEach(({ question, selected }) => {
            const correct = selected === question.resposta_correta;
            const details = document.createElement("details");
            const summary = makeElement(
                "summary",
                "",
                `${correct ? "Correta" : "Revisar"} · ${question.habilidade_avaliada}`
            );
            const answer = makeElement(
                "p",
                "",
                `Sua resposta: ${selected}. Resposta correta: ${question.resposta_correta}.`
            );
            const explanation = makeElement("p", "", question.explicacao);
            details.append(summary, answer, explanation);
            review.append(details);
        });

        saveResult({
            date: new Date().toISOString(),
            mode: currentMode,
            total,
            correct: correctCount,
            answers: answers.map(({ question, selected }) => ({
                questionId: question.id,
                area: question.area,
                selected,
                correct: question.resposta_correta
            }))
        });
        document.getElementById("results-title").focus();
    }

    function submitAnswer() {
        if (confirmButton.dataset.phase === "next") {
            goToNextQuestion();
            return;
        }
        if (selectedAnswer === null) {
            return;
        }

        const question = questions[questionIndex];
        answers.push({ question, selected: selectedAnswer });

        if (currentMode === "study") {
            answerList.querySelectorAll("input").forEach((input) => {
                input.disabled = true;
                input.closest(".answer-option").classList.add("is-disabled");
            });
            showFeedback(question, selectedAnswer);
            confirmButton.dataset.phase = "next";
            setConfirmButton(
                questionIndex === questions.length - 1 ? "Ver resultado" : "Próxima pergunta",
                "→"
            );
        } else if (questionIndex === questions.length - 1) {
            showResults();
        } else {
            questionIndex += 1;
            renderQuestion();
            questionTitle.focus();
        }
    }

    function resetQuiz() {
        questionIndex = 0;
        selectedAnswer = null;
        answers = [];
        currentMode = modeSelect.value;
        dataNotice.hidden = true;
        quizCard.hidden = false;
        resultsCard.hidden = true;
        renderQuestion();
    }

    function parseComplementaryQuestions(markdown) {
        const questionsFromMarkdown = markdown.split(/^### /m).flatMap((block) => {
            const [heading, ...bodyLines] = block.split(/\r?\n/);
            const match = heading.match(/^(C\d{3}) — (.+)$/);
            if (!match) {
                return [];
            }

            const answer = bodyLines.join("\n").match(/^\*\*Resposta:\*\*\s*(.+)$/m);
            if (!answer) {
                throw new Error(`A questão ${match[1]} não tem resposta no material complementar.`);
            }

            return [{
                id: match[1],
                area: "questoes_complementares",
                dificuldade: "",
                tipo: "resposta_aberta",
                enunciado: match[2],
                resposta_esperada: answer[1],
                explicacao: "",
                habilidade_avaliada: match[2]
            }];
        });

        if (questionsFromMarkdown.length === 0) {
            throw new Error("Não foram encontradas questões complementares no material.");
        }
        return questionsFromMarkdown;
    }

    function parseReviewQuestions(markdown) {
        const lines = markdown.split(/\r?\n/);
        const reviewStart = lines.findIndex((line) => line.trim() === "## 8. Revisão rápida");
        const answersStart = lines.findIndex(
            (line, index) => index > reviewStart && line.trim() === "### Respostas sugeridas"
        );
        if (reviewStart < 0 || answersStart < 0) {
            throw new Error("Não foi possível localizar as perguntas e respostas de revisão no guia.");
        }

        const extractItems = (section) => section.flatMap((line) => {
            const match = line.match(/^\d+\.\s+(.+)$/);
            return match ? [match[1]] : [];
        });
        const prompts = extractItems(lines.slice(reviewStart + 1, answersStart));
        const answers = extractItems(lines.slice(answersStart + 1));
        if (prompts.length === 0 || prompts.length !== answers.length) {
            throw new Error("A quantidade de respostas sugeridas não corresponde às perguntas de revisão.");
        }

        return prompts.map((prompt, index) => ({
            id: `R${index + 1}`,
            area: "revisao",
            dificuldade: "",
            tipo: "resposta_aberta",
            enunciado: prompt,
            resposta_esperada: answers[index],
            explicacao: "",
            habilidade_avaliada: prompt
        }));
    }

    async function loadQuestions() {
        try {
            const [bankResponse, complementaryResponse, guideResponse, practiceResponse] = await Promise.all([
                fetch("./material-de-estudos/BANCO_DE_QUESTOES.json"),
                fetch("./material-de-estudos/QUESTOES_COMPLEMENTARES_COM_GABARITO.md"),
                fetch("./material-de-estudos/GUIA_DE_COMANDOS_E_FUNCOES.md"),
                fetch("./material-de-estudos/EXERCICIOS_PRATICOS.json")
            ]);
            if (!bankResponse.ok || !complementaryResponse.ok || !guideResponse.ok || !practiceResponse.ok) {
                throw new Error("Falha ao carregar um ou mais arquivos de estudo.");
            }
            const [bank, complementaryMarkdown, guideMarkdown, practiceBank] = await Promise.all([
                bankResponse.json(),
                complementaryResponse.text(),
                guideResponse.text(),
                practiceResponse.json()
            ]);
            const complementaryQuestions = parseComplementaryQuestions(complementaryMarkdown);
            const reviewQuestions = parseReviewQuestions(guideMarkdown);
            if (!Array.isArray(practiceBank.exercicios) || practiceBank.exercicios.length === 0) {
                throw new Error("O banco não contém exercícios práticos.");
            }
            practiceExercises = practiceBank.exercicios;
            allQuestions = [...bank.questoes, ...complementaryQuestions, ...reviewQuestions];
            questions = bank.questoes.filter((question) =>
                question.tipo === "multipla_escolha" &&
                Array.isArray(question.alternativas) &&
                question.alternativas.length === 4
            );
            if (questions.length === 0) {
                throw new Error("O banco não contém questões de múltipla escolha compatíveis.");
            }
            dataNotice.hidden = true;
        } catch (error) {
            console.error("Não foi possível carregar o banco de questões:", error);
            questionTitle.textContent = "Não foi possível carregar as questões.";
            answerList.replaceChildren();
            confirmButton.disabled = true;
            hintButton.hidden = true;
            dataNotice.textContent =
                "Abra esta página por um servidor local (por exemplo, Live Server no VS Code) para que ela possa carregar o arquivo JSON de questões.";
            dataNotice.hidden = false;
            return;
        }

        renderQuestion();
    }

    confirmButton.addEventListener("click", submitAnswer);
    hintButton.addEventListener("click", showHint);
    document.getElementById("browse-questions-button").addEventListener("click", openQuestionBrowser);
    document.getElementById("browse-results-button").addEventListener("click", openQuestionBrowser);
    document.getElementById("back-to-quiz-button").addEventListener("click", closeQuestionBrowser);
    document.getElementById("toggle-browser-answers-button").addEventListener("click", () => {
        browserAnswersVisible = !browserAnswersVisible;
        updateBrowserAnswerVisibility();
    });
    document.getElementById("practice-questions-button").addEventListener("click", openPractice);
    document.getElementById("practice-results-button").addEventListener("click", openPractice);
    document.getElementById("back-from-practice-button").addEventListener("click", closePractice);
    document.getElementById("previous-practice-button").addEventListener("click", () => {
        if (practiceIndex > 0) {
            practiceIndex -= 1;
            renderPracticeExercise();
        }
    });
    document.getElementById("next-practice-button").addEventListener("click", () => {
        if (practiceIndex < practiceExercises.length - 1) {
            practiceIndex += 1;
            renderPracticeExercise();
        }
    });
    document.getElementById("show-practice-solution-button").addEventListener("click", () => {
        const solution = document.getElementById("practice-solution");
        solution.hidden = !solution.hidden;
        document.getElementById("show-practice-solution-button").textContent =
            solution.hidden ? "Ver solução" : "Ocultar solução";
    });
    practiceAnswer.addEventListener("input", () => {
        const exercise = practiceExercises[practiceIndex];
        if (exercise) {
            practiceDrafts.set(exercise.id, practiceAnswer.value);
        }
    });
    modeSelect.addEventListener("change", () => {
        currentMode = modeSelect.value;
        questionIndex = 0;
        answers = [];
        renderQuestion();
    });
    document.getElementById("restart-button").addEventListener("click", resetQuiz);

    loadQuestions();

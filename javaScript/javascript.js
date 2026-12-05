
    const nomesCategorias = {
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
    const nomesDificuldade = {
        basico: "Básico",
        intermediario: "Intermediário",
        avancado: "Avançado"
    };
    const tituloQuestao = document.getElementById("question-title");
    const listaAlternativas = document.getElementById("answer-list");
    const botaoConfirmar = document.getElementById("confirm-button");
    const botaoDica = document.getElementById("hint-button");
    const painelDica = document.getElementById("hint-panel");
    const feedback = document.getElementById("feedback");
    const seletorModo = document.getElementById("quiz-mode");
    const seletorDificuldade = document.getElementById("quiz-difficulty");
    const avisoDados = document.getElementById("data-notice");
    const cartaoQuiz = document.getElementById("quiz-card");
    const cartaoResultados = document.getElementById("results-card");
    const consultaQuestoes = document.getElementById("question-browser");
    const listaQuestoes = document.getElementById("question-list");
    const cartaoPratica = document.getElementById("practice-card");
    const respostaPratica = document.getElementById("practice-answer");

    let questoes = [];
    let todasQuestoes = [];
    let exerciciosPraticos = [];
    let indiceQuestao = 0;
    let indiceExercicio = 0;
    let respostaSelecionada = null;
    let modoAtual = seletorModo.value;
    let answers = [];
    let telaAnterior = "quiz";
    let respostasConsultaVisiveis = true;
    const rascunhosPratica = new Map();
    let questoesObjetivas = [];

    // Separa trechos entre crases e os cria como texto, sem interpretar o conteúdo como HTML.
    function adicionarCodigoEmLinha(element, text) {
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

    function atualizarProgresso() {
        const total = questoes.length;
        const current = total ? indiceQuestao + 1 : 0;
        const percent = total ? Math.round((current / total) * 100) : 0;
        document.getElementById("progress-count").textContent = `${current} / ${total}`;
        document.getElementById("progress-fill").style.width = `${percent}%`;
        document.getElementById("progress-track").setAttribute("aria-valuenow", String(percent));
    }

    function configurarBotaoConfirmar(label, iconText) {
        const icon = document.createElement("span");
        icon.className = "button-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = iconText;

        const text = document.createElement("span");
        text.textContent = label;
        botaoConfirmar.replaceChildren(icon, text);
    }

    function criarAlternativa(option) {
        const label = document.createElement("label");
        label.className = "answer-option";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "answer";
        input.value = option.id;
        input.addEventListener("change", () => {
            respostaSelecionada = option.id;
            botaoConfirmar.disabled = false;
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
        adicionarCodigoEmLinha(text, option.texto);

        content.append(radio, letter, text);
        label.append(input, content);
        return label;
    }

    function exibirQuestao() {
        const question = questoes[indiceQuestao];
        if (!question) {
            return;
        }

        respostaSelecionada = null;
        botaoConfirmar.disabled = true;
        botaoConfirmar.dataset.phase = "answer";
        configurarBotaoConfirmar("Confirmar resposta", "✓");
        painelDica.hidden = true;
        feedback.hidden = true;
        feedback.className = "feedback";
        botaoDica.hidden = modoAtual !== "study";
        document.getElementById("category-label").textContent =
            nomesCategorias[question.area] || question.area;
        document.getElementById("difficulty-label").textContent =
            nomesDificuldade[question.dificuldade] || question.dificuldade;
        tituloQuestao.replaceChildren();
        adicionarCodigoEmLinha(tituloQuestao, question.enunciado);

        listaAlternativas.replaceChildren();
        question.alternativas.forEach((option) => listaAlternativas.append(criarAlternativa(option)));
        atualizarProgresso();
    }

    function exibirDica() {
        const question = questoes[indiceQuestao];
        painelDica.textContent =
            `Dica: releia o conceito “${question.habilidade_avaliada}” no material e relacione-o com o que cada alternativa afirma.`;
        painelDica.hidden = false;
    }

    function exibirRetorno(question, answer) {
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

    function irParaProximaQuestao() {
        indiceQuestao += 1;
        if (indiceQuestao >= questoes.length) {
            exibirResultados();
            return;
        }
        exibirQuestao();
        tituloQuestao.focus();
    }

    function criarElemento(tag, className, text) {
        const element = document.createElement(tag);
        if (className) {
            element.className = className;
        }
        if (text !== undefined) {
            element.textContent = text;
        }
        return element;
    }

    function exibirConsultaQuestoes() {
        listaQuestoes.replaceChildren();
        document.getElementById("question-browser-count").textContent =
            `${todasQuestoes.length} perguntas disponíveis para consulta · ${questoes.length} questões objetivas no quiz`;

        todasQuestoes.forEach((question) => {
            const details = document.createElement("details");
            details.className = "question-entry";
            details.open = true;

            const summary = document.createElement("summary");
            summary.append(
                criarElemento("span", "question-entry-id", question.id),
                criarElemento("span", "question-entry-title", question.enunciado)
            );
            details.append(summary);

            const content = criarElemento("div", "question-entry-content");
            const detailLevel = question.tipo === "resposta_aberta"
                ? "Resposta aberta"
                : nomesDificuldade[question.dificuldade] || question.dificuldade;
            content.append(
                criarElemento(
                    "p",
                    "question-entry-meta",
                    `${nomesCategorias[question.area] || question.area} · ${detailLevel}`
                )
            );

            if (question.codigo) {
                const code = criarElemento("pre", "question-entry-code");
                code.textContent = question.codigo;
                content.append(code);
            }

            if (Array.isArray(question.alternativas)) {
                const options = criarElemento("ul", "question-entry-options");
                question.alternativas.forEach((option) => {
                    const isCorrect = option.id === question.resposta_correta;
                    const item = criarElemento("li", "", `${option.id}. ${option.texto}`);
                    item.dataset.isCorrect = String(isCorrect);
                    if (option.id === question.resposta_correta) {
                        const correctLabel = criarElemento(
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
                    criarElemento(
                        "p",
                        "question-entry-answer question-answer",
                        `${question.alternativas ? "Resposta correta" : "Resposta sugerida"}: ${expectedAnswer}`
                    )
                );
            }
            if (question.explicacao) {
                content.append(
                    criarElemento("p", "question-entry-explanation question-answer", question.explicacao)
                );
            }

            details.append(content);
            listaQuestoes.append(details);
        });
        atualizarVisibilidadeRespostas();
    }

    function atualizarVisibilidadeRespostas() {
        listaQuestoes.querySelectorAll(".question-answer").forEach((answer) => {
            answer.hidden = !respostasConsultaVisiveis;
        });
        listaQuestoes.querySelectorAll(".question-entry-options li").forEach((option) => {
            option.classList.toggle("is-correct", respostasConsultaVisiveis && option.dataset.isCorrect === "true");
        });
        listaQuestoes.querySelectorAll(".question-correct-label").forEach((label) => {
            label.hidden = !respostasConsultaVisiveis;
        });
        document.getElementById("toggle-browser-answers-button").textContent =
            respostasConsultaVisiveis ? "Ocultar respostas" : "Mostrar respostas";
    }

    function abrirConsultaQuestoes() {
        telaAnterior = cartaoResultados.hidden ? "quiz" : "results";
        cartaoQuiz.hidden = true;
        cartaoResultados.hidden = true;
        consultaQuestoes.hidden = false;
        exibirConsultaQuestoes();
        document.getElementById("question-browser-title").focus();
    }

    function fecharConsultaQuestoes() {
        consultaQuestoes.hidden = true;
        const returnToResults = telaAnterior === "results";
        cartaoQuiz.hidden = returnToResults;
        cartaoResultados.hidden = !returnToResults;
        document.getElementById(returnToResults ? "results-title" : "question-title").focus();
    }

    function exibirExercicioPratico() {
        const exercise = exerciciosPraticos[indiceExercicio];
        if (!exercise) {
            return;
        }

        const current = indiceExercicio + 1;
        const percentage = Math.round((current / exerciciosPraticos.length) * 100);
        document.getElementById("progress-count").textContent =
            `${current} / ${exerciciosPraticos.length}`;
        document.getElementById("progress-fill").style.width = `${percentage}%`;
        document.getElementById("progress-track").setAttribute("aria-valuenow", String(percentage));
        document.getElementById("practice-count").textContent =
            `${current} / ${exerciciosPraticos.length}`;
        document.getElementById("practice-area").textContent =
            nomesCategorias[exercise.area] || exercise.area;
        document.getElementById("practice-kind").textContent =
            exercise.tipo === "corrigir" ? "Corrigir código" : "Completar código";
        document.getElementById("practice-prompt").textContent = exercise.enunciado;
        document.getElementById("practice-code").textContent = exercise.codigo;
        document.getElementById("practice-solution-code").textContent = exercise.solucao;
        document.getElementById("practice-explanation").textContent = exercise.explicacao;
        respostaPratica.value = rascunhosPratica.get(exercise.id) || "";
        document.getElementById("practice-solution").hidden = true;
        document.getElementById("show-practice-solution-button").textContent = "Ver solução";
        document.getElementById("previous-practice-button").disabled = indiceExercicio === 0;
        document.getElementById("next-practice-button").disabled =
            indiceExercicio === exerciciosPraticos.length - 1;
    }

    function abrirPratica() {
        telaAnterior = cartaoResultados.hidden ? "quiz" : "results";
        cartaoQuiz.hidden = true;
        cartaoResultados.hidden = true;
        consultaQuestoes.hidden = true;
        cartaoPratica.hidden = false;
        exibirExercicioPratico();
        document.getElementById("practice-title").focus();
    }

    function fecharPratica() {
        cartaoPratica.hidden = true;
        const returnToResults = telaAnterior === "results";
        cartaoQuiz.hidden = returnToResults;
        cartaoResultados.hidden = !returnToResults;
        if (returnToResults) {
            document.getElementById("progress-count").textContent =
                `${questoes.length} / ${questoes.length}`;
            document.getElementById("progress-fill").style.width = "100%";
            document.getElementById("progress-track").setAttribute("aria-valuenow", "100");
        } else {
            atualizarProgresso();
        }
        document.getElementById(returnToResults ? "results-title" : "question-title").focus();
    }

    // Mantém apenas os 20 resultados mais recentes no armazenamento local do navegador.
    // A chave atual é preservada para manter compatibilidade com dados já gravados.
    function salvarResultado(summary) {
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
            avisoDados.textContent =
                "O resultado foi calculado, mas não foi possível salvá-lo neste navegador.";
            avisoDados.hidden = false;
        }
    }

    function exibirResultados() {
        cartaoQuiz.hidden = true;
        cartaoResultados.hidden = false;
        const botaoAvancarNivel = document.getElementById("next-level-button");
        const nivelAtual = seletorDificuldade.value;
        const proximosNiveis = {
            basico: "intermediario",
            intermediario: "avancado"
        };
        if (proximosNiveis[nivelAtual]) {
            botaoAvancarNivel.hidden = false;
            botaoAvancarNivel.textContent =
                nivelAtual === "basico"
                    ? "Avançar para Intermediário"
                    : "Avançar para Avançado";
        } else {
            botaoAvancarNivel.hidden = true;
        }
        document.getElementById("progress-count").textContent = `${questoes.length} / ${questoes.length}`;
        document.getElementById("progress-fill").style.width = "100%";
        document.getElementById("progress-track").setAttribute("aria-valuenow", "100");

        const correctCount = answers.filter((answer) =>
            answer.selected === answer.question.resposta_correta
        ).length;
        const total = answers.length;
        const percentage = total ? Math.round((correctCount / total) * 100) : 0;
        document.getElementById("results-intro").textContent =
            modoAtual === "study"
                ? "Fim da sessão de estudo. Revise as explicações e retome os assuntos que quiser praticar."
                : "Confira seu resultado e revise as explicações depois de concluir todas as questões.";
        document.getElementById("score-value").textContent = `${percentage}%`;
        document.getElementById("score-detail").textContent =
            `${correctCount} acertos de ${total} questões`;

        const categoryResults = document.getElementById("category-results");
        categoryResults.replaceChildren();
        const areas = new Map();
        answers.forEach(({ question, selected }) => {
            const category = nomesCategorias[question.area] || question.area;
            const area = areas.get(category) || { total: 0, correct: 0 };
            area.total += 1;
            if (selected === question.resposta_correta) {
                area.correct += 1;
            }
            areas.set(category, area);
        });
        areas.forEach((area, category) => {
            const item = criarElemento("div", "category-result");
            item.append(
                criarElemento("strong", "", category),
                criarElemento("span", "", `${area.correct}/${area.total} acertos`)
            );
            categoryResults.append(item);
        });

        const review = document.getElementById("answer-review");
        review.replaceChildren();
        answers.forEach(({ question, selected }) => {
            const correct = selected === question.resposta_correta;
            const details = document.createElement("details");
            const summary = criarElemento(
                "summary",
                "",
                `${correct ? "Correta" : "Revisar"} · ${question.habilidade_avaliada}`
            );
            const answer = criarElemento(
                "p",
                "",
                `Sua resposta: ${selected}. Resposta correta: ${question.resposta_correta}.`
            );
            const explanation = criarElemento("p", "", question.explicacao);
            details.append(summary, answer, explanation);
            review.append(details);
        });

        salvarResultado({
            date: new Date().toISOString(),
            mode: modoAtual,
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

    // O modo de estudo mostra o feedback imediatamente; a avaliação só corrige ao terminar.
    function enviarResposta() {
        if (botaoConfirmar.dataset.phase === "next") {
            irParaProximaQuestao();
            return;
        }
        if (respostaSelecionada === null) {
            return;
        }

        const question = questoes[indiceQuestao];
        answers.push({ question, selected: respostaSelecionada });

        if (modoAtual === "study") {
            listaAlternativas.querySelectorAll("input").forEach((input) => {
                input.disabled = true;
                input.closest(".answer-option").classList.add("is-disabled");
            });
            exibirRetorno(question, respostaSelecionada);
            botaoConfirmar.dataset.phase = "next";
            configurarBotaoConfirmar(
                indiceQuestao === questoes.length - 1 ? "Ver resultado" : "Próxima pergunta",
                "→"
            );
        } else if (indiceQuestao === questoes.length - 1) {
            exibirResultados();
        } else {
            indiceQuestao += 1;
            exibirQuestao();
            tituloQuestao.focus();
        }
    }

    function reiniciarQuiz() {
        indiceQuestao = 0;
        respostaSelecionada = null;
        answers = [];
        modoAtual = seletorModo.value;
        avisoDados.hidden = true;
        cartaoQuiz.hidden = false;
        cartaoResultados.hidden = true;
        atualizarQuestoesPorDificuldade();
    }

    function interpretarQuestoesComplementares(markdown) {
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

    function interpretarQuestoesRevisao(markdown) {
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

    // Reúne os materiais locais e seleciona questões objetivas com quatro alternativas para o quiz.
    function atualizarQuestoesPorDificuldade() {
        const nivel = seletorDificuldade.value;
        questoes = nivel === "todas"
            ? [...questoesObjetivas]
            : questoesObjetivas.filter((question) => question.dificuldade === nivel);
        indiceQuestao = 0;
        respostaSelecionada = null;
        answers = [];
        if (questoes.length === 0) {
            tituloQuestao.textContent = "Não há perguntas neste nível.";
            listaAlternativas.replaceChildren();
            botaoConfirmar.disabled = true;
            botaoDica.hidden = true;
            document.getElementById("progress-count").textContent = "0 / 0";
            document.getElementById("progress-fill").style.width = "0";
            return;
        }
        exibirQuestao();
    }

    async function carregarQuestoes() {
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
            const complementaryQuestions = interpretarQuestoesComplementares(complementaryMarkdown);
            const reviewQuestions = interpretarQuestoesRevisao(guideMarkdown);
            if (!Array.isArray(practiceBank.exercicios) || practiceBank.exercicios.length === 0) {
                throw new Error("O banco não contém exercícios práticos.");
            }
            exerciciosPraticos = practiceBank.exercicios;
            todasQuestoes = [...bank.questoes, ...complementaryQuestions, ...reviewQuestions];
            questoesObjetivas = bank.questoes.filter((question) =>
                question.tipo === "multipla_escolha" &&
                Array.isArray(question.alternativas) &&
                question.alternativas.length === 4
            );
            if (questoesObjetivas.length === 0) {
                throw new Error("O banco não contém questões de múltipla escolha compatíveis.");
            }
            atualizarQuestoesPorDificuldade();
            avisoDados.hidden = true;
        } catch (error) {
            console.error("Não foi possível carregar o banco de questões:", error);
            tituloQuestao.textContent = "Não foi possível carregar as questões.";
            listaAlternativas.replaceChildren();
            botaoConfirmar.disabled = true;
            botaoDica.hidden = true;
            avisoDados.textContent =
                "Abra esta página por um servidor local (por exemplo, Live Server no VS Code) para que ela possa carregar o arquivo JSON de questões.";
            avisoDados.hidden = false;
            return;
        }

    }

    botaoConfirmar.addEventListener("click", enviarResposta);
    botaoDica.addEventListener("click", exibirDica);
    document.getElementById("browse-questions-button").addEventListener("click", abrirConsultaQuestoes);
    document.getElementById("browse-results-button").addEventListener("click", abrirConsultaQuestoes);
    document.getElementById("back-to-quiz-button").addEventListener("click", fecharConsultaQuestoes);
    document.getElementById("toggle-browser-answers-button").addEventListener("click", () => {
        respostasConsultaVisiveis = !respostasConsultaVisiveis;
        atualizarVisibilidadeRespostas();
    });
    document.getElementById("practice-questions-button").addEventListener("click", abrirPratica);
    document.getElementById("practice-results-button").addEventListener("click", abrirPratica);
    document.getElementById("back-from-practice-button").addEventListener("click", fecharPratica);
    document.getElementById("previous-practice-button").addEventListener("click", () => {
        if (indiceExercicio > 0) {
            indiceExercicio -= 1;
            exibirExercicioPratico();
        }
    });
    document.getElementById("next-practice-button").addEventListener("click", () => {
        if (indiceExercicio < exerciciosPraticos.length - 1) {
            indiceExercicio += 1;
            exibirExercicioPratico();
        }
    });
    document.getElementById("show-practice-solution-button").addEventListener("click", () => {
        const solution = document.getElementById("practice-solution");
        solution.hidden = !solution.hidden;
        document.getElementById("show-practice-solution-button").textContent =
            solution.hidden ? "Ver solução" : "Ocultar solução";
    });
    respostaPratica.addEventListener("input", () => {
        const exercise = exerciciosPraticos[indiceExercicio];
        if (exercise) {
            rascunhosPratica.set(exercise.id, respostaPratica.value);
        }
    });
    seletorModo.addEventListener("change", () => {
        modoAtual = seletorModo.value;
        indiceQuestao = 0;
        answers = [];
        exibirQuestao();
    });
    seletorDificuldade.addEventListener("change", atualizarQuestoesPorDificuldade);
    document.getElementById("restart-button").addEventListener("click", reiniciarQuiz);
    document.getElementById("next-level-button").addEventListener("click", () => {
        const proximosNiveis = {
            basico: "intermediario",
            intermediario: "avancado"
        };
        const nivelSeguinte = proximosNiveis[seletorDificuldade.value];
        if (!nivelSeguinte) {
            return;
        }
        seletorDificuldade.value = nivelSeguinte;
        cartaoResultados.hidden = true;
        cartaoQuiz.hidden = false;
        atualizarQuestoesPorDificuldade();
        tituloQuestao.focus();
    });

    carregarQuestoes();



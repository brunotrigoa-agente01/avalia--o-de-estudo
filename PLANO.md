# PLANO.md — Projeto de Avaliação e Evolução como Desenvolvedor

## 1. Visão geral

### Objetivo do projeto

Desenvolver uma aplicação web de estudos e avaliação de conhecimentos em programação, utilizando quizzes para identificar o nível de aprendizado do usuário em diferentes áreas do desenvolvimento de software.

O sistema deverá avaliar os conhecimentos desde os fundamentos da programação até os assuntos estudados no nível atual do usuário.

Os quizzes deverão abranger os conteúdos efetivamente estudados pelo usuário, incluindo conhecimentos desenvolvidos em seus projetos. Com base nas respostas, o sistema deverá apresentar o desempenho e os níveis geral e por área de conhecimento, como lógica, JavaScript, backend e banco de dados. Assuntos ainda não estudados não deverão ser tratados como erros nem como falta de conhecimento.

Além de apresentar perguntas e respostas, a aplicação deverá analisar os resultados, identificar pontos fortes, apontar dificuldades e oferecer uma visão clara da evolução do aprendizado.

### Propósito principal

Responder às seguintes perguntas:

- Qual é meu nível atual como desenvolvedor?
- Minha base de programação está sólida?
- Como está meu raciocínio lógico?
- Quais assuntos domino?
- Quais assuntos ainda preciso estudar?
- Estou evoluindo ou apenas repetindo conceitos que já conheço?
- Estou preparado para avançar para assuntos mais complexos?

O projeto deve funcionar como uma ferramenta contínua de avaliação e acompanhamento do aprendizado.

---

## 2. Tecnologias e restrições

### Tecnologias permitidas

- HTML5 — estrutura da aplicação.
- CSS3 — apresentação visual e responsividade.
- JavaScript puro — lógica, funcionamento dos quizzes, correção e análise dos resultados.
- LocalStorage — armazenamento local dos resultados e progresso.

### Restrições

- Não utilizar React, Vue, Angular ou outros frameworks.
- Não utilizar bibliotecas externas sem necessidade justificada.
- Não utilizar backend na primeira versão.
- Não utilizar banco de dados externo na primeira versão.
- Priorizar código simples, organizado e de fácil manutenção.
- Utilizar nomes de arquivos, funções e variáveis em português sempre que possível.
- Evitar duplicação de código.
- Não criar funcionalidades desnecessárias.

---

## 3. Estrutura geral da aplicação

A aplicação deverá possuir as seguintes áreas:

### 3.1. Painel inicial

Apresentar uma visão geral do desempenho do usuário.

Informações previstas:

- Nível geral como desenvolvedor.
- Pontuação geral.
- Desempenho por área de conhecimento.
- Quantidade de avaliações realizadas.
- Evolução ao longo das avaliações.
- Assuntos que precisam de atenção.
- Acesso às avaliações disponíveis.

### 3.2. Áreas de conhecimento

As avaliações serão organizadas por categorias independentes.

Categorias iniciais propostas:

**A. Fundamentos da programação**
- Conceitos básicos.
- Variáveis e constantes.
- Tipos de dados.
- Operadores.
- Estruturas condicionais.
- Estruturas de repetição.
- Funções.
- Arrays e objetos.

**B. Lógica de programação**
- Interpretação de problemas.
- Raciocínio lógico.
- Algoritmos.
- Sequência de execução.
- Condições e repetições.
- Resolução de problemas.
- Identificação de erros lógicos.

**C. JavaScript**
- Sintaxe.
- Variáveis e escopo.
- Funções.
- Arrays e objetos.
- Métodos.
- Manipulação de dados.
- Programação assíncrona.
- Tratamento de erros.

**D. Backend**
- Conceitos de servidor.
- Node.js.
- Requisições e respostas.
- Rotas.
- APIs.
- HTTP.
- Validação de dados.
- Tratamento de erros.
- Organização do código.

**E. Banco de dados**
- Fundamentos de banco de dados.
- Modelagem de dados.
- Tabelas e relacionamentos.
- Chaves primárias e estrangeiras.
- SQL.
- Consultas.
- INSERT, UPDATE e DELETE.
- JOIN.
- Integridade dos dados.
- Transações.

**Observação:** essa lista é uma proposta inicial. Antes de elaborar o banco definitivo de perguntas, deverá ser feito um levantamento dos conteúdos efetivamente estudados pelo usuário.

Novas categorias poderão ser adicionadas conforme o aprendizado avançar.

---

## 4. Sistema de avaliações

### 4.1. Tipos de avaliação

O sistema deverá oferecer três modalidades.

**Avaliação diagnóstica**

Objetivo: identificar o conhecimento atual do usuário.

Características:
- Abranger diferentes assuntos.
- Identificar conhecimentos básicos e intermediários.
- Apontar lacunas na formação.
- Gerar uma primeira análise do nível.

**Avaliação por categoria**

Objetivo: avaliar uma área específica.

Exemplos:
- Avaliação de lógica de programação.
- Avaliação de JavaScript.
- Avaliação de backend.
- Avaliação de banco de dados.

**Avaliação de revisão**

Objetivo: verificar se o usuário realmente aprendeu os assuntos nos quais apresentou dificuldades.

Características:
- Recuperar assuntos com baixo desempenho.
- Apresentar questões diferentes sobre os mesmos conceitos.
- Verificar se houve evolução.
- Comparar resultados anteriores e atuais.

### 4.2. Características das perguntas

As perguntas deverão avaliar diferentes formas de conhecimento:

- Conhecimento conceitual.
- Interpretação de código.
- Identificação de erros.
- Compreensão da lógica.
- Aplicação prática dos conceitos.
- Resolução de problemas.

Tipos de questões previstos:

- Verdadeiro ou falso.
- Múltipla escolha, com quatro alternativas e apenas uma resposta correta.

Na primeira versão, cada questão deverá possuir assunto, dificuldade, resposta correta e explicação. Análise de trechos de código e identificação de erros poderão ser avaliadas por meio dos dois tipos de questão permitidos, sem exigir editor ou execução de código.

Não fazem parte da primeira versão: editor de código, execução de código, respostas discursivas e correção por inteligência artificial. Essas possibilidades poderão ser avaliadas em versões futuras.

### 4.3. Níveis de dificuldade

Cada questão deverá possuir uma classificação:

1. Básico.
2. Intermediário.
3. Avançado.

A dificuldade deverá considerar o conhecimento necessário para responder, e não apenas a complexidade visual da pergunta.

---

## 5. Sistema de pontuação e classificação

### 5.1. Escala de avaliação

O sistema utilizará inicialmente uma escala de 1 a 5.

| Nível | Classificação | Significado |
|---|---|---|
| 1 | Muito básico | Apresenta dificuldades nos fundamentos. |
| 2 | Básico | Conhece alguns conceitos, mas ainda apresenta lacunas. |
| 3 | Intermediário | Compreende os conceitos principais e consegue aplicá-los em situações conhecidas. |
| 4 | Bom domínio | Demonstra segurança e consegue resolver problemas variados. |
| 5 | Domínio avançado | Demonstra domínio consistente e consegue lidar com problemas mais complexos. |

A classificação não deverá ser interpretada como uma certificação profissional.

### 5.2. Cálculo da pontuação

A aplicação deverá calcular o percentual de acertos.

Fórmula:

Pontuação = (Respostas corretas / Total de questões) × 100

Classificação inicial proposta:

| Pontuação | Nível |
|---|---|
| 0 a 39% | Nível 1 |
| 40 a 59% | Nível 2 |
| 60 a 74% | Nível 3 |
| 75 a 89% | Nível 4 |
| 90 a 100% | Nível 5 |

Esses intervalos deverão ser validados durante os testes do sistema.

### 5.3. Avaliação individual por categoria

Cada categoria deverá possuir sua própria pontuação.

Exemplo:

| Área | Resultado |
|---|---:|
| Fundamentos | 4/5 |
| Lógica | 3/5 |
| JavaScript | 4/5 |
| Backend | 2/5 |
| Banco de dados | 3/5 |

O sistema deverá permitir identificar claramente quais áreas precisam de mais atenção.

### 5.4. Confiabilidade da avaliação

Uma nota isolada não deverá ser apresentada como uma conclusão definitiva.

O sistema deverá considerar:

- Quantidade de questões respondidas.
- Distribuição das dificuldades.
- Desempenho nos diferentes assuntos.
- Repetição dos resultados em avaliações diferentes.
- Resultados de questões práticas, quando disponíveis.

Quando não houver dados suficientes, o sistema deverá informar que a avaliação ainda é inconclusiva.

Os resultados deverão registrar as respostas dadas, acertos, erros, assuntos e níveis de dificuldade. A análise deverá distinguir assuntos ainda não estudados daqueles que já foram avaliados. Conteúdos não estudados não poderão reduzir pontuações nem ser apresentados como dificuldades; deverão aparecer como não avaliados ou não estudados, conforme o levantamento de conhecimento.

---

## 6. Análise dos resultados

Ao finalizar uma avaliação, o usuário deverá receber um relatório.

O relatório deverá apresentar:

**Desempenho geral**
- Total de questões.
- Quantidade de acertos.
- Quantidade de erros.
- Percentual de aproveitamento.
- Nível alcançado.

**Desempenho por assunto**
- Assuntos com bom domínio.
- Assuntos com desempenho intermediário.
- Assuntos com dificuldades.

**Análise de conhecimento**
- Conceitos que demonstrou compreender.
- Conceitos que ainda confunde.
- Dificuldades identificadas.
- Assuntos recomendados para revisão.

**Recomendação de estudo**

O sistema deverá sugerir quais assuntos estudar primeiro, considerando a importância dos fundamentos e as dificuldades identificadas.

Não deverá recomendar avançar para conteúdos dependentes de fundamentos que ainda não foram demonstrados.

---

## 7. Explicação das respostas

Uma das funcionalidades mais importantes será o aprendizado durante as avaliações.

Após responder uma questão no modo de estudo, o sistema deverá apresentar:

- Se a resposta está correta ou incorreta.
- Qual é a alternativa correta.
- Explicação do conceito.
- Por que a resposta escolhida está incorreta, quando aplicável.
- Exemplo simples, quando necessário.

O objetivo não é apenas atribuir uma nota, mas ajudar o usuário a entender o assunto.

As explicações deverão utilizar linguagem clara e adequada ao nível de conhecimento avaliado.

No modo de avaliação, o sistema deverá registrar a resposta sem exibir imediatamente a correção ou a explicação. O feedback com indicação de acerto ou erro, resposta correta e explicação deverá ser apresentado somente após a conclusão da avaliação, para não influenciar as respostas seguintes.

### Modos de utilização

O sistema deverá separar dois modos:

- **Modo de estudo:** poderá apresentar dicas e explicações durante a aprendizagem.
- **Modo de avaliação:** não deverá apresentar dicas nem revelar a correção ou a explicação antes da conclusão da avaliação, para que o resultado reflita melhor o conhecimento demonstrado. Após a conclusão, deverá apresentar o feedback e as explicações das respostas.

---

## 8. Acompanhamento da evolução

A aplicação deverá armazenar os resultados das avaliações para permitir comparações.

Funcionalidades:

- Histórico de avaliações.
- Evolução da pontuação geral.
- Evolução individual por categoria.
- Comparação entre avaliações anteriores.
- Identificação de dificuldades recorrentes.
- Identificação de conhecimentos consolidados.
- Registro das respostas, acertos, erros, assuntos e dificuldades de cada avaliação.

Exemplo:

| Avaliação | Lógica | JavaScript |
|---|---:|---:|
| Primeira | 45% | 50% |
| Segunda | 60% | 65% |
| Terceira | 75% | 80% |

Os dados deverão permitir visualizar se o aprendizado está evoluindo.

O histórico deverá ser mantido no navegador utilizando LocalStorage na primeira versão.

---

## 9. Interface e experiência do usuário

A aplicação deverá apresentar uma interface simples, intuitiva e organizada.

Páginas previstas:

1. Painel inicial.
2. Seleção de categorias.
3. Tela de avaliação.
4. Resultado da avaliação.
5. Histórico de desempenho.
6. Análise geral de conhecimentos.

### Requisitos visuais

- Aparência limpa, moderna e confortável para leitura.
- Identidade visual do projeto com fundo escuro, detalhes em dourado e elementos em azul ou ciano.
- Boa legibilidade.
- Responsividade para computadores, tablets e celulares.
- Indicadores visuais de desempenho e gráficos simples nas telas de resultados e acompanhamento.
- Navegação intuitiva.
- Feedback visual durante as avaliações.

Evitar excesso de informações, elementos decorativos e distrações, especialmente durante a avaliação.

### Proposta da tela de avaliação

A tela de avaliação deverá organizar os elementos da seguinte forma:

A tela principal do quiz deverá conter somente:

- **Cabeçalho:** nome do projeto e identificação da área ou matéria.
- **Barra de progresso:** questão atual e quantidade total de questões.
- **Assunto:** conteúdo avaliado, como JavaScript, lógica ou banco de dados.
- **Dificuldade:** básica, intermediária ou avançada.
- **Pergunta:** elemento de maior destaque, centralizado na tela.
- **Alternativas:** opções de resposta para questões de verdadeiro ou falso ou múltipla escolha.
- **Botão de dica:** disponível somente no modo de estudo.
- **Botão de confirmação:** envia a resposta selecionada.

A pergunta e as alternativas deverão ficar organizadas em um único cartão principal. O layout deverá adaptar-se a computadores, tablets e celulares, mantendo a pergunta em destaque e a leitura confortável.

Gráficos, estatísticas de acertos e erros, histórico, progresso por assunto e informações detalhadas sobre o conteúdo não deverão aparecer na tela principal do quiz. Essas informações deverão ficar nas telas separadas de resultados e acompanhamento. A tela do quiz também não deverá apresentar menu lateral com várias opções.

---

## 10. Organização dos arquivos

Estrutura inicial proposta:

```text
projeto-avaliacao/
│
├── index.html
├── estilo.css
├── script.js
├── questoes.js
├── armazenamento.js
│
├── assets/
│   ├── imagens/
│   └── icones/
│
└── PLANO.md
```

Responsabilidade dos arquivos:

- `index.html`: estrutura da aplicação.
- `estilo.css`: estilos e responsividade.
- `script.js`: funcionamento e interação da aplicação.
- `questoes.js`: banco de perguntas e respostas.
- `armazenamento.js`: gravação e recuperação dos resultados.
- `assets/`: recursos visuais.

A estrutura poderá ser ajustada conforme a necessidade real do projeto, evitando separar arquivos sem justificativa.

---

## 11. Etapas de desenvolvimento

### Etapa 1 — Planejamento e levantamento de conhecimento

- [ ] Definir o escopo inicial.
- [ ] Identificar os assuntos efetivamente estudados.
- [ ] Organizar os assuntos por categoria.
- [ ] Definir os critérios de avaliação.
- [ ] Definir a quantidade inicial de questões.
- [ ] Definir os requisitos mínimos da primeira versão.

**Resultado esperado:** estrutura de conhecimento organizada e critérios de avaliação definidos.

### Etapa 2 — Estrutura inicial da aplicação

- [ ] Criar os arquivos do projeto.
- [ ] Desenvolver a estrutura HTML.
- [ ] Criar o estilo visual.
- [ ] Desenvolver a navegação.
- [ ] Criar o painel inicial.
- [ ] Implementar a seleção de categorias.

**Resultado esperado:** aplicação navegável com sua estrutura principal.

### Etapa 3 — Sistema de quizzes

- [ ] Criar a estrutura das questões.
- [ ] Implementar apresentação das perguntas.
- [ ] Implementar alternativas.
- [ ] Implementar seleção de respostas.
- [ ] Implementar correção automática.
- [ ] Implementar pontuação.
- [ ] Implementar explicações das respostas.

**Resultado esperado:** quizzes funcionais e capazes de avaliar o conhecimento.

### Etapa 4 — Sistema de análise

- [ ] Implementar cálculo de aproveitamento.
- [ ] Implementar classificação de níveis.
- [ ] Criar análise por categoria.
- [ ] Identificar dificuldades.
- [ ] Identificar pontos fortes.
- [ ] Criar recomendações de estudo.
- [ ] Implementar indicação de dados insuficientes.

**Resultado esperado:** relatórios que apresentem uma análise compreensível do conhecimento.

### Etapa 5 — Armazenamento e histórico

- [ ] Implementar armazenamento local.
- [ ] Salvar resultados.
- [ ] Recuperar avaliações anteriores.
- [ ] Criar histórico.
- [ ] Implementar comparação de desempenho.
- [ ] Testar persistência dos dados.

**Resultado esperado:** acompanhamento da evolução entre diferentes avaliações.

### Etapa 6 — Revisão e qualidade

- [ ] Testar todas as categorias.
- [ ] Testar o cálculo das pontuações.
- [ ] Testar a classificação dos níveis.
- [ ] Testar o armazenamento.
- [ ] Verificar erros no JavaScript.
- [ ] Revisar a responsividade.
- [ ] Remover código desnecessário.
- [ ] Simplificar implementações quando possível.
- [ ] Atualizar a documentação.

**Resultado esperado:** aplicação funcional, organizada e validada.

### Etapa 7 — Expansão do projeto

Após a conclusão da primeira versão, avaliar:

- [ ] Questões práticas com pequenos desafios de programação.
- [ ] Avaliações adaptativas conforme o desempenho.
- [ ] Novas categorias de conhecimento.
- [ ] Banco maior de perguntas.
- [ ] Sistema de revisão de questões erradas.
- [ ] Exportação dos resultados.
- [ ] Possibilidade futura de integração com backend.
- [ ] Possibilidade futura de utilização de inteligência artificial para análise e recomendações.

Essas funcionalidades não fazem parte da primeira versão obrigatória.

---

## 12. Critérios de qualidade

O projeto deverá seguir estas regras durante todo o desenvolvimento:

1. Priorizar simplicidade e clareza.
2. Não adicionar funcionalidades fora do escopo sem necessidade.
3. Não utilizar tecnologias não aprovadas.
4. Não duplicar código.
5. Não considerar uma funcionalidade concluída sem testes.
6. Não apresentar resultados sem dados suficientes.
7. Manter o código organizado e compreensível.
8. Explicar as alterações realizadas.
9. Atualizar este plano quando houver mudanças aprovadas.
10. Preservar as funcionalidades já validadas.

### Critério de aprendizagem

O desenvolvimento também deverá contribuir para o aprendizado do usuário.

Sempre que uma implementação for realizada, deverá ser possível compreender:

- O que foi criado.
- Como funciona.
- Por que foi implementado dessa maneira.
- Quais conceitos de programação foram utilizados.

O objetivo não é depender permanentemente de ferramentas de inteligência artificial, mas desenvolver autonomia técnica.

---

## 13. Critérios de conclusão da primeira versão

A primeira versão será considerada concluída quando:

- [ ] O usuário conseguir acessar as categorias.
- [ ] O usuário conseguir realizar avaliações.
- [ ] O sistema corrigir as respostas.
- [ ] As questões da primeira versão serem de verdadeiro ou falso ou de múltipla escolha com quatro alternativas e uma resposta correta.
- [ ] A tela do quiz apresentar cabeçalho, progresso, assunto, dificuldade, pergunta, alternativas e confirmação em um único cartão principal.
- [ ] O botão de dica estar disponível somente no modo de estudo.
- [ ] No modo de avaliação, as explicações aparecerem somente após a conclusão.
- [ ] O sistema apresentar explicações.
- [ ] O sistema calcular as pontuações.
- [ ] O sistema apresentar níveis por categoria.
- [ ] O sistema gerar uma análise geral.
- [ ] O sistema identificar pontos fortes e dificuldades.
- [ ] O sistema recomendar assuntos para revisão.
- [ ] O sistema salvar os resultados.
- [ ] O sistema distinguir assuntos não estudados de assuntos avaliados.
- [ ] O usuário conseguir consultar seu histórico.
- [ ] A aplicação funcionar em computador e celular.
- [ ] A tela principal do quiz priorizar a pergunta e se adaptar a computadores, tablets e celulares, mantendo resultados e histórico em telas separadas.
- [ ] Todos os principais fluxos forem testados.

---

## 14. Diretrizes para utilização do Codex e outras IAs

As ferramentas de inteligência artificial deverão atuar como auxiliares de desenvolvimento.

Regras:

- Ler este `PLANO.md` antes de iniciar qualquer etapa.
- Respeitar as tecnologias e restrições definidas.
- Não modificar funcionalidades aprovadas sem justificativa.
- Não antecipar etapas sem necessidade.
- Não criar funcionalidades que não estejam previstas.
- Explicar as alterações antes ou depois de implementá-las.
- Informar quais arquivos foram criados ou modificados.
- Executar testes após implementar funcionalidades.
- Apresentar resultados reais dos testes.
- Informar quando não houver dados suficientes para tomar uma decisão.
- Propor mudanças no plano antes de executá-las quando alterarem o escopo.

O usuário deverá compreender e aprovar as decisões importantes do projeto.

---

## 15. Objetivo final

Construir uma ferramenta pessoal de avaliação e acompanhamento do aprendizado em desenvolvimento de software.

O resultado esperado é que o usuário consiga identificar seu nível de conhecimento, compreender suas dificuldades, direcionar seus estudos e acompanhar sua evolução ao longo do tempo.

**O sucesso do projeto não será medido apenas pela aplicação funcionar, mas também pela capacidade de produzir avaliações úteis, confiáveis e que contribuam para a evolução real do usuário como desenvolvedor.**

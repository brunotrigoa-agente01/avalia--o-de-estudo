# Mapa dos assuntos e funções dos repositórios

Este documento relaciona arquivos, funções e assuntos às perguntas do pacote de estudos. O objetivo é deixar claro o que foi encontrado no código, onde aparece e o que as perguntas realmente verificam.

## 1. Como ler o mapa

- **Q001–Q023:** banco inicial estruturado em `BANCO_DE_QUESTOES.json`.
- **C001–C060:** questões complementares em `QUESTOES_COMPLEMENTARES_COM_GABARITO.md`.
- **R1–R8:** perguntas de revisão no fim de `GUIA_DE_COMANDOS_E_FUNCOES.md`.
- **Direta:** há uma pergunta que pede reconhecer, explicar ou aplicar aquele assunto.
- **Parcial:** o assunto aparece em uma questão mais ampla ou no material de estudo, mas não é avaliado em todos os detalhes.
- **Sem questão direta:** o tema ou arquivo foi identificado, mas o banco não o verifica diretamente.
- **Futuro/documentado:** está em documentação como estudo ou funcionalidade futura; isso não significa que esteja implementado.

As referências são aos nomes atuais das questões e arquivos, não a linhas de código. Algumas rotinas pequenas são callbacks anônimos de eventos ou de testes; o mapa lista as funções e métodos nomeados da aplicação e os auxiliares nomeados de teste.

## 2. Repositório da calculadora

Fonte: <https://github.com/brunotrigoa-agente01/calculadora->

### 2.1 Arquivos de interface

| Arquivo | Assuntos e responsabilidades | Questões relacionadas |
|---|---|---|
| `calculadora.html` | Estrutura HTML; elementos do visor e teclado; atributos `data-number`, `data-action` e `data-operation`; acessibilidade com `aria-label`, `aria-controls`, `aria-expanded`, `<output>` e `aria-live`; carregamento do módulo JavaScript. | Q007–Q008, C008, C010; acessibilidade: sem questão direta. |
| `calculadora.css` | Layout com Grid e Flexbox; tema escuro; teclado responsivo; estados `hover`, `active` e `focus-visible`; uso de `clamp()`; media query para telas menores; preferência `prefers-reduced-motion`. | C010 é apenas parcial. Responsividade, foco e movimento reduzido: sem questão direta. |
| `calculadora.js` | Estado da interface, eventos, formatação decimal, chamadas `fetch`, bloqueio de cliques, aviso de falhas, histórico e `localStorage`. | Q001, Q004, Q006–Q009, Q022; C001–C010, C014–C019, C035–C037; R1–R4. |
| `encadeamento.mjs` | Regra de operação sequencial e atualização do estado quando se escolhe uma nova operação. | Q004, Q006, Q012, Q022; C014–C018; R2. |

#### Funções nomeadas de `calculadora.js`

| Função | Papel no fluxo | Questões |
|---|---|---|
| `executarComBloqueio(callback)` | Bloqueia os botões enquanto uma Promise termina e os libera em `finally`. | Q006; C009, C016–C017. |
| `atualizarHistorico()` | Busca os cálculos pela API e encaminha os dados para a interface. | Q009, Q014; C019, C036; R2, R4. |
| `atualizarDisplay(valor)` | Atualiza o texto do visor. | Q007; C010. |
| `limparTudo()` | Reinicia valor, operação e estado de limpeza do visor. | Q004; C003, C018. |
| `inverterSinal()` | Inverte o sinal de um valor válido e preserva o formato decimal exibido. | C002, C005. |
| `aplicarPorcentagem()` | Divide o valor atual por 100; não calcula percentual relativo a outro operando. | C006. |
| `adicionarDecimal()` | Adiciona uma vírgula decimal, evitando duplicação. | C004. |
| `solicitarCalculo(valor1, valor2, operacao)` | Converte os dados e envia o POST JSON `/calcular`; traduz os identificadores internos de operação. | Q008, Q014; C002, C019, C035. |
| `digitarNumero(numero)` | Atualiza a entrada, começando um valor novo quando o visor precisa ser limpo. | C001, C003. |
| `atualizarVisor()` | Combina valores e símbolo da operação pendente para exibição. | C007. |
| `mostrarHistorico(dadosHistorico)` | Formata no visor os cálculos recebidos da API. | Q009; C036; R4. |
| `mostrarAvisos(avisos)` | Exibe avisos separados de falha no MySQL e no histórico em arquivo. | C017, C019; R2. |
| `calcularNoServidor()` | Solicita o resultado, guarda cópia local, atualiza estado e avisa sobre falhas de persistência. | Q009, Q014; C016–C019; R2, R4. |

O arquivo também registra listeners para clique. Os callbacks fazem o roteamento dos botões numéricos, operações e ações (`clear`, `sign`, `percent`, `decimal`, `equals`). Esses callbacks não são funções nomeadas; seus efeitos são cobertos principalmente por Q008, C008–C009 e C059.

### 2.2 Lógica, servidor e persistência

| Arquivo | Funções/métodos nomeados | Assuntos | Questões |
|---|---|---|---|
| `calcular.js` | `calcular(num1, num2, operacion)` | Quatro operações, operação permitida, divisão por zero, `Number.isFinite`, exceções. | Q003, Q022; C011–C013; R1. |
| `server.js` | `criaServidor(...)`; handlers internos de requisição | `node:http`; rotas e métodos; servir arquivos permitidos; leitura de corpo em partes; JSON; validação; limite de 10 KB; status HTTP; coordenação das persistências. | Q013–Q015; C021–C030; R2. |
| `inicializarServer.js` | Sem função nomeada | Importa módulos, injeta funções de persistência no servidor e chama `listen()` na porta configurada, escutando em `0.0.0.0`. | Q013–Q014; C021; comando de execução em `GUIA_DE_COMANDOS_E_FUNCOES.md`. |
| `banco.js` | `obterConfiguracao()` | `dotenv`, variáveis de ambiente, validação de configuração/porta, pool `mysql2/promise`. | C038–C039; segurança de credenciais: parcial. |
| `calculos.js` | `salvarCalculo(...)`, `listarCalculos(usuario_id)`, `verificarUsuario(usuario_id)` | Inserção, consulta dos cinco mais recentes, validação de existência do usuário e consultas parametrizadas. | Q016–Q018; C031–C039; R3. |
| `historico.js` | `gravarHistorico(...)`, `salvarHistorico(...)` | Leitura/gravação JSON assíncrona; arquivo inexistente ou vazio; fila de Promises; propagação e recuperação de erros. | Q006, Q021; C020; R4. |
| `historico.json` | Sem função | Dados serializados do histórico em arquivo; diferente do banco MySQL e do armazenamento do navegador. | Q009; C020, C040; R4. |
| `sql/esquema.sql` | Sem função JavaScript | Banco e tabelas; tipos; `PRIMARY KEY`, `FOREIGN KEY`, `AUTO_INCREMENT`; relação usuários/cálculos; inserção idempotente do usuário local. | Q016–Q017; C031–C034. |
| `.env.example` | Sem função | Modelo das variáveis de ambiente do banco e da porta; não deve conter credenciais reais. | C038–C039. |

### 2.3 Testes da calculadora

O `package.json` define `npm test` com `node --test` para cinco arquivos de teste.

| Arquivo de teste | O que verifica | Questões relacionadas |
|---|---|---|
| `testes/calcular_logica.js` | Operações e erros; leitura/gravação JSON com mocks; arquivo ausente/vazio; propagação de erros; gravações concorrentes; resposta da API mesmo quando persistências falham. | Q019–Q021; C011–C013, C020; R2, R4. |
| `testes/calcular_api.js` | Operações HTTP; divisão por zero; campos/tipos inválidos; JSON malformado; resultado não finito; limite de corpo com e sem `Content-Length`; métodos, rotas, query string, validação de usuário e recuperação após erro de consulta. | Q013–Q015; C021–C030; R2. |
| `testes/calculos.js` | SQL parametrizado de INSERT/SELECT/verificação de usuário; conexão com falha e recuperação; variáveis ausentes e porta inválida. | Q018, Q020–Q021; C035–C039; R3. |
| `testes/encadeamento.mjs` | Operação anterior calculada antes da próxima; estado inicial sem operação; recuperação do estado após erro. | Q006, Q022; C014–C018. |
| `testes/calculadora_ui.js` | DOM simulado; bloqueio dos botões enquanto `fetch` está pendente; avisos simultâneos; cancelamento de temporizador antigo. | Q008, Q020; C009, C016–C017. |

#### Funções auxiliares nomeadas nos testes

| Arquivo | Função | Papel |
|---|---|---|
| `testes/calcular_api.js` | `requisicaoSemContentLength(caminho, dados)` | Envia POST em transferência por partes para testar o limite de corpo sem cabeçalho `Content-Length`. |
| `testes/calcular_api.js` | `abrirServidor(t, dependencias)` | Inicia um servidor de teste numa porta temporária, permite injetar dependências e agenda o encerramento. |
| `testes/calcular_api.js` | `postCalcular(dados)` | Reutiliza a chamada HTTP POST do conjunto de testes. |
| `testes/calculadora_ui.js` | `criarBotao(dataset)` | Cria um botão DOM simulado com estado, listeners e método de clique. |
| `testes/calculadora_ui.js` | `criarInterface(fetch)` | Prepara DOM e armazenamento simulados para executar o JavaScript da interface. |
| `testes/calculadora_ui.js` | `prepararSoma(interfaceCalculadora)` | Configura uma soma para os testes de interface. |
| `testes/calculadora_ui.js` | `aguardarResposta()` | Aguarda a fila de microtarefas do teste terminar antes das asserções. |

O plano do próprio repositório registra 31 testes aprovados numa execução anterior. Isso não comprova integração automatizada com MySQL real: os testes de banco usam mocks ou validam a configuração. Não foi identificado um conjunto de testes E2E em navegador real.

### 2.4 Documentação e tópicos fora do código atual

| Arquivo | Assuntos registrados | Estado em relação ao produto atual |
|---|---|---|
| `README.md` | Node.js 24, MySQL 8.0, `npm ci`, `.env`, esquema, testes, inicialização, rede local e limites de segurança. | Instruções para a versão atual. |
| `arquivoMD/comandos_banco_de_dados.md` | `CREATE`, `ALTER`, `DROP`, `DESCRIBE`, `SHOW`; CRUD; filtros; joins; agregações; tipos e restrições. | Parte aparece no código; outros comandos são material de estudo, não operações atuais. |
| `arquivoMD/PLANO_BANCO_DE_DADOS.md` | Fundamentos relacionais, tipos, `NULL`/`NOT NULL`/`DEFAULT`, SQL básico/intermediário, joins, índices, normalização, agregações, transações, integração Node/MySQL e exercícios. | Documento de aprendizagem. Algumas etapas estão registradas como pendentes, em andamento ou futuras; não presumir domínio. |
| `arquivoMD/GUIA_SEGURANCA_APPSEC.md` | Validação de entrada, execução de código, limite de corpo, exposição de rede, XSS, SQL injection, senhas, sessões, cookies, JWT e laboratórios PortSwigger. | Há proteções atuais como validação, limite de corpo e parâmetros SQL. Formulários, login, sessão, JWT e parte dos laboratórios são tópicos futuros/de estudo, não funcionalidades implementadas. |
| `arquivoMD/PLANO.md` | Trilha Web e AppSec; HTTP/API, integração, testes, persistência JSON, MySQL, evolução, hospedagem, usuários/autenticação e projetos de portfólio futuros. | Mistura versão atual, andamento de estudos e planos futuros. Itens planejados não contam como implementação. |

## 3. Repositório do jogo

Fonte: <https://github.com/brunogeass200-ux/aula_game_front>

### 3.1 HTML e módulos do jogo

| Arquivo | Funções/métodos nomeados | Assuntos | Questões |
|---|---|---|---|
| `index.html` | Sem função JavaScript própria | Painel de áudio; controles de volume/silenciamento; Canvas criado por JavaScript; CSS responsivo; scripts com `defer` na ordem de dependência. | C008, C041, C059–C060, R5–R8; CSS e acessibilidade: sem avaliação aprofundada. |
| `index.js/config.js` | `iniciaAudio()`, `iniciaMusica()`, `paraMusica()`, `reproduzEfeito(nome)`; métodos `chao.atualiza()` e `chao.desenha()` | Estado global compartilhado; áudio; volumes e silenciamento; chão móvel; fallback gráfico; estados `jogar`, `jogando`, `final`. | Q004, Q009; C041, C059–C060; R5, R8. |
| `index.js/sprite.js` | Métodos `bloco.atualiza()`, `bloco.reset()`, `bloco.pula()`, `bloco.desenha()` | Gravidade; movimento; pulo triplo; aterrissagem; pontuação/recorde; seleção de animação por quadros. | Q004; C046–C049, C058–C060; R5–R6. |
| `index.js/obstaculos.js` | `obstaculos.insere()`, `atualiza()`, `limpa()`, `desenha()` | Escolha de obstáculos; movimento; margens de colisão; pontos; troca de velocidade/nível; imagens. | Q004–Q005; C050–C056; R5–R6. |
| `index.js/jogo.js` | `desenhaRecorde()`, `desenhaImagemCentralizada()`, `iniciaJogo()`, `teclaEnter()`, `teclaEspaco()`, `controlePorToque()`, `ajustaCanvas()`, `main()`, `reiniciaRelogioSimulacao()`, `roda(timestamp)`, `atualiza()`, `desenha()`; métodos `coletaveis.carrega()`, `reinicia()`, `atualiza()`, `desenha()` | Inicialização; controles; Canvas; animação; passo fixo; acumulador; limite de atualização; estados/telas; itens; colisão; score; áudio; armazenamento local. | Q004–Q006, Q009; C041–C060; R5–R8. |

#### Referência função por função

| Função ou método | Responsabilidade principal | Questões |
|---|---|---|
| `iniciaAudio()` | Cria objetos `Audio` e recupera preferências do `localStorage`. | C059–C060. |
| `iniciaMusica()` / `paraMusica()` / `reproduzEfeito(nome)` | Iniciam, param e reproduzem música/efeitos conforme estado de silenciamento. | C060. |
| `chao.atualiza()` / `chao.desenha()` | Movem o chão em loop e desenham imagem ou alternativa colorida. | C041, C057. |
| `bloco.atualiza()` | Aplica gravidade, limita a posição ao chão e identifica aterrissagem. | C046–C048. |
| `bloco.reset()` | Reinicia movimento e pontuação; grava recorde quando superado. | C058. |
| `bloco.pula()` | Aplica impulso negativo se ainda houver pulos disponíveis. | C048–C049. |
| `bloco.desenha()` | Escolhe sprite de corrida, pulo, queda ou aterrissagem. | C056–C057. |
| `obstaculos.insere()` | Escolhe tipo aleatório, calcula dimensões proporcionais e intervalo até outro obstáculo. | C050, C053. |
| `obstaculos.atualiza()` | Move obstáculos, calcula caixa de colisão, encerra a partida em colisão, pontua obstáculos ultrapassados e pode trocar velocidade. | Q005; C050–C053. |
| `obstaculos.limpa()` / `desenha()` | Limpam a lista atual e desenham sprites carregados. | C056. |
| `coletaveis.carrega()` / `reinicia()` | Carrega imagens e prepara a lista/temporizador da partida. | C054, C056. |
| `coletaveis.atualiza()` | Gera itens, move/remove itens inválidos ou fora da tela e detecta coleta. | C054–C055. |
| `coletaveis.desenha()` | Desenha imagens dos itens carregadas no Canvas. | C056. |
| `iniciaJogo()` | Seleciona velocidade, muda estado, limpa obstáculos, reinicia itens e inicia música. | Q004; C059–C060. |
| `teclaEnter()` / `teclaEspaco()` / `controlePorToque(event)` | Tratam início/reinício e pulo via teclado ou toque. | Q004; C059. |
| `ajustaCanvas()` | Calcula tamanho/posição para área de tela e controles disponíveis. | C060. |
| `main()` | Cria Canvas e contexto, registra eventos, configura áudio/imagens e inicia animação. | C041–C042, C059–C060. |
| `reiniciaRelogioSimulacao()` | Limpa referências temporais ao mudar visibilidade da aba. | C044. |
| `roda(timestamp)` | Usa `requestAnimationFrame`, tempo acumulado, passo fixo e limite de atualizações. | Q006; C042–C045. |
| `atualiza()` | Executa atualização de obstáculos/itens conforme estado; avança chão e personagem. | C041, C051–C055. |
| `desenha()` | Renderiza fundo, placar, telas, sprites, obstáculos, itens e aviso de nível. | C041, C056–C057. |
| `desenhaRecorde(valor, y)` / `desenhaImagemCentralizada(imagem, y)` | Helpers de desenho das telas de início/fim/recorde. | C056–C058. |

### 3.2 Recursos visuais e relatório

O repositório tem diretórios `img/cenario`, `decoracoes`, `interface`, `itens`, `obstaculos`, `personagem` e `som`, além de spritesheet. São recursos usados para cenário, telas, itens, obstáculos, animações e áudio; não são funções executáveis.

`report-assets` também contém um relatório PDF e imagens. O inventário confirma a existência desses recursos, mas este mapa não transcreve nem verifica o conteúdo textual integral do PDF. Por isso, a porcentagem de cobertura não deve ser interpretada como cobertura daquele documento ou das artes.

## 4. Rastreabilidade das perguntas existentes

### Banco inicial — Q001–Q023

| IDs | Assuntos avaliados |
|---|---|
| Q001–Q003 | `let`/`const`, arrays mutáveis sob `const`, validação numérica finita. |
| Q004–Q006 | Estado do jogo, condições compostas e concorrência/gravação em fila. |
| Q007–Q009 | Seleção DOM, eventos e diferenças entre armazenamento local e servidor. |
| Q010–Q012 | Métodos de array, `filter`/arrow function e CommonJS/ES Modules. |
| Q013–Q015 | Responsabilidade do servidor, fluxo de requisição e status HTTP. |
| Q016–Q018 | Chaves SQL e consultas parametrizadas. |
| Q019–Q021 | Testes, mocks e recuperação após falha. |
| Q022–Q023 | Leitura do fluxo de código e risco de SQL injection/mitigação parametrizada. |

### Questões complementares — C001–C060

| IDs | Assuntos avaliados |
|---|---|
| C001–C010 | Entrada decimal, visor, estado, botões, seletores e eventos da calculadora. |
| C011–C020 | Operações, erros, encadeamento, funções, `async`/`await`, `finally` e fila de histórico. |
| C021–C030 | Rotas HTTP, URL, allowlist de arquivos, corpo em stream, JSON, validação, limite e status. |
| C031–C040 | Relacionamentos, colunas, parâmetros SQL, consulta recente, pool, configuração e comandos não usados. |
| C041–C050 | Loop do jogo, tempo, visibilidade, gravidade, pulos, aterrissagem e colisão. |
| C051–C060 | Fim de partida, pontuação, níveis, coletáveis, remoção de arrays, imagens, recorde, controles e testes manuais. |

### Revisão — R1–R8

Abrange cálculo finito, fluxo frontend→servidor→persistência, placeholders SQL, distinção dos mecanismos de armazenamento, gravidade, limite de pulos, loop com passo fixo e diferença entre código presente e competência demonstrada.

## 5. Tópicos identificados que não têm avaliação direta suficiente

### Implementados, mas com poucas ou nenhuma pergunta específica

- CSS detalhado: Grid/Flexbox, breakpoints, foco visível, `prefers-reduced-motion` e estilos de erro.
- Acessibilidade do HTML: regiões, labels ARIA e anúncio do visor.
- Configuração e segurança operacional: `.env`, bind `0.0.0.0`, rede local confiável e ausência de autenticação.
- Áudio do jogo: `Audio.play()` assíncrono, pausa, reinício, volume independente de música/efeitos e fallback quando silenciado.
- Detalhes de animação: frame arrays, dimensões proporcionais, `naturalWidth`, `naturalHeight` e seleção do sprite.
- Persistência: diferenças exatas entre a cópia `localStorage`, `historico.json` e MySQL; atualização da interface e falhas independentes de gravação.
- Testes: todos os casos individuais dos cinco arquivos, teste de interface simulada e ausência de E2E/navegador real.
- Formato de data ISO, `path.join`, API de arquivos e campos gravados em `historico.json`.

### Documentados para estudar, mas não implementados ou não comprovados

- SQL intermediário: índices, transações, normalização, aliases, `GROUP BY`, `HAVING` e agregações; `JOIN` aparece na documentação/exercícios, não no fluxo atual da aplicação.
- Comandos `UPDATE`, `DELETE`, `ALTER`, `DROP`, `LIKE`, `IN`, `BETWEEN` e demais itens da folha SQL: não confundir uma explicação com implementação.
- AppSec: XSS em formulários, armazenamento de hash de senha, sessões/cookies, JWT, autorização e autenticação. São tópicos documentados/futuros, não funcionalidades presentes na calculadora.
- Hospedagem pública, HTTPS, backup/recuperação, isolamento de dados por usuário, cadastro, login e painel administrativo: futuros no plano.
- Git/GitHub, publicação, manutenção e projetos futuros de portfólio: metas do plano, sem cobertura prática suficiente nestas questões.
- PDF do relatório e conteúdo visual das artes: inventariados, mas não incluídos na avaliação textual deste mapa.

## 6. O que se pode afirmar sobre cobertura

O mapa relaciona as perguntas às principais famílias de código e aos módulos nomeados dos dois projetos, mas **não há um percentual matematicamente exato de cobertura total**. Funções diferentes têm tamanhos e responsabilidades diferentes; uma pergunta pode cobrir mais de uma função, e uma função pode exigir várias questões para avaliar compreensão.

Uma leitura razoável é:

- **Código funcional principal:** os fluxos de cálculo, API, banco, histórico e ciclo principal do jogo estão mapeados; vários comportamentos finos ainda têm apenas cobertura parcial.
- **Documentação e estudo futuro:** apenas os tópicos principais estão inventariados aqui; não são avaliados integralmente pelos 83 itens dos dois bancos nem pelas 8 perguntas de revisão.
- **Repositórios completos:** o mapa não afirma cobrir cada linha, cada regra visual, cada asset binário ou o texto integral do relatório PDF.

Assim, os 91 enunciados representam um roteiro amplo de revisão, não “91% dos repositórios”. Para medir domínio, responda sem consultar as respostas, explique o raciocínio e pratique as lacunas indicadas acima.

# Guia de comandos, lógica e funções

Este guia complementa `MATERIAL_DE_ESTUDOS.md` com os comandos para executar e testar a calculadora, as rotas da API, os comandos SQL estudados e um mapa das funções encontradas nos dois repositórios.

Para a rastreabilidade completa entre arquivos, funções, assuntos, perguntas e lacunas, consulte `MAPA_DE_ASSUNTOS_E_FUNCOES.md`.

## 1. Projetos usados como fonte

- Calculadora: [brunotrigoa-agente01/calculadora-](https://github.com/brunotrigoa-agente01/calculadora-)
- Jogo: [brunogeass200-ux/aula_game_front](https://github.com/brunogeass200-ux/aula_game_front)

Os comandos e nomes abaixo refletem os arquivos consultados. Encontrar um assunto no código é evidência de que ele foi usado no projeto, mas não prova, por si só, domínio individual.

## 2. Comandos para preparar e executar a calculadora

Execute os comandos na pasta local do repositório da calculadora.

O README do projeto indica Node.js 24 e MySQL Server 8.0 como versões usadas/verificadas.

### Instalar dependências

```powershell
npm.cmd ci
```

`npm ci` instala as dependências registradas no `package-lock.json`. O sufixo `.cmd` permite chamar o npm pelo PowerShell no Windows.

### Configurar o MySQL

1. Inicie o serviço MySQL local.
2. Abra `sql/esquema.sql` no MySQL Workbench e execute o script.
3. Crie o arquivo local de configuração:

```powershell
Copy-Item .env.example .env
```

4. Preencha `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` e `DB_PORT` em `.env`. `PORT` é opcional; o padrão é `3000`.

O arquivo `.env` contém configuração local e não deve ser compartilhado nem versionado. O esquema cria o banco `calculadora` e as tabelas `usuarios` e `calculos`; ele inclui um usuário local de ID `1`, usado temporariamente pela interface.

### Executar os testes

```powershell
npm.cmd test
```

O script executa testes Node.js da lógica, API, persistência, encadeamento e interface simulada. Os testes de banco usam mocks e não substituem uma verificação manual no navegador ou no MySQL real.

### Iniciar o servidor

```powershell
npm.cmd start
```

Abra `http://localhost:3000`. Se `PORT` tiver outro valor, use essa porta. O README do projeto alerta que o servidor não possui autenticação e não deve ser exposto à Internet ou a redes não confiáveis.

## 3. Rotas da API da calculadora

| Método e caminho | Finalidade |
|---|---|
| `GET /` | Entrega a página HTML. |
| `GET /calculadora.js` | Entrega o JavaScript da interface. |
| `GET /calculadora.css` | Entrega o CSS da interface. |
| `GET /encadeamento.mjs` | Entrega o módulo de encadeamento. |
| `GET /api` | Retorna uma mensagem de funcionamento da API. |
| `POST /calcular` | Valida os dados e calcula; tenta gravar no arquivo e no MySQL. |
| `GET /api/calculos?usuario_id=1` | Verifica o usuário e lista até cinco cálculos recentes. |

Exemplo de chamada local em PowerShell:

```powershell
$corpo = @{
    usuario_id = 1
    valor1 = 8
    valor2 = 4
    operacao = "dividir"
} | ConvertTo-Json

Invoke-RestMethod `
    -Uri "http://localhost:3000/calcular" `
    -Method Post `
    -ContentType "application/json" `
    -Body $corpo
```

O corpo esperado contém números finitos em `valor1` e `valor2`, um `usuario_id` e uma operação em português: `somar`, `subtrair`, `multiplicar` ou `dividir`. A divisão por zero e operações inválidas retornam erro. Uma falha ao gravar no histórico ou no MySQL pode gerar um aviso sem cancelar um cálculo já feito.

Status HTTP importantes no servidor:

- `200`: resposta concluída;
- `400`: JSON, operação ou valores inválidos;
- `404`: caminho ou usuário inexistente;
- `405`: método não permitido;
- `413`: corpo da requisição acima do limite de 10 KB;
- `500`: falha ao consultar os cálculos.

## 4. SQL e banco de dados

### SQL usado pela aplicação

O esquema executa `CREATE DATABASE IF NOT EXISTS`, `USE`, `CREATE TABLE IF NOT EXISTS` e `INSERT ... ON DUPLICATE KEY UPDATE`. Ele define `PRIMARY KEY`, `AUTO_INCREMENT`, índice, `FOREIGN KEY` e tipos como `INT`, `VARCHAR` e `DECIMAL(10,2)`.

O backend também executa estas operações parametrizadas:

```sql
INSERT INTO calculos
    (usuario_id, valor1, valor2, operacao, resultado)
VALUES (?, ?, ?, ?, ?);
```

```sql
SELECT *
FROM calculos
WHERE usuario_id = ?
ORDER BY id DESC
LIMIT 5;
```

Os valores são passados separadamente para `banco.execute`; o código não os concatena na instrução SQL.

### Outros comandos da folha de estudo

O arquivo `comandos_banco_de_dados.md` também explica comandos que são úteis para aprender, mas não necessariamente executados pela aplicação atual:

- estrutura: `ALTER TABLE`, `DROP TABLE`, `DROP DATABASE`, `DESCRIBE`, `SHOW TABLES`;
- dados: `UPDATE`, `DELETE`;
- filtros: `AND`, `OR`, `NOT`, `LIKE`, `IN`, `BETWEEN`, `DISTINCT`;
- relações e agregações: `JOIN`, `INNER JOIN`, `LEFT JOIN`, `COUNT`, `SUM`, `AVG`, `MAX`, `MIN`, `GROUP BY`, `HAVING`.

`DROP TABLE` e `DROP DATABASE` podem apagar estruturas e dados; não execute exemplos destrutivos no banco que deseja preservar.

## 5. Mapa das funções da calculadora

### Interface — `calculadora.js`

- `executarComBloqueio(callback)`: impede cliques concorrentes durante uma operação assíncrona e desabilita temporariamente os botões.
- `atualizarHistorico()`: consulta `GET /api/calculos?usuario_id=1` e envia os dados para a exibição.
- `atualizarDisplay(valor)`: escreve o texto no visor.
- `limparTudo()`: reinicia valor e operação pendente.
- `inverterSinal()`: troca o sinal do valor atual, preservando a vírgula decimal usada na interface.
- `aplicarPorcentagem()`: converte o valor exibido para percentual.
- `adicionarDecimal()`: adiciona uma única vírgula decimal.
- `solicitarCalculo(valor1, valor2, operacao)`: converte os dados e chama `POST /calcular`.
- `digitarNumero(numero)`: monta o valor digitado, substituindo o visor quando necessário.
- `atualizarVisor()`: apresenta o valor e, quando aplicável, a operação pendente.
- `mostrarHistorico(dadosHistorico)`: formata os cálculos recentes recebidos da API.
- `mostrarAvisos(avisos)`: informa falhas de persistência sem ocultar o resultado calculado.
- `calcularNoServidor()`: envia a operação, atualiza o resultado, registra uma cópia local e limpa o estado da operação.

**Fluxo do cálculo:** os cliques atualizam o estado da interface; ao confirmar, ela envia JSON ao servidor; o servidor valida e chama `calcular`; depois tenta persistir o cálculo e devolve o resultado e eventuais avisos.

O projeto mantém três persistências distintas: o painel de histórico consulta a API e o MySQL; o servidor também tenta gravar em `historico.json`; a interface guarda uma cópia no `localStorage` do navegador. Esses mecanismos não são intercambiáveis.

### Lógica e backend

- `calcular(num1, num2, operacion)` — `calcular.js`: executa as quatro operações, rejeita divisão por zero, operações inválidas e resultados não finitos.
- `escolherOperacao(estado, novaoperacao, solicitarCalculo)` — `encadeamento.mjs`: resolve a operação anterior antes de registrar a próxima, atualizando o estado da calculadora.
- `criaServidor(salvarHistorico, salvarCalculo, listarCalculos, verificarUsuario)` — `server.js`: cria o servidor HTTP, serve arquivos, trata rotas, lê e valida JSON e coordena as operações.
- `obterConfiguracao()` — `banco.js`: valida as variáveis de ambiente e a porta do MySQL antes de criar o pool.
- `salvarCalculo(...)` — `calculos.js`: insere um cálculo e retorna o identificador gerado.
- `listarCalculos(usuario_id)` — `calculos.js`: busca os cinco cálculos mais recentes do usuário.
- `verificarUsuario(usuario_id)` — `calculos.js`: verifica se o usuário existe.
- `gravarHistorico(...)` — `historico.js`: lê, atualiza e grava `historico.json`.
- `salvarHistorico(...)` — `historico.js`: encadeia gravações com Promises para manter a ordem.

## 6. Mapa das funções do jogo

Os scripts são carregados na ordem `config.js`, `sprite.js`, `obstaculos.js` e `jogo.js`. Eles compartilham estado por variáveis globais e desenham no Canvas.

### `config.js`

- `iniciaAudio()`: cria os áudios e recupera volumes/silenciamento do `localStorage`.
- `iniciaMusica()`: inicia a música se o áudio estiver habilitado.
- `paraMusica()`: pausa e reinicia a música.
- `reproduzEfeito(nome)`: reinicia e toca um efeito sonoro.
- `chao.atualiza()` e `chao.desenha()`: movimentam e desenham o chão.
- `estadoDaTela`: define os estados `jogar`, `jogando` e `final`.

### `sprite.js`

- `bloco.atualiza()`: aplica gravidade, movimenta o personagem e detecta aterrissagem.
- `bloco.reset()`: reinicia o jogador e salva o recorde quando a pontuação supera o anterior.
- `bloco.pula()`: aplica impulso para cima, limitado a `maxPulos` (3).
- `bloco.desenha()`: escolhe o quadro de animação de corrida, pulo, queda ou aterrissagem.

### `obstaculos.js`

- `obstaculos.insere()`: escolhe um tipo aleatório e cria um obstáculo.
- `obstaculos.atualiza()`: move obstáculos, verifica colisões, pontua quando são ultrapassados e altera a velocidade entre níveis.
- `obstaculos.limpa()`: remove os obstáculos atuais.
- `obstaculos.desenha()`: desenha as imagens dos obstáculos no Canvas.

### `jogo.js`

- `coletaveis.carrega()`, `reinicia()`, `atualiza()` e `desenha()`: carregam, reiniciam, movimentam, verificam colisões e desenham itens coletáveis.
- `iniciaJogo()`: inicia uma partida com uma velocidade disponível e reinicia obstáculos/itens.
- `teclaEnter()`, `teclaEspaco()` e `controlePorToque()`: tratam início, reinício e pulo via teclado ou toque.
- `ajustaCanvas()`: adapta o tamanho e a posição do Canvas à área disponível.
- `main()`: prepara Canvas, eventos, áudio, imagens e o primeiro quadro.
- `roda(timestamp)`: mantém o loop de animação com `requestAnimationFrame` e atualizações fixas.
- `atualiza()`: executa a lógica do jogo enquanto a partida está ativa.
- `desenha()`: desenha o cenário, pontuação, telas, personagem, obstáculos e itens.
- `desenhaRecorde()` e `desenhaImagemCentralizada()`: auxiliam a apresentação das telas.
- `reiniciaRelogioSimulacao()`: reinicia a referência de tempo quando a aba muda de visibilidade.

## 7. Lógica principal do jogo

- O personagem começa com velocidade vertical zero; a gravidade adiciona `1.5` à velocidade a cada atualização.
- Pular aplica velocidade vertical `-25`; até três pulos podem ocorrer antes de aterrissar.
- O loop usa passos de `1000 / 60` ms (aproximadamente 60 atualizações por segundo) e limita o processamento a cinco atualizações por quadro.
- A colisão compara os limites retangulares do personagem e do obstáculo, reduzidos pelas margens configuradas para cada imagem.
- Obstáculos ultrapassados somam um ponto. Após mais de dez obstáculos ultrapassados, uma velocidade diferente é escolhida.
- Itens coletáveis valem de 1 a 5 pontos conforme o tipo e também são removidos quando coletados.
- O recorde, os volumes e a preferência de silenciamento ficam no `localStorage` do navegador.

## 8. Revisão rápida

1. Explique por que `calcular` verifica `Number.isFinite(resultado)`.
2. Descreva o caminho de uma operação entre o botão de igual e o MySQL.
3. Qual é a função dos `?` na consulta SQL parametrizada?
4. O que diferencia `historico.json`, MySQL e `localStorage` neste projeto?
5. Explique como gravidade e velocidade vertical produzem o salto do personagem.
6. O que impede um quarto pulo antes de o personagem aterrissar?
7. Como o loop de animação limita a quantidade de atualizações atrasadas?
8. Qual é a diferença entre assunto encontrado no código e competência demonstrada?

As respostas são abertas: tente responder antes de consultar as sugestões abaixo.

### Respostas sugeridas

1. `Number.isFinite` rejeita `NaN`, `Infinity` e `-Infinity`, impedindo que valores que não representam um resultado numérico finito sejam aceitos.
2. O clique em igual chama a função de cálculo da interface; ela envia JSON para `POST /calcular`; o servidor valida e chama `calcular`; depois tenta salvar no arquivo e no MySQL e devolve o resultado, com avisos se alguma gravação falhar.
3. Cada `?` é um marcador para um valor enviado separadamente ao driver. Isso evita inserir diretamente os valores recebidos dentro do texto SQL.
4. `historico.json` é um arquivo lido e gravado pelo servidor; o MySQL guarda registros relacionais e é a fonte consultada pela rota de histórico; `localStorage` guarda dados no navegador. São persistências separadas.
5. A cada atualização, a gravidade aumenta a velocidade vertical e essa velocidade altera a posição `y`. O pulo começa com velocidade negativa; a gravidade reduz o impulso e depois o personagem cai.
6. `bloco.pula()` só pula quando `qdtpulos < maxPulos`; `maxPulos` vale 3. Ao aterrissar, `qdtpulos` volta a zero.
7. `roda(timestamp)` acumula o tempo decorrido e processa passos fixos de aproximadamente 1/60 de segundo, limitando o número de atualizações a cinco por quadro para evitar uma sequência ilimitada de atualizações atrasadas.
8. A presença de um conceito no repositório mostra que ele foi usado ou registrado no projeto, mas não demonstra que a pessoa consegue explicá-lo ou aplicá-lo sem ajuda. Isso precisa ser avaliado com respostas e exercícios próprios.

O banco inicial de 23 questões fica em `BANCO_DE_QUESTOES.json`. As 60 questões adicionais com respostas estão em `QUESTOES_COMPLEMENTARES_COM_GABARITO.md`; o gabarito resumido fica em `GABARITO_E_CRITERIOS.md`.

# Material de estudos — Jogo e Calculadora

## Objetivo e limites desta versão

Este material foi organizado a partir dos repositórios GitHub abaixo. O portfólio foi excluído, conforme solicitado.

- Jogo: https://github.com/brunogeass200-ux/aula_game_front
- Calculadora: https://github.com/brunotrigoa-agente01/calculadora-

O conteúdo registra conceitos encontrados nos arquivos. Isso **não significa automaticamente que o estudante domina todos eles**. O formulário deverá medir reconhecimento, compreensão e aplicação.

### Como interpretar a origem dos assuntos

- **Encontrado no código:** há evidência direta nos arquivos consultados.
- **Prática observada:** há implementação e/ou testes que demonstram como o projeto trata o assunto.
- **Não comprovado:** o repositório não permite concluir que o estudante domina o tema ou que o escreveu sem auxílio.

---

# 1. Fundamentos de programação

## 1.1 Variáveis e constantes

Uma variável guarda um valor que pode mudar durante a execução. Uma constante (`const`) não pode receber outra atribuição depois de inicializada.

No jogo há variáveis como `velocidade`, `estadoAtual`, `record` e `frames`. Na calculadora aparecem estados como `valorAtual`, `valorAnterior` e `operacaoAtual`.

Exemplo simplificado inspirado na calculadora:

```js
let valorAtual = "0";
const operador = {
  add: "+",
  subtract: "-",
  multiply: "*",
  divide: "/"
};

valorAtual = "25";
```

`valorAtual` pode mudar. `operador` não pode ser reatribuído, embora propriedades de um objeto declarado com `const` ainda possam ser modificadas.

## 1.2 Tipos de dados

Os projetos utilizam:
- números: `10`, `5`, `0.5`;
- textos (strings): `"somar"`, `"Error"`;
- booleanos: `true` e `false`;
- objetos: estado do jogador, configurações de áudio, dados de obstáculos;
- arrays: listas de imagens, obstáculos, itens e casos de teste;
- `null`: ausência intencional de valor, como `valorAnterior = null`.

Exemplo:

```js
const item = {
  tipo: "moeda",
  pontos: 1
};

const itens = [item];
const audioSilenciado = false;
```

## 1.3 Operadores e expressões

A calculadora implementa soma (`+`), subtração (`-`), multiplicação (`*`) e divisão (`/`). Também usa comparações (`===`, `!==`, `>`, `<`) e operadores lógicos (`&&`, `||`, `!`).

```js
if (valor2 === 0) {
  throw new Error("Divisão por zero não é permitida");
}
```

A condição usa comparação estrita. Se `valor2` for exatamente o número zero, o erro é lançado.

## 1.4 Condicionais

`if`, `else if` e `else` permitem escolher caminhos diferentes.

A função `calcular` escolhe uma operação conforme o texto recebido. O jogo verifica se está na tela inicial, jogando ou na tela final.

## 1.5 Repetições

Os projetos usam `for` para percorrer listas e carregar imagens, `while` para executar atualizações da simulação do jogo e métodos de array como `filter`.

Exemplo inspirado no jogo:

```js
for (let i = 0; i < itens.length; i++) {
  // examina cada item
}
```

A repetição continua enquanto a condição for verdadeira.

## 1.6 Funções

Funções agrupam instruções com uma responsabilidade. Exemplos reais dos projetos incluem `calcular`, `iniciaJogo`, `atualiza`, `desenha`, `salvarHistorico`, `listarCalculos` e `criaServidor`.

Uma função pode receber parâmetros e retornar um resultado:

```js
function somar(a, b) {
  return a + b;
}
```

**Encontrado no código:** variáveis, constantes, tipos, objetos, arrays, operadores, condicionais, repetições e funções.

---

# 2. Lógica de programação

## 2.1 Estado e sequência

O jogo possui estados de tela (`jogar`, `jogando`, `final`). O comportamento depende do estado atual. Por exemplo, a tecla de pulo só atua enquanto o jogo está em execução.

A calculadora mantém um estado separado do texto exibido no visor: valor atual, valor anterior, operação pendente e indicação de que o visor precisa ser limpo.

## 2.2 Algoritmo de cálculo

A função `calcular` recebe dois números e uma operação. Ela:
1. identifica a operação;
2. calcula o resultado;
3. rejeita divisão por zero;
4. rejeita resultados não finitos;
5. devolve o resultado.

## 2.3 Colisões e condições compostas

O jogo verifica se os retângulos do personagem e do obstáculo se sobrepõem. Uma colisão depende de várias comparações combinadas com `&&`.

Uma condição composta só será verdadeira quando todas as condições ligadas por `&&` forem verdadeiras.

## 2.4 Simulação por etapas

O loop do jogo usa `requestAnimationFrame` para solicitar o próximo quadro. O tempo acumulado controla quantas atualizações fixas são executadas. Isso separa a atualização da lógica do desenho na tela.

## 2.5 Filas e concorrência

O histórico da calculadora usa uma fila de Promises. Cada gravação espera a anterior terminar, evitando que duas gravações simultâneas sobrescrevam os dados uma da outra.

**Encontrado no código:** controle de estado, sequência de operações, colisões, temporização da simulação e organização de operações assíncronas.

---

# 3. JavaScript no navegador

## 3.1 DOM e seletores

A calculadora localiza elementos HTML usando `document.getElementById` e `document.querySelectorAll`.

```js
const botaoHistorico = document.getElementById("botao-historico");
const botoesNumeros = document.querySelectorAll(".tecla[data-number]");
```

O DOM representa a estrutura da página que o JavaScript pode consultar e alterar.

## 3.2 Eventos

A calculadora registra eventos de clique nos botões. O jogo escuta teclado, toque, ponteiro, redimensionamento e mudança de orientação.

```js
botao.addEventListener("click", () => {
  limparTudo();
});
```

O código dentro do callback é executado quando o evento ocorre.

## 3.3 Atualização da interface

A calculadora altera `textContent` do visor e controla a propriedade `disabled` dos botões enquanto uma operação está pendente.

O jogo desenha no Canvas usando `drawImage`, `fillRect` e `fillText`.

## 3.4 Armazenamento local

O jogo usa `localStorage` para guardar recorde, volume da música, volume dos efeitos e estado de silenciamento. A calculadora também grava uma cópia local de cálculos, mas o painel de histórico consulta a API do servidor, que lista os registros do MySQL.

O armazenamento local fica no navegador daquele dispositivo/perfil; não é o mesmo que salvar no MySQL do servidor. A calculadora também tenta gravar o histórico em `historico.json`, portanto são três mecanismos separados.

## 3.5 Canvas e imagens

O jogo cria um elemento `canvas`, obtém o contexto 2D com `getContext("2d")` e desenha cenário, personagem, obstáculos, itens e textos.

**Encontrado no código:** seleção de elementos, eventos, atualização da interface, `localStorage`, Canvas e carregamento de imagens.

---

# 4. JavaScript: arrays, objetos e módulos

## 4.1 Arrays e métodos

O jogo mantém arrays de quadros de animação, obstáculos, itens coletáveis e tipos de obstáculos. A calculadora usa arrays para reunir botões e percorrer operações.

Métodos observados:
- `push`: adiciona elemento;
- `splice`: remove elemento por posição;
- `filter`: cria uma lista filtrada;
- `includes`: verifica se um valor existe;
- `map`: aparece em operações de interface/testes quando aplicável ao código consultado.

Exemplo:

```js
const velocidades = [10, 12, 14, 16, 18, 20];
const disponiveis = velocidades.filter(valor => valor !== 12);
```

## 4.2 Objetos

O jogo representa personagem, obstáculos, itens e áudio com objetos contendo propriedades e métodos. A calculadora representa operações e dados de cálculo com objetos.

## 4.3 Escopo e estado

Variáveis declaradas dentro de funções têm escopo local. O jogo também possui dados compartilhados entre arquivos, como `velocidade`, `estadoAtual`, `canvas` e `ctx`.

A existência de estado compartilhado é um fato do código atual; não é, por si só, uma recomendação de arquitetura.

## 4.4 Módulos

A calculadora separa responsabilidades em arquivos. Há CommonJS (`require` e `module.exports`) no servidor e nos módulos Node.js, e ES Modules (`import` e `export`) no arquivo `encadeamento.mjs` e na interface.

Exemplo CommonJS:

```js
const { calcular } = require("./calcular.js");
module.exports = { calcular };
```

Exemplo ES Module:

```js
export async function escolherOperacao(estado, novaOperacao, solicitarCalculo) {
  // ...
}
```

**Encontrado no código:** arrays, objetos, métodos, estado compartilhado, CommonJS e ES Modules.

---

# 5. Backend com Node.js e HTTP

## 5.1 Servidor HTTP nativo

A calculadora usa `node:http` para criar um servidor. O servidor recebe requisições e decide o que fazer com base no método HTTP e no caminho da URL.

## 5.2 Rotas observadas

- `GET /`: entrega a página da calculadora;
- `GET /calculadora.js` e `GET /calculadora.css`: entrega arquivos públicos;
- `GET /api`: retorna uma mensagem de funcionamento;
- `POST /calcular`: recebe dados e calcula;
- `GET /api/calculos?usuario_id=...`: lista cálculos do usuário indicado.

O código usa `new URL(req.url, ...)` e consulta `url.pathname` e `url.searchParams`.

## 5.3 Requisição e resposta

Uma requisição possui método, caminho, cabeçalhos e, em alguns casos, corpo. A resposta possui status, cabeçalhos e corpo.

No endpoint `POST /calcular`, o corpo é interpretado como JSON. O servidor responde com JSON contendo o resultado ou uma mensagem de erro.

## 5.4 Métodos e códigos de status

Status observados nos testes e no servidor:
- `200`: requisição atendida;
- `400`: dados inválidos, JSON malformado ou erro de validação;
- `404`: caminho ou usuário não encontrado;
- `405`: método não reconhecido para a rota;
- `413`: corpo maior que o limite;
- `500`: falha ao listar cálculos.

## 5.5 Validação de entrada

O servidor verifica se o corpo é um objeto, se os dois valores são números finitos e se a operação está entre as permitidas. Também limita o corpo a 10 KB e verifica divisão por zero por meio da função de cálculo.

## 5.6 Assincronismo

O servidor usa callbacks para leitura de arquivos e `async/await` para operações que retornam Promises, como salvar no banco e listar cálculos.

## 5.7 Erros e avisos

O servidor captura falhas de persistência separadamente. O cálculo pode retornar sucesso mesmo se a gravação do histórico ou no MySQL falhar; nesse caso, a resposta contém avisos.

**Encontrado no código:** servidor HTTP nativo, rotas, métodos, JSON, status HTTP, validação, limite de corpo, `async/await` e tratamento de erros.

---

# 6. Banco de dados e SQL

## 6.1 Banco e tabelas

O arquivo `sql/esquema.sql` cria o banco `calculadora` e as tabelas `usuarios` e `calculos`.

A tabela `calculos` possui `usuario_id`, que referencia `usuarios.id` por uma chave estrangeira.

## 6.2 Chaves

- Chave primária (`PRIMARY KEY`): identifica cada registro.
- Chave estrangeira (`FOREIGN KEY`): relaciona um registro a outro.

As duas tabelas usam identificadores com `AUTO_INCREMENT`.

## 6.3 Tipos de coluna

O esquema usa `INT`, `VARCHAR` e `DECIMAL(10,2)`. Os campos de valores e resultado são decimais com duas casas.

## 6.4 Consultas observadas

Inserção:

```sql
INSERT INTO calculos
(usuario_id, valor1, valor2, operacao, resultado)
VALUES (?, ?, ?, ?, ?);
```

Consulta:

```sql
SELECT *
FROM calculos
WHERE usuario_id = ?
ORDER BY id DESC
LIMIT 5;
```

A aplicação usa `banco.execute` com parâmetros separados da instrução SQL. Isso evita montar a consulta concatenando diretamente os valores recebidos.

## 6.5 Pool de conexões e configuração

`banco.js` usa `mysql2/promise` e cria um pool de conexões. As configurações vêm de variáveis de ambiente carregadas com `dotenv`. O código valida as variáveis obrigatórias e a faixa da porta.

## 6.6 Relação com o backend

O módulo `calculos.js` separa operações de banco:
- `salvarCalculo`: insere cálculo e retorna `insertId`;
- `listarCalculos`: consulta os cinco registros mais recentes do usuário;
- `verificarUsuario`: verifica se existe usuário com o ID informado.

**Encontrado no código:** criação de banco/tabelas, tipos SQL, PK, FK, INSERT, SELECT, WHERE, ORDER BY, LIMIT, parâmetros, pool e variáveis de ambiente.

---

# 7. Testes e qualidade

## 7.1 Testes automatizados

O projeto da calculadora usa o módulo nativo `node:test` e `node:assert/strict`. O `package.json` define `npm test` para executar os arquivos de teste.

## 7.2 Casos testados

Os testes consultados cobrem:
- quatro operações matemáticas;
- divisão por zero e operação inválida;
- resultados não finitos;
- dados ausentes ou tipos inválidos;
- JSON malformado;
- corpo maior que o limite;
- rotas e métodos HTTP;
- query string;
- listagem e validação de usuário;
- INSERT e SELECT parametrizados;
- falhas e recuperação de conexão simuladas;
- gravações concorrentes no histórico;
- comportamento de interface com DOM simulado;
- encadeamento de operações.

## 7.3 Mocks

Alguns testes substituem temporariamente funções de arquivo, banco ou console. Isso permite testar o comportamento sem depender de uma gravação real ou de uma conexão real com o banco.

## 7.4 Limite da evidência

Ter testes no repositório demonstra que existem verificações automatizadas para os casos listados. Não demonstra, sozinho, que todos os cenários possíveis foram testados ou que o estudante consegue escrever os testes sem ajuda.

---

# 8. Assuntos que os repositórios não comprovam suficientemente

Os arquivos consultados não são evidência suficiente de domínio de:
- algoritmos e estruturas de dados além dos exemplos concretos;
- recursão;
- programação orientada a objetos com classes e herança;
- TypeScript;
- frameworks front-end ou back-end;
- autenticação e autorização completas;
- implantação/hospedagem em produção;
- testes de ponta a ponta em navegador real;
- modelagem avançada, JOINs, transações e índices avançados;
- segurança completa de aplicações.

Esses assuntos não devem ser incluídos como conhecimento já adquirido. Podem ser adicionados futuramente como conteúdo novo, claramente identificado.

---

# 9. Critério recomendado para avaliar cada resposta

A avaliação deve separar três capacidades:

1. **Reconhecer:** identifica o conceito, a sintaxe ou a finalidade.
2. **Compreender:** explica como funciona, por que foi usado e o que acontece em diferentes situações.
3. **Aplicar:** consegue resolver um problema, modificar ou escrever uma solução sem receber o código pronto.

Uma pessoa pode reconhecer e compreender um assunto, mas ainda precisar de apoio para aplicá-lo. O resultado deve preservar essa diferença.

## Observação sobre participação nos projetos

O estudante informou que sua participação foi mista: recebia códigos, estudava e procurava entendê-los antes de inserir no projeto, adaptando-os quando necessário. Portanto, o questionário não deve presumir autoria integral nem tratar o uso de código de referência como ausência de aprendizado. Deve medir o que a pessoa consegue explicar e fazer atualmente.

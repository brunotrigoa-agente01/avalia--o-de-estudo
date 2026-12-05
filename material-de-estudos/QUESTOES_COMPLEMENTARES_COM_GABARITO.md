# 60 questões complementares com respostas

Estas questões ampliam o banco inicial e priorizam interpretação e aplicação do código. As respostas são sugestões de referência: tente explicar o raciocínio com suas palavras antes de consultá-las.

## JavaScript no navegador e estado da interface

### C001 — Por que a calculadora guarda `valorAtual` como texto?
**Resposta:** Para permitir editar a entrada caractere por caractere, incluindo a vírgula decimal usada no visor. Antes de calcular, o texto é normalizado e convertido para número.

### C002 — O que faz `valorAtual.replace(',', '.')` antes de `Number(...)`?
**Resposta:** Troca o separador decimal da interface por um separador que o JavaScript interpreta como decimal. Por exemplo, `"2,5"` vira `"2.5"` e então `2.5`.

### C003 — Por que `digitarNumero` verifica `precisaLimparDisplay`?
**Resposta:** Depois de escolher uma operação ou mostrar um resultado, o primeiro dígito deve iniciar uma nova entrada em vez de ser acrescentado ao texto anterior.

### C004 — O que impede a função `adicionarDecimal` de colocar duas vírgulas?
**Resposta:** A verificação `!valorAtual.includes(',')`; a vírgula só é adicionada se ainda não estiver presente.

### C005 — O que ocorre quando se inverte o sinal de `valorAtual`?
**Resposta:** O texto é convertido em número, multiplicado por `-1` e convertido novamente para texto com vírgula decimal. A função ignora zero e a mensagem `"Error"`.

### C006 — A função `aplicarPorcentagem` calcula uma porcentagem relativa ao valor anterior?
**Resposta:** Não. No código atual, ela divide o número exibido por 100 e mostra o resultado com `%`. Não usa `valorAnterior` para calcular uma porcentagem relativa.

### C007 — Por que `atualizarVisor` usa o objeto `operador`?
**Resposta:** Para traduzir o identificador interno da operação (`add`, `divide` etc.) para o símbolo que aparece no visor.

### C008 — Qual é a função de `data-number`, `data-action` e `data-operation` no HTML?
**Resposta:** São atributos que identificam o valor ou a ação de cada botão. O JavaScript lê esses dados para registrar eventos sem depender do texto visível do botão.

### C009 — Por que o código reúne os botões em `botoesCalculadora`?
**Resposta:** Para poder habilitar ou desabilitar todos os botões da calculadora em conjunto enquanto uma operação assíncrona está em andamento.

### C010 — O que `textContent` faz em `atualizarDisplay`?
**Resposta:** Atualiza o texto do elemento do visor. Nesse uso, a aplicação apresenta texto sem interpretar o valor como marcação HTML.

## Lógica da calculadora, funções e assincronismo

### C011 — O que `calcular` retorna quando recebe `somar`, `subtrair`, `multiplicar` ou `dividir`?
**Resposta:** Retorna o resultado numérico da operação solicitada, desde que os dados sejam válidos e o resultado seja finito.

### C012 — Por que `calcular` lança um erro para operação desconhecida?
**Resposta:** Para não produzir um resultado silenciosamente incorreto quando o chamador envia um identificador que não corresponde às quatro operações aceitas.

### C013 — Qual é a diferença entre lançar um erro e retornar um objeto `{ erro: ... }`?
**Resposta:** `throw` interrompe o fluxo normal e transfere o controle ao `catch` mais próximo. Retornar um objeto é um retorno normal; o chamador teria de verificar esse objeto explicitamente.

### C014 — Como `escolherOperacao` encadeia `2 + 3 × 4` na ordem de entrada da calculadora?
**Resposta:** Ao escolher `×`, resolve primeiro a soma pendente `2 + 3`, guarda `5` como valor anterior e então registra a multiplicação. Ao confirmar, calcula `5 × 4`. Isso segue a sequência da calculadora, não a precedência matemática convencional.

### C015 — Por que `escolherOperacao` recebe `solicitarCalculo` como parâmetro?
**Resposta:** A função de encadeamento pode solicitar um cálculo sem estar acoplada diretamente ao `fetch` ou ao servidor. Isso também facilita testar a lógica fornecendo uma função substituta.

### C016 — O que `await callback()` garante em `executarComBloqueio`?
**Resposta:** A função espera a operação assíncrona terminar antes de entrar no `finally` e reabilitar os botões.

### C017 — Por que existe um bloco `finally` em `executarComBloqueio`?
**Resposta:** Para restaurar o estado dos botões mesmo se o callback terminar com erro.

### C018 — O que acontece com o estado da calculadora quando uma operação encadeada falha?
**Resposta:** `escolherOperacao` registra `"Error"`, limpa valor anterior e operação pendente, marca o visor para limpeza e retorna o estado; o erro também é registrado no console.

### C019 — Por que a interface usa `async/await` ao solicitar o resultado?
**Resposta:** A resposta HTTP chega de forma assíncrona. `await` permite aguardar a resposta antes de atualizar o visor e o estado subsequente.

### C020 — O que a fila `fila` de `historico.js` protege?
**Resposta:** Serializa as gravações do arquivo para que cada atualização espere a anterior, reduzindo o risco de duas gravações concorrentes sobrescreverem o histórico.

## Node.js, HTTP e API

### C021 — Como `criaServidor` decide qual resposta enviar?
**Resposta:** Examina o método HTTP e o caminho (`pathname`) da URL e encaminha a solicitação para o bloco correspondente à rota.

### C022 — Por que `server.js` cria uma `URL` com uma origem base?
**Resposta:** O objeto `URL` consegue separar com segurança o caminho e os parâmetros da requisição, mesmo quando `req.url` contém apenas o caminho relativo recebido pelo servidor.

### C023 — Por que os arquivos públicos ficam numa lista permitida?
**Resposta:** O servidor só serve os caminhos explicitamente mapeados, em vez de aceitar qualquer caminho fornecido pelo cliente como nome de arquivo.

### C024 — Por que o corpo da requisição é montado nos eventos `data` e `end`?
**Resposta:** O corpo HTTP pode chegar em partes. O servidor acumula os pedaços recebidos e só tenta interpretar o JSON quando o evento `end` indica que a transmissão terminou.

### C025 — Por que o servidor verifica o tamanho do corpo durante a leitura, além de olhar `content-length`?
**Resposta:** O cabeçalho pode estar ausente ou não ser suficiente para limitar os dados recebidos. A contagem dos pedaços permite interromper uma requisição que ultrapasse 10 KB durante a transmissão.

### C026 — Por que `Array.isArray(dados)` participa da validação?
**Resposta:** Arrays também são objetos em JavaScript. A verificação rejeita um array quando a API espera um objeto com propriedades como `valor1`, `valor2` e `operacao`.

### C027 — O que `Number.isFinite` verifica para `valor1` e `valor2`?
**Resposta:** Confirma que cada valor é um número finito, rejeitando textos, `NaN` e infinitos.

### C028 — Por que o servidor verifica a operação contra uma lista permitida?
**Resposta:** Garante que somente os quatro nomes de operação aceitos cheguem à função de cálculo.

### C029 — O que `JSON.parse(corpo)` pode lançar e como o servidor trata isso?
**Resposta:** Pode lançar erro se o texto não for JSON válido. O `catch` responde com status `400` e uma mensagem de JSON malformado.

### C030 — O que significa o status HTTP `413` nesse servidor?
**Resposta:** A requisição excedeu o limite de tamanho de corpo de 10 KB.

## Banco de dados, persistência e comandos

### C031 — Como a chave estrangeira liga `calculos` a `usuarios`?
**Resposta:** `calculos.usuario_id` referencia `usuarios.id`, relacionando cada cálculo ao usuário correspondente.

### C032 — Por que `usuario_id` em `calculos` é `NOT NULL`?
**Resposta:** O esquema exige que todo cálculo gravado esteja associado a um usuário.

### C033 — O que `AUTO_INCREMENT` faz para o `id`?
**Resposta:** Gera automaticamente um identificador crescente quando uma nova linha é inserida sem um ID explícito.

### C034 — O que significa `DECIMAL(10,2)` no esquema?
**Resposta:** É um número decimal com precisão total de até dez dígitos, dos quais dois ficam depois do separador decimal.

### C035 — Em que ordem os valores devem ser enviados para os `?` do `INSERT`?
**Resposta:** Na mesma ordem das colunas: `usuario_id`, `valor1`, `valor2`, `operacao` e `resultado`.

### C036 — O que `ORDER BY id DESC LIMIT 5` faz na consulta?
**Resposta:** Ordena as linhas do maior ID para o menor e limita o resultado às cinco primeiras, usadas como cálculos mais recentes.

### C037 — O que `WHERE usuario_id = ?` restringe?
**Resposta:** A consulta retorna somente as linhas associadas ao ID enviado como parâmetro.

### C038 — O que é um pool de conexões MySQL?
**Resposta:** Um gerenciador que mantém e reutiliza conexões com o banco, em vez de abrir uma nova conexão manualmente para cada consulta.

### C039 — Por que a porta em `DB_PORT` é validada entre 1 e 65535?
**Resposta:** Esse é o intervalo válido para números de porta TCP. A validação também exige um inteiro representado por dígitos.

### C040 — `UPDATE`, `DELETE` e `JOIN` são usados pelo fluxo atual da calculadora?
**Resposta:** Não aparecem nas consultas principais da aplicação descritas aqui. São comandos explicados na folha complementar de SQL para estudo, mas não devem ser confundidos com operações já usadas pelo fluxo atual.

## Jogo: loop, física, colisão e pontuação

### C041 — Qual é a diferença entre `atualiza()` e `desenha()` no jogo?
**Resposta:** `atualiza()` altera o estado da simulação; `desenha()` representa esse estado visualmente no Canvas.

### C042 — O que `requestAnimationFrame(roda)` faz?
**Resposta:** Solicita que o navegador chame `roda` novamente antes de um próximo quadro de desenho, mantendo o ciclo de animação.

### C043 — Por que o jogo usa `timestamp` em `roda(timestamp)`?
**Resposta:** Para medir o tempo entre quadros e alimentar o acumulador que decide quando executar cada passo fixo da simulação.

### C044 — O que acontece se uma aba ficar suspensa e depois voltar?
**Resposta:** O evento de mudança de visibilidade chama `reiniciaRelogioSimulacao`, que limpa o acumulador e o último quadro para evitar tentar recuperar um intervalo enorme de uma só vez.

### C045 — Por que `tempoDecorrido` é limitado?
**Resposta:** Para impedir que uma pausa longa produza um número excessivo de atualizações atrasadas e deixe o jogo tentando recuperar indefinidamente.

### C046 — Como o código determina que o personagem aterrissou?
**Resposta:** Compara a posição anterior e a nova com a altura do chão. Quando passa de estar no ar para tocar o chão, inicia o contador de animação de aterrissagem.

### C047 — O que a gravidade faz com `bloco.velocidade`?
**Resposta:** Soma `1.5` à velocidade vertical a cada atualização, gradualmente transformando o movimento ascendente em queda.

### C048 — Por que a velocidade de pulo é negativa?
**Resposta:** No sistema de coordenadas do Canvas, valores menores de `y` ficam mais acima. Uma velocidade vertical negativa move o personagem para cima.

### C049 — Como o personagem volta a poder pular após usar os pulos permitidos?
**Resposta:** Quando aterrissa, `bloco.atualiza()` redefine `qdtpulos` para zero.

### C050 — Por que as caixas de colisão não usam necessariamente a imagem inteira do obstáculo?
**Resposta:** Cada tipo define margens laterais e superiores para aproximar a área de colisão da parte visualmente relevante do sprite.

## Jogo: objetos, recursos e avaliação

### C051 — Como a colisão entre personagem e obstáculo muda o estado do jogo?
**Resposta:** Quando as comparações de sobreposição são verdadeiras, `estadoAtual` passa para `estadoDaTela.final`, a música para e o efeito de colisão é reproduzido.

### C052 — Como o jogador ganha pontos ao passar por um obstáculo?
**Resposta:** Quando o obstáculo sai completamente pela esquerda do Canvas, o código soma um ponto ao placar e remove o obstáculo da lista.

### C053 — Quando o jogo troca a velocidade dos obstáculos?
**Resposta:** Quando `somaPulo` fica maior que 10; o código escolhe uma velocidade disponível diferente da atual e exibe o aviso de mudança de nível.

### C054 — Como os itens coletáveis são escolhidos e pontuados?
**Resposta:** Um tipo é escolhido aleatoriamente entre moeda, diamante, estrela e coração; cada tipo tem um valor de pontos. A colisão soma esses pontos e remove o item.

### C055 — Por que `coletaveis.atualiza()` percorre o array de itens de trás para frente?
**Resposta:** Remover elementos com `splice` não desloca os índices ainda não processados quando a iteração avança para índices menores.

### C056 — Qual é a utilidade de testar `imagem.complete` antes de desenhar?
**Resposta:** Evita tentar desenhar uma imagem que ainda não terminou de carregar.

### C057 — O que o jogo desenha se a imagem de fundo não estiver pronta?
**Resposta:** Usa um retângulo preenchido com a cor de fundo como alternativa; o chão também tem uma alternativa desenhada com `fillRect`.

### C058 — Quando o recorde é salvo?
**Resposta:** Em `bloco.reset()`, se a pontuação atual superar o valor anterior, o jogo grava o novo recorde no `localStorage` e atualiza a variável `record`.

### C059 — Como o jogador inicia, reinicia e pula usando os controles existentes?
**Resposta:** Enter inicia ou reinicia; Espaço pula durante a partida; toque/ponteiro inicia ou reinicia e, durante a partida, aciona o pulo.

### C060 — O que é necessário testar manualmente no jogo além dos testes automatizados da calculadora?
**Resposta:** Jogar no navegador e conferir controles, colisões, animações, carregamento de imagens, áudio, redimensionamento, persistência de recorde e comportamento em diferentes tamanhos de tela. O repositório da calculadora tem testes automatizados; não foi identificado um comando de testes automatizados equivalente no jogo.

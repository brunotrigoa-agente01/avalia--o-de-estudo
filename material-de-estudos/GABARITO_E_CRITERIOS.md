# Gabarito e orientação de avaliação

Este arquivo resume as respostas de `BANCO_DE_QUESTOES.json`. As respostas explicadas das 60 questões complementares estão em `QUESTOES_COMPLEMENTARES_COM_GABARITO.md`; este documento também explica como interpretar os resultados.

## Gabarito resumido

| ID | Resposta |
|---|---|
| Q001 | B |
| Q002 | B |
| Q003 | C |
| Q004 | A |
| Q005 | B |
| Q006 | B |
| Q007 | B |
| Q008 | B |
| Q009 | B |
| Q010 | B |
| Q011 | A |
| Q012 | A |
| Q013 | B |
| Q014 | B |
| Q015 | C |
| Q016 | B |
| Q017 | B |
| Q018 | B |
| Q019 | A |
| Q020 | B |
| Q021 | B |
| Q022 | 12 |
| Q023 | A concatenação pode permitir injeção SQL. O projeto usa consulta parametrizada com `?` e envia o valor em um array separado. |


## Como aplicar a avaliação

1. Aplicar primeiro as questões básicas de cada área.
2. Aplicar as intermediárias para verificar leitura e interpretação.
3. Aplicar as avançadas para avaliar raciocínio, diagnóstico e decisões.
4. Nas questões abertas, avaliar a explicação, não apenas palavras-chave.
5. Registrar separadamente o nível de ajuda utilizado: sem ajuda, com dica, com consulta ou com código de referência.

## Rubrica por questão

- **0 — Não demonstrou:** resposta incorreta, em branco ou sem relação com o problema.
- **1 — Reconhece parcialmente:** identifica parte do conceito, mas confunde o funcionamento.
- **2 — Compreende:** explica corretamente o conceito e o fluxo principal.
- **3 — Aplica:** resolve uma situação nova ou justifica uma decisão com autonomia.

Questões objetivas podem ser corrigidas automaticamente, mas não medem sozinhas a capacidade de explicar ou aplicar. Para uma análise confiável, complemente-as com questões abertas e desafios práticos.

## Interpretação por área

Não converter imediatamente o percentual de acertos em uma nota geral de desenvolvedor. Primeiro calcule resultados por área e por dificuldade. Uma área sem questões respondidas deve ser marcada como **sem dados**, não como nível baixo.

## Sugestão inicial de níveis por área

- **Nível 1 — Contato inicial:** reconhece poucos conceitos e precisa de orientação frequente.
- **Nível 2 — Fundamentos em formação:** reconhece conceitos básicos e resolve exemplos familiares com apoio.
- **Nível 3 — Em desenvolvimento:** compreende fluxos comuns e adapta soluções conhecidas; ainda precisa de apoio em situações novas.
- **Nível 4 — Boa autonomia:** resolve problemas variados, explica decisões e identifica erros com pouca ajuda.
- **Nível 5 — Domínio consistente:** aplica com autonomia, compara alternativas, antecipa efeitos e valida a solução.

Essas descrições são uma proposta operacional inicial. Devem ser calibradas com os resultados reais, e não tratadas como certificação profissional.

## Questões que ainda precisam ser adicionadas

O banco atual é uma primeira versão. Ele cobre conceitos que aparecem diretamente nos dois projetos, mas ainda não avalia suficientemente:
- escrever uma função do zero;
- alterar uma regra do jogo e prever consequências;
- criar uma nova rota e validar entradas;
- escrever uma consulta SQL nova;
- depurar um bug apresentado em trecho de código;
- explicar oralmente uma decisão técnica.

Essas avaliações práticas podem ser adicionadas depois, sem misturar conteúdos que ainda não foram estudados.

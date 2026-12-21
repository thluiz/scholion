---
title: "Minha Retrospectiva 2026: IA como se não houvesse amanhã"
date: '2026-12-21T18:36:57+00:00'
category: webclip
summary: 'Fabio Akita resume 2026: maratona de agentes de código, benchmarks que confirmam a curva S das LLMs, projetos open source, o livro gratuito Competente o Suficiente e o sabático em 2027.'
tags: ["inteligencia-artificial", "agentes-de-codigo", "retrospectiva", "open-source"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "Minha Retrospectiva 2026: IA como se não houvesse amanhã"
    url: "https://akitaonrails.com/2026/12/20/minha-retrospectiva-2026-ia-como-se-nao-houvesse-amanha/"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/akitaonrails-com--minha-retrospectiva-2026-ia-como-se-nao-houvesse-amanha.md"
    kind: repo
---

Fabio Akita organiza por categorias o que fez em 2026: 15.079 contribuições no GitHub em doze meses e 165 artigos no blog, todos em português e inglês. Depois dos lançamentos de GPT-5.1 e Claude Opus 4.5 no fim de 2025, ele concluiu que os agentes de código tinham atingido maturidade prática e passou a programar com eles em tempo integral. Entre fevereiro e maio foram mais de 500 horas de software real, e o método resultante, chamado Agile Vibe Coding, é Extreme Programming clássico com pareamento de máquina.

Ele também testou com benchmarks próprios a hipótese de que as LLMs seguem uma curva S e estão perto do platô, comparou modelos comerciais e open-weight, comentou o que chama de dramas corporativos do mercado de IA e apresentou seus projetos, o portal Akita's AI Lair e o livro gratuito. Para 2027, anuncia a volta ao sabático, sem palestras nem podcasts.

## Fichamento

- A lição central da maratona é que programar com agentes exige mais disciplina de engenharia clássica do que programar à mão: em código bagunçado e sem testes, o agente copia os maus hábitos e multiplica a dívida técnica.
- O método Agile Vibe Coding reúne TDD rigoroso, integração contínua a cada commit, refatoração constante e escopo fechado. As instruções ficam versionadas no repositório my-skills e são distribuídas por symlinks para Claude Code, Codex, OpenCode, Kimi e Antigravity.
- Na esteira de manutenção de código aberto, todo PR externo é tratado como dado hostil contra prompt injection, e o julgamento fica separado da execução.
- Para o autor, a IA dá ganho de cinco a dez vezes ao sênior que sabe definir restrições e acelera o desastre de quem terceiriza o próprio raciocínio. O gargalo corporativo seria falta de especificação clara, de testes automatizados e de autonomia técnica.
- Com dados próprios e gastos de milhares de dólares, ele diz ter confirmado a curva S: o grande salto de raciocínio veio em 2024, 2025 barateou a conta com MoE e prompt caching, e 2026 colocou tudo dentro de agentes. Orienta ignorar seus posts de benchmark do primeiro semestre, hoje obsoletos.
- Entre os modelos comerciais, a qualidade de código convergiu no topo e a diferença passou a ser custo real de cache, velocidade e cota. No benchmark v5, o custo de API variou 95 vezes entre modelos aprovados de primeira. O Gemini 4 Argon gabaritou as 14 sabotagens no v4, e o Gemini 4 Neon virou seu titular diário.
- Na frente open-weight, modelos passaram a rodar inteiramente nos 32 GB de VRAM da RTX 5090 acima de 300 tok/s. O Muse Glimmer 1.5 da Meta, sob Apache 2.0, ficou com nota 100 na suíte v3 e virou o novo titular local. O ecossistema também saiu do monopólio chinês, com Inkling 2 Mini, Mistral 5 Nano e Ergo-1.0 da Amazon.
- Ele critica o que descreve como teatro político e contabilidade criativa dos laboratórios: lobby regulatório de Dario Amodei no IPO da Anthropic, provas matemáticas por força bruta, boatos de quebra de criptografia e financiamentos circulares ligados à Nvidia. Defende os pesos abertos como proteção contra a concentração de poder.
- O ai-memory, binário em Rust que mantém memória compartilhada em Markdown versionado em Git para vários agentes, passou de 17 mil estrelas e 240 contribuidores. O ai-jail, sandbox de kernel para agentes em Linux e macOS, tem quase 1.600 estrelas. O ai-usagebar monitora 38 provedores de IA com 124 contribuidores.
- Usando o projeto REA de engenharia reversa assistida por agentes, ele reconstruiu Colin McRae Rally (1998) em cerca de 230 mil linhas de Rust, extraiu o framework rea-launcher-sdk e criou 14 launchers que consertam 42 jogos clássicos, sem distribuir arquivos proprietários.
- O Akita's AI Lair reúne o conteúdo de IA em trilhas para empresas e céticos, estudantes e desenvolvedores, com podcasts, palestras e cortes curtos.
- O livro Competente o Suficiente tem mais de 500 páginas impressas, 22 capítulos, glossário de 146 termos e 320 referências. EPUB e PDF são gratuitos, e as edições físicas são vendidas a preço de custo, sem lucro para o autor.
- O autor relata mais de 100 mil seguidores no X, 110 mil no Instagram e 577 mil inscritos no YouTube, além de 18.397 assinantes e 45 edições da newsletter The M.Akita Chronicles. Para 2027, decidiu ficar longe de palestras e podcasts e voltar ao sabático.

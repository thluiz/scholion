---
title: "Interoperabilidade em Elixir: ports e bibliotecas ETF"
date: '2015-10-09T09:20:05-03:00'
category: note
summary: "Três anotações curtas de 2015 sobre interoperabilidade em Elixir: o papel dos ports e as bibliotecas do External Term Format em outras linguagens. Autoria desconhecida."
tags: ["elixir", "erlang", "interoperability", "ports"]
has_commentary: false
sources:
  - title: "My Elixirconf 2015 Austin Notes (gist de oldfartdeveloper)"
    url: "https://gist.github.com/oldfartdeveloper/75fbfec6bcd05d9a6462"
    kind: "repo"
---

Três trechos salvos no Evernote em 9 de outubro de 2015, com poucos minutos de diferença entre eles, sem indicação de origem:

> ports alone cover about 80% of interoperability use cases #elixir

> ports are a way of binding external OS processes to internal beam processes, so you can communicate with OS procs via messages

> ruby gem: erlang-etf
> clojure: clojure-erlastic
> python: python-erlastic
> node: node_erlastic
> many more ETF libs available

Autoria desconhecida. O assunto coincide com a palestra "Interoperability in Elixir", de James Smith, na ElixirConf US 2015 (Austin, 2 e 3 de outubro de 2015): as anotações de um participante publicadas no GitHub registram os mesmos pontos sobre ports (cobrir cerca de 80% dos casos, ligar a um processo externo) e as mesmas bibliotecas clojure-erlastic e node_erlastic, mas com outra redação, então a fonte exata dos trechos não foi confirmada.

Sobre a escolha entre ports e NIFs, ver [Elixir Native Interoperability – Ports vs. NIFs](/notes/elixir-native-interoperability-ports-vs-nifs).

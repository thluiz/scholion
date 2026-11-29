---
title: "Porque usar PostgreSQL (Se você ainda não o faz)"
date: '2015-12-23T11:57:39-03:00'
category: webclip
summary: 'Apresentação que contrasta comportamento de MySQL e PostgreSQL e exemplifica recursos avançados do PostgreSQL com consultas em JSONB, arrays, janelas, datas, views materializadas e introspecção.'
tags: ["postgresql", "banco-de-dados", "sql"]
has_commentary: false
generated_by: "openai/gpt-5.1"
sources:
  - title: "Porque usar PostgreSQL (Se você ainda não o faz)"
    url: "https://speakerdeck.com/fnando/porque-usar-postgresql-se-voce-ainda-nao-o-faz"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2015-12/speakerdeck-com--porque-usar-postgresql-se-voce-ainda-nao-o-faz.md"
    kind: repo
---

Apresentação em formato de slides que mostra diferenças de comportamento entre MySQL e PostgreSQL em validação de dados, transações e integridade, e depois ilustra recursos específicos do PostgreSQL com exemplos concretos de SQL. O autor demonstra consultas usando tipos avançados (jsonb, arrays, uuid, citext), constraints, funções de janela, CTEs, views materializadas e ferramentas de monitoramento, sugerindo PostgreSQL como opção mais rica e segura.

## Fichamento

- A apresentação tem 96 slides e é de autoria de Nando Vieira (@fnando).
- É feita uma comparação entre MySQL e PostgreSQL mostrando como cada um trata inserções inválidas em colunas de tipos texto, numérico e data.
- Em exemplo com MySQL, a tabela `foo` é criada com colunas de tamanho e precisão restritos, mas um `INSERT` com valores incompatíveis gera avisos e grava dados truncados ou zerados.
- Em PostgreSQL, a mesma definição de tabela faz com que inserções com texto longo, número fora da precisão ou data inválida resultem em erros e rejeição da linha.
- É mostrado o uso de `INSERT IGNORE` no MySQL, que registra o comando com avisos e não falha de imediato, exigindo alterar `sql_mode` para um comportamento mais restritivo.
- Há um exemplo em que uma tabela `users` no MySQL permite consultar `email = 0`, indicando comportamento permissivo com tipos na cláusula `WHERE`.
- A criação de tabela `articles` com engine MyISAM em MySQL demonstra que um `ROLLBACK` não desfaz alterações nesse tipo de tabela, gerando aviso sobre tabelas não transacionais.
- Um slide afirma que com PostgreSQL se obtém todos esses comportamentos desejáveis (integridade, transações etc.) e mais funcionalidades.
- A apresentação mostra consultas em um campo `jsonb` `preferences`, com operadores como `@>`, `->`, `?`, `?&` e `?|`, além de criação de índice GIN em expressão sobre o JSON.
- São exibidos exemplos de busca por usuários com preferências específicas, como newsletter habilitada, interesses que contenham determinada linguagem e chaves obrigatórias no JSON.
- É mostrado um conjunto de artigos com coluna `tags` do tipo array, contendo listas como `{javascript,rails,ruby}`.
- Uma CTE chamada `tags` usa `unnest(tags)` e `lower(...)` para transformar arrays em linhas e em seguida agrupar tags para contar ocorrências, simulando uma “tag cloud”.
- Demonstra-se o uso de extensão `uuid-ossp` para gerar IDs do tipo `uuid` como chave primária com `uuid_generate_v4()`.
- No mesmo exemplo de usuários com UUID, o campo `email` usa tipo `citext` com restrição `UNIQUE`, permitindo comparação de e‑mails sem distinção de maiúsculas e minúsculas.
- Uma tabela `events` é criada com constraint `CHECK (ends_at >= starts_at)` para garantir que a data de término não seja anterior à de início.
- Inserções em `events` mostram que um registro com `ends_at` menor que `starts_at` provoca erro de violação da constraint de checagem em PostgreSQL.
- A tabela `countries` guarda nome e população, e uma subconsulta seleciona países com população maior que a do Brasil, ordenados por nome.
- É apresentada uma consulta que retorna, a partir da tabela `users`, a contagem total de usuários, quantidade de contas removidas e quantidade de contas ativadas usando `SUM(CASE WHEN ...)`.
- Em seguida, a mesma estatística é reescrita usando agregações com `FILTER (WHERE ...)` em `COUNT(id)` para contas removidas e ativadas.
- Uma CTE `calendar` com `generate_series` é usada para gerar datas diárias do último mês, que são ligadas via `LEFT JOIN` à tabela `users` pela data de criação.
- Essa consulta com `calendar` e `users` calcula cadastros por dia no mês atual e serve de base para criar uma `MATERIALIZED VIEW subscription_stats`.
- Um slide mostra que, ao consultar `subscription_stats`, a contagem de um dia não muda após um novo `INSERT` em `users`, ilustrando que uma view materializada não atualiza automaticamente.
- A tabela `employees` é usada para listar salários com campos `id`, `name`, `salary` e `department`.
- Uma segunda consulta aplica `rank() OVER (PARTITION BY department ORDER BY salary DESC)` para exibir o ranking de salários dentro de cada departamento.
- Outra consulta exibe a quantidade de cadastros na última semana, com soma acumulada diária usando `sum(count(id)) OVER (ORDER BY created_at::date)`.
- Há um exemplo de contagem de artigos criados por dia no mês corrente, agrupando por `created_at::date`, o que gera uma série não contínua (somente dias com artigos).
- Em seguida, a mesma ideia de contagem de artigos por dia é reimplementada com uma CTE `calendar` e `generate_series`, produzindo uma série contínua de dias com contagem zero quando não há artigos.
- É mostrada uma consulta a `pg_stat_activity` exibindo campos como `datname`, `pid`, `usename`, `application_name`, `backend_start`, estado da conexão e a query atual.
- Uma consulta mais complexa combina `pg_locks` e `pg_stat_activity` para identificar processos bloqueados e bloqueadores, retornando PIDs, usuários, instruções SQL e aplicações envolvidas.
- A partir dessa query de locks, é criada uma view `pg_current_locks` para facilitar a visualização de bloqueios correntes.
- Um exemplo de transação abre `BEGIN`, faz `SELECT ... FOR UPDATE` em um usuário e depois tenta atualizar o mesmo registro a partir de outro terminal, que fica aguardando a transação.
- Enquanto a atualização aguarda, uma consulta à view `pg_current_locks` permite inspecionar quais locks estão ativos e qual sessão está bloqueando.
- Perto do final há um slide pedindo um resumo rápido (“AINDA É CEDO, PODE RESUMIR PARA MIM? ⏲ tl;dw”), sugerindo que a apresentação também deve ter uma síntese oral.
- O último slide exibe um agradecimento com “@fnando OBRIGADO.”

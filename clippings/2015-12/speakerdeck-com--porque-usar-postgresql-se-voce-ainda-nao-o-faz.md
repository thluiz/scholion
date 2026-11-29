---
url: "https://speakerdeck.com/fnando/porque-usar-postgresql-se-voce-ainda-nao-o-faz"
captured_at: "2015-12-23T11:57:39-03:00"
title: "Porque usar PostgreSQL (Se você ainda não o faz)"
domain: "speakerdeck-com"
---

## Transcript

96 slides

1.  ### [@fnando PORQUE USAR POSTGRESQL SE VOCÊ AINDA NÃO O FAZ.](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_0.jpg "Porque usar PostgreSQL (Se você ainda não o faz) @fnando PORQUE USAR POSTGRESQL SE VOCÊ AINDA NÃ...")
    
2.  ### [@fnando PORQUE USAR POSTGRESQL SE VOCÊ AINDA NÃO O FAZ.](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_1.jpg "Porque usar PostgreSQL (Se você ainda não o faz) @fnando PORQUE USAR POSTGRESQL SE VOCÊ AINDA NÃ...")
    
3.  ### [NANDO VIEIRA](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_2.jpg "Porque usar PostgreSQL (Se você ainda não o faz) NANDO VIEIRA")
    

13.  ### [INSERT INTO foo (text\_col, numeric\_col, date\_col) VALUES ("abc", 123.45, "LOL");](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_12.jpg "Porque usar PostgreSQL (Se você ainda não o faz) INSERT INTO foo (text_col, numeric_col, date_co...")
     
     CREATE TABLE foo ( text\_col VARCHAR(1), numeric\_col DECIMAL(1,1), date\_col DATE ); MYSQL Query OK, 1 row affected, 3 warnings (0.00 sec) SELECT \* FROM foo; +----------+-------------+------------+ | text\_col | numeric\_col | date\_col | +----------+-------------+------------+ | a | 0.9 | 0000-00-00 | +----------+-------------+------------+ 1 row in set (0.00 sec)
     
14.  ### [CREATE TABLE foo ( text\_col VARCHAR(1), numeric\_col DECIMAL(1,1), date\_col DATE](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_13.jpg "Porque usar PostgreSQL (Se você ainda não o faz) CREATE TABLE foo ( text_col VARCHAR(1), numeric...")
     
     ); INSERT INTO foo (text\_col) VALUES ('abc'); ERROR: 22001: value too long for type character varying(1) INSERT INTO foo (numeric\_col) VALUES (123.45); ERROR: 22003: numeric field overflow DETAIL: A field with precision 1, scale 1 must round to an absolute value less than 1. INSERT INTO foo (date\_col) VALUES ('LOL'); ERROR: 22007: invalid input syntax for type date: "LOL" POSTGRES
     
15.  ### [INSERT IGNORE INTO foo (text\_col, numeric\_col, date\_col) VALUES ("abc", 123.45,](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_14.jpg "Porque usar PostgreSQL (Se você ainda não o faz) INSERT IGNORE INTO foo (text_col, numeric_col, ...")
     
     "LOL"); Query OK, 1 row affected, 3 warnings (0.01 sec) SET global sql\_mode = "TRADITIONAL"; MYSQL Î Î INSERT INTO foo (text\_col) VALUES ("abc"); ERROR 1406 (22001): Data too long for column 'text\_col' at row 1 Dá para corrigir este comportamento… kinda. ¯\\\_(ϑ)\_/¯ INSERT INTO foo (numeric\_col) VALUES (123.45); ERROR 1264 (22003): Out of range value for column 'numeric\_col' at row 1 INSERT INTO foo (date\_col) VALUES ("LOL"); ERROR 1292 (22007): Incorrect date value: 'LOL' for column 'date\_col' at row 1
     

17.  ### [+----+------------------+ | id | email | +----+------------------+ | 1 |](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_16.jpg "Porque usar PostgreSQL (Se você ainda não o faz) +----+------------------+ | id | email | +----+...")
     
     john@example.com | | 2 | mary@example.com | +----+------------------+ 2 rows in set, 2 warnings (0.00 sec) SELECT \* FROM users; MYSQL +----+------------------+ | id | email | +----+------------------+ | 1 | john@example.com | | 2 | mary@example.com | +----+------------------+ 2 rows in set (0.00 sec) SELECT \* FROM users WHERE email = 0; http://fnando.me/1e1
     

19.  ### [CREATE TABLE articles ( content text not null ) ENGINE](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_18.jpg "Porque usar PostgreSQL (Se você ainda não o faz) CREATE TABLE articles ( content text not null )...")
     
     MyISAM; SHOW WARNINGS; MYSQL BEGIN; INSERT INTO articles (content) values ('Some text'); ROLLBACK; Query OK, 0 rows affected, 1 warning (0.02 sec) +---------+------+---------------------------------------------------------------+ | Level | Code | Message | +---------+------+---------------------------------------------------------------+ | Warning | 1196 | Some non-transactional changed tables couldn't be rolled back | +---------+------+---------------------------------------------------------------+ 1 row in set (0.01 sec) Î
     
20.  ### [COM POSTGRESQL VOCÊ TEM TUDO ISSO E MUITO MAIS!](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_19.jpg "Porque usar PostgreSQL (Se você ainda não o faz) COM POSTGRESQL VOCÊ TEM TUDO ISSO E MUITO MAIS!")
     

29.  ### [\# preferences->newsletter = true User.where("preferences @> ?", {newsletter: true}.to\_json) #](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_28.jpg "Porque usar PostgreSQL (Se você ainda não o faz) # preferences-&gt;newsletter = true User.where(&quot;pr...")
     
     preferences->interests = \["ruby", "javascript", "python"\] User.where("preferences -> 'interests' ? :language", language: "ruby") CREATE INDEX preferences\_interests\_on\_users ON users USING GIN ((preferences->'interests')) # preferences->twitter AND preferences->github User.where("preferences ?& array\[:keys\]", keys: \["twitter", "github"\]) # preferences->twitter OR preferences->github User.where("preferences ?| array\[:keys\]", keys: \["twitter", "github"\]) # preferences->state = "SP" AND preferences->city = "São Paulo" User.where("preferences @> ?", {city: "San Francisco", state: "CA"}.to\_json) Fazendo queries no campo jsonb
     

31.  ### [SELECT \* FROM articles; id | title | tags ----+----------------------------------------------------------+--------------------------------](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_30.jpg "Porque usar PostgreSQL (Se você ainda não o faz) SELECT * FROM articles; id | title | tags ----+...")
     
     1 | Using ES6 with Asset Pipeline on Ruby on Rails | {javascript,rails,ruby} 2 | Creating generators and executables with Thor | {ruby} 3 | Creating custom Minitest reporters | {ruby,testing} 4 | Using UUID with PostgreSQL and ActiveRecord | {rails,postgresql,activerecord} 5 | Using PostgreSQL and jsonb with Ruby on Rails | {rails,postgresql} 6 | Using PostgreSQL and hstore with Rails | {rails,postgresql} 7 | Using insensitive-case columns in PostgreSQL with citext | {rails,postgresql} 8 | Setting up Ember.js (ember-cli) with Rails | {rails,javascript} 9 | Setting up Ember.js with Rails | {rails,javascript} (9 rows) Selecione todos os posts
     

35.  ### [WITH tags AS ( SELECT lower(unnest(tags)) AS tag FROM articles](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_34.jpg "Porque usar PostgreSQL (Se você ainda não o faz) WITH tags AS ( SELECT lower(unnest(tags)) AS ta...")
     
     ) SELECT tag, count(tag) AS occurrences FROM tags GROUP BY tag Selecione as tags com contagem de ocorrências (tag cloud) tag | occurrences --------------+------------- postgresql | 4 rails | 7 activerecord | 1 javascript | 3 ruby | 3 testing | 1 (6 rows)
     

38.  ### [CREATE EXTENSION "uuid-ossp"; CREATE TABLE users ( id uuid PRIMARY](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_37.jpg "Porque usar PostgreSQL (Se você ainda não o faz) CREATE EXTENSION &quot;uuid-ossp&quot;; CREATE TABLE user...")
     
     KEY NOT NULL DEFAULT uuid\_generate\_v4(), email citext NOT NULL UNIQUE ); INSERT INTO users (email) VALUES ('john@example.com'); SELECT \* FROM users; id | email --------------------------------------+------------------ a38a3f0a-ce50-405a-804b-2c85379f1c5a | john@example.com (1 row)
     

46.  ### [CREATE TABLE events ( id serial NOT NULL PRIMARY KEY,](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_45.jpg "Porque usar PostgreSQL (Se você ainda não o faz) CREATE TABLE events ( id serial NOT NULL PRIMAR...")
     
     starts\_at timestamp NOT NULL, ends\_at timestamp NOT NULL CHECK (ends\_at >= starts\_at) ); INSERT INTO events (starts\_at, ends\_at) VALUES ('2015-11-28'::timestamp, '2015-11-27'::timestamp); INSERT INTO events (starts\_at, ends\_at) VALUES ('2015-11-28'::timestamp, '2015-11-29'::timestamp); ERROR: 23514: new row for relation "events" violates check constraint "events\_check" DETAIL: Failing row contains (2, 2015-11-28 00:00:00, 2015-11-27 00:00:00).
     

52.  ### [CREATE TABLE countries ( id serial PRIMARY KEY NOT NULL,](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_51.jpg "Porque usar PostgreSQL (Se você ainda não o faz) CREATE TABLE countries ( id serial PRIMARY KEY ...")
     
     name text NOT NULL, population bigint NOT NULL DEFAULT 0 ); SELECT name FROM countries WHERE population > (SELECT population FROM countries WHERE name = 'Brazil') ORDER BY name ASC; Exibir países mais populosos que o Brasil. name --------------- China India United States Indonesia (4 rows)
     

58.  ### [Exibir a quantidade de usuários total, removidos e que ativaram](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_57.jpg "Porque usar PostgreSQL (Se você ainda não o faz) Exibir a quantidade de usuários total, removido...")
     
     a conta. SELECT COUNT(id) AS total, SUM(CASE WHEN deleted\_at IS NOT NULL THEN 1 ELSE 0 END) AS deleted\_accounts, SUM(CASE WHEN activated\_at IS NOT NULL THEN 1 ELSE 0 END) AS activated\_accounts FROM users; total | deleted\_accounts | activated\_accounts -------+------------------+-------------------- 3000 | 311 | 2266 (1 row)
     
59.  ### [Exibir a quantidade de usuários total, removidos e que ativaram](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_58.jpg "Porque usar PostgreSQL (Se você ainda não o faz) Exibir a quantidade de usuários total, removido...")
     
     a conta. SELECT COUNT(id) AS total, COUNT(id) FILTER (WHERE deleted\_at IS NOT NULL) AS deleted\_accounts, COUNT(id) FILTER (WHERE activated\_at IS NOT NULL) AS activated\_accounts FROM users; total | deleted\_accounts | activated\_accounts -------+------------------+-------------------- 3000 | 311 | 2266 (1 row)
     

61.  ### [Quantidade de cadastros por dia nos últimos 30 dias WITH](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_60.jpg "Porque usar PostgreSQL (Se você ainda não o faz) Quantidade de cadastros por dia nos últimos 30 ...")
     
     calendar AS ( SELECT day::date FROM generate\_series( current\_date - interval '1 month', current\_date, INTERVAL '1 day' ) day ) SELECT day, count(id) AS count FROM calendar LEFT JOIN users ON created\_at::date = day WHERE date\_trunc('month', day) = date\_trunc('month', current\_date) GROUP BY day ORDER BY day; CREATE MATERIALIZED VIEW subscription\_stats AS
     
62.  ### [Quantidade de cadastros por dia nos últimos 30 dias SELECT](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_61.jpg "Porque usar PostgreSQL (Se você ainda não o faz) Quantidade de cadastros por dia nos últimos 30 ...")
     
     \* FROM subscription\_stats ORDER BY day DESC LIMIT 1; day | count ------------+------- 2015-11-26 | 250 (1 row) INSERT INTO users (created\_at) VALUES (current\_date); SELECT \* FROM subscription\_stats ORDER BY day DESC LIMIT 1; day | count ------------+------- 2015-11-26 | 250 (1 row)
     

66.  ### [Listar os salários SELECT \* FROM employees; id | name](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_65.jpg "Porque usar PostgreSQL (Se você ainda não o faz) Listar os salários SELECT * FROM employees; id ...")
     
     | salary | department ----+------+---------+------------ 1 | John | 4500.00 | accounting 2 | Mary | 5600.00 | sales 3 | Paul | 7700.00 | marketing 4 | Jane | 8400.00 | accounting 5 | Mark | 7400.00 | sales (5 rows)
     
67.  ### [Listar os salários, ordenando pelo ranking no departamento SELECT employees.\*,](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_66.jpg "Porque usar PostgreSQL (Se você ainda não o faz) Listar os salários, ordenando pelo ranking no d...")
     
     rank() OVER (PARTITION BY department ORDER BY salary DESC) FROM employees; id | name | salary | department | rank ----+------+---------+------------+------ 4 | Jane | 8400.00 | accounting | 1 1 | John | 4500.00 | accounting | 2 3 | Paul | 7700.00 | marketing | 1 5 | Mark | 7400.00 | sales | 1 2 | Mary | 5600.00 | sales | 2 (5 rows)
     
68.  ### [Exibir quantidade de cadastros na última semana SELECT created\_at::date, count(id),](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_67.jpg "Porque usar PostgreSQL (Se você ainda não o faz) Exibir quantidade de cadastros na última semana...")
     
     sum(count(id)) OVER (ORDER BY created\_at::date) AS acc\_count FROM users WHERE created\_at > current\_date - interval '1 week' GROUP by created\_at::date; created\_at | count | acc\_count ------------+-------+----------- 2015-11-19 | 154 | 154 2015-11-20 | 143 | 297 2015-11-21 | 152 | 449 2015-11-22 | 140 | 589 2015-11-23 | 125 | 714 2015-11-24 | 126 | 840 2015-11-25 | 160 | 1000 (7 rows)
     

71.  ### [SELECT created\_at::date AS day, count(id) AS count FROM articles WHERE](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_70.jpg "Porque usar PostgreSQL (Se você ainda não o faz) SELECT created_at::date AS day, count(id) AS co...")
     
     date\_trunc('month', created\_at) = date\_trunc('month', current\_date) GROUP by created\_at::date ORDER BY day; day | count ------------+------- 2015-11-02 | 1 2015-11-04 | 2 2015-11-05 | 1 ... 2015-11-17 | 1 2015-11-23 | 1 (11 rows) Exibir quantidade de artigos criados por dia (não contínuo)
     
72.  ### [WITH calendar AS ( SELECT day::date FROM generate\_series( current\_date -](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_71.jpg "Porque usar PostgreSQL (Se você ainda não o faz) WITH calendar AS ( SELECT day::date FROM genera...")
     
     interval '1 month', current\_date, INTERVAL '1 day' ) day ) SELECT day, count(id) AS count FROM calendar LEFT JOIN articles ON created\_at::date = day WHERE date\_trunc('month', day) = date\_trunc('month', current\_date) GROUP BY day ORDER BY day; day | count ------------+------- 2015-11-01 | 0 2015-11-02 | 1 2015-11-03 | 0 2015-11-04 | 2 2015-11-05 | 1 2015-11-06 | 0 2015-11-07 | 2 2015-11-08 | 1 2015-11-09 | 1 2015-11-10 | 1 2015-11-11 | 1 ... 2015-11-23 | 1 2015-11-24 | 0 2015-11-25 | 0 2015-11-26 | 0 (26 rows) Exibir quantidade de artigos criados por dia (contínuo)
     

75.  ### [SELECT \* FROM pg\_stat\_activity; -\[ RECORD 1 \]----+-------------------------------- datid |](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_74.jpg "Porque usar PostgreSQL (Se você ainda não o faz) SELECT * FROM pg_stat_activity; -[ RECORD 1 ]--...")
     
     812156 datname | test pid | 50661 usesysid | 10 usename | fnando application\_name | psql client\_addr | \[NULL\] client\_hostname | \[NULL\] client\_port | -1 backend\_start | 2015-11-26 09:45:40.544477-02 xact\_start | 2015-11-26 16:26:30.917594-02 query\_start | 2015-11-26 16:26:30.917594-02 state\_change | 2015-11-26 16:26:30.917644-02 waiting | f state | active backend\_xid | \[NULL\] backend\_xmin | 2222027 query | SELECT \* FROM pg\_stat\_activity;
     

80.  ### [SELECT blocked\_locks.pid AS blocked\_pid, blocked\_activity.usename AS blocked\_user, blocking\_locks.pid AS blocking\_pid,](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_79.jpg "Porque usar PostgreSQL (Se você ainda não o faz) SELECT blocked_locks.pid AS blocked_pid, blocke...")
     
     blocking\_activity.usename AS blocking\_user, blocked\_activity.query AS blocked\_statement, blocking\_activity.query AS current\_statement\_in\_blocking\_process, blocked\_activity.application\_name AS blocked\_application, blocking\_activity.application\_name AS blocking\_application FROM pg\_catalog.pg\_locks blocked\_locks JOIN pg\_catalog.pg\_stat\_activity blocked\_activity ON blocked\_activity.pid = blocked\_locks.pid JOIN pg\_catalog.pg\_locks blocking\_locks ON blocking\_locks.locktype = blocked\_locks.locktype AND blocking\_locks.DATABASE IS NOT DISTINCT FROM blocked\_locks.DATABASE AND blocking\_locks.relation IS NOT DISTINCT FROM blocked\_locks.relation AND blocking\_locks.page IS NOT DISTINCT FROM blocked\_locks.page AND blocking\_locks.tuple IS NOT DISTINCT FROM blocked\_locks.tuple AND blocking\_locks.virtualxid IS NOT DISTINCT FROM blocked\_locks.virtualxid AND blocking\_locks.transactionid IS NOT DISTINCT FROM blocked\_locks.transactionid AND blocking\_locks.classid IS NOT DISTINCT FROM blocked\_locks.classid AND blocking\_locks.objid IS NOT DISTINCT FROM blocked\_locks.objid AND blocking\_locks.objsubid IS NOT DISTINCT FROM blocked\_locks.objsubid AND blocking\_locks.pid != blocked\_locks.pid JOIN pg\_catalog.pg\_stat\_activity blocking\_activity ON blocking\_activity.pid = blocking\_locks.pid WHERE NOT blocked\_locks.GRANTED http://fnando.me/1ef CREATE VIEW pg\_current\_locks AS ( );
     
81.  ### [BEGIN; SELECT \* FROM users WHERE id = 1 FOR](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_80.jpg "Porque usar PostgreSQL (Se você ainda não o faz) BEGIN; SELECT * FROM users WHERE id = 1 FOR UPD...")
     
     UPDATE; \_terminal 1 UPDATE users SET site = 'http://example.com' WHERE id = 1; => Waiting on transaction \_terminal 2 SELECT \* FROM pg\_current\_locks; => View locks \_terminal 1
     

90.  ### [AINDA É CEDO, PODE RESUMIR PARA MIM? ⏲ tl;dw](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_89.jpg "Porque usar PostgreSQL (Se você ainda não o faz) AINDA É CEDO, PODE RESUMIR PARA MIM? ⏲ tl;dw")
     

96.  ### [@fnando OBRIGADO.](https://files.speakerdeck.com/presentations/6b59b4ca55e54e01ba95c99007260194/slide_95.jpg "Porque usar PostgreSQL (Se você ainda não o faz) @fnando OBRIGADO.")

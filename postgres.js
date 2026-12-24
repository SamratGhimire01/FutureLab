// The PostgreSQL path. Level m = must learn, g = good to know, r = just recognise. The levels are a judgement for fraud, data and backend work.
// T(id, level, plan week, title, why, know, task, links). A number as task = the project task of that week in PG (lessons_3.js). Links have the same shape as in lessons.
// Never rename an id or reorder a know list: progress is stored under ml.day["pg-<id>"]. New topics go at the end of their level.
window.SQLT = {};
const T = (id, lvl, w, title, why, know, task, links) => (SQLT[id] = { id, lvl, w, title, why, links,
  know, build:[typeof task === "number" ? PG[task][3] : task].filter(Boolean), pg:typeof task === "number" ? task : 0, out:"You can do it again tomorrow from an empty file." });

// ----- must learn -----
T("start","m",1,"Connect and look around","You cannot work with a database you cannot open. psql is on every server.",
  ["I can connect with psql, list tables with \\dt and describe one with \\d","I can say what a server, a database, a schema and a table are"],
  "Create a database called lab. Connect with psql. Create one table, then look at it with \\dt and \\d. Run a .sql file with \\i.",
  [["v.pg100","The whole video.",0],["p.psql","Only the examples at the end, and the list of backslash commands when you need it.",10],["v.pgfull","A full beginner course. Use it only for a part you miss.",0,"x"]]);
T("types","m",1,"Data types","A wrong type gives wrong money sums and wrong times.",
  ["I use numeric (or whole cents) for money, never real or double precision","I use timestamptz for a moment in time, and I know why"],
  "Add 0.1 ten times as double precision and as numeric, and compare the results. Then store one moment as timestamptz and show it in two time zones.",
  [["v.pgtypes","The whole video.",0],["p.types","Only the overview table.",5],["p.dont","Only the parts on date/time storage and on money.",10]]);
T("select","m",1,"SELECT, WHERE, ORDER BY, LIMIT","Every other query is built on these.",
  ["I know the logical order: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT","I can filter with IN, BETWEEN, LIKE, AND, OR and brackets"],
  "In PaySim: the 20 largest TRANSFER payments of steps 1 to 24, largest first. Then the same without fraud.",
  [["v.selbaraa","SELECT, WHERE and ORDER BY. The database is a different one, but this part is the same.",[127,1507]],["p.select","The whole page (short).",5],["x.basic","Solve the first 6.",25]]);
T("keys","m",2,"Keys and constraints","The database must refuse bad data, because your code will miss some.",
  ["I can explain primary key, foreign key, UNIQUE, NOT NULL and CHECK","I know what happens when I delete a parent row that has children"],2,
  [["v.fkey","The whole video.",0],["r.pgcon","Check, not-null, unique, primary and foreign keys.",15]]);
T("joins","m",3,"Joins","Fraud data is always in several tables, and a wrong join doubles rows without a warning.",
  ["I can choose between INNER, LEFT and FULL JOIN","I check the row count before and after, and I can explain why rows double"],3,
  [["v.joins6","The whole video.",0],["r.pgjoin","The whole page.",10],["x.joins","Solve the first 5.",25]]);
T("window","m",4,"Window functions","Almost every fraud feature is 'what did this card do before now?'",
  ["I can use PARTITION BY, ORDER BY and a frame, and explain ROWS against RANGE","I can use ROW_NUMBER, LAG and a running sum without looking"],4,
  [["v.wincolt","The whole video.",0],["r.pg10","The whole page.",10],["r.rollavg","Solve it.",15],["v.winintro","A second explanation.",0,"x"]]);
T("group","m",5,"GROUP BY, HAVING and FILTER","Fraud rate per product, per hour, per country: all of it is grouping.",
  ["I know that WHERE filters rows and HAVING filters groups","I can count several cases in one query with FILTER"],5,
  [["v.grouph","The whole video.",0],["p.agg","The whole page.",5],["x.agg","Solve the first 6.",25]]);
T("subq","m",6,"Subqueries and EXISTS","'Customers who never had a chargeback' is a NOT EXISTS question.",
  ["I can write EXISTS and NOT EXISTS, and say when I prefer them to a join","I know that NOT IN returns nothing when the list contains a NULL"],
  "Find receivers who got money but never sent any, once with NOT EXISTS and once with LEFT JOIN ... IS NULL. Compare the counts. Then put one NULL in the list and see NOT IN fail.",
  [["v.exists","The whole video.",0],["p.subq","EXISTS, IN and NOT IN.",10]]);
T("python","m",7,"Python and PostgreSQL, safely","Your API and your training code both talk to the database.",
  ["I pass values as parameters and can show what SQL injection does","I know when psycopg commits and when it rolls back"],7,
  [["v.inject","The whole video.",0],["v.pydpsy","The whole video.",0],["r.psyparam","Passing parameters and the danger of SQL injection.",10],["p.psytx","Only the first part, on transactions and commit.",10]]);
T("dates","m",8,"Dates and times","Time windows, months and label delays all depend on this.",
  ["I can use date_trunc, intervals and extract","I write time ranges as >= start and < end, not BETWEEN"],
  "Turn TransactionDT into a timestamptz from a start date you choose. Get payments per day and per hour of day. Then get the last 7 days before a given moment.",
  [["v.datetrunc","The whole video.",0],["p.dates","Only the table of operators, and the parts on EXTRACT and date_trunc.",15],["x.date","Solve the first 4.",20]]);
T("dml","m",9,"INSERT, UPDATE, DELETE, upsert","This is how the live system writes, and requests get repeated.",
  ["I run the WHERE as a SELECT first, before any UPDATE or DELETE","I can write ON CONFLICT DO UPDATE and explain EXCLUDED"],9,
  [["v.upsert","The whole video.",0],["r.pgins","The ON CONFLICT part and its examples.",10],["p.returning","The whole page (short).",5],["x.upd","Solve the first 6.",20]]);
T("index","m",10,"Indexes","An index can turn seconds into milliseconds. The wrong ones only slow down writes.",
  ["I can explain a B-tree index to a friend, and what it costs","I know why an index is not used on a small table, or when most rows match"],
  "On PaySim, time one lookup by nameDest without and with an index. Then time 100,000 inserts with 0 and with 4 indexes.",
  [["v.idxjane","The whole video.",0],["p.idx","The whole page (short).",10]]);
T("explain","m",10,"EXPLAIN ANALYZE","Without it you are guessing why a query is slow.",
  ["I can read a plan from the inside out, and compare estimated with real rows","I know Seq Scan, Index Scan, Bitmap Scan, Nested Loop and Hash Join"],10,
  [["v.explain","The whole video.",0],["v.explain2","How to read a plan.",[125,572]],["r.pgexplain","The first examples and the part on EXPLAIN ANALYZE.",15]]);
T("design","m",11,"Designing tables","A good design prevents bugs that no query can repair.",
  ["I can explain 1NF, 2NF and 3NF with one fraud example","I can design customers, cards, payments, labels and alerts, with keys"],
  "Draw that schema, create it, and insert 5 rows in each table. Then find one fact that is stored twice and remove it.",
  [["v.normal","Up to the end of third normal form.",[0,1229]],["p.ddl","The whole page (short).",10]]);
T("cte","m",13,"WITH: readable long queries","Interviewers and teammates read your steps, not one giant query.",
  ["I can split a query into named steps","I know what AS MATERIALIZED changes"],13,
  [["v.cte","The whole video.",0],["r.pgwith","SELECT in WITH, and the part on materialization.",15]]);
T("null","m",14,"NULL","NULL is the most common reason for a quietly wrong number.",
  ["I know that NULL = NULL is not true, and I use IS NULL and IS DISTINCT FROM","I know which functions skip NULL, and how count(*) differs from count(column)"],14,
  [["v.nulls","The whole video.",0],["r.pgcond","COALESCE and NULLIF.",5],["p.cmp","Only the part on IS NULL and IS DISTINCT FROM.",10]]);
T("asof","m",16,"What did we know at that time?","A feature or label from the future makes a model look good and then fail.",
  ["I can join only the labels that were known on a given date","I can write a test that finds a row from the future"],16,
  [["p.select2","Only the FROM clause and the DISTINCT ON part.",15]]);
T("migr","m",17,"Changing a live table","Tables change while people use them. A careless ALTER can block everyone.",
  ["I keep every change as a numbered script in git","I know that ALTER TABLE takes a lock, and that CREATE INDEX CONCURRENTLY lets writes continue"],
  "Write 001_create.sql, 002_add_model_version.sql and 003_index.sql. Run them on an empty database, in order. Use CREATE INDEX CONCURRENTLY in the last one.",
  [["v.migr","The whole video.",0],["p.alter","The whole page.",10],["v.alembic","The same with Alembic and FastAPI.",0,"x"]]);
T("dups","m",19,"Finding and removing duplicates","Repeated payments are both a data problem and a fraud signal.",
  ["I can mark duplicates with ROW_NUMBER and keep exactly one","I can add a UNIQUE constraint so that it does not happen again"],19,
  [["r.dllag","LAG, as a reminder.",10],["r.pgwin","row_number, rank and lag in the table.",5]]);
T("tx","m",20,"Transactions","Money must move completely or not at all.",
  ["I can explain ACID with a money transfer","I keep transactions short, and I know why"],20,
  [["v.acid","The whole video.",0],["r.pgtx","The whole page (short).",10]]);
T("multi","m",21,"Multicolumn and partial indexes","One index in the right column order can replace three.",
  ["I put equality columns first and the range column last","I can write a partial index for the few rows I really search, such as open alerts"],21,
  [["v.partial","The whole video.",0],["r.pgidx","The whole page (short).",10],["p.partial","The first two examples.",10]]);
T("mvcc","m",21,"Many users at once: MVCC and isolation","It explains why readers do not wait for writers, and why two correct programs can give a wrong balance.",
  ["I can explain that UPDATE writes a new row version","I know Read Committed (the default), Repeatable Read and Serializable, and what each still allows"],
  "Open two psql windows. In one, start a transaction and change a row without COMMIT. Read it in the other. Repeat with REPEATABLE READ and write down what you saw.",
  [["v.iso","The whole video.",0],["v.mvcc","The whole video.",0],["p.iso","Read Committed and Repeatable Read.",15]]);
T("lock","m",22,"Locks and deadlocks","Two workers must not handle the same alert.",
  ["I can use SELECT ... FOR UPDATE, and SKIP LOCKED for a work queue","I can explain a deadlock, and avoid it by always locking in the same order"],
  "Use two psql windows and two accounts. Make a deadlock on purpose and read the error. Then fix it by locking in the same order.",
  [["v.locks","Row locks and FOR UPDATE.",[1710,1980]],["v.locks2","Deadlocks.",[2520,2760]],["p.locks","Only row-level locks and deadlocks.",15]]);
T("vacuum","m",23,"VACUUM and ANALYZE","Without them tables grow and plans get worse. It is a favourite interview question.",
  ["I know what a dead row is and what autovacuum does","I know that VACUUM FULL locks the table, and that ANALYZE updates statistics"],
  "Update every row of a 1M-row table twice. Look at n_dead_tup in pg_stat_user_tables and at the table size. Run VACUUM and look again.",
  [["v.vacuum","The whole video.",0],["p.vacuum","Up to the end of the part on planner statistics.",15]]);
T("backup","m",25,"Backup and restore","One day you will delete the wrong table.",
  ["I can back up with pg_dump and restore into a new database","I test a restore; an untested backup does not count"],25,
  [["v.dump","The whole video.",0],["r.pgdump","Up to the restore part.",10]]);
T("slow","m",28,"Fixing a slow query","This is the PostgreSQL skill that people pay for.",
  ["I follow the same steps: measure, read the plan, find the biggest step, change one thing, measure again","I know five usual causes: no index, a function on the column, old statistics, too many rows returned, one query per row from Python"],
  "Take your slowest query. Write the time before, the plan, the cause, one change, and the time after. Do it for 3 queries.",
  [["v.fast","The whole video.",0],["x.luke","Only the page on paging without OFFSET.",10],["r.pgstat","Single-column statistics.",10],["v.optim","A longer example.",0,"x"]]);
T("roles","m",29,"Roles and rights","Customer data is private. Give each program only what it needs.",
  ["I can create a login role and give it only SELECT on one table","My API never connects as the superuser"],29,
  [["v.grant","The whole video.",0],["r.pgpriv","Up to the list of privileges.",10],["v.roles","A deeper talk.",0,"x"]]);

// ----- good to know -----
T("json","g",6,"JSONB","For data whose shape changes, such as reason codes and API answers.",["I can read a field with ->> and expand a list","I know when a normal column is better"],6,[["v.jsonb","The whole video.",0],["r.pgjson","The introduction and the examples.",10]]);
T("docker","g",8,"PostgreSQL in Docker","The same database on every machine.",["I can keep the data in a volume","My password comes from an environment variable"],8,[["r.pgdock","How to start it, and where the data lives.",10]]);
T("stats","g",11,"Statistics in SQL","Median and percentiles without leaving the database.",["I can use percentile_cont, stddev and corr"],11,[["r.pgagg","The statistical and ordered-set tables.",10]]);
T("setops","g",12,"UNION, INTERSECT, EXCEPT","Compare two lists of alerts.",["I know UNION removes duplicates and UNION ALL does not"],12,[["v.setops","The whole video.",0],["r.pgset","The whole page (short).",5]]);
T("strings","g",15,"Text and patterns","Clean names, find similar merchants.",["I can use LIKE, ILIKE, split_part and a simple regular expression"],"Clean 10 messy merchant names with lower, trim and regexp_replace. Count how many different names are left.",[["p.match","LIKE, and the short part on POSIX regular expressions.",10],["x.string","Solve the first 4.",20]]);
T("views","g",17,"Views","One definition, used by training and reports.",["I can create a view and say why it does not store data"],17,[["r.pgview","The whole page (short).",5]]);
T("matview","g",18,"Materialized views","Fast dashboards from slow queries.",["I can refresh one, and I know it is old until I do"],18,[["v.matview","The whole video.",0],["r.pgmat","The first half.",10]]);
T("topn","g",22,"Top N per group, and LATERAL","The 50 worst alerts per day, or the last 3 payments per card.",["I can do it with ROW_NUMBER, and with LATERAL"],22,[["v.lateral","The whole video.",0],["r.pgtab","Only LATERAL subqueries.",10]]);
T("pool","g",24,"Connection pools","Each connection is a process on the server, so an API must share them.",["I know why 1,000 open connections are a problem","I can say what PgBouncer does"],"Open 20 connections from Python and see them in pg_stat_activity. Then do the same work with a pool of 5.",[["v.pool","The whole video.",0],["p.psypool","The introduction and the first example.",10]]);
T("pgstat","g",27,"Finding slow queries","pg_stat_statements shows which query costs the most time in total.",["I can find the 5 most expensive queries of a database"],"Turn on pg_stat_statements, run your project, and list the 5 queries with the highest total time.",[["v.pgss","The whole video.",0],["p.pgss","The introduction and the main columns.",10]]);
T("recur","g",30,"Recursive queries","Follow money from account to account.",["I can walk along edges and stop at a depth"],30,[["v.recur","The whole video.",0],["r.pgrec","Solve the first exercise.",20]]);
T("copy","g",31,"Loading a lot of data","COPY is much faster than one INSERT per row.",["I load into a staging table first, then check, then move"],31,[["r.pgcopy","The description and the examples.",10],["p.psycopy","The first example.",5]]);
T("func","g",31,"Functions","Small rules that live next to the data.",["I can write one SQL function and one PL/pgSQL function","I keep big logic in Python, where I can test it"],"Write is_night(timestamptz) that returns true from 00:00 to 05:00 in Kathmandu time. Use it in a query.",[["v.func","The whole video.",0],["p.func","The first two examples.",10]]);
T("trigger","g",32,"Triggers and audit logs","Auditors ask who changed what, and when.",["I can write a trigger that logs every change of one table"],"Create decisions and decisions_log. A trigger saves the old value, the new value, the user and the time of each UPDATE.",[["v.trigger","The whole video.",0],["p.trigger","The first example and the audit example.",15]]);
T("gin","g",33,"Other index types","GIN for JSONB and text, BRIN for huge tables sorted by time.",["I can say when B-tree is not enough"],"Add a GIN index to your reason codes and find all rows with one reason. Compare the plan before and after.",[["p.idxtypes","The whole page.",10]]);
T("part","g",34,"Partitions","Very large tables, cut by month.",["I can say when it helps and when it only adds work"],34,[["v.part","The whole video.",0],["r.pgpart","The overview and the example.",15]]);

// ----- just recognise: one sentence each is enough -----
T("wal","r",18,"Write-ahead log (WAL)","Every change goes to a log first, so a crash loses nothing that was committed.",["I can say it in one sentence"],"",[["v.wal","The whole video.",0,"x"],["p.wal","The whole page (short).",5]]);
T("repl","r",19,"Replication","Copies of the database for safety and for reading. Streaming copies everything; logical copies chosen tables.",["I can say it in one sentence"],"",[["p.repl","Only the introduction.",5],["v.repl","See it set up.",0,"x"]]);
T("pitr","r",25,"Point-in-time recovery","Go back to one minute before a mistake, with a base backup and the WAL.",["I can say it in one sentence"],"",[["p.pitr","Only the introduction.",5]]);
T("rls","r",29,"Row-level security","A rule that lets each user see only their own rows.",["I can say it in one sentence"],"",[["p.rls","The first part.",5],["v.rls","See it set up.",0,"x"]]);
T("fts","r",33,"Full-text search","Search for words in long text, with ranking.",["I can say it in one sentence"],"",[["v.fts","The whole video.",0]]);
T("vector","r",34,"pgvector","Stores embeddings and finds similar ones: used in AI search.",["I can say it in one sentence"],"",[["v.vector","The whole video.",0]]);
T("fdw","r",31,"Foreign data wrappers","Query another database as if its tables were here.",["I can say it in one sentence"],"",[["p.fdw","The introduction.",5]]);
T("merge","r",9,"MERGE","Insert, update or delete in one command. For most cases ON CONFLICT is simpler.",["I can say it in one sentence"],"",[["p.merge","Only the examples.",5]]);
T("parallel","r",28,"Parallel queries","Several workers read one big table; you see Gather in the plan.",["I can say it in one sentence"],"",[["p.parallel","The introduction.",5]]);
T("memory","r",28,"Memory settings","shared_buffers is the cache; work_mem is the memory for each sort or hash.",["I can say it in one sentence"],"",[["p.memory","Only shared_buffers and work_mem.",5]]);

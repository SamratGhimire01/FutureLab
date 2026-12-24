// Daily lessons, Phase 1 (weeks 1-10), days 1-6. Day 7 (gate day) is built by the app from curriculum.js.
// D(week, day, title, links, know, build, out, ticks)
//   links: [key in links.js, what exactly to look at, minutes (pages) or [start,end] seconds (part of a video) or 0 (whole video), "x" = extra, only if you have time]
//   ticks: the week's checklist items this day completes. Never reorder days, know or build lists: progress is keyed by position.
window.LESSONS = window.LESSONS || {};
window.D = (w, d, title, links, know, build, out, ticks = []) => (window.LESSONS[`${w}-${d}`] = { title, links, know, build, out, ticks });

// ===== WEEK 1: messy data =====
D(1,1,"Project skeleton and the messy file",
  [["r.paysim","Read the column descriptions, then download the CSV (free Kaggle account).",10],["v.venv","The whole video: create, activate, freeze, delete an environment.",0],["r.pdsql","Only if Pandas feels rusty: SELECT, WHERE, GROUP BY, JOIN side by side.",15,"x"]],
  ["A venv keeps each project's packages separate; requirements.txt lets anyone rebuild it","Raw data is never edited or committed: data/ goes in .gitignore","PaySim: 1 step = 1 hour; nameOrig sends, nameDest receives, isFraud is the label","Why you do not read the corruption script: finding the damage is the exercise"],
  ["From memory, no old code: make the folder p1-fraud-features with data/, src/, tests/, README.md, requirements.txt and .gitignore, then git init","Create and activate .venv; install pandas, pytest and a Postgres driver (psycopg)","Put the PaySim CSV in data/","Make the messy file without opening the script: python3 '<Future Lab folder>/tools/corrupt_paysim.py' data/<paysim file>.csv data/messy_1m.csv","Load messy_1m.csv and print only its shape. Make your first commit (no data in it)"],
  "A clean repo with one commit, and messy_1m.csv sitting in data/ untracked.",["d0"]);
D(1,2,"Find every problem, then clean",
  [["v.pdclean","Watch AFTER your first hour with no lookups: missing values and casting types.",0],["r.pdmissing","Only the part on how missing values behave in sums and comparisons.",10]],
  ["Look before you fix: info(), describe(), isna().sum(), duplicated().sum(), value_counts(dropna=False)","pd.to_numeric(errors='coerce') turns bad text into NaN, so count the new NaNs","Dropping, filling and fixing are three different decisions; each needs a reason","A sender almost never repeats in PaySim, so sender history is nearly useless; receivers do repeat"],
  ["Hour 1, no lookups: write a list of every problem you can find, with a count for each","Write src/clean.py with one small function per problem","Log each fix: rows before, rows after, why","Count unique nameOrig and unique nameDest against total rows, and write down what that means for your features","Save the result as data/clean_1m.parquet or CSV"],
  "A table of problem, count, fix and reason, and one command that turns messy into clean.",["d1"]);
D(1,3,"Postgres and window functions",
  [["v.winintro","The whole video: PARTITION BY, ORDER BY, ranking.",0],["v.rowsrange","The whole video. This exact difference is a gate question.",0],["r.pg10","Read the full page (short), with the salary examples.",10],["r.pgapp","Only if Postgres is not installed: download and start it.",5]],
  ["A window function adds a column and keeps every row; GROUP BY collapses rows","PARTITION BY nameDest restarts the window for each receiver","ROWS counts physical rows; RANGE counts by value, so ties in step are treated together","RANGE BETWEEN 24 PRECEDING AND 1 PRECEDING on step = the previous 24 hours, not including now","A feature must only use the past, or it leaks"],
  ["Create a table with correct types and load the clean file with \\copy","Add an index on (nameDest, step)","Write 5 features per receiver: count, sum, average and max amount over the last 24 steps, and steps since the last receipt","Check 3 receivers by hand against the raw rows","Save the query as sql/features.sql"],
  "One SQL file that builds 5 past-only features you have checked by hand.",["d2"]);
D(1,4,"The same features in Pandas",
  [["r.pdwindow","Only: overview table, rolling window, and time-aware rolling with 'closed'.",20],["r.pdgroup","Only the section on window and resample operations with groupby.",10],["v.pddate","If time-based indexing confuses you.",0,"x"]],
  ["groupby(...).rolling('24h', closed='left') excludes the current moment","Rolling on time needs a datetime index: turn step into a timestamp with to_timedelta(step, unit='h')","Sort first: unsorted data gives silent wrong answers","NaN (no history) and 0 are different facts; decide which one you want, in both tools"],
  ["Rebuild the 5 SQL features in Pandas without any Python loop","Add 5 new ones, for example a 168-step window, amount divided by the receiver's past average, hour of day, and first-time receiver","Compare SQL and Pandas on the same 100k rows, column by column, with a small tolerance","For any mismatch, find one row and explain it: usually ties, sorting or NaN"],
  "10 features, and a match test that passes on 100k rows.",["d3"]);
D(1,5,"Probability self-test to Bayes",
  [["v.condprob","Only if you missed conditional probability in the self-test.",0],["v.bayes3b","Watch if Bayes was shaky. Best picture of why base rates matter.",0],["r.seeing","Play with the conditional probability section.",10,"x"]],
  ["P(A|B) is not P(B|A): 99% of frauds are flagged does not mean 99% of flags are fraud","Bayes with counts: imagine 100,000 transactions, then count true and false alerts","0.1% fraud, 99% caught, 1% false flags: 99 real of 1,098 alerts, about 9%","Independent means knowing one tells you nothing about the other"],
  ["30 minutes, no notes: write definitions of conditional probability, independence and Bayes, with one fraud example each","Solve the 0.1% / 99% / 1% question with counts, then with the formula","Change fraud to 1% and to 0.01% and see how the 9% moves","Study only what you missed","Write a half-page dataset summary: rows, fraud rate, fraud by type, amount range"],
  "You can explain the 9% result aloud in one minute, and your dataset summary is in the repo.",["d4"]);
D(1,6,"Tests, README and a break-it rehearsal",
  [["v.pytest","From the start to the end of parametrized tests. Skip mocks and APIs.",[0,1262]],["r.pgjoin","Read once; think about what happens when the key repeats.",10]],
  ["A join returns one row for every matching pair: 1 left row with 2 matches becomes 2 rows","Check before you join: is the key unique on the side you think is unique?","A useful test checks a tiny hand-made table where you already know the answer","A README answers: what is this, how do I run it, what did I find"],
  ["Fix everything still failing from days 2-4","Write 3 tests: cleaning removes a known duplicate; a 5-row window example gives your hand-computed answer; features never use the current or a future row","Practise the join trap: join to a small table with a repeated key and count rows before and after","Write the README with your problem table and one surprising finding","Commit and push"],
  "pytest is green, the README is readable by a stranger, and you know how a join doubles rows.",["d5"]);

// ===== WEEK 2: rebuild from memory =====
D(2,1,"Plan the rebuild, then set the structure",
  [["r.venv","Skim only the freeze and install commands.",5]],
  ["Structure: src/ for code, tests/ beside it, models/ for saved files, one entry point","Separate load, features, train and predict, so each can be tested alone","requirements.txt with exact versions makes tomorrow's run equal to today's"],
  ["Without opening the old Hugging Face project, draw it on paper: input, steps, output","Write a one-page spec: what it predicts, which inputs, what a response looks like","Create the new repo with a venv and empty modules","Write the load step and commit","List what you could not remember: that is your study list for this week"],
  "A running skeleton, and an honest list of what you forgot.");
D(2,2,"Logging and tests",
  [["v.logging","The whole video: levels, format, writing to a file.",0],["r.pytestdoc","Read up to grouping tests in a class.",15],["r.param","Only the first example.",5]],
  ["Levels: DEBUG for detail, INFO for normal steps, WARNING for odd, ERROR for failed","Log facts you will need later: row counts, file names, versions. Never log secrets or full card numbers","A test has three parts: arrange, act, assert","See a test fail first; a test that has never failed proves nothing"],
  ["Replace every print with logging","Write the feature step","Write 2 tests for it, making each fail on purpose once","Commit with a message that says why"],
  "Logs that tell the story of a run, and 2 tests you have seen both red and green.");
D(2,3,"XGBoost basics",
  [["v.gb1","The whole video: trees that fix the previous trees' errors.",0],["r.xgbpydoc","Only: data interface, setting parameters, training, prediction.",15],["r.logdoc","Reference for yesterday's logging.",5,"x"]],
  ["Boosting adds small trees one after another, each fitting the errors left so far","learning_rate shrinks each tree's vote; smaller needs more trees","scale_pos_weight multiplies the weight of positive rows; a common start is negatives divided by positives","It helps ranking or recall but distorts probabilities, so 0.8 no longer means 80%"],
  ["Rebuild the training step of your project from memory","Train once with scale_pos_weight = 1 and once with negatives/positives, and compare the confusion matrices","Save the model and the ordered feature list together","Write 3 sentences: what changed and why"],
  "A saved model, and you can explain scale_pos_weight with your own numbers.");
D(2,4,"FastAPI basics",
  [["v.fastapi","The whole video: one small API from zero.",0],["r.fafirst","Read and run the first example, then open /docs.",10],["r.fabody","Only up to 'Use the model'.",10]],
  ["A path operation = method + path + function","A Pydantic model describes the JSON body and is checked before your code runs","Invalid input returns 422 with the exact field that failed","Load the model once at start, not on every request"],
  ["Write /predict for your rebuilt project with a Pydantic input model","Run it with uvicorn and call it from /docs","Send one valid request and save it as an example in the README","Commit"],
  "Your model answers a real HTTP request on your laptop.");
D(2,5,"Statistics basics you must say aloud",
  [["v.ci","The whole video.",0],["v.logs","The whole video: why logs turn multiplying into adding.",0],["v.meanvar","Watch if standard deviation is shaky.",0,"x"]],
  ["Amounts are right-skewed: a few huge values pull the mean above the median","log1p squeezes the long tail and handles 0; the model sees ratios, not raw gaps","Trees do not care about log because they only use order; linear models do","A 95% confidence interval: if you repeated the sampling many times, about 95% of such intervals would contain the true value"],
  ["Plot PaySim amounts raw and with log1p, side by side","Compute mean and median before and after","Take 5 random samples of 1,000 rows; compute a 95% interval for the mean of each and see how they differ","Record yourself explaining a confidence interval in under a minute"],
  "Two plots and a one-minute recording you are not embarrassed by.");
D(2,6,"Finish, compare and explain every file",
  [["r.fixtures","Only the first quick example.",10]],
  ["The goal is explaining, not matching: different code that works is a pass","Every file needs a one-sentence reason to exist","A string amount like \"12.5\" may be quietly converted to a number by Pydantic; \"abc\" is rejected"],
  ["Finish anything missing until train, save and predict run in one go","Now open the old project and compare. List 3 things you did better and 3 you forgot","Write 2 API tests: one valid request, one with a missing field","Walk through the repo aloud, one sentence per file, recorded","Clean the README and push"],
  "The rebuilt project runs from a fresh clone, and you can explain every file.",["t0"]);

// ===== WEEK 3: project 2 setup =====
D(3,1,"IEEE-CIS: get it, join it",
  [["r.ieee","Accept the rules, download, and read the data page: which file has what.",15],["r.pdmergedoc","Only the parts on 'how', 'validate' and 'indicator'.",15],["v.pdmerge","If merge types are shaky.",0,"x"]],
  ["train_transaction has the label and most columns; train_identity covers only part of the transactions","Left-join identity on TransactionID, so no transaction is lost","validate='one_to_one' makes Pandas stop if a key repeats","About 3.5% of rows are fraud; missing identity is itself a signal","Use only the train files: the Kaggle test files have no labels"],
  ["Create the repo p2-card-fraud with the same structure as before","Write src/load.py that joins the two files and asserts the row count did not change","Reduce memory: float64 to float32, text columns to category","Print fraud rate, share of rows with identity, and the 10 columns with most missing values","Save as parquet so later loads take seconds"],
  "One function that returns the joined data, with a row-count check inside it.",["t0"]);
D(3,2,"Time split and leakage",
  [["v.leak","The whole video: target leakage and preprocessing leakage.",0],["r.hbval","Read up to the end of the hold-out and prequential ideas; skip the long code.",20],["r.skpitfall","Only the data leakage section.",10]],
  ["TransactionDT is seconds from a hidden start date, so it gives order and gaps, not calendar dates","A random split lets the model learn from the future and from the same card on both sides","Fit every encoder, scaler and imputer on training rows only","Leakage test: would I know this value at the moment the payment is being decided?"],
  ["Sort by TransactionDT; take the first 70% for training, next 15% for validation, last 15% for test","Write the split as a function with a test: the latest training time is before the earliest validation time","Print row count and fraud rate for each part","Lock the test part away: you may not look at it until Week 4 is done","Write down 3 columns you could build that would leak"],
  "A tested time split, and a fraud-rate table for the three parts.",["t1"]);
D(3,3,"Precision, recall, ROC-AUC and PR-AUC",
  [["v.sensspec","The whole video.",0],["v.roc","The whole video.",0],["r.mpr","Move the slider until precision and recall feel obvious.",10]],
  ["Precision: of my alerts, how many were fraud. Recall: of all fraud, how much did I catch","ROC's false positive rate divides by the huge number of normal rows, so it can look great while alerts are mostly wrong","A useless model has ROC-AUC 0.5 but PR-AUC equal to the fraud rate, about 0.035 here","F1 treats precision and recall as equally important, which a bank rarely does"],
  ["On paper: 10,000 transactions, 350 fraud, 500 alerts, 200 right. Compute precision, recall, FPR and F1","Write these four as functions and test them against scikit-learn","Compute ROC-AUC and PR-AUC for random scores on your validation labels, and explain both numbers"],
  "Four hand-written metrics that match scikit-learn, and a clear reason to prefer PR-AUC.");
D(3,4,"Logistic regression baseline",
  [["v.logreg","The whole video.",0],["r.sklr","Only the parameters C, class_weight, solver and max_iter.",10],["r.mlr","A visual second explanation.",10,"x"]],
  ["A baseline tells you what a fancy model must beat","Logistic regression needs scaling and imputing; put both in a Pipeline so they learn from training rows only","class_weight='balanced' raises recall and lowers precision at the 0.5 threshold","A plain model that you understand is a real result"],
  ["Pick 15-20 simple columns: amount, ProductCD, card type, email domain, some C and D columns","Build a Pipeline: impute, scale, one-hot, LogisticRegression","Train on the training part, score the validation part","Save PR-AUC, ROC-AUC and the settings in results.csv"],
  "A baseline PR-AUC that is clearly above the fraud rate, saved in a results file.",["t2"]);
D(3,5,"PR-AUC by hand and precision@k",
  [["v.prc","The whole video.",0],["r.skap","Read the formula and the note about interpolation.",5],["r.hbtopk","Read precision top-k; ignore the per-day code details.",15]],
  ["PR-AUC as average precision: at each rank that is fraud, take the precision there, then average over all fraud","Sort by score, highest first; ties need care","precision@k: if the team can check k alerts a day, how many of those k are fraud","precision@k depends on k and the fraud rate, so always report both"],
  ["Compute average precision by hand for 6 rows on paper","Write pr_auc(y, score) with NumPy only and match average_precision_score to 6 decimals","Write precision_at_k and compute it for k = 100, 500 and 1,000","Practise until you can write pr_auc from an empty file in 15 minutes"],
  "Your own PR-AUC equals scikit-learn's, from memory.");
D(3,6,"Metrics table, and rehearse the leak",
  [["r.hbfeat","Read how customer and terminal features are built from the past only.",25],["r.hbmetfree","Compare the ROC and PR plots with yours.",15,"x"]],
  ["Counting a card's transactions over the whole dataset uses the future","A sudden big jump in score is a reason to be suspicious, not happy","Past-only version: count only rows with an earlier TransactionDT","A metrics table without the split and the date is not evidence"],
  ["Build the metrics table: PR-AUC, ROC-AUC, precision and recall at one threshold, precision@500","Add a random-score row and the baseline row","Build one honest past-only feature per card and measure the change","Think through how you will explain a leaked count on gate day","Write the README section: data, split, metric and why","Push"],
  "A results table a stranger can trust, with the split explained.",["t3"]);

// ===== WEEK 4: models that win =====
D(4,1,"Decision trees to random forest",
  [["v.tree","The whole video: how a tree picks its questions.",0],["v.rf1","The whole video: bootstrapped rows, random columns, voting.",0],["r.mrf","See how many weak trees make a stable vote.",10]],
  ["A single deep tree memorises","Bagging: train many trees on random samples and average, which cuts variance","A forest also hides random columns at each split, so the trees disagree usefully","Out-of-bag rows look like free validation, but they ignore time, so do not trust them here"],
  ["Encode categories as integers fitted on training rows only","Train a RandomForestClassifier with min_samples_leaf of 20 or more so it finishes","Score validation and add a row to results.csv","Compare training and validation PR-AUC and name what the gap means"],
  "A random forest row in the table, with its overfitting gap explained.");
D(4,2,"XGBoost, properly",
  [["v.xgb2","The whole video: similarity score, gain, pruning for classification.",0],["r.xgbtune","Read all of it (short).",10],["v.xgb1","The regression version, if part 2 was too fast.",0,"x"]],
  ["max_depth sets how many features can interact; learning_rate sets how much each tree counts","Low learning rate needs more trees: tune them together","subsample and colsample_bytree add randomness and fight overfitting","XGBoost sends missing values down a learned default side, so do not fill them blindly"],
  ["Train XGBoost with tree_method='hist', learning_rate 0.05, max_depth 6","Set eval_metric='aucpr' and watch the validation part","Change ONE parameter at a time, 4 runs, all logged in results.csv","Write one sentence per run: what changed and why you think so"],
  "An XGBoost row that beats the baseline, and four explained runs.");
D(4,3,"Early stopping and LightGBM",
  [["v.lgbm","The whole video: leaf-wise growth compared with XGBoost.",0],["r.lgbpy","Only: training, early stopping, categorical features.",10],["r.lgbtune","Only the overfitting list.",5]],
  ["Early stopping: stop when validation has not improved for N rounds and keep the best round","The validation part used for stopping is now slightly 'used', so the final number must come from the test part","LightGBM grows the best leaf first: num_leaves matters more than depth","Deep unbalanced trees overfit small data: raise min_data_in_leaf"],
  ["Add early stopping (50 rounds) to XGBoost; note the best round","Train LightGBM with the same split and early stopping","Plot validation PR-AUC against rounds for both and mark the stopping point","Add both to results.csv"],
  "Two early-stopped models and one plot that shows where they started to overfit.");
D(4,4,"Bagging vs boosting, and why trees win here",
  [["v.gb3","The whole video: boosting for yes/no targets, using log odds.",0],["v.biasvar","The whole video.",0],["r.mbv","Play with model complexity.",10,"x"]],
  ["Bagging averages independent trees and mainly cuts variance; boosting adds dependent trees and mainly cuts bias","Boosting wins on tables: mixed types, missing values, thresholds and interactions, no scaling needed","More rounds can overfit in boosting; more trees do not in a forest","scale_pos_weight changes the loss, not the data"],
  ["Run XGBoost with learning_rate 0.3 and 0.03, both with early stopping: compare rounds, time and score","Run with max_depth 3 and 10","Write the trade-off between the two in 4 sentences using your numbers","Test scale_pos_weight of 1 against negatives/positives"],
  "You can answer 'learning rate vs depth' with your own table.");
D(4,5,"Better features, honestly built",
  [["r.xgbmodel","Read up to the end of 'tree boosting'. Skip nothing in the pictures.",20],["r.skens","Only the histogram gradient boosting introduction.",10,"x"]],
  ["Better features usually beat more tuning","Good card features: count and sum in the last hour and day, amount against the card's own past average, time since last use","There is no true card id in IEEE-CIS; card1 + addr1 is a rough stand-in","Each feature must pass the question: known at decision time?"],
  ["Add 5 past-only features per rough card id","Retrain the best model with and without them, same settings","Keep them only if validation PR-AUC improves","Add a test that no feature uses a later row"],
  "A feature gain you measured, with a no-future test.");
D(4,6,"Final comparison on the test part",
  [["v.xgb4","How XGBoost gets fast: histograms and missing values.",0,"x"],["v.crossval","The whole video, then ask: why is random cross-validation wrong for us?",0]],
  ["Choose the model on validation, then open the test part once","A drop from validation to test is normal: later months differ","Report the test number even if it hurts","Speed and size also matter when the model must answer in milliseconds"],
  ["Build the final table: baseline, forest, XGBoost, LightGBM, on the same split","Score the test part once with the chosen model","Save the model, feature list and settings","Write the README section: which model, why, what surprised you","Prepare one parameter change you can explain in 2 minutes","Push"],
  "One table, one chosen model, one honest test number.",["t0"]);

// ===== WEEK 5: cost threshold =====
D(5,1,"What a mistake costs",
  [["r.skthresh","Read the whole page introduction and the two ways to set a threshold.",15],["r.hbmetthr","Read the confusion matrix and the cost discussion.",20],["v.confusion","If the four boxes are not automatic yet.",0,"x"]],
  ["0.5 is a default, not a decision","Missed fraud costs roughly the amount plus fees; a false block costs annoyance, support time and perhaps the customer","Best threshold = lowest total cost on validation, not best F1","Costs are assumptions: write them down so someone can disagree"],
  ["Write your assumptions: cost of missed fraud = amount; cost of a false block = a fixed number you choose and defend; cost of a review","Write total_cost(y, score, amount, threshold)","Compute it by hand for 5 rows and make that a test"],
  "A tested cost function with written assumptions.");
D(5,2,"The cost curve",
  [["r.skcost","The credit card part at the end is exactly our case: read it slowly.",25],["v.csl","The whole video.",0]],
  ["Plot cost against threshold: too low blocks everyone, too high misses fraud","If missed fraud costs more, the best threshold moves down","Pick on validation, report on test","For calibrated probabilities the rule is: block when p x loss is greater than the cost of blocking"],
  ["Compute total cost for 200 thresholds on validation","Plot it and mark the best point, with 'block nothing' and 'block everything' as lines","Report precision, recall and alerts per day at that point","Double the false-block cost and explain which way the threshold moves before you run it"],
  "A cost curve with a chosen threshold you can defend.",["t0"]);
D(5,3,"Class weights",
  [["r.hbcost","Read the idea and the plots; skim the code.",20],["r.xgbparam","Only scale_pos_weight and max_delta_step.",5]],
  ["Weights make each fraud count more in the loss; no rows are added or removed","They act like moving the threshold, and may barely change the ranking","Weighted scores are not probabilities: re-pick the threshold every time","If PR-AUC stays the same, a threshold change was all you needed"],
  ["Train with weights 1, 5, 10 and negatives/positives","For each: PR-AUC, best threshold and total cost","Plot the score distributions of weight 1 and the largest weight","Write what weights really changed"],
  "A table that shows what class weights change and what they do not.");
D(5,4,"Undersampling and SMOTE",
  [["v.imb12","The whole video.",0],["r.hbres","Read the idea of each method and its conclusion.",20],["v.imb","SMOTE chapter only. Spoken in Hindi.",[1866,2563],"x"]],
  ["Undersampling throws away normal rows; oversampling repeats fraud; SMOTE invents points between fraud neighbours","SMOTE in high dimensions with categories can invent transactions that could never exist","After resampling, scores are shifted because the fraud rate the model saw is false","Validation and test must keep the real fraud rate"],
  ["Install imbalanced-learn","Train on: original, random undersampled, and SMOTE data (training part only; numeric columns for SMOTE)","Evaluate all three on the untouched validation part","Add PR-AUC, best threshold and cost to the table"],
  "Four approaches compared on the same untouched validation part.");
D(5,5,"Why resampling misleads",
  [["r.imbpit","Read all of it: this is the break-it of the week.",15],["r.imbover","Only the SMOTE figure and its short text.",5,"x"]],
  ["Resampling before the split puts near-copies of the same fraud on both sides","The inflated score comes from a changed fraud rate and from copies","Correct order: split first, then resample inside training only","Use the imblearn Pipeline so it cannot happen by accident"],
  ["Draw a diagram of the wrong order and the right order","Write a guard: assert that the validation fraud rate equals the original one","Re-run your best resampling inside an imblearn Pipeline","Practise re-picking a threshold in 15 minutes with a new false-block cost"],
  "A guard that catches the mistake, and a 15-minute threshold drill done once.");
D(5,6,"Write the decision",
  [["v.stripeai","How a payments company thinks about fraud now.",0,"x"]],
  ["The deliverable is a decision: this threshold, for these costs, with these results","State what would make you change it","Money saved against 'block nothing' is the number a manager remembers"],
  ["Finish the comparison table: weights vs undersampling vs SMOTE vs nothing","Choose one approach and write why in 5 sentences","Run it once on the test part: cost, precision, recall, alerts per day","Move the threshold and costs into a config file, not the code","Update the README with the curve","Push"],
  "A one-page decision with a curve, a table and stated assumptions.",["t1"]);

// ===== WEEK 6: SHAP =====
D(6,1,"What a SHAP value is",
  [["v.shapley","The whole video: the fair-share idea.",0],["v.shapintro","The whole video.",0],["r.shapdoc","Only the linear model part and the first tree part.",20]],
  ["A SHAP value is how much one feature moved this prediction away from the average prediction","Base value + all SHAP values = the model's output for that row","For XGBoost the default unit is log odds, not probability","SHAP explains the model, not the world: it does not prove cause"],
  ["Work out Shapley values by hand for a 2-feature toy model","Install shap and explain 1,000 validation rows with TreeExplainer","Check that base value + sum equals the raw model output for 5 rows","Write the definition in your own words"],
  "A check that the numbers add up, and a definition a friend understands.");
D(6,2,"Global view: summary plot",
  [["v.shappy","The whole video.",0],["r.shapbee","Read how to read the colours.",10]],
  ["Beeswarm: each dot is one transaction; position is the push, colour is the feature's value","Global importance = mean absolute SHAP","Two correlated features share the credit, so each looks weaker","A top feature you cannot explain is a leakage suspect"],
  ["Make the beeswarm plot for your chosen model","Write one sentence for each of the top 5 features: what high values do","Compare the order with XGBoost's own importance","Investigate the strangest feature"],
  "A summary plot with five plain sentences under it.",["t0"]);
D(6,3,"Local view: one flagged transaction",
  [["r.shapwf","Read the first two examples.",10],["v.shapbin","From the start: the binary classification part.",0]],
  ["Waterfall: starts at the average, each bar pushes up or down, ends at this score","Global tells you what matters overall; local tells you why this one","The top local reason is often not the top global feature","Convert log odds to probability at the end, not feature by feature"],
  ["Pick one true positive, one false positive and one missed fraud","Make a waterfall plot for each","Write 3 reasons for each in plain words","What do the false positive's reasons suggest you should build next?"],
  "Three cases explained, including one the model got wrong.");
D(6,4,"Reason codes",
  [["r.shaptree","Only model_output and feature_perturbation.",10],["r.imlshap","Read the strengths and limitations.",15]],
  ["A reason code is a fixed, human sentence, not a column name and a number","Use only features that pushed the score UP","Unknown columns (V1, V2...) need a neutral text; do not invent a meaning","Support staff and customers may need different wording"],
  ["Write a dictionary: feature to short sentence, for your top 20 features","Write reason_codes(row, k=3) returning the top 3 upward pushes as text","Test it: 3 codes, no downward ones, unknown features handled","Print the codes for 10 flagged rows and fix the wording that sounds silly"],
  "A tested function that turns one row into three readable reasons.",["t1"]);
D(6,5,"When explanations go wrong",
  [["v.shappy","Rewatch only a part you did not understand yesterday.",[0,300],"x"],["r.imlperm","Only the section on correlated features.",10]],
  ["A wrong unit makes a feature extreme, and it can jump to the top reason","Odd explanations are a good data-quality alarm","Trees do not extrapolate: beyond the last split, bigger values change nothing","So a value 100 times too big may move the score a lot, or not at all: know why"],
  ["For one row, change a feature slowly from its minimum to its maximum and plot the score","Mark where the splits are","Predict what a 100-times-larger value will do for 3 features, then keep your predictions for gate day","Add an input range check that warns on impossible values"],
  "A score-against-feature plot and a range check.");
D(6,6,"Speed drill and write-up",
  [["r.skperm","A different view of importance; you will need it in Week 15.",10,"x"]],
  ["Explaining one row must be fast: load the explainer once","The reader of a chart needs a title that states the finding","Check the calendar: is there time for Docker before exam prep?"],
  ["Drill: new transaction to 3 reasons in 15 minutes, from an empty notebook","Measure the time for one prediction plus reasons","Put the summary plot and one case in the README","Save a clean chart of one flagged case for your post","Do the end-of-week check on the Week 6 page: enough weeks left before exam prep?","Push"],
  "Reason codes under a second, and a chart ready to post.");

// ===== WEEK 7: FastAPI + tests =====
D(7,1,"The shape of /predict",
  [["r.fafields","Read all of it (short).",5],["r.faresp","Only up to response_model filtering.",10],["r.pymodels","Only basic usage and extra data.",15]],
  ["Design the request and response before the code","A response model stops you leaking internal fields","By default Pydantic ignores extra fields; extra='forbid' rejects them","gt, ge, le and max_length put the rules next to the field"],
  ["Write the request model with the features the model really needs","Write the response model: score, decision, threshold, 3 reasons, model version","Make /predict return a fixed fake answer first","Try it in /docs"],
  "The full contract of the API, working with fake data.");
D(7,2,"Plug in the model",
  [["r.falife","Read the lifespan part.",10],["r.xgbsave","Read the difference between save_model and pickle.",10]],
  ["Load model, feature list and explainer once at startup","Save the feature list and its order with the model: same numbers in the wrong order give a wrong score with no error","save_model keeps the model readable across versions; pickle may not","The API must use the same feature code as training"],
  ["Bundle: model file, features.json, threshold and version in models/","Load the bundle in the lifespan function","Replace the fake answer with the real score and your reason_codes","Check: the API's score equals the notebook's score for the same row"],
  "The API and the notebook give the same score for the same row.",["t0"]);
D(7,3,"Validation with Pydantic",
  [["r.pystrict","Read all of it: lax against strict.",10],["r.pyfields","Only numeric and string constraints.",10]],
  ["Lax mode turns \"12.5\" into 12.5; strict mode refuses","Pydantic checks shape and type; only you know a negative amount is impossible","422 = the request is wrong; 500 = your code broke","Validate at the edge once, then trust the data inside"],
  ["Add constraints: amount greater than 0, known product codes, sensible lengths","Decide on extra fields: ignore or forbid, and write down why","Send 6 bad requests by hand and note the response of each","Decide for each optional field: is missing allowed, and what does the model see?"],
  "A table of 6 bad inputs and exactly what the API answered.");
D(7,4,"Errors and /health",
  [["r.faerr","Read HTTPException and overriding the default handlers.",15]],
  ["/health answers: am I running AND is the model loaded","Hosting platforms call it to decide whether to restart you","Never send a stack trace to the caller; log it","Each prediction gets an id, so a complaint can be traced"],
  ["Write /health returning status and model version, and failing if the model is missing","Add a request id to each response and log line","Log input summary, score, decision and time taken","Break it on purpose: rename the model file and look at what /health says"],
  "A /health that tells the truth, and logs you could debug from.",["t1"]);
D(7,5,"Five tests",
  [["r.fatest","Read all of it.",10],["v.pytest","Only the API testing chapter.",[1824,1989]]],
  ["TestClient calls your app without starting a server","Test behaviour a user would notice, not private details","One test must compare a known row with a known score","With lifespan, use TestClient in a with block, or startup never runs"],
  ["Test 1: valid request gives 200, a score between 0 and 1, and 3 reasons","Test 2: missing field gives 422","Test 3: negative amount gives 422","Test 4: /health is 200","Test 5: a saved row gives its saved score","Break the code once per test to see it fail"],
  "5 tests, each seen failing once.",["t2"]);
D(7,6,"Use it like a stranger",
  [["v.fastapi","Rewatch only routing and requests if something is unclear.",[630,856],"x"],["r.readme","Skim the sections and compare with yours.",10]],
  ["If a friend cannot run it from the README, it is not finished","Measure the slowest 5% of requests, not only the average","What slipped through validation is more interesting than what was caught"],
  ["Clone your repo into a new folder and follow your own README","Send 200 requests in a loop: average and 95th percentile time","List every input that is wrong but accepted","Fix the 2 worst","Drill: one new test in 10 minutes","Push"],
  "A stranger-proof README, response times, and an honest list of gaps.");

// ===== WEEK 8: Docker =====
D(8,1,"Images and containers",
  [["v.docker8","The whole video.",0],["r.dkwhat","Read all of it.",10],["v.docker","Containers against virtual machines, then images against containers.",[698,1778]]],
  ["Image = the packed recipe result, read-only. Container = one running copy","Many containers can come from one image","Containers share the host's kernel; a virtual machine brings its own","What a container writes disappears with it unless you mount a volume"],
  ["Install Docker Desktop","Run hello-world, then a python:3.12-slim shell","List images and containers, stop and remove one","Start two containers from the same image and show that they do not share files"],
  "You can explain image and container with your own two containers.");
D(8,2,"Your first Dockerfile",
  [["r.dkfile","Read and follow it.",15],["v.dockerapi","The whole video: a FastAPI Dockerfile.",0],["r.fadocker","Only the Dockerfile and its line-by-line explanation.",15]],
  ["FROM, WORKDIR, COPY, RUN, EXPOSE, CMD: say what each does","RUN happens while building; CMD happens when the container starts","Listen on 0.0.0.0, or nothing outside the container can reach you","EXPOSE is a note; -p really opens the port"],
  ["Write a Dockerfile for your API, line by line, with a comment on each","Build it and read the output","Run it with -p 8000:8000","Call /health and /predict from outside"],
  "The API answers from inside a container.");
D(8,3,"Layers and the cache",
  [["r.dkcache","Read all of it.",10],["r.dkbest","Only: cache, .dockerignore, and pinning versions.",15]],
  ["Each instruction makes a layer; a change rebuilds that layer and all after it","Copy requirements.txt and install BEFORE copying the code","Pin versions: an unpinned library can change under you and break loading an old model",".dockerignore keeps data, .venv and .git out"],
  ["Time a rebuild after a one-line code change","Reorder the Dockerfile and time it again","Add .dockerignore","Pin every package in requirements.txt"],
  "A rebuild that drops from minutes to seconds, with both times noted.");
D(8,4,"Smaller and safer",
  [["r.dkmulti","Read up to naming build stages.",10],["r.dkref","Look up USER and HEALTHCHECK only.",5]],
  ["Slim base images are smaller; alpine often causes trouble with Python science packages","Do not run as root","Never put secrets in an image: they stay in its layers","An Apple Silicon Mac builds arm64 images; most servers need linux/amd64"],
  ["Note the image size, then reduce it: slim base, no cache for pip, only runtime packages","Add a non-root user and a HEALTHCHECK","Build once with --platform linux/amd64","Record size before and after"],
  "A before-and-after size, and a container that does not run as root.");
D(8,5,"Debugging a container",
  [["v.docker","Start, stop, logs and exec commands.",[1922,2814]]],
  ["docker logs first, docker exec -it ... sh second","'Works on my laptop' problems: missing file, wrong path, wrong version, wrong host","A missing model file should fail at start, not on the first customer"],
  ["Make the container fail in 3 ways: wrong port, wrong path, missing package","For each: symptom, command that showed the cause, fix","Run your tests inside the container","Write the 3 cases in the README under 'Troubleshooting'"],
  "Three failures diagnosed from logs.");
D(8,6,"From memory",
  [["r.dkbest","Skim the rest and pick the one lesson for your post.",15,"x"]],
  ["You should be able to defend every line of the Dockerfile","docker compose is for several containers; you have one, so you do not need it"],
  ["Delete the Dockerfile and write it again from memory","Rebuild after one code change, with no lookups","Explain it aloud line by line, recorded","Final check: fresh clone, build, run, /predict","Update the README with two commands: build and run","Push"],
  "A Dockerfile you can write without help.",["t0"]);

// ===== WEEK 9: live =====
D(9,1,"Choose a host and prepare",
  [["r.hfspaces","Read what a Space is, hardware and secrets.",10],["r.hfdocker","Read permissions and the port setting.",15],["v.render","The other option, in 4 minutes.",0],["r.renderfa","Only if you choose Render.",5,"x"]],
  ["Free hosts sleep when idle: the first request is slow, so say that in the README","The host tells you the port (Spaces uses 7860 by default)","Configuration and secrets come from environment variables","Choose one host and stop comparing"],
  ["Pick one: Hugging Face Spaces (Docker) or Render","Read the port from an environment variable","Add a simple page at / that says what this is, with an example request","Run the exact production command locally"],
  "One host chosen, and the app runs locally the way it will run there.");
D(9,2,"Deploy",
  [["v.hfspace","From creating the Space through pushing and the permission error.",[105,930]]],
  ["First make the simplest version live, then improve","Read the build log from the first error, not the last","Never commit a token: use the host's secret settings"],
  ["Create the Space or service and push","Fix the build until /health is green","Call /predict from your phone's browser or a request app","Write down everything that broke: it is this week's README section and post"],
  "A public URL that returns a score.",["t0"]);
D(9,3,"Log every prediction",
  [["r.hbfds","How real systems split real-time scoring and investigation.",15]],
  ["You cannot monitor what you did not record","Log: time, request id, model version, inputs or their summary, score, decision, latency","Free hosts lose local files on restart, so also write to standard output or an external store","Never log real card numbers or names"],
  ["Write one JSON line per prediction","Send 100 test transactions from the test part","Load the log in Pandas: scores histogram, alert rate, latency","Decide where the log lives if the host restarts"],
  "A log you can load and plot.");
D(9,4,"README with results and what broke",
  [["r.readme","Use it as a checklist for the final version.",10]],
  ["First screen of the README: what it does, live link, one result, one picture","'What broke' shows more skill than a list of tools","Every number must say on which data and split","Recruiters give it about a minute"],
  ["Rewrite the README: problem, live link, result table, cost curve, how it works, what broke, how to run","Write 'What broke' with 3 real stories: symptom, cause, fix","Ask someone who does not code to tell you what the project does"],
  "A README that a stranger understands in one minute.",["t1"]);
D(9,5,"CV v1",
  [["v.mockds","Only the breakdown at the end: what interviewers noticed.",[3822,5104]]],
  ["One page; projects first, because they are your proof","Each bullet: what I built, with what, measured result","Only claim what you can explain for 5 minutes","The paper is 'in progress', without results"],
  ["Write CV v1: Project 2 with the live link, Project 1, skills, paper in progress","Give each project 2-3 bullets with a real number","Read each bullet and ask yourself the question an interviewer would","Export to PDF and check the links"],
  "A one-page CV where you can defend every line.",["t2"]);
D(9,6,"Demo day",
  [["v.sysfraud","The whole video: how your project fits a real system.",0]],
  ["2 minutes: problem, data, model, result, what broke, what is next","Monitor: request count, errors, latency, alert rate, score distribution, missing inputs","Later data scores differently: that is drift, and it is normal"],
  ["Record a 30-second demo: open the page, send a transaction, show the reasons","Practise the 2-minute walkthrough three times, recorded","Let a friend send a request from their phone","Add the live link to LinkedIn Featured","Prepare a batch from a later time window for gate day","Push the final version"],
  "A demo clip, a smooth walkthrough and a live link on your profile.",["t3"]);

// ===== WEEK 10: buffer and polish =====
D(10,1,"Find the weak spots",
  [["r.hbml","Read as a review: it covers most of Weeks 3-5.",25]],
  ["Weak means: could not say it in 30 seconds without notes","Fix the few biggest gaps, not everything","Your gate records and unticked must-knows are the list"],
  ["Open the weekly log and list every failed or shaky part of Weeks 1-9","Answer the gate questions of Weeks 1-3 aloud, recorded","Mark each: solid, shaky, lost","Repair the worst two today"],
  "A ranked repair list, with two items already fixed.");
D(10,2,"Repair: data and SQL",
  [["r.rollavg","Solve it before looking at the answer.",15],["r.dlwin","Read quickly, solve the exercise.",15]],
  ["ROWS vs RANGE, joins that double rows and past-only windows are the classic questions","Say your plan before typing: interviewers grade the thinking"],
  ["Write the 24-step receiver count from an empty file in 15 minutes","Solve 2 window exercises","Re-explain the join trap with a tiny example","Repair 1 more item from the list"],
  "The Week 1 timed task done again, faster.");
D(10,3,"Repair: metrics, leakage, cost",
  [["r.mroc","Move the threshold and predict the ROC point before you look.",10],["v.leak","Only if leakage was on your list.",0,"x"]],
  ["PR-AUC, precision@k and cost each answer a different question","Three leaks you made yourself: future counts, random split, SMOTE before split"],
  ["Answer the gate questions of Weeks 4-6 aloud","Write pr_auc from memory again","Explain your three leaks in one minute each","Repair 1 more item"],
  "Three leak stories you can tell in an interview.");
D(10,4,"Repair: API and Docker",
  [["r.dkfile","Only if you cannot write your Dockerfile from memory.",10,"x"]],
  ["Know what happens from request to response, step by step","Know one thing you would do differently"],
  ["Answer the gate questions of Weeks 7-9 aloud","Draw the system on one page: request, validation, features, model, reasons, log","Check that the live link still works","Fix the README's weakest section"],
  "One system drawing you can redraw on a whiteboard.",["t0"]);
D(10,5,"Final CV",
  [["r.gitmsg","Skim; clean commit history is part of your CV.",10,"x"]],
  ["Same facts on the CV, LinkedIn and GitHub","Remove anything you cannot explain","Applications go out only after the exams"],
  ["Get feedback on CV v1 from one person","Fix wording, numbers and links; keep one page","Pin P1 and P2 on GitHub with short descriptions","Export the final PDF"],
  "The final CV, ready to send after the exams.",["t1"]);
D(10,6,"Mock interview",
  [["v.mockds","The modelling questions: pause and answer before the candidate does.",[1502,3098]]],
  ["Structure: clarify, plan, answer, check","'I do not know, but I would find out by...' is a good answer","Silence is fine; guessing with confidence is not"],
  ["Do one 45-minute mock with a friend, or use the examiner prompt on this page, with no notes","Record it and listen once","Write down 3 things to fix and fix one today","Redo the break-it you explained worst","Record the 2-minute demo of P2 for portfolio day"],
  "One mock done, three fixes known, one fixed.",["t2"]);

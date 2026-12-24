// Daily lessons, Phase 2 (weeks 11-19). Format: see lessons_1.js.

// ===== WEEK 11: statistics 1 =====
D(11,1,"Describe a skewed column",
  [["v.meanvar","The whole video.",0],["v.quant","The whole video.",0],["r.tsdist","Only outliers, summarizing distributions, and effect size.",15]],
  ["Skewed data: report median and percentiles, not only the mean","Variance is the average squared distance from the mean; standard deviation puts it back in the original unit","Divide by n-1 when estimating from a sample","One huge amount can move the mean a lot and the median not at all"],
  ["Start notebooks/stats.ipynb in P2 on TransactionAmt","Compute mean, median, standard deviation, 1st, 25th, 75th and 99th percentile","Do the same for fraud and non-fraud separately","Plot both on a log scale","Write 3 findings in plain words"],
  "A small table and plot that show how fraud amounts differ.");
D(11,2,"Samples that lie",
  [["v.popest","The whole video.",0],["v.bias","The whole video: ways a survey goes wrong.",0],["v.selbias","The whole video.",0]],
  ["Population = everything you care about; sample = what you have","Bias is not fixed by more data: a big biased sample is confidently wrong","Fraud labels are biased: you only learn about fraud that someone reported or caught","Blocked transactions never get a true label"],
  ["Take 3 samples of 5,000 rows: random, only the first days, only one product","Compute the fraud rate of each and compare with the full data","Explain which one lies and why","List 3 biases in the IEEE-CIS labels"],
  "Three samples, three fraud rates, and the reason they differ.");
D(11,3,"Standard error and confidence intervals",
  [["v.clt","The whole video.",0],["v.stderr","The whole video.",0],["r.tsest","Only sampling distributions and sampling bias.",10,"x"]],
  ["Standard deviation describes the data; standard error describes how much an estimate wobbles","Standard error shrinks with the square root of n: 4 times the data, half the width","Averages of big samples are roughly normal, even when the data is skewed","The interval speaks about the method over many samples, not a 95% chance for this one interval"],
  ["Take 1,000 samples of 500 amounts and plot the means","Compare the spread of those means with s / sqrt(n)","For a fraud rate p: standard error = sqrt(p(1-p)/n). Compute the 95% interval","Check: what share of 1,000 such intervals contains the true rate?"],
  "A simulation where about 95% of your intervals hit the truth.");
D(11,4,"Hypothesis tests and p-values",
  [["v.hyp","The whole video.",0],["v.pval","The whole video.",0],["r.tshyp","Only classical hypothesis testing and the permutation example.",15]],
  ["Null hypothesis: nothing is going on, the difference is chance","p-value: if the null were true, how often would I see a difference at least this big","It is NOT the probability that the null is true","With huge data everything is 'significant': also report how big the difference is"],
  ["Question: do fraud and normal transactions have different average log amounts?","Write a permutation test: shuffle labels 2,000 times, compare differences","Compute the p-value and the size of the difference","Write the result in one plain sentence"],
  "A permutation test written by you, and one honest sentence.");
D(11,5,"Type I, Type II and power",
  [["v.power","The whole video.",0],["v.phack","The whole video.",0]],
  ["Type I = false alarm: blocking a good customer. Type II = miss: letting fraud pass","Lowering one usually raises the other, unless you get more data or a better model","Power = chance to detect a real effect","Test 20 things at 5% and expect about 1 false discovery"],
  ["Map Type I and II onto your confusion matrix","Simulate 100 tests with no real difference and count p < 0.05","Repeat with a small real difference and samples of 100, 1,000 and 10,000: that is power","Write why testing many features needs care"],
  "A simulation that shows false discoveries appearing from nothing.");
D(11,6,"Finish the statistics notebook",
  [["v.sampdist","The whole video (short).",0,"x"]],
  ["Every number needs a unit, a sample size and an interval","Duplicated rows make n look bigger than the information you have"],
  ["Order the notebook: describe, sample, interval, test, errors","Add the interval for the fraud rate and drill it in 10 minutes from an empty cell","Write a 5-line summary a manager could read","Practise aloud: p-value, then Type I and II with a fraud example","Restart and run everything from top to bottom","Push"],
  "A clean notebook that runs from top to bottom.",["t0"]);

// ===== WEEK 12: statistics 2 =====
D(12,1,"Bootstrap: the idea",
  [["v.boot","The whole video.",0],["v.bootp","The whole video.",0]],
  ["Resample your own data with replacement, same size, many times; recompute the number each time","The spread of those numbers estimates the uncertainty","2.5th and 97.5th percentiles give a 95% interval","It works for numbers with no simple formula, like PR-AUC","It cannot repair a biased sample"],
  ["Bootstrap the mean of 10 numbers by hand for 3 rounds","Write bootstrap(data, stat, n=1000, seed) in NumPy","Bootstrap the median amount","Compare the interval for the mean with last week's formula"],
  "A small bootstrap function that agrees with the formula for the mean.");
D(12,2,"Bootstrap PR-AUC",
  [["r.scipyboot","Read parameters and the first example; compare with yours.",10]],
  ["Resample rows: label and score must stay together","Each resample has a different number of frauds: that is part of the uncertainty","Few frauds means a wide interval, however many normal rows you have","Rows of the same card are related, so the true uncertainty is larger than a row bootstrap says"],
  ["Bootstrap the PR-AUC of your best P2 model on the test part, 1,000 rounds","Plot the results and mark the 95% interval","Repeat with 10% of the frauds and see the width grow","Add the interval to the README's table"],
  "Your main result now has an interval.",["t0"]);
D(12,3,"Compare two models",
  [["r.scipyboot","Only the 'paired' parameter.",5]],
  ["Paired: use the SAME resampled rows for both models, then take the difference","If the interval of the difference contains 0, you cannot claim a winner","Two overlapping intervals do not prove 'no difference'; look at the difference itself"],
  ["Write bootstrap_diff(y, score_a, score_b)","Compare XGBoost with LightGBM, then with logistic regression","Say for each pair: better, worse or cannot tell","Practise writing it from memory"],
  "An honest answer to 'is model A really better?'");
D(12,4,"Correlation and causation",
  [["v.cov","The whole video.",0],["v.corr","The whole video.",0],["v.causal","The whole video.",0]],
  ["Correlation measures straight-line association, from -1 to 1","Outliers and curves can fool it: always plot","A hidden third factor can create a correlation","A SHAP value or a coefficient shows association in the model, not a cause"],
  ["Compute correlations of 10 numeric features with each other","Find a pair that looks strong only because of outliers, and plot it","Write a fraud example where the real cause is a third factor","Rewrite one sentence in your README that sounds causal but is not"],
  "A plot where a correlation lies, and one corrected sentence.");
D(12,5,"A/B testing a fraud rule",
  [["v.ab","The whole video.",0],["r.abmiller","Read all of it: why peeking breaks a test.",10],["v.poweran","How to pick the sample size.",0,"x"]],
  ["Random assignment is what allows a causal claim","Decide metric, effect size, sample size and end date BEFORE starting","Stopping as soon as it looks good inflates false alarms","For fraud: assign by customer or card, not by transaction; labels arrive weeks later; protect customers with a stop limit"],
  ["Write a one-page test plan for a new rule 'block if amount is over X on a new card'","Include: unit, main metric, safety metric, duration, label delay","Simulate peeking: 1,000 tests with no effect, check daily, count false wins","Write the lesson in one line"],
  "A test plan you could show a fraud team.");
D(12,6,"Statistics write-up",
  [["r.tshyp","The exercises, if you want more practice.",20,"x"]],
  ["Duplicates in the test set make the bootstrap think it has more evidence than it does","Explaining step by step aloud is the gate, so practise that"],
  ["Clean the bootstrap code into src/stats.py with 2 tests","Add a short 'How sure are we?' section to the README","Explain the bootstrap aloud in 5 steps, recorded","Say when correlation misleads, with your own plot","Redo the difference interval from an empty file","Push"],
  "Tested statistics code, and an uncertainty section in the README.");

// ===== WEEK 13: linear algebra + calculus =====
D(13,1,"Vectors and dot products",
  [["v.vec","The whole video.",0],["v.dot","The whole video. Do not worry about the duality ending.",0],["r.numpy","Only array basics, shape and indexing.",15]],
  ["A transaction is a vector: one number per feature","Dot product = multiply pairs and add; it measures agreement in direction","A model's score is a dot product: weights with features","Shape is the first thing to check in every bug"],
  ["Compute 3 dot products by hand, then in NumPy","Score 5 transactions with made-up weights using one matrix-vector product","Compute the length of a vector and cosine similarity","Write down the shape of every array"],
  "You score several rows with one line, and predict the shapes first.");
D(13,2,"Matrices are functions",
  [["v.lintr","The whole video.",0],["v.matmul","The whole video.",0],["r.broadcast","Only the general rules.",10]],
  ["The columns of a matrix show where the basis vectors land","Multiplying matrices = doing one transformation after another","(n, d) times (d, h) gives (n, h): inner sizes must match","Order matters: AB is usually not BA"],
  ["Draw what [[2,0],[0,1]] and [[0,-1],[1,0]] do to a square","Multiply two 2x2 matrices by hand and check","Pass 4 rows with 3 features through a 3x2 weight matrix and explain the output shape","Cause a broadcasting bug on purpose and explain it"],
  "You can say why a layer is a matrix multiply.");
D(13,3,"Derivatives and the chain rule",
  [["v.deriv","The whole video.",0],["v.chain3b","The whole video.",0],["v.chainsq","If the chain rule has not clicked.",0,"x"]],
  ["A derivative says: nudge the input a little, how much does the output move","Chain rule: multiply the effects along the path","A partial derivative nudges one weight and holds the others still","Check any derivative numerically: (f(x+h) - f(x-h)) / 2h"],
  ["Differentiate x squared, 3x + 2, and (3x + 2) squared by hand","Write numeric_grad and check all three","Take z = wx + b, p = sigmoid(z): write dp/dw as a chain","Check it numerically"],
  "Hand-made derivatives that agree with the numeric check.");
D(13,4,"Gradient descent and log loss",
  [["v.gd","The whole video.",0],["v.nn3b2","The whole video: the same idea with many weights.",0]],
  ["The gradient points uphill, so step the other way","Learning rate too big: it jumps over the valley and can explode; too small: it crawls","Log loss punishes being confidently wrong the most","Features on very different scales make a long narrow valley: scale them"],
  ["Minimise (w - 3) squared by hand for 3 steps, then in code","Try learning rates 0.01, 0.1, 1.0 and 1.1 and plot each path","Compute log loss for p = 0.9, 0.5 and 0.01 when the truth is fraud","Explain in words why 1.1 explodes"],
  "Four paths on one plot, one of them exploding.");
D(13,5,"Backpropagation, and the log-loss gradient",
  [["v.nn3b1","The whole video.",0],["v.bpint","The whole video.",0],["v.bpcalc","The whole video, with paper.",0,"x"]],
  ["Forward: compute and remember. Backward: chain rule from the loss to each weight","For sigmoid + log loss everything cancels to (p - y) times x","The error (p - y) is how wrong you were; x says which weights were involved"],
  ["Derive the log-loss gradient on paper, step by step","Do it again without looking","Check it with numeric_grad on 5 rows","Explain the final formula in words"],
  "The derivation done twice, the second time from memory.");
D(13,6,"Two-layer forward pass, and eigenvectors for PCA",
  [["v.eigen","The whole video.",0],["v.pca","The whole video.",0]],
  ["Layer: Z = XW + b, then a non-linear function; without it, two layers collapse into one","PCA finds the directions with the most spread; they are eigenvectors of the covariance matrix","Scale before PCA, or the biggest unit wins"],
  ["Compute a 2-layer forward pass by hand: 2 inputs, 2 hidden units with ReLU, 1 sigmoid output","Do the same in NumPy and compare","Run it for 1,000 rows at once, with every shape in a comment","Do PCA on 5 scaled numeric features and read the explained variance","Photograph your paper working for the repo","Push"],
  "Paper and NumPy give the same output.",["t0"]);

// ===== WEEK 14: logistic regression from scratch =====
D(14,1,"Odds, log odds and sigmoid",
  [["v.odds","The whole video.",0],["v.lrd1","The whole video: what the coefficients mean.",0]],
  ["Odds = p / (1 - p); log odds can be any number, so a straight line can model it","Sigmoid turns log odds back into a probability","Raising a feature by 1 adds w to the log odds, and multiplies the odds by e to the w","A coefficient is only comparable to others when features are scaled"],
  ["Convert p = 0.01, 0.5 and 0.99 to odds and log odds by hand","Write sigmoid so that large negative and positive inputs do not overflow","Test sigmoid(0) = 0.5 and symmetry","Interpret one coefficient of your Week 3 baseline"],
  "A safe sigmoid, and one coefficient explained in plain words.");
D(14,2,"Loss and training loop",
  [["v.lrd2","The whole video.",0],["v.mle","The whole video.",0]],
  ["Maximum likelihood: choose weights that make the seen labels most probable; that equals the lowest log loss","Gradient = X transposed times (p - y), divided by n","Clip p away from 0 and 1 before taking the log","Loss should go down smoothly; if it does not, suspect the learning rate or a sign"],
  ["Write class LogReg with fit and predict_proba in NumPy, no loops over rows","Store the loss every step and plot it","Test on a tiny dataset where you know the answer","Check the gradient numerically once"],
  "A falling loss curve from code you wrote.");
D(14,3,"L2 and L1",
  [["v.ridge","The whole video.",0],["v.lasso","The whole video.",0],["v.ridgelasso","The picture that explains zeros.",0,"x"]],
  ["L2 pulls all weights towards 0 and shares weight between similar features","L1 can push weights to exactly 0, so it selects features","Do not penalise the intercept","scikit-learn uses C, the inverse of strength: small C = strong penalty"],
  ["Add L2 to your loss and its gradient","Plot the weights for five strengths","Fit scikit-learn with L1 and count the zeros","Write when you would choose each"],
  "A plot of weights shrinking as the penalty grows.",["t0"]);
D(14,4,"Match scikit-learn",
  [["r.sklin","Only the logistic regression section: the formula with C.",15]],
  ["Compare like with like: same rows, scaling, penalty","scikit-learn sums the loss and uses C; if you average the loss, use lambda = 1 / (C x n)","Aim for ROC-AUC within about 1%","If AUC matches but weights do not, you may just need more steps"],
  ["Train both on the P2 baseline columns","Compare ROC-AUC, PR-AUC and weights","Find and fix the reason for any gap","Time both"],
  "Within about 1% of scikit-learn, with the settings written down.",["t1"]);
D(14,5,"Diverge on purpose",
  [["v.sgd","The whole video.",0]],
  ["If data can be separated perfectly, bigger weights always lower the loss, so they never stop growing","A penalty stops that","Perfect separation in real fraud data usually means leakage","Mini-batches are noisier but much cheaper per step"],
  ["Find a learning rate that diverges and plot it next to a good one","Remove the scaling and see what happens","Add mini-batches as an option","Predict on paper what a perfectly separating feature does to the weights, with and without L2"],
  "A plot of a diverging run you can explain.");
D(14,6,"Checkpoint rehearsal",
  [["v.gd","Only if you still hesitate when explaining it.",0,"x"]],
  ["Three explanations must be smooth: gradient descent, Bayes and a bootstrap interval","From scratch means you can rebuild it on an empty page"],
  ["Write LogReg again from an empty file, no lookups","Bootstrap the AUC difference between yours and scikit-learn's","Record the three explanations, 2 minutes each","Write the README: formula, code, comparison table, divergence plot","Add 3 tests","Push"],
  "The model rebuilt from memory, and three clean recordings.");

// ===== WEEK 15: trees in depth =====
D(15,1,"How a split is chosen",
  [["v.entropy","The whole video.",0],["r.mdt","Read all of it, moving the splits.",10],["v.tree","If Gini is not clear.",0,"x"]],
  ["Gini = 1 minus the sum of squared class shares; 0 means pure","A split is chosen by the biggest drop in impurity, weighted by child size","The tree is greedy: best split now, not best tree overall","Gini and entropy almost always choose similar splits"],
  ["Compute Gini by hand for a node with 90 normal and 10 fraud","Compute the gain of one possible split","Write best_split(x, y) for one feature in NumPy","Compare with a depth-1 scikit-learn tree"],
  "Your split function picks the same threshold as scikit-learn.");
D(15,2,"Overfitting and pruning",
  [["v.prune","The whole video.",0],["r.sktree","Only the tips on practical use.",10]],
  ["An unlimited tree reaches 100% on training data by memorising","Controls: max_depth, min_samples_leaf, pruning (ccp_alpha)","Leaves with few rows give unreliable probabilities"],
  ["Train trees with depth 1 to 20; plot training and validation PR-AUC","Mark where they separate","Repeat with min_samples_leaf = 200","Choose a tree you would defend"],
  "The classic overfitting plot, on your own data.");
D(15,3,"Why many trees help",
  [["v.rf1","Watch again with one question: where does variance go down?",0,"x"],["v.gb3","Watch if boosting is hazy.",0,"x"],["r.mbv","Read the decomposition part.",10]],
  ["Averaging cancels errors only if the trees make different errors","Random rows and random columns make trees disagree","More trees never overfit a forest much, but the gain flattens","Boosting reduces bias, so it can overfit with too many rounds"],
  ["Train 20 single trees on bootstrap samples; look at how their predictions differ for one row","Average 1, 5, 20, 100 trees and plot validation PR-AUC","Measure the correlation between trees with max_features 0.1 and 1.0","Explain the result in 3 sentences"],
  "A plot that shows variance going down as trees are added.");
D(15,4,"Built-in importance and its problems",
  [["r.skpermex","Read the whole example: it is this week's lesson.",20]],
  ["Built-in importance adds up impurity drops on TRAINING data","It favours columns with many different values, because they offer more places to split","XGBoost has several types (gain, weight, cover) and they disagree","Correlated features share or steal importance"],
  ["Print gain, weight and cover top 10 for your model","Note where they disagree","Compare with your SHAP order from Week 6","Predict what a random ID column would do, and why"],
  "Three rankings from the same model that do not agree.");
D(15,5,"Permutation importance",
  [["v.permimp","The whole video.",0],["r.skperm","Only the outline of the algorithm and the note on correlated features.",10]],
  ["Shuffle one column in validation data and see how much the score drops","It measures usefulness for the metric you choose, so use average precision","If two columns say the same thing, shuffling one hurts little: both look useless","Repeat and report the spread"],
  ["Write permutation importance yourself for 10 features","Compare with scikit-learn's version","Put built-in and permutation side by side in one table","Explain the biggest disagreement"],
  "A side-by-side table with its biggest disagreement explained.",["t0"]);
D(15,6,"Explain one real split",
  [["r.sktreestruct","Read how to get the threshold, samples and value of each node.",15]],
  ["A split has a feature, a threshold, a gain and a direction for missing values","Dump one tree and read it like a story","Tell stakeholders 'the model uses this', not 'this causes fraud'"],
  ["Dump the first tree of your XGBoost model","Take the first split: compute the fraud rate on each side from the data","Explain it aloud in 1 minute","Write the README section 'Which importance do I trust?'","Rebuild best_split from memory","Push"],
  "One split explained with the real numbers on both sides.");

// ===== WEEK 16: fraud evaluation in depth =====
D(16,1,"Recall at a fixed false positive rate",
  [["r.skroc","Only what is returned and the example.",5],["r.mroc","Focus on the left edge of the curve.",10,"x"],["r.skmetrics","Only the ROC section.",10]],
  ["The team can accept only so many false alarms: fix that, then ask how much fraud you catch","1% FPR on 100,000 good customers a day is 1,000 annoyed people","PR-AUC summarises all thresholds; recall at a fixed FPR describes one working point","Choose the threshold on validation, measure recall on test"],
  ["Write recall_at_fpr(y, score, 0.01) and test it","Compute it for every model in your table","Bootstrap its interval","Does the winner change compared with PR-AUC?"],
  "A new column in the results table, with intervals.",["t0"]);
D(16,2,"Label delay",
  [["v.delay","The first half: labels that arrive late, and two clocks for one label.",[75,1317]],["r.hbbase","Read how training and test sets are defined, with the delay period.",20]],
  ["You do not know today who committed fraud last week: chargebacks take weeks","Recent rows labelled 'not fraud' really mean 'not reported yet'","Training on them teaches the model that new fraud is normal","Common fix: leave a gap, or use only rows old enough to be trusted"],
  ["Draw a timeline: payment, report, label, training date","Write a function that hides fraud labels for the last N days","Build a split with a gap between training and test","Compare the score with and without the gap"],
  "A timeline drawing and a split with a realistic gap.");
D(16,3,"Drift",
  [["r.evconcept","Read the definition, types and examples.",15],["v.drift","The whole video.",0],["v.drift2","A second explanation.",0,"x"]],
  ["Data drift: inputs change. Concept drift: the meaning of fraud changes","Fraudsters react to your model, so drift is caused by you too","A score can drift with no loss of quality, and quality can drop with no input drift","Without labels you can only see input and score drift"],
  ["Compute PR-AUC and recall at 1% FPR for each month of validation and test","Plot them","Find the worst month and one feature that changed","Say if it looks like data drift or concept drift, and how sure you are"],
  "Performance by month, with an explanation for the worst one.");
D(16,4,"Fairness basics",
  [["v.fair","The whole video.",0],["v.fairmit","The whole video.",0],["r.fairml","Only the introduction and the three criteria, if curious.",20,"x"]],
  ["Compare groups by error rates: who gets blocked wrongly more often","Equal opportunity: same recall for each group. Equalised odds: same recall and same FPR","When base rates differ you cannot satisfy every definition at once","IEEE-CIS has no age or gender; use device type, card type or region, and say it is a stand-in"],
  ["Choose a group column, for example card type or device type","Compute FPR, recall and alert rate for each group at your threshold","Add bootstrap intervals: small groups are noisy","Write what you found and what you would do about it"],
  "A group table with intervals, and a clear sentence on the gap.",["t1"]);
D(16,5,"Threshold revisited",
  [["r.skcost","Compare its final numbers with your method.",10,"x"]],
  ["Your Week 5 threshold assumed instant labels and stable data","A threshold is a policy with an owner and a review date","Report the working point: threshold, FPR, recall, alerts per day, cost"],
  ["Re-pick the threshold with the gap split and your costs","Compare with the Week 5 value","Check it month by month: does it stay under 1% FPR?","Write a rule for when to change it"],
  "A new threshold with a rule for revisiting it.",["t2"]);
D(16,6,"Checkpoint rehearsal",
  [["r.hbfds","Reread with your new eyes: where do labels come from?",10,"x"]],
  ["You must be able to say which fairness check you ran and why","Explaining a new case with SHAP should take minutes"],
  ["Explain a new case with SHAP and reason codes, timed","Answer aloud: PR-AUC or recall at FPR, when each?","Explain label delay with your timeline drawing","Write the README section 'How this model would be judged in production'","Prepare the 30-day label-hiding function for gate day","Push"],
  "An evaluation section that looks like a real fraud team's.");

// ===== WEEK 17: production code =====
D(17,1,"Git branches and clean commits",
  [["v.git","The whole video, if you mostly use add, commit and push.",0],["r.gitbranch","Read and follow the example.",15],["r.gitmsg","Only the seven rules.",10]],
  ["Main always works; new work happens on a branch","One commit = one idea; the message says why","A merge conflict is just two edits to the same lines","Never commit data, models of hundreds of MB, or secrets"],
  ["Create a branch for this week","Cause a merge conflict on purpose and solve it","Rewrite your last 5 messages as they should have been","Open a pull request on your own repo and review it"],
  "A pull request on your own repo with clean commits.");
D(17,2,"The command line you need",
  [["r.shell","Only pipes, searching and scripts.",20],["r.cmdline","Only environment variables, signals and remote machines.",15]],
  ["Pipe small tools together; > overwrites and >> appends","grep to search, tail -f to follow a log","An exit code of 0 means success; scripts and hosts rely on it","Ctrl-C stops politely; kill -9 is the last choice"],
  ["From your prediction log, count alerts per day using only shell tools","Follow the API's log live while sending requests","Write run.sh that stops at the first error","Set an environment variable and read it in Python"],
  "One shell line that answers a real question about your log.");
D(17,3,"train.py",
  [["r.xgbsave","Reread only what is stored in the model file.",5,"x"]],
  ["Training is a program, not a notebook: same command, same result","Arguments and config in one place; seeds fixed","Output: model, feature list, threshold, metrics, data period, git commit","The notebook may import from src, never the other way round"],
  ["Move the code into src/train.py with argparse","Save a full bundle in models/<date>/","Run it twice and compare the metrics","Add a small-sample option so a test can run it in seconds"],
  "One command that retrains and saves everything needed.");
D(17,4,"predict.py",
  [["r.param","Use it to test several bad inputs at once.",5]],
  ["Train and predict have different needs: one is slow and rare, the other fast and constant","Both must import the SAME feature code; two copies will drift apart","Check names, order and types before scoring","A missing column must stop with a clear message, not a silent wrong score"],
  ["Write src/predict.py: bundle + CSV in, scores CSV out","Make the API use the same function","Check that batch and API give the same score","Think about what happens if a column is renamed; leave the final check for gate day"],
  "Batch and API share one scoring path.",["t0"]);
D(17,5,"MLflow",
  [["r.mlquick","Follow it with your own model.",20],["v.mlflow","The whole video.",0]],
  ["A run stores parameters, metrics, files and the code version","An experiment groups runs you want to compare","Log the data period too, or you cannot compare runs later","It replaces results.csv: do not keep both"],
  ["Start MLflow locally","Log parameters, PR-AUC, recall at 1% FPR, cost and the model from train.py","Do 5 runs with different settings","Sort them in the interface and choose one"],
  "Five comparable runs and a chosen winner.",["t1"]);
D(17,6,"One command, clean repo",
  [["r.mltrack","Skim the concepts and pick the lesson for your post.",10]],
  ["Someone else must be able to retrain with one line from the README","Delete dead code: Git remembers it"],
  ["Retrain from a fresh clone with one command, timed","Run all tests, including a tiny training run","Delete unused notebooks and code","Draw the flow: data, train, bundle, predict, API","Update the README","Merge your branch and push"],
  "Fresh clone to trained model in one command.");

// ===== WEEK 18: monitoring =====
D(18,1,"PSI",
  [["v.psi6","The whole video, with paper: compute along.",0],["v.psi","The whole video: how banks use it.",0]],
  ["PSI = sum over bins of (new% - old%) x ln(new% / old%)","Bins come from the reference period and stay fixed","Rule of thumb: under 0.1 stable, 0.1 to 0.2 watch, over 0.2 look into it","Empty bins need a tiny number instead of 0","The limits are habits, not laws: big samples and many bins behave differently"],
  ["Compute PSI by hand for 3 bins","Write psi(reference, current, bins=10) with quantile bins, missing values as their own bin","Tests: same data gives 0; shifted data gives a clearly bigger value","Practise writing it from memory"],
  "A tested PSI function you can rewrite without help.",["t1"]);
D(18,2,"Replay months as live traffic",
  [["r.evdrift","Read the part on detecting drift and the checklist.",15]],
  ["Reference = the training period; current = each new week or month","Order matters: only use what you knew at that time","Normal seasonality is also 'drift': compare with several earlier periods"],
  ["Write replay.py: send later months through predict.py week by week","Log each batch like the live API does","Save per week: count, alert rate, mean score, missing share per feature"],
  "A log that looks like months of real traffic.",["t0"]);
D(18,3,"The drift chart",
  [["r.evdrift","Only the visual examples.",5,"x"]],
  ["Plot score PSI and the top 10 feature PSIs over time, with a line at 0.2","Watch the features the model really uses, not all 400","A chart needs a title that says the finding"],
  ["Compute weekly PSI for the score and the top 10 features","Draw the chart with the 0.2 line","Pick the biggest jump and look at the raw distribution","Write one sentence about what happened"],
  "A drift chart with one jump explained.",["t2"]);
D(18,4,"Alerts",
  [["r.hbassess","Skim how metrics move between periods.",10,"x"]],
  ["An alert must say what, how bad, since when, and what to do","Too many alerts are ignored: alert on score PSI and key features only","Missing data is the most common cause of a PSI jump","A broken pipe needs a fix, not a retrained model"],
  ["Write check_drift.py that exits with an error when PSI > 0.2","Make the message useful: feature, value, period, first thing to check","Test it with a shifted batch and a normal batch","Write a 5-line runbook: what to do when it fires"],
  "An alert that tells you what to do next.",["t3"]);
D(18,5,"When to retrain",
  [["r.hbval","Only the prequential validation part.",15]],
  ["Retrain when performance drops or the data truly changed, after ruling out a broken feature","New model must beat the old one on the newest labelled period","Keep the old model ready so you can go back","Score drift: the output moved. Feature drift: an input moved. Either can happen alone"],
  ["Compare: never retrain, retrain monthly, retrain when alerted. Plot PR-AUC over time","Include label delay in the experiment","Write your retraining rule in 3 lines"],
  "Evidence for your retraining rule.");
D(18,6,"Put it together",
  [["v.psi","Rewatch only if PSI is still shaky.",0,"x"]],
  ["Monitoring has three layers: is the service up, is the data healthy, is the model still good","Think ahead: if a feature is mostly missing, what does the missing bin do to PSI?"],
  ["Make one command: replay, chart, alerts","Save the chart as an image for the README and the post","Write PSI from memory in 15 minutes","Prepare a batch with a mostly missing feature for gate day","Answer the gate questions aloud once","Push"],
  "Monitoring that runs with one command.");

// ===== WEEK 19: project 2 complete =====
D(19,1,"List what is missing",
  [["r.radarml","Read the overview: compare your project with a real product.",20]],
  ["Finished means: a stranger understands it, it runs, and its limits are written down","Cut polish before cutting correctness"],
  ["Read your repo as if you were a recruiter, then as an engineer; note problems","Sort them: must fix, nice to have","Fix the first two must-fix items"],
  "A short list, with two items gone.");
D(19,2,"Drift chart into the README",
  [["r.readme","Final checklist.",5,"x"]],
  ["One picture for results, one for cost, one for drift is enough","Say what you would do next, and what you would not do"],
  ["Add the drift chart with a one-line finding","Add recall at 1% FPR with its interval, and the group check","Add 'Limits': public data, no real customers, label assumptions","Check every number against MLflow"],
  "A README that tells the full story in two screens.",["t0"]);
D(19,3,"Redeploy",
  [["r.hfdocker","Only if the deploy fails.",10,"x"]],
  ["Deploy the bundle made by train.py, never a hand-copied file","Show the model version in /health and in each response","Test the live URL, not your laptop"],
  ["Build the image with the new bundle","Deploy and check /health","Compare 20 live scores with batch scores","Write how to go back to the old version"],
  "The new model is live and gives the same scores as batch.",["t1"]);
D(19,4,"Duplicate traffic",
  [["v.pdmerge","Skip unless joins are shaky.",0,"x"]],
  ["If every transaction appears twice, shares do not change, so PSI can stay calm","Counts double, and count features may explode","So monitor volume and unique ids, not only distributions","A repeated request id is easy to catch"],
  ["Add daily volume and duplicate-id share to the monitoring","Write down your prediction for the doubled batch before gate day","Add a test for duplicate ids"],
  "Volume and duplicate checks next to PSI.");
D(19,5,"The 3-minute story",
  [["v.sysfraud","Only the follow-ups and red flags.",[988,1173]]],
  ["Order: problem, why it is hard, what I built, result with cost, what broke, what I would do next","Say numbers with their meaning: 'catches X% of fraud while bothering 1 in 100'","Stop at 3 minutes: questions are the goal"],
  ["Write 6 bullet points, not a script","Record it three times and time it","Write 10 questions an interviewer would ask and answer them aloud"],
  "A 3-minute recording you would send to someone.");
D(19,6,"Demo and phase review",
  [["v.mockfraud","Only to see how others explain the same kind of system.",0,"x"]],
  ["A demo shows one path working, with real input","The phase post is a summary: what I can do now that I could not do in Week 10"],
  ["Record the 2-minute demo for portfolio day","Redo the two weakest gate parts of Weeks 11-18","List 5 things you can now explain without notes","Draft the phase post","Clean the repo's issues and branches","Push"],
  "The demo is recorded and your weak spots are repaired.");

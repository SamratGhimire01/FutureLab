// Daily lessons, Phases 3-5 (weeks 20-34), and the weekly domain page. Format: see lessons_1.js.

// ===== WEEK 20: PyTorch basics =====
D(20,1,"Tensors",
  [["v.tensor","The whole video.",0],["r.tensors","Read and run all of it.",20],["r.numpy","Only if array shapes are shaky.",10,"x"]],
  ["A tensor is an array that can live on a GPU and remember how it was made","Check three things in every bug: shape, dtype, device","float32 for features and for the target of a binary loss","from_numpy shares memory: change one, both change"],
  ["Create the environment and install PyTorch","Convert 1,000 scaled rows from Week 14 into tensors","Do the forward pass X @ w + b and compare with NumPy","Cause a shape error and a dtype error on purpose and read the messages"],
  "The same numbers from NumPy and PyTorch.");
D(20,2,"Autograd",
  [["v.autograd","The whole video.",0],["r.autogradt","Read all of it.",15]],
  ["Autograd records each operation on tensors with requires_grad=True, as a graph","loss.backward() walks that graph backwards with the chain rule and fills .grad","The graph is rebuilt on every forward pass","torch.no_grad() switches recording off for prediction"],
  ["Compute the gradient of (wx + b - y) squared by hand, then with autograd","Compute the log-loss gradient with autograd and compare with (p - y)x","Call backward() twice and look at .grad","Draw the graph of your loss on paper"],
  "Autograd agrees with the gradient you derived in Week 13.");
D(20,3,"nn.Module",
  [["v.buildmodel","The whole video.",0],["r.buildnn","Read up to model parameters.",15]],
  ["nn.Module keeps the parameters, so the optimizer and save function can find them","Layers are created in __init__ and used in forward","nn.Linear is XW + b","A tensor that is not a Parameter will not be trained"],
  ["Write class LogReg(nn.Module) with one nn.Linear","Print all named parameters and their shapes","Copy your NumPy weights into it and check that the output is equal","Explain what super().__init__() is for"],
  "Your own module giving the same output as your NumPy model.");
D(20,4,"Loss, optimizer, training step",
  [["r.optim","Read all of it.",20],["r.zerograd","Read all of it (short).",5],["v.torchsq","The whole video, if you want one full example from the start.",0,"x"]],
  ["Five lines: zero the gradients, forward, loss, backward, step","BCEWithLogitsLoss takes raw scores: do not add a sigmoid before it","Gradients add up by default, which is why they must be cleared","SGD with the same learning rate should follow your NumPy path"],
  ["Write the five-line loop","Train on the Week 14 columns","Plot the loss next to the NumPy loss","Write the loop again from memory"],
  "Two loss curves that lie on top of each other.");
D(20,5,"Match NumPy",
  [["r.saveload","Only saving and loading the state_dict.",10]],
  ["Same data, start weights, learning rate and steps should give nearly the same result","Small differences come from float32 against float64","Save the state_dict, not the whole object","Set a seed, or you cannot compare runs"],
  ["Set all settings equal and compare weights and ROC-AUC","Write a test that the difference is small","Save, load and predict again","List every setting that must match"],
  "A test proving that both versions agree.",["t0"]);
D(20,6,"Rebuild from an empty file",
  [["v.torchintro","From the start, as a review.",0,"x"]],
  ["You should be able to say what each of the five lines changes in memory","Think about what .grad holds after three steps without clearing it"],
  ["Write model, loss and loop from an empty file, no lookups","Try Adam and compare the curves","Predict the loss curve without zero_grad; keep the run for gate day","Record: what does autograd record, and what is nn.Module for","Write the README and push"],
  "A PyTorch training script written from memory.");

// ===== WEEK 21: training loop + MLP =====
D(21,1,"The ULB data and a time split",
  [["r.ulb","Read the description, then download.",10],["r.dataload","Only custom Dataset and DataLoader.",15],["r.playground","Play for a few minutes: what do hidden units add?",10,"x"]],
  ["284,807 transactions over two days, 492 frauds: 0.17%","V1 to V28 are PCA parts, so you cannot name them; Time and Amount are original","Time is seconds from the first transaction, so a time-ordered split is possible","The later part has few frauds: expect wide intervals"],
  ["Create the p3 repo","Split by Time: 60% train, 20% validation, 20% test; print fraud counts for each","Scale with statistics from the training part only; log1p the Amount","Check for missing values and duplicates","Write a Dataset and DataLoader"],
  "A tested time split with fraud counts for each part.",["t0"]);
D(21,2,"Neural networks: what hidden layers do",
  [["v.nnmain","The whole video.",0],["v.relu","The whole video.",0],["r.mnn","Read the interactive explanation.",10,"x"]],
  ["Hidden layers bend the decision boundary; without a non-linear function they are one straight line","ReLU: negative becomes 0, positive stays","More units = more capacity = easier overfitting","Output one raw score, sigmoid only when you need a probability"],
  ["Write an MLP: 30 inputs, 32, 16, 1 output, ReLU between","Count its parameters by hand, then check in code","Overfit 200 rows on purpose to prove that the model can learn","If it cannot, find the bug before going on"],
  "A model that memorises 200 rows: proof that the code works.");
D(21,3,"The full training loop",
  [["v.epochs","The whole video.",0],["r.optim","Only the full implementation, compare with yours.",10]],
  ["Batch: rows per update. Epoch: one pass over the data","Small batches: noisy, many updates. Large batches: smooth, fewer updates","With 0.17% fraud, most small batches contain no fraud at all","model.train() before training, model.eval() and no_grad() for validation"],
  ["Write train_one_epoch and evaluate","Use pos_weight in the loss","Record training loss, validation loss and validation PR-AUC per epoch","Try batch sizes 256 and 4,096 and note time and curve"],
  "A loop that prints losses and PR-AUC each epoch.");
D(21,4,"Learning rate and overfitting",
  [["v.lrate","The whole video.",0],["v.biasvar","Only if the idea has faded.",0,"x"]],
  ["Loss jumps or explodes: too high. Hardly moves: too low","Overfitting: training loss falls while validation loss rises","Early stopping: keep the weights of the best validation epoch","Choose on validation PR-AUC, not on training loss"],
  ["Run learning rates 0.1, 0.001 and 0.00001","Plot training against validation loss and mark where they part","Add early stopping with a saved best state","Explain the plot aloud"],
  "A plot where you can point at the start of overfitting.");
D(21,5,"Dropout",
  [["v.dropout4","The whole video.",0],["r.d2ldrop","Only the idea and dropout in practice.",15],["v.dropout","A longer explanation.",0,"x"]],
  ["Dropout switches off random units while training, so no unit can rely on another","In evaluation mode it is off; forgetting eval() gives random scores","Values are rescaled in training, so the average stays the same","Weight decay is the L2 penalty from Week 14"],
  ["Train with dropout 0, 0.2 and 0.5 and compare the gap between the curves","Predict twice in train mode, then in eval mode, and explain","Choose one setting on validation","Write dropout in one plain sentence for the post"],
  "Three curves and a sentence your family understands.");
D(21,6,"Final MLP",
  [["r.hbffn","Skim how the Handbook builds the same model.",15,"x"]],
  ["Neural networks do not accept missing values: one NaN can spread to every weight","Unscaled inputs make big activations and big gradients","Report the test part once"],
  ["Train the final model, save it with the scaler","Compute PR-AUC on test with a bootstrap interval","Add a check that stops on NaN in inputs or loss","Practise the loss plot from an empty file","Update the README and push"],
  "An MLP result with an interval, and a NaN guard.",["t1"]);

// ===== WEEK 22: isolation forest =====
D(22,1,"The idea",
  [["v.iforest","The whole video.",0],["r.skoutlier","Only the overview and isolation forest.",10]],
  ["Split at random; a strange point is alone after few splits, a normal point needs many","Score = average path length over many random trees; short path = anomaly","No labels are used","It finds rare and different, which is not always fraud"],
  ["Take 10 numbers with one outlier; isolate each by hand with random splits and count the splits","Do it in code 1,000 times and average","Explain the result in 2 sentences"],
  "A tiny simulation where the outlier needs the fewest splits.");
D(22,2,"Read the paper",
  [["r.ifpaper","Abstract, introduction and section 2. Skip the proofs.",35]],
  ["Read for three things: problem, idea, evidence","Swamping: normal points called anomalies. Masking: too many anomalies hide each other","Small subsamples help against both","256 rows per tree is the paper's usual size"],
  ["Write 5 lines: problem, idea, why subsampling helps, result, one doubt","Find the parameter in scikit-learn that matches the subsample size","Explain swamping and masking with a fraud example"],
  "Five lines of notes in your own words, ready for the post.");
D(22,3,"Run it on ULB",
  [["r.skif","Only the parameters, score_samples and decision_function.",10],["v.iforestpy","The whole video.",0,"x"]],
  ["score_samples: lower = stranger, so flip the sign before computing PR-AUC","contamination only moves the cut-off; it does not change the ranking","Fit on the training part only","No scaling is needed, since splits are per feature"],
  ["Fit on the training part with 300 trees","Compute PR-AUC on validation","Try max_samples 256 and 4,096","Look at the 20 strangest rows: how many are fraud?"],
  "An unsupervised PR-AUC and 20 strange rows you have looked at.",["t0"]);
D(22,4,"Light hour: k-NN and SVM",
  [["v.knn","The whole video.",0],["v.svm","The whole video.",0]],
  ["k-NN: ask the k closest rows. Fails with many features, unscaled data and big tables","SVM: the widest gap between classes; kernels bend it. Slow on many rows","Know the idea and the failure; you do not need to build them"],
  ["Write a card for each: idea, good for, fails when","Run k-NN on 20,000 rows and time one prediction","Go back to the isolation forest: put it in the comparison file with recall at 1% FPR"],
  "Two cards, and one timing that shows why k-NN is slow.");
D(22,5,"Light hour: Naive Bayes, k-means, PCA",
  [["v.nb","The whole video.",0],["v.kmeans","The whole video.",0],["v.pca","Only if you forgot Week 13.",0,"x"]],
  ["Naive Bayes multiplies chances as if features were independent; repeated evidence makes it overconfident","k-means: assign to the nearest centre, move the centre, repeat. You choose k; it likes round groups of equal size","PCA keeps spread, not usefulness: fraud may hide in a small direction"],
  ["Write the three cards","Test yourself: when does each of the five models fail?","Plot ULB in two PCA dimensions with fraud on top","Say what the plot does and does not show"],
  "Five cards and one honest PCA plot.");
D(22,6,"Contamination and write-up",
  [["r.skoutlier","The comparison picture of methods.",5,"x"]],
  ["Contamination is your claim about how many anomalies exist","A wrong claim gives a flood of alerts or almost none","Better: rank by score and take as many as the team can check"],
  ["Compute how many alerts per day a cut-off gives, by ranking","Bootstrap the PR-AUC","Practise the whole run from an empty file","Write the README section with the paper's idea in 3 sentences","Push"],
  "A ranked alert list sized to a team, not to a guess.");

// ===== WEEK 23: autoencoder =====
D(23,1,"The idea",
  [["v.ae","The whole video.",0],["v.aeanom","The whole video.",0],["r.hbae","Only the introduction and the picture.",10]],
  ["Squeeze the input through a small middle layer, then rebuild it","Trained on normal data only, it learns to rebuild normal","Fraud is rebuilt badly: a high error is the anomaly score","Middle layer too big: it just copies everything"],
  ["Draw the network: 30, 16, 8, 16, 30","Compute a reconstruction error by hand for a 3-value row","List what must be true for this to work, and what could break it"],
  "A drawing and a hand-computed error.");
D(23,2,"Build it",
  [["r.buildnn","Only as a reference.",5,"x"]],
  ["Loss = mean squared error between input and output, per row for the score","Scale features, or one large feature owns the error","No activation on the output when inputs can be negative","Validation loss is measured on normal rows only"],
  ["Write the Autoencoder module with encoder and decoder","Build a training set with normal rows only and assert it contains zero fraud","Train, with early stopping on validation normal rows","Plot the loss"],
  "A trained autoencoder and an assert that guards the training data.");
D(23,3,"Score and evaluate",
  [["r.hbae","The part on using the error as a risk score.",15]],
  ["Error per row = average over its features","Compare the error distribution of fraud and normal","PR-AUC needs only the ranking, so no threshold yet"],
  ["Compute errors on validation, with fraud included","Plot both distributions on a log scale","Compute PR-AUC and recall at 1% FPR","Add to the comparison file"],
  "A PR-AUC and a plot that shows how well the two groups separate.",["t0"]);
D(23,4,"What makes the error high",
  [["r.hbae","The remaining results, to compare.",10,"x"]],
  ["Which feature is rebuilt worst is a simple explanation","Rare but honest transactions also get a high error: false positives","Fraud that copies normal behaviour gets a low error: misses"],
  ["For 5 frauds and 5 false alarms, list the 3 features with the biggest error","Find 5 frauds with a LOW error: what do they look like?","Write what the model can and cannot see"],
  "A list of caught, missed and falsely flagged cases, with reasons.");
D(23,5,"Middle layer size",
  [["v.ae","Watch again if the bottleneck is unclear.",0,"x"]],
  ["Lower reconstruction loss does not mean better fraud detection","Small middle: misses details. Large middle: rebuilds fraud too","Run each setting with more than one seed before you believe it"],
  ["Try middle sizes 2, 8 and 16, three seeds each","Table: validation loss against PR-AUC","Explain where they disagree","Choose one"],
  "A table where the best loss and the best detector may differ.");
D(23,6,"Final version",
  [["r.saveload","Only if needed.",5,"x"]],
  ["Dirty training data teaches the model that fraud is normal","In real life you never have perfectly clean normal data: say so in the README"],
  ["Final training, saved with its scaler","PR-AUC on test with an interval","Write the training so that 'include fraud rows' is one switch, for gate day","Record why we train on normal rows only","Update the README and push"],
  "A finished detector, and a switch ready for the break-it.");

// ===== WEEK 24: compare =====
D(24,1,"A fair comparison plan",
  [["r.hbdlreal","See how the Handbook compares deep models with trees.",15]],
  ["Same split, same features, same metric, same test rows for everyone","Decide the metrics before you see the results","Equal effort: do not tune your favourite more than the others"],
  ["Write the plan: models, metrics (PR-AUC, recall at 1% FPR, precision@100), seeds","Write one evaluate(y, score) used by all","Collect saved scores for the MLP, isolation forest and autoencoder in one table"],
  "One table of scores for the same rows, and one evaluate function.");
D(24,2,"XGBoost on ULB",
  [["r.xgbtune","Quick reminder.",5,"x"]],
  ["Supervised models use labels: normally a big advantage","With few frauds, small trees and strong limits are safer"],
  ["Train XGBoost with the same time split and early stopping","Tune with at most 6 runs","Add its scores to the table","Write your prediction: who will win, and by how much?"],
  "XGBoost in the table, and a prediction written before the result.");
D(24,3,"Recall at FPR and precision@k",
  [["r.hbtopk","Only the definition again.",5]],
  ["precision@100 with few frauds in the test part has a low ceiling: compute it","Report counts next to percentages: '8 of 15 frauds' says more than '53%'","Overlapping intervals: be careful with the word 'better'"],
  ["Compute all metrics for all models, with intervals","Compute the best possible precision@100 for this test part","Bootstrap the difference between first and second place"],
  "A full results table with intervals and the ceiling written down.",["t0"]);
D(24,4,"Do they catch different fraud?",
  [["r.hbens","Only the idea of combining models.",10,"x"]],
  ["Two weaker models are useful together if they miss different cases","Unsupervised is worth it when labels are few, late, or the fraud is new","It costs more false alarms"],
  ["For the top 200 of each model: which frauds are shared, which are unique?","Average the ranks of XGBoost and the isolation forest: does it help?","Write when you would really use an unsupervised model"],
  "An overlap table and a clear opinion.");
D(24,5,"New kinds of fraud",
  [["r.hbdlsum","Read the summary.",5]],
  ["Supervised models look for fraud they have seen","Test it: hide one kind of fraud from training and see who still finds it","It is an experiment with a small sample: say so"],
  ["Group frauds roughly with k-means into 3 types","Remove one type from training, train again, measure recall on that type","Compare XGBoost with the isolation forest","Write the conclusion with its limits"],
  "Evidence on who finds fraud nobody labelled.");
D(24,6,"The chart",
  [["r.skpr","The part on plotting.",5,"x"]],
  ["One chart, one message, in the title","Precision-recall curves for four models are readable; more are not","A random split makes everything look better than it is"],
  ["Draw the precision-recall curves with intervals in the legend","Write the finding as the title","Prepare the random split as one switch for gate day","Answer aloud: when is unsupervised worth it?","Update the README and push"],
  "One chart ready for the post.");

// ===== WEEK 25: project 3 done =====
D(25,1,"Check your own results",
  [["r.hbvalsum","Use the summary as a checklist.",5]],
  ["Try to prove yourself wrong before others do","Common faults: scaler fitted on everything, test used for choices, duplicates across the split"],
  ["Run everything from a clean clone","Check each fault on the list","Count duplicate rows between training and test","Fix what you find and note the change"],
  "A clean run, and a list of checks passed.");
D(25,2,"Honest conclusion",
  [["r.readme","As a checklist.",5,"x"]],
  ["A conclusion says what you found, how sure you are, and where it stops being true","'The simple model won' is a fine conclusion","Two days of data cannot show drift"],
  ["Write the conclusion in 5 sentences","Write 'Limits' in 4 bullets","Ask an AI to attack the conclusion; answer each attack in one line"],
  "Five honest sentences that survive criticism.");
D(25,3,"README",
  [["r.gitmsg","Skim.",5,"x"]],
  ["Order: question, data, method, result, conclusion, limits, how to run","The chart comes early"],
  ["Write the final README","Check every number against a saved result","Add tests for the split, the metric and the 'no fraud in training' rule"],
  "A README with an honest conclusion.",["t0"]);
D(25,4,"Say it aloud",
  [["v.stripefraud","One example of explaining fraud detection to a wide audience.",0,"x"]],
  ["2 minutes: question, what I compared, what won, why, what I do not know","Slow down at the numbers"],
  ["Record the 2-minute conclusion 3 times","Write 8 questions someone could ask and answer them","Repair the weakest answer"],
  "A 2-minute conclusion without reading.");
D(25,5,"Repair day",
  [["v.bpmain","If backpropagation is on your weak list.",0,"x"]],
  ["Deep learning answers you must have: autograd, zero_grad, dropout, batch size, overfitting","A duplicated fraud row counts twice in every metric"],
  ["Answer the gate questions of Weeks 20-24 aloud","Repair the worst two","Write your training loop from an empty file once more","Think: what do duplicated frauds do to precision@k?"],
  "The training loop from memory, and two repaired topics.");
D(25,6,"Demo and phase post",
  [["v.dropout","If dropout is still shaky.",0,"x"]],
  ["The demo shows the table, the chart and one caught fraud","Three projects now tell one story: features, a live system, honest comparison"],
  ["Record the 2-minute demo","Pin P3 on GitHub","Update the CV with one line for P3","Draft the phase post","Push"],
  "P3 is public, with a demo.");

// ===== WEEK 26: domain + light =====
D(26,1,"How a payment works, and chargebacks",
  [["v.cardpay","The whole video.",0],["v.chargeback","The whole video.",0],["r.payments","Only the players and the online payment flow.",15]],
  ["Players: customer, merchant, acquirer, card network, issuer","Authorisation: is it allowed now. Settlement: the money moves later","A chargeback returns the money through the customer's bank, plus a fee for the merchant","That is why labels arrive late, and why some 'fraud' is a dispute"],
  ["Draw the card payment flow from memory with 5 players","Mark where a fraud model can act","Add the chargeback timeline and mark when your label arrives","Write half a page"],
  "One drawing with the model and the late label on it.");
D(26,2,"Fraud types and money mules",
  [["r.fraudtypes","Read all of it.",10],["r.cardtest","Read all of it.",10],["v.mule","The whole video.",0],["r.mules","Read how people are recruited.",10,"x"]],
  ["Card testing: many small payments to find working cards","Account takeover: real account, wrong person","Friendly fraud: the real customer disputes a real purchase","A mule receives stolen money and passes it on: look at receivers, as you did in PaySim"],
  ["Table: type, what it looks like in data, one feature that catches it","Match each to one feature you have built","Write half a page"],
  "A table that links each fraud type to a feature.");
D(26,3,"KYC, AML and credit risk",
  [["v.aml","The whole video.",0],["v.pd","The whole video.",0],["r.kyc","Only the introduction and the parts of a KYC program.",10]],
  ["KYC: who are you. AML: is this money dirty. KYC is one part of AML","Laundering: placement, layering, integration","Fraud has a victim who complains; laundering often has none, so labels are weak","Credit risk: expected loss = PD x LGD x EAD"],
  ["Say KYC against AML in 30 seconds, recorded","Compute one expected loss by hand","List 3 differences between fraud and credit models: label delay, speed, explanation","Write half a page"],
  "KYC, AML and credit risk explained in 90 seconds.");
D(26,4,"Payment rails in Nepal",
  [["r.nchl","Read what NCHL runs: which systems, for whom.",10],["r.connectips","Read what the service does.",5],["r.fonepay","Read what it offers banks and merchants.",5],["r.esewa","Look at the services.",5],["r.khalti","Look at the services.",5],["r.nrb","See what the central bank publishes on payments.",10,"x"]],
  ["Ask of each: who is the customer, does it hold money, who connects to whom","eSewa and Khalti are wallets people use; Fonepay connects banks, wallets and merchants; NCHL runs clearing and connectIPS runs on it","Confirm each on the official site and write down the date you checked"],
  ["Draw a map: person, wallet, bank, Fonepay, NCHL, central bank","Write 2 lines about each, from its own site","Think: where would you see mule accounts first?"],
  "A one-page map you can explain to someone in the business.",["t0"]);
D(26,5,"Model risk management",
  [["v.sr267","The whole video.",0],["r.sr262","Only the summary of the letter.",15]],
  ["A model can be wrong, or be used wrongly: both are model risk","Independent people check the model, not its builder","Written down: purpose, data, limits, monitoring, owner","You already did much of it: README, limits, drift chart"],
  ["Write a one-page model card for P2: purpose, data, performance, limits, monitoring, owner","Mark what an outside checker would ask for","Hide the last 30 days of labels in IEEE-CIS and prepare the run for gate day"],
  "A model card for P2.");
D(26,6,"Light: Kubernetes and Spark",
  [["v.k8s","The whole video.",0],["r.k8s","Only why you need it and what it can do.",15],["v.spark","The whole video.",0],["r.sparkq","Skim the first section.",15]],
  ["Kubernetes keeps many containers running on many machines: restart, scale, roll out","Spark splits data and work over many machines; nothing runs until a result is needed","For your projects neither is needed: one container, Pandas","Knowing when NOT to use them is the good answer"],
  ["Record 1 minute on each","Say at which size you would switch from Pandas to Spark, and why","Finish the domain notes: exactly 2 pages","Push"],
  "Two one-minute recordings and 2 pages of notes.");

// ===== WEEK 27: core review =====
D(27,1,"Data, SQL and features from memory",
  [["r.rollavg","Solve again without looking.",10]],
  ["One page per topic: idea, formula or code, one trap, one own example","Write first, look after: the gap is what you study"],
  ["Write 2 pages from memory: cleaning; SQL windows and joins","Write 2 pages: past-only features; leakage","Compare with your repo and mark gaps in red","Repair the biggest"],
  "4 pages, with gaps marked.");
D(27,2,"Metrics and thresholds from memory",
  [["r.mpr","A quick check of your intuition.",5,"x"]],
  ["For each metric: formula, when useful, when misleading","You should tell the threshold story with your own numbers"],
  ["Write pages: precision, recall, PR-AUC, recall at FPR; cost threshold","Write pages: imbalance; label delay and drift","Mark and repair gaps"],
  "4 more pages, and a cost story with your numbers.");
D(27,3,"Statistics from memory",
  [["v.pval","Only if your p-value page was wrong.",0,"x"]],
  ["Plain words first, then the formula","Always add a fraud example"],
  ["Write pages: Bayes; confidence interval and bootstrap","Write pages: p-value, Type I/II, power; A/B test","Record the p-value and the bootstrap","Repair gaps"],
  "4 pages and two recordings.");
D(27,4,"Models from memory",
  [["v.gb1","Only if boosting is on the gap list.",0,"x"]],
  ["Know one level deeper than you say","Trees, boosting, logistic regression: you built or tuned each"],
  ["Write pages: logistic regression and gradient descent; trees and forests","Write pages: boosting and its parameters; SHAP and importance","Derive the log-loss gradient again","Repair gaps"],
  "4 pages and a clean derivation.");
D(27,5,"Deep learning and production from memory",
  [["v.nn3b1","Only if needed.",0,"x"]],
  ["Know the path from a row to a decision in your own system","PSI: write it, do not only describe it"],
  ["Write pages: training loop, dropout, autoencoder; isolation forest","Write pages: API and Docker; monitoring and retraining","Write PSI from memory","Repair gaps"],
  "4 pages; the full set is done.",["t0"]);
D(27,6,"Fix the gaps",
  [["r.dlq","2 easy or medium questions with windows.",30]],
  ["Fix by doing: rebuild, solve or explain, do not reread","The duplicated join again: what happens to a window count?"],
  ["List all red marks, sort by how likely an interviewer asks","Repair the top 5 by doing","Test yourself on each the same evening","Photograph the pages and put them in your notes","Prepare the duplicated join for gate day"],
  "A gap list with nothing important left on it.",["t1"]);

// ===== WEEK 28: interview drills =====
D(28,1,"SQL windows, timed",
  [["v.sqlint","The whole video. Pause and answer first.",0],["r.dllag","Solve the exercise.",15]],
  ["Say the plan: which rows, which partition, which order, which frame","Ranking in a subquery, filter outside: windows cannot be used in WHERE","A missing PARTITION BY mixes all customers together"],
  ["3 window questions in 30 minutes, clock running","Check: ties, missing rows, frame","Write your personal list of mistakes"],
  "3 questions timed, and your own mistake list.");
D(28,2,"SQL again, plus bug hunting",
  [["r.dlq","2 medium questions.",30]],
  ["Hunting: test on 5 rows where you know the answer","Look first at PARTITION BY, then ORDER BY, then the frame, then the join"],
  ["Repeat yesterday's hardest question from zero","Ask an AI for a query with one hidden window bug, without telling you which; find it in 10 minutes","Do another 3 questions in 30 minutes"],
  "A second timed run, faster than the first.",["t1"]);
D(28,3,"Statistics and ML questions",
  [["v.mockds","The machine learning questions: pause and answer first.",[1502,3098],"x"]],
  ["Structure: definition, example, trap","60 to 90 seconds each"],
  ["Let the examiner prompt on this page ask 10 questions","Record your answers","Mark each: good, long, wrong","Answer the bad ones again"],
  "10 recorded answers, bad ones done twice.");
D(28,4,"Fraud system design",
  [["v.sysfraud","The whole video. Pause at each step and draw your own first.",0],["v.mockfraud","A second example.",0,"x"]],
  ["Order: goal and costs, data and labels, features, model, serving, monitoring","Ask first: how many per second, how fast, who checks the alerts","Say how late labels arrive before anyone asks"],
  ["Design 'fraud detection for a wallet in Nepal' in 30 minutes on one page","Compare with the video: what did you forget?","Explain it aloud in 5 minutes"],
  "One page of design and a 5-minute recording.");
D(28,5,"Three pitches",
  [["r.radarrisk","See how a product describes the same thing.",10,"x"]],
  ["Each pitch: problem, action, number, lesson; 90 seconds","Same facts as the CV","Leave a hook for a question you want to be asked"],
  ["Write 5 bullets for each of P1, P2 and P3","Record each, then shorten each","Write the 3 hardest questions per project and answer them"],
  "Three pitches of 90 seconds.",["t0"]);
D(28,6,"Light: transformers and RL",
  [["v.transf","The whole video.",0],["v.rl","The whole video.",0],["r.illtr","The pictures of self-attention.",15,"x"]],
  ["Attention: each word looks at the others and decides what matters for it","An LLM predicts the next token; it can be wrong with confidence","RL: act, get a reward, improve; good when actions change what happens next","For fraud tables, trees are still the first choice"],
  ["Record 1 minute on each","Say one sensible and one bad use of an LLM in a fraud team","Do the last timed SQL drill","Repeat your worst pitch","Push your notes"],
  "Two one-minute explanations and a third timed drill.");

// ===== WEEK 29: job-ready =====
D(29,1,"Mock interview 1",
  [["v.mockds","The breakdown at the end.",[3822,5104],"x"]],
  ["Treat it as real: camera, clock, no notes","Think aloud"],
  ["45 minutes with a friend or the examiner prompt: pitch, SQL, statistics, ML","Listen to the recording","Write the 3 biggest problems"],
  "One recorded mock and three problems.",["t0"]);
D(29,2,"Repair",
  [["r.dllag","If windows were the problem.",10,"x"]],
  ["Repair the cause: missing knowledge, or missing structure?"],
  ["Work on problem 1: rebuild or re-explain","Work on problem 2","Answer the failed questions again","One SQL question with someone watching or the camera on"],
  "Failed questions answered well.");
D(29,3,"All systems check",
  [["r.hfdocker","If the live app has a problem.",5,"x"]],
  ["Interviewers click links: everything must work today","Your friend will send a broken input on gate day: be ready to read the logs"],
  ["Open every link in your CV and profile","Send 5 requests to the live API and read the logs","Clone each repo and run its tests","Fix anything broken"],
  "All links, tests and the live API work.");
D(29,4,"Ten questions in a row",
  [["v.power","If power is still weak.",0,"x"]],
  ["'I do not know' plus how you would find out beats a guess","Short answers leave room for a conversation"],
  ["10 random questions in 15 minutes, no notes","Repeat the wrong ones","Explain P1, P2 and P3 in 5 minutes total"],
  "At least 8 of 10 clearly right.");
D(29,5,"Mock interview 2",
  [["r.dlq","One medium question as a warm-up.",15]],
  ["Compare with mock 1: are the three problems gone?","Prepare 3 good questions for the interviewer"],
  ["A second mock with someone else or another AI","Include one system design question","Write what improved","Write your 3 questions for them"],
  "A better second mock, with proof.");
D(29,6,"Portfolio and phase post",
  [["r.readme","A last check.",5,"x"]],
  ["Someone should understand your three projects from your GitHub page alone","The post is about what you can do, with links"],
  ["Update the GitHub profile: 3 pinned projects, one line each","Refresh the CV","Record or refresh the demos","Draft the phase post","Practise one live SQL window query with the camera on","Push"],
  "A profile that speaks for you.");

// ===== WEEK 30: graph basics =====
D(30,1,"Why graphs",
  [["v.whygraph","The whole video.",0],["v.netx","Adjacency, degree and components chapters.",[465,1154]],["r.nxtut","Nodes, edges, attributes, analysing graphs.",15]],
  ["Node = thing, edge = connection. Here: transactions and money flowing between them","Degree = number of edges; in a directed graph, in and out","Component = a group connected to itself and not to the rest","Rings share cards, devices or receivers, so they become visible as groups"],
  ["Build a small graph of 8 accounts by hand with one ring","Compute degree and components on paper, then in NetworkX","Draw it"],
  "A tiny fraud ring you drew, counted and checked.");
D(30,2,"Meet Elliptic",
  [["r.elliptic","Read the description and download.",10],["r.ellpaper","Abstract and the dataset section.",20]],
  ["203,769 transactions, 234,355 edges, 49 time steps; 4,545 illicit, 42,019 licit, the rest unknown","Unknown is not licit: never train or score on it as if it were","Edges stay inside one time step"],
  ["Create the p4 repo","Load features, classes and edges; check all counts above","Plot illicit share for each time step","Write the data section of the README"],
  "Counts match the source exactly.",["t0"]);
D(30,3,"Graph statistics",
  [["r.nxcomp","Weakly connected components.",5]],
  ["Weak components ignore direction","A few nodes have a very high degree: plot on log scales","Compare illicit and licit: is there really a difference?"],
  ["Build the directed graph for the whole data","In-degree, out-degree and component size per node","Compare illicit with licit, with medians and plots","Draw one illicit neighbourhood"],
  "Plots that show if illicit nodes sit differently in the graph.",["t1"]);
D(30,4,"Non-graph baseline",
  [["r.skens","Only if you forget the parameters.",5,"x"]],
  ["Train on steps 1-34, test on 35-49: the usual split","Of the features, the first 94 describe the transaction itself; the others summarise neighbours already","Use F1 for the illicit class, plus PR-AUC"],
  ["Filter out unknown labels for training and scoring","Random forest and XGBoost with the first 94 features","The same with all features","Choose settings with later training steps as validation, for example 30-34"],
  "Illicit F1 for two models and two sets of features.",["t2"]);
D(30,5,"Performance over time",
  [["r.ellpaper","Results: the plot over time.",10]],
  ["The paper reports a shutdown of a dark market in the test period, after which models do badly","That is concept drift again","An average hides it: plot F1 per step"],
  ["Plot illicit F1 per time step 35-49","Mark where it falls and compare with the paper","Add your degree features to the baseline: any gain?"],
  "A plot over time with the drop explained.");
D(30,6,"Clean graph, clean repo",
  [["v.netx","Connected components chapter.",[2175,2328],"x"]],
  ["Duplicate edges and self-loops: does your graph type keep or drop them?","Write a check on the edges before any statistic"],
  ["Write check_graph: duplicates, self-loops, unknown nodes","Practise the baseline from an empty file","Explain node, edge, component and rings aloud","Prepare the edges with duplicates for gate day","Push"],
  "A graph check you can run on any edge list.");

// ===== WEEK 31: PyTorch Geometric =====
D(31,1,"Graph networks: the idea",
  [["v.gnn1","The whole video.",0],["v.gnnmp","The whole video.",0],["r.distill","Play with the pictures up to passing messages.",20,"x"]],
  ["Message passing: collect from neighbours, combine, update yourself","One layer = one step away; two layers = neighbours of neighbours","The order of neighbours must not matter: use mean, sum or max","Too many layers make all nodes look the same"],
  ["By hand: 4 nodes with one number each, average the neighbours, 2 rounds","Do it with an adjacency matrix in NumPy","Explain message passing in 30 seconds, recorded"],
  "Message passing done by hand and in NumPy with the same result.");
D(31,2,"PyG data objects",
  [["r.pygintro","Data handling of graphs, and learning methods on graphs.",25]],
  ["Data holds x (nodes x features), edge_index (2 x edges), y and masks","edge_index: first row = from, second row = to","Node numbers must run from 0 to n-1 and match the rows of x"],
  ["Install PyG","Build Data for your 8-account graph","Run validate() and look at each shape","Convert to NetworkX and draw it: is it the same graph?"],
  "Your small graph in PyG, checked by drawing.");
D(31,3,"Elliptic into PyG",
  [["r.pygell","Only what it contains, to check yours.",5]],
  ["Map transaction ids to 0..n-1 once, and use the map for everything","A wrong map gives no error, only wrong neighbours","Masks: training steps 1-34, test 35-49, known labels only"],
  ["Build x, edge_index, y, time step and masks yourself","Check counts of nodes and edges","Compare with PyG's own version of the data","Check 5 random edges by their original ids"],
  "Elliptic in PyG with counts and 5 edges checked.",["t0"]);
D(31,4,"First layer by hand, then in PyG",
  [["r.pygmp","The message passing class and the GCN example.",25]],
  ["GCN averages neighbours with weights based on degree, then multiplies by a weight matrix","message, aggregate, update: three small functions","aggregation follows the direction of the edge; add the reverse edges if both ways should count"],
  ["Write a mean-of-neighbours layer with MessagePassing","Compare with your Day 1 NumPy result","Run one GCNConv on Elliptic and check the shape"],
  "Your own layer equals your hand calculation.");
D(31,5,"A first graph model",
  [["v.gnn2","The whole video.",0],["v.pyg","If you want to see it coded live.",0,"x"]],
  ["The loss uses only the training mask; other nodes still send messages","Same five-line loop as in Week 20","Class weights again: illicit is rare"],
  ["Train a 2-layer GCN with class weights","Measure illicit F1 on validation steps","Try 1, 2 and 4 layers","Compare with an MLP on the same features"],
  "A working GCN and what each extra layer did.");
D(31,6,"Guard the mapping",
  [["v.gnnintro","A second overview.",0,"x"]],
  ["The off-by-one bug is silent: only a test finds it","A good test uses original ids, not positions"],
  ["Write a test: 100 random edges, ids match the source","Write a test: labels match the source by id","Load the data from an empty file from memory","Prepare a version with indices shifted by one for gate day","Update the README and push"],
  "Two tests that would catch a shifted index.");

// ===== WEEK 32: GraphSAGE =====
D(32,1,"The idea of GraphSAGE",
  [["v.sage","The whole video.",0],["r.sagepaper","Abstract, introduction, and algorithm 1.",25]],
  ["It learns HOW to combine neighbours, not a fixed vector for each node","So it works for nodes it has never seen: important for new transactions","Own features and neighbour summary are kept apart, then joined"],
  ["Write algorithm 1 in your own words, 6 lines","Compute one layer by hand for 3 nodes","Write 5 lines of notes on the paper"],
  "The algorithm in your words and one layer by hand.");
D(32,2,"SAGEConv",
  [["r.sageconv","The formula and the parameters.",10],["r.pygintro","The training loop, as reference.",5,"x"]],
  ["SAGEConv: W1 x own + W2 x mean of neighbours","Dropout and normalisation help here too","Keep the same split and metric as the baseline"],
  ["Build a 2-layer GraphSAGE","Check one node's output by hand with small weights","Train on the full graph with class weights","Validation: steps 30-34"],
  "A trained GraphSAGE with a validation score.");
D(32,3,"Neighbour sampling",
  [["v.sagens","The whole video.",0],["r.pygnl","Read and run the example.",20]],
  ["Neighbours of neighbours explode in number; sampling takes a fixed number each step","num_neighbors=[10, 5]: 10 in the first step, 5 in the second","Only the first nodes in the batch count for the loss","Sampling also adds useful noise"],
  ["Add NeighborLoader","Print one batch and explain every shape","Compare time and score with full-graph training"],
  "One batch fully explained, and a comparison of time and score.");
D(32,4,"Train properly",
  [["v.lrate","Only if training is unstable.",0,"x"]],
  ["Change one thing at a time","3 seeds or more: graph models vary","Stop early on validation"],
  ["Try hidden size, dropout, aggregation: at most 8 runs, in MLflow","Repeat the best with 3 seeds","Test part once: illicit F1 with the spread"],
  "Illicit F1 on the test steps, with 3 seeds.",["t0"]);
D(32,5,"Leakage through a graph",
  [["r.skpitfall","Read again with graphs in mind.",5,"x"]],
  ["Random split: a test node's neighbours are in training, from the same time step","The model then learns the time step's own pattern","Time split: no edge joins training and test, because edges stay inside a step"],
  ["Count edges that join training and test in both splits","Write what you expect a random split to do to F1","Add a test: no training node has a step above 34"],
  "Numbers showing how many edges leak under each split.");
D(32,6,"Repeatable run",
  [["v.gnnmp","If you cannot explain it smoothly.",0,"x"]],
  ["One command, one seed list, one results file","Record: how does GraphSAGE use its neighbours?"],
  ["Clean up train_sage.py","Run from a clean clone","Prepare the random split as a switch for gate day","Record the explanation","Plot F1 per time step next to the baseline","Push"],
  "One command that reproduces your F1.");

// ===== WEEK 33: compare =====
D(33,1,"Make it fair",
  [["r.ellpaper","The results table: which models with which features.",10]],
  ["Compare: trees with own features, trees with all features, MLP, GraphSAGE","The neighbour features already hold graph knowledge: say it","Same tuning effort for all"],
  ["Write the comparison plan","Give the baseline the same number of tuning runs","Save scores for all models on the same nodes"],
  "A plan and scores for the same test nodes.");
D(33,2,"The table",
  [["r.scipyboot","If you need the parameters.",5,"x"]],
  ["Illicit F1, precision, recall and PR-AUC, with spread over seeds","Threshold chosen on validation for every model"],
  ["Fill the table","Bootstrap the difference between the best graph and non-graph model","Write the first conclusion in 2 sentences"],
  "A complete table with uncertainty.",["t0"]);
D(33,3,"Did the graph help, and why?",
  [["v.gnnxai","How to ask a graph model for reasons.",0,"x"]],
  ["Test the claim: remove the edges and train the same network","If the score stays, the features did the work, not the graph","Look at cases only one of the models finds"],
  ["Run GraphSAGE with no edges","Compare the cases found only by the graph model","Do these nodes have illicit neighbours?","Write the reason with numbers"],
  "An experiment that answers the question, whatever the answer is.");
D(33,4,"When the graph is incomplete",
  [["r.pygnl","Reference.",5,"x"]],
  ["Real graphs miss edges: unknown links, late data","A model that depends on edges suffers more"],
  ["Write drop_edges(share, seed)","Write down your prediction for 30% fewer edges","Test it on 5% to be sure it works; keep 30% for gate day","Compare drop in training with drop only in testing: which question does each answer?"],
  "A tested function and a written prediction.");
D(33,5,"The chart",
  [["r.distill","Look at how they explain results in pictures.",10,"x"]],
  ["Title = finding","Show uncertainty","Show F1 over time as well: when does each model fail?"],
  ["Bar chart with intervals for 4 models","Line chart per time step for the best two","Ask someone what they read from it, and fix it"],
  "A graph vs non-graph chart that needs no explanation.");
D(33,6,"README",
  [["r.readme","Checklist.",5,"x"]],
  ["If trees win, say so clearly: the paper found a random forest strong here too","Say what the graph costs: more code, more memory, harder to run live"],
  ["Write the README: question, data, split, table, chart, conclusion, limits","Explain aloud: did the graph help, and why?","Practise the table from saved scores in 15 minutes","Push"],
  "A README with a clear answer.",["t1"]);

// ===== WEEK 34: project 4 done =====
D(34,1,"Attack your own work",
  [["r.hbvalsum","As a checklist.",5]],
  ["Look for: unknown labels used, test used for choices, future steps in features","Three questions from a strict reviewer are worth more than ten likes"],
  ["Run all from a clean clone","Check the list","Ask an AI for the 5 hardest review questions; answer them","Fix what is wrong"],
  "A clean run and five answered attacks.");
D(34,2,"Future steps in graph features",
  [["r.skpitfall","Only leakage.",5,"x"]],
  ["A degree counted over all time knows future edges","Every graph feature needs a time limit: only edges up to now","The same rule as in Week 1"],
  ["Write degree_until(step)","Test it on a small graph by hand","Prepare a leaking version for gate day","Write the rule in the README"],
  "A time-safe feature with a test.");
D(34,3,"Final README",
  [["r.readme","The last time.",5,"x"]],
  ["Finished: understood in one minute, runs with one command, limits written"],
  ["Finish the README","Check all numbers","Add tests to the instructions","Tag a version"],
  "Project 4 is finished.",["t0"]);
D(34,4,"Say it honestly",
  [["v.whygraph","If you need a better opening.",0,"x"]],
  ["Question, what I compared, who won, how sure, when I would use a graph anyway"],
  ["Record the 2-minute comparison 3 times","Answer: would you run it live? Why not?","Repair the weakest point"],
  "An honest 2-minute comparison.");
D(34,5,"Look back over 34 weeks",
  [["r.gitmsg","Skim.",5,"x"]],
  ["Your log is proof of how you learn","Four projects, one story"],
  ["Read the whole weekly log","List the 5 mistakes that taught you most","Roll 5 old gate questions and answer them","Write the notes for your statement of purpose from the log"],
  "Five stories from your own log.");
D(34,6,"Demo, profile, phase post",
  [["r.radarml","Read once more and see how much you now understand.",15,"x"]],
  ["End with what is next, not with a summary of tools"],
  ["Record the 2-minute demo for P4","Pin P4, update CV and profile","Draft the final phase post","Check all four repos and the live link","Push"],
  "Four finished projects anyone can open.");

// One domain page a week (1 hour, on day 7), weeks 11-34: [link, what to do with it]
window.DOMAIN = {
 11:["r.payments","Read it fully. Draw who pays whom, and where fraud can enter."],
 12:["r.fraudtypes","Read it fully. For each type, write the first signal you would see in the data."],
 13:["r.hbfraud","Read it fully. Match the scenarios with the IEEE-CIS columns."],
 14:["r.hbfds","Read it fully. Draw the layers from terminal to investigator."],
 15:["r.cardtest","Read it fully. Write 3 features that would catch card testing."],
 16:["r.disputes","Read it fully. Write the timeline from payment to final decision, and what it does to your labels."],
 17:["r.radarml","First half. Note which of their ideas you have already built."],
 18:["r.radarml","Second half. Note how they choose thresholds and talk about cost."],
 19:["r.radarrisk","Read it fully. Which rule would you add on top of your model?"],
 20:["r.hbml","Read it fully. List the challenges and how your P2 answers each."],
 21:["r.unodc","Read it fully. Write placement, layering, integration in your own words."],
 22:["r.mules","Read it fully. What would a mule account look like in PaySim?"],
 23:["r.kyc","Read it fully. What can KYC data add to a fraud model, and what must you not do with it?"],
 24:["r.evconcept","Read the examples. Which would hit a fraud model first?"],
 25:["r.sr262","Read the letter's summary. List 5 things it expects from anyone who runs a model."],
 26:["r.nrb","Look for the newest payment report or notice. Note 3 facts with their date."],
 27:["r.nchl","List every system it runs, and who uses it."],
 28:["r.fonepay","Find out how a QR payment travels from customer to merchant."],
 29:["r.connectips","Describe one transfer step by step. Where could fraud happen?"],
 30:["r.ellpaper","Read the introduction. Why is laundering in Bitcoin different from card fraud?"],
 31:["r.mules","Read again with graphs in mind. Draw a mule network with 6 accounts."],
 32:["r.hbseq","Read the introduction. Sequence against graph: what does each one see?"],
 33:["r.fairml","Read the introduction. What could go wrong if a graph model blocks people because of their neighbours?"],
 34:["r.radarml","Skim once more. Write the 5 ideas you will use in your first job."],
};

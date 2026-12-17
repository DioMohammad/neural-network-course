// Each workshop has two numeric outputs and three conceptual checks.
// In each check the first choice is correct. The UI shuffles all choices.
const chapters = [
 'Course roadmap','AI & neural networks','Neurons & architectures','Classical networks',
 'Perceptron learning','Vector spaces & transforms','Hebbian learning',
 'Performance & optimization','ADALINE & LMS','Backpropagation','Generalization',
 'Deep learning with PyTorch','Tensors & batches','Convolutional networks'
];
const lessons = [];
function lesson(title, topic, text, takeaway, formula, context, labels, calculate, python, ...questions){
 lessons.push({title,topic,text,takeaway,formula,context,labels:labels.split('|'),calculate,python,
   questions:questions.map(q=>q.split('|'))});
}
lesson('From observations to predictions',1,
'Imagine estimating a bicycle trip time from a distance sensor. Each completed ride gives us a pair. The distance is a feature x and the measured time is a target t. A model turns a new x into a prediction y. Fitting means adjusting its parameters so that predictions agree with observations.',
'Subtract the prediction from the measurement to get a signed residual. A positive residual means that the model predicted too little. Squaring prevents errors of opposite signs from cancelling.',
'y = wx + b   ·   e = t − y',
'A courier needs 2 minutes per kilometre plus 3 minutes to load the bike. The route is N km and actually takes 17 minutes.',
'Predicted minutes|Signed residual in minutes',n=>[2*n+3,17-(2*n+3)],
'y = 2*n + 3\ne = 17 - y\nprint(y, e)',
'Which observation is the target?|Measured trip time|Distance|Loading coefficient|The target is the outcome recorded after the ride.',
'What does the intercept represent?|Time at zero distance|Minutes per kilometre|Total error|Setting x to zero leaves b.',
'Two residuals are +4 and −4. What is their mean squared error?|16|0|32|Square both, then divide their sum by two.')
lesson('Design an honest experiment',3,
'A model may recognize individual riders instead of learning how distance affects time. If the goal is to predict for new riders, keep all rides by a given person in the same split. Fit model weights on training data and use validation data to choose the model.',
'Set aside a final test set before comparing designs. Compute normalization statistics on training examples only and reuse them everywhere. This keeps information from the evaluation set out of the fit.',
'Total = training + validation + test',
'Split N hundred independent trips into 70% training, 15% validation and 15% test.',
'Training trips|Test trips',n=>[70*n,15*n],
'total = 100*n\nprint(total*70//100, total*15//100)',
'Which set chooses the model width?|Validation|Final test|Future customers|Width is a design choice evaluated during development.',
'Where should you estimate the mean used to center inputs?|Training set|Test set|Entire dataset|A preprocessing statistic can leak information just like a model weight.',
'To estimate performance on unseen riders, group by what?|Rider ID|Trip duration|Random rows|Repeated riders across splits make the test easier.')
lesson('Recognize a learning problem',2,
'Artificial intelligence includes hand-written reasoning as well as learned systems. Machine learning fits patterns from experience. Neural networks form one family of such models. A labeled archive supports supervised learning, while unlabeled examples can reveal clusters. Reinforcement learning uses rewards from actions.',
'For a supervised task, inspect the target first. A numerical measurement suggests regression. A choice between categories suggests classification, even if a database encodes each category as a number.',
'Accuracy = correct / total',
'A classifier labels 20 photos of leaves. It makes N errors. Express accuracy as a percentage from 0 to 100.',
'Correct labels|Accuracy in percent',n=>[20-n,100-5*n],
'correct = 20-n\nprint(correct, 100*correct/20)',
'Predicting tomato mass is which task?|Regression|Clustering|Binary classification|Mass varies continuously.',
'What feedback does a reinforcement agent receive?|Rewards|A required label at every step|Only cluster IDs|Rewards can arrive well after the relevant action.',
'Grouping unlabeled leaves by appearance is an example of what?|Unsupervised learning|Supervised learning|Reward optimization|No target labels guide the grouping.')
lesson('Look beyond accuracy',6,
'A rare fault can make accuracy misleading. A detector that always reports normal can appear excellent while missing every fault. Count true positives, false positives and false negatives to see which errors matter.',
'Precision asks how many raised alarms are real. Recall asks how many actual faults were found. Write the population in the denominator before dividing. When that denominator is zero the ratio needs an explicit reporting convention.',
'Precision = TP / (TP + FP)   ·   Recall = TP / (TP + FN)',
'There are 10 actual faults. The detector raises 20 alarms, of which N are real. Give both rates in percent.',
'Precision (%)|Recall (%)',n=>[5*n,10*n],
'print(100*n/20, 100*n/10)',
'Which outcome is a false negative?|Missed fault|Correct alarm|Unnecessary alarm|A fault is present but the output is negative.',
'Which metric uses all actual positives in its denominator?|Recall|Precision|Specificity|Actual positives consist of detected and missed cases.',
'With 1% faults, a constant normal prediction has what recall?|0%|99%|100%|No real fault is detected.')
lesson('Inside a single neuron',1,
'A neuron multiplies each feature by a weight, sums the contributions and adds a bias. The result z is called the preactivation. A transfer function converts z to the output a. A negative weight makes larger inputs decrease z.',
'ReLU retains positive inputs and replaces negative ones with zero. Solve z = 0 to locate the transition. A bias moves it without changing the slope of the active part.',
'z = wx + b   ·   a = max(0, z)',
'A light sensor reads N units. Its neuron uses weight 2, bias −9 and a ReLU activation.',
'Preactivation z|Output a',n=>[2*n-9,Math.max(0,2*n-9)],
'z = 2*n - 9\nprint(z, max(0,z))',
'For ReLU(2x − 9), where does the output become positive?|Just above 4.5|Just above 9|Just above −4.5|Set 2x − 9 equal to zero.',
'Which parameter shifts z equally for every input?|Bias|Weight|Input|The bias is added after multiplication.',
'What is the ReLU output at −3?|0|−3|3|ReLU selects the larger of zero and its input.')
lesson('Wire a dense network',4,
'Use a column vector for one observation. Each row of a dense weight matrix belongs to one output neuron. Its columns correspond to incoming features. Matrix multiplication performs all weighted sums at once. The bias vector adds one offset per output.',
'Feed the resulting activation into the next layer. With identity activations a stack collapses into one affine map. Nonlinear hidden units make richer shapes possible. A recurrent connection additionally carries state between time steps.',
'a = f(Wx + b)   ·   parameters = outputs × (inputs + 1)',
'A fully connected layer takes N features and has 4 outputs with one bias each.',
'Weight count|Total trainable parameters',n=>[4*n,4*(n+1)],
'weights = 4*n\nprint(weights, weights+4)',
'What do rows of W represent here?|Output neurons|Training batches|Time steps|Each row computes one weighted sum.',
'What allows an ordinary dense stack to learn a nonlinear map?|Nonlinear activation|Extra identity layers|More bias terms alone|Composing affine functions still gives an affine function.',
'What carries history in a recurrent model?|Hidden state|Batch size|Output width alone|An earlier state enters a subsequent computation.')
lesson('Match patterns by distance',3,
'A binary pattern can represent lit pixels in a tiny display. Hamming distance counts positions where two equal-length patterns disagree. A prototype classifier compares a query to each stored pattern and picks the smallest distance.',
'Encode bits as −1 and +1. A match contributes +1 to the dot product, while a mismatch contributes −1. Starting with an all-match score L, each mismatch removes two points. This explains why maximizing similarity gives the nearest prototype.',
's = L − 2d   ·   d = (L − s) / 2',
'Two bipolar codes of length 12 disagree in N positions.',
'Matching positions|Dot product',n=>[12-n,12-2*n],
'matches = 12-n\nprint(matches, matches-n)',
'Which prototype wins?|Distance 1|Distance 3|Distance 5|Choose the fewest disagreements.',
'Changing a match into a mismatch changes the dot product by how much?|−2|−1|+1|A contribution of +1 becomes −1.',
'Equal best scores indicate what?|A tie|Guaranteed perfect recall|A zero input|Distance alone cannot break that tie.')
lesson('Recall a stored state',4,
'A recurrent memory starts from a noisy cue. Each unit reads the current state of its neighbors, computes a local field and takes its sign. Asynchronous updates change one unit at a time. A fixed point is unchanged by every single-unit update.',
'For symmetric weights with zero diagonal and zero thresholds, flipping a misaligned unit lowers the Hopfield energy. Keep the old value at a zero field. A stable state can still be an unintended memory.',
'hᵢ = Σⱼ wᵢⱼ sⱼ   ·   ΔE = −(sᵢ′ − sᵢ)hᵢ',
'A unit starts at −1. Neighbor contributions are +N and −5. Keep its old state when the field is zero.',
'Local field|New bipolar state',n=>[n-5,n>5?1:-1],
'h = n-5\nprint(h, 1 if h>0 else -1)',
'How many units change in one asynchronous update at most?|One|All|Exactly two|The chosen unit reads the current states of its neighbors.',
'What is a fixed point?|Every update leaves it unchanged|All weights are zero|A state reached after one step|Stability is checked against every unit.',
'Does convergence guarantee the intended pattern?|No, spurious states can exist|Always|Only if all inputs are positive|Local energy minima need not be stored prototypes.')
lesson('Correct a perceptron mistake',2,
'For a binary perceptron, return 1 when the score is nonnegative and 0 otherwise. A missed positive has error +1. Moving weights toward its input increases the score for this example. A false positive produces the opposite change.',
'The bias acts like a weight attached to a constant input of 1. Update both terms using the same old error. With zero error neither parameter changes.',
'e = t − a   ·   w′ = w + ηex   ·   b′ = b + ηe',
'Start with w = 0, b = −2, input N, target 1 and step size 1. The old prediction is 0.',
'New weight|New score on the same input',n=>[n,n*n-1],
'e = 1-0\nw, b = e*n, -2+e\nprint(w, w*n+b)',
'A missed positive has b = −2 and step size 1. What is the updated bias?|−1|−2|0|Add the unit error to −2.',
'What happens on a correct prediction?|No change|Weights double|Bias resets|The error is zero.',
'What is the error for a false positive?|−1|+1|0|Target zero minus prediction one equals −1.')
lesson('Find a separating boundary',5,
'In two dimensions the score is zero on a line. Its normal vector is the weight vector. Along the line, changes in the two input contributions cancel. Increasing the bias expands the nonnegative region.',
'AND and OR admit a single straight boundary. XOR assigns opposite corners the same label, so no single line separates them. Perceptron convergence needs separable data with a positive margin under the usual bounded-input assumptions.',
'x₁ + 2x₂ − c = 0',
'Let c = N. Find where the boundary crosses each axis by setting the other coordinate to zero.',
'Horizontal intercept|Vertical intercept',n=>[n,n/2],
'print(n, n/2)',
'Which vector is normal to x₁ + 2x₂ = c?|(1, 2)|(2, −1)|(0, 0)|Read the coefficients of the input coordinates.',
'Which gate requires more than one linear threshold unit?|XOR|AND|OR|The convex hulls of the XOR classes intersect.',
'For x₁ + 2x₂ = c, increasing c shifts the horizontal intercept in which direction?|Right|Left|It stays fixed|At x₂ = 0 the horizontal intercept equals c.')
lesson('Project onto a direction',3,
'A projection separates a measurement into a component along a reference direction and a perpendicular residual. To project x onto a nonzero vector u, first find the scalar coefficient c. The projected vector is cu.',
'Require u to be perpendicular to x − cu. Expanding uᵀ(x − cu) = 0 gives the denominator uᵀu. Omitting it works only for unit vectors. Gram–Schmidt repeats this subtraction to build orthogonal directions.',
'c = (uᵀx)/(uᵀu)   ·   projection = cu',
'Project x = (N, 4) onto u = (2, 0). The denominator is 4.',
'Coefficient c|First coordinate of cu',n=>[n/2,n],
'c = (2*n + 0*4)/4\nprint(c, 2*c)',
'Project (3, 4) onto (2, 0). What is the residual?|(0, 4)|(0, 0)|(2, 4)|The projection removes the horizontal component.',
'What is the dot product of the residual with u?|0|1|4|Orthogonality forces zero.',
'Which direction is invalid for projection?|(0, 0)|(1, 0)|(1, 1)|A zero direction would require division by zero.')
lesson('Read a linear transformation',8,
'Matrix columns give the images of the coordinate basis vectors. A diagonal matrix stretches each axis independently. An eigenvector is a nonzero direction whose image is a scalar multiple of itself. The scalar is its eigenvalue.',
'Repeated application raises each eigenvalue to a power. A component with magnitude above one grows in size. This same observation helps diagnose unstable iterations in learning algorithms.',
'Av = λv   ·   A²v = λ²v',
'Apply A = diag(2, 0.5) to v = (N, 0). Track the horizontal coordinate.',
'After one application|After two applications',n=>[2*n,4*n],
'x = 2*n\nprint(x, 2*x)',
'For diag(2, 0.5), what is the horizontal eigenvalue?|2|0.5|4|One application doubles that component.',
'What happens to the vertical component after many applications of diag(2, 0.5)?|It approaches zero|It grows|It oscillates forever|Every step multiplies it by one half.',
'Which vector cannot be an eigenvector?|Zero vector|A unit vector|A negative multiple of an eigenvector|An eigenvector must be nonzero.')
lesson('Build an associative memory',2,
'Store each feature vector p with its target vector t. The outer product tpᵀ has one row per target component and one column per feature. Adding these matrices stores multiple pairs in one linear map.',
'Recall multiplies the stored matrix by a query. Each stored target is scaled by the similarity between its key and the query. A unit key retrieves itself at full strength. Orthogonal keys contribute zero interference.',
'W = Σᵢ tᵢpᵢᵀ   ·   Wq = Σᵢ tᵢ(pᵢᵀq)',
'Store scalar targets N and 3 under keys (1, 0) and (0, 1). Query with (1, 0), then (1, 2).',
'First recall|Second recall',n=>[n,n+6],
'w = [n,3]\nprint(w[0], w[0]+2*w[1])',
'Two input features map to one scalar. What is the shape of W for column inputs?|1 × 2|2 × 1|2 × 2|There is one output and two features.',
'Which product builds a weight matrix from two column vectors?|Outer product|Inner product|Cross product|A column times a row creates a matrix.',
'What removes interference between distinct unit keys?|Orthogonality|Equal length alone|Identical keys|All off-diagonal inner products then vanish.')
lesson('Repair interference with least squares',4,
'When keys overlap, the Hebbian rule mixes targets. Stack keys as columns of P and desired outputs as columns of T. Seek the matrix W whose predictions WP are closest to T in squared error.',
'The Moore–Penrose pseudoinverse gives a minimum-norm least-squares solution. If identical keys demand different values, no deterministic map can satisfy both. For a single repeated key, the best scalar compromise is their mean.',
'W = TP⁺   ·   scalar fit = Σ xt / Σ x²',
'The same scalar key x = 1 appears twice with targets N and 10. Compare the raw sum of outer products with the least-squares coefficient.',
'Hebbian weight|Least-squares weight',n=>[n+10,(n+10)/2],
's = n+10\nprint(s, s/2)',
'Two identical keys have distinct scalar targets. Why is exact recall impossible?|One key has conflicting targets|The key is scalar|All values are positive|One input can give only one deterministic output.',
'Which objective does the pseudoinverse solve?|Least squares|Maximum classification accuracy|Minimum absolute error in general|It minimizes squared residual norms.',
'When does Pᵀ equal P⁺ for unit independent columns?|When the columns are orthonormal|Always|Only for zero matrices|Then PᵀP is the identity.')
lesson('Follow the gradient',3,
'The gradient points toward the steepest local increase under the Euclidean norm. A small step in the opposite direction usually reduces the loss. For a quadratic bowl, the slope changes linearly with distance from its center.',
'Curvature controls the safe scale of a step. For L = (w − 3)² the gradient is 2(w − 3). A quarter-step removes half the distance to the minimum. A very large step can increase the loss.',
'w′ = w − η∇L   ·   L = (w − 3)²',
'Start at w = N and use learning rate 0.25.',
'Gradient|Next weight',n=>[2*(n-3),(n+3)/2],
'g = 2*(n-3)\nprint(g, n-0.25*g)',
'Where is the minimum of (w − 3)²?|3|0|−3|The square vanishes at 3.',
'Which direction decreases a smooth loss locally for a nonzero gradient?|Negative gradient|Positive gradient|Any perpendicular vector|The directional derivative along the negative gradient is negative.',
'What is the second derivative of (w − 3)²?|2|3|0|Differentiate 2(w − 3).')
lesson('Use curvature in an update',8,
'Newton’s method fits a local quadratic to a smooth objective. In one dimension its step divides the slope by curvature. In many dimensions solve a linear system with the Hessian instead of explicitly inverting it.',
'For a positive definite quadratic the local approximation is exact. A singular Hessian may leave the step undefined. An indefinite one can point uphill, so practical algorithms may add damping or use a line search.',
'HΔ = −g   ·   w′ = w + Δ',
'Minimize L = 3(w − 2)² from w = N. Here g = 6(w − 2) and H = 6.',
'Newton step Δ|Updated weight',n=>[2-n,2],
'g = 6*(n-2)\nd = -g/6\nprint(d, n+d)',
'For 3(w − 2)², how many full Newton steps suffice away from the minimum?|One|Exactly two|Infinitely many|The quadratic model is exact.',
'What does the Hessian contain?|Second derivatives|Only labels|Learning rates|It collects changes of gradient components.',
'Which curvature creates a division problem in one dimension?|Zero|Positive six|Positive one|The step divides by curvature.')
lesson('Fit a linear neuron',3,
'ADALINE trains on a continuous linear output. A threshold can later turn that score into a class. During fitting, the continuous error preserves information about how far the prediction misses its target.',
'For a scalar model without a bias, expand the squared errors and set the derivative to zero. The result divides the input–target product sum by the input energy. The matrix version gives the normal equations.',
'w* = Σ xt / Σ x²   ·   y = wx',
'Two observations have inputs 1 and 2, with targets N and 2 × N. Use a single weight and no bias.',
'Sum of input–target products|Best weight',n=>[5*n,n],
'cross = n+2*(2*n)\nprint(cross, cross/(1+4))',
'For inputs 1 and 2, what is the input energy?|5|3|2|Sum the two squared inputs.',
'Which signal enters the training error?|Linear output|Thresholded label|Input norm alone|The squared objective uses a continuous score.',
'Fit y = wx to (1, 3) and (2, 6). What is the minimum MSE?|0|1|5|Both targets lie on one line through the origin.')
lesson('Adapt a filter online',7,
'A tapped delay line stores recent samples. A weight vector combines them into an estimate. In noise cancellation the reference should track the interference and be uncorrelated with the desired signal. Subtract the estimate from the primary measurement.',
'LMS uses one observation at a time. Differentiating half the squared residual gives −ex. Subtracting this gradient adds ηex to the weight. Large steps can amplify noise or lead to instability.',
'e = t − wx   ·   w′ = w + ηex',
'A one-tap filter has w = 1, reference x = 2, measurement t = N and η = 0.25. Use half squared error.',
'Residual e|Updated weight',n=>[n-2,n/2],
'e = n-1*2\nprint(e, 1+0.25*e*2)',
'Why is there no factor of two in w′ = w + ηex for loss e²/2?|The loss includes one half|The input equals two|LMS never has a factor of two|The derivative cancels the one half.',
'What should correlate with the reference?|Interference|Desired signal alone|Neither signal|It must contain information about the unwanted component.',
'What does a tapped delay line provide?|Past samples|Future targets|Fixed class labels|Its entries are shifted copies of the input history.')
lesson('Trace the chain rule',0,
'Imagine a forecast with one hidden unit. First compute h = wx, then y = 2h, then the loss L = (y − t)²/2. Keep the intermediate results. Backpropagation visits these operations in reverse and multiplies each incoming derivative by the local slope.',
'The derivative reaching y is y − t. Multiplication by 2 sends twice that value to h. Finally h changes by x for each unit change in w. At a branch, sum the contributions from all downstream paths.',
'∂L/∂w = (y − t) × 2 × x',
'Use input x = N, weight w = 1 and target t = 6. The output layer doubles the hidden activation.',
'Prediction y|Weight gradient',n=>[2*n,(2*n-6)*2*n],
'x, w, t = n, 1, 6\nh = w*x\ny = 2*h\nprint(y, (y-t)*2*x)',
'For y = 2h with h = wx, which operation comes first?|Compute h|Compute loss|Update w|The output depends on h.',
'What happens to derivatives from two paths into one variable?|Add them|Keep the larger|Discard both|Each path contributes to the total derivative.',
'For h = wx, what is the derivative with respect to w?|x|2|w|Hold x fixed while differentiating wx.')
lesson('Backpropagate through ReLU',0,
'A hidden activation changes the backward pass. For positive preactivation, ReLU copies its input and has slope one. For negative preactivation, changing the input slightly leaves the output at zero. Its slope there is zero.',
'Cache the forward preactivation so that the backward pass can select the right branch. At the kink use zero in this exercise. A unit that stays negative on every training example receives no gradient through this activation.',
'z = wx + b   ·   ∂L/∂w = (∂L/∂a) × 𝟙[z > 0] × x',
'Let x = N, w = 1 and b = −5. The gradient arriving at a = ReLU(z) is 3. Use slope zero at z = 0.',
'Activation a|Weight gradient',n=>[Math.max(0,n-5),n>5?3*n:0],
'z = n-5\nprint(max(0,z), 3*n if z>0 else 0)',
'Which cached quantity selects the branch?|Preactivation|Epoch count|Target mean|Its sign determines the slope.',
'What is the slope at z = −2?|0|−2|1|The function is locally constant.',
'For ReLU(wx + b) with positive input to ReLU and incoming gradient 3, what is the bias gradient?|3|0|1|The incoming gradient is 3 and the derivative of z with respect to b is one.')
lesson('Choose a stopping point',0,
'A flexible model can keep reducing training error as it begins fitting accidental features of the sample. Evaluate it on separate validation data after each epoch. Store a checkpoint whenever validation loss improves.',
'Patience counts consecutive evaluations without improvement. Once patience runs out, restore the best checkpoint. Evaluating the final test set every epoch would make it part of the selection process.',
'Best epoch = arg min validation loss',
'Validation loss reaches its unique minimum at epoch N. All later losses are worse. Patience is 3 evaluations and validation runs once per epoch.',
'Stopping epoch|Restored epoch',n=>[n+3,n],
'best = n\npatience = 3\nprint(best+patience, best)',
'What triggers a checkpoint in this setup?|Lower validation loss|Lower training loss alone|Higher test accuracy|The validation criterion chooses which model to keep.',
'What suggests overfitting?|Training loss falls while validation loss rises persistently|Both losses fall|Both losses are high and flat|The growing gap suggests training-specific patterns.',
'When should the final test set be scored?|After selection|At every update|Before fitting the scaler on it|Test data must remain independent of model selection.')
lesson('Penalize large weights',0,
'Many functions may fit the same observations. An L2 penalty makes large coefficients cost more, which can reduce sensitivity to noisy features. Scale the features consistently because units affect the magnitude of the fitted weights.',
'Differentiate the penalty separately, then add its derivative to the data gradient. With plain gradient descent and zero data gradient, a small positive penalty shrinks a weight on every step. Choose the coefficient on validation data.',
'J = L + λw²/2   ·   ∂J/∂w = ∂L/∂w + λw',
'Use weight N, λ = 0.5 and a data gradient of zero.',
'Penalty added to loss|Total gradient',n=>[n*n/4,n/2],
'lam = 0.5\nprint(lam*n*n/2, lam*n)',
'Which value removes this penalty?|λ = 0|λ = 1|λ = 2|Zero times any squared norm vanishes.',
'What can excessive regularization cause?|Underfitting|Certain perfect accuracy|Automatic feature scaling|A large penalty can prevent fitting a useful signal.',
'Where should λ be tuned?|Validation data|Final test data|A future deployment label|It is a hyperparameter.')
lesson('Understand PyTorch autograd',0,
'PyTorch records tensor operations when a participating input requires gradients and gradient tracking is enabled. A forward pass produces a scalar loss. Calling loss.backward() propagates derivatives back to the trainable leaves. A leaf such as w stores the result in w.grad.',
'Gradients accumulate by default. Clear them before a new independent update with optimizer.zero_grad(). In a manual update, change the parameters under torch.no_grad() so that the update itself stays outside the next graph. Keep data and model on the same device.',
'L = w²   ·   dL/dw = 2w',
'Start with scalar weight N and loss w². The gradient starts empty. Compute a fresh loss and call backward twice on independent forward passes without clearing gradients.',
'Gradient after one pass|Accumulated gradient after two',n=>[2*n,4*n],
'g = 2*n\nprint(g, g+g)',
'What enables derivative tracking for a floating-point leaf?|requires_grad=True|model.eval()|Changing its shape|Autograd tracks differentiable operations on that tensor.',
'Which call clears old optimizer gradients?|optimizer.zero_grad()|loss.backward()|model.train()|Clear gradients before an independent update.',
'Which call computes the derivatives of a scalar loss?|loss.backward()|optimizer.step()|model.eval()|The backward pass propagates the chain rule.')
lesson('Train a PyTorch regressor',0,
'Start with an affine baseline such as nn.Linear. To fit a curved relationship, use nn.Sequential to place a ReLU between two linear layers. Compare the models on the same validation split. Keep targets and outputs in matching shapes to avoid accidental broadcasting.',
'For each batch clear gradients, run the model, evaluate the loss, call backward and then step the optimizer. During evaluation switch to model.eval() and disable gradient recording. The two switches have distinct roles. One changes module behavior and the other saves graph construction.',
'Updates per epoch = ceil(samples / batch size)',
'A PyTorch DataLoader handles 10 × N + 3 observations with batch size 10 and drop_last=False. Take one optimizer step per batch for 4 epochs.',
'Steps per epoch|Total optimizer steps',n=>[n+1,4*(n+1)],
'size = 10*n+3\nsteps = (size+9)//10\nprint(steps, steps*4)',
'With 43 examples, batches of 10 and drop_last=False, what is the size of the last batch?|3|10|7|The remaining three examples form a smaller batch.',
'What updates parameters after backward?|optimizer.step()|model.eval()|optimizer.zero_grad()|The optimizer uses the gradients just computed.',
'Why put ReLU between the two linear layers?|To fit nonlinear mappings|To shuffle batches|To guarantee a perfect test score|Without a nonlinearity these layers reduce to an affine map.')
lesson('Track tensor shapes',0,
'A tensor is a multidimensional array. Give each axis a meaning before writing operations. In a batch of grayscale images, the axes might mean batch, channel, height and width. A reshape rearranges dimensions while preserving the number of elements.',
'Flatten each image separately before a dense layer. Keep the batch axis intact to avoid mixing examples. A change of shape alone does not exchange axes. Transpose when the axis order changes.',
'Elements = B × C × H × W',
'A batch has N grayscale images of shape 1 × 4 × 6. Flatten each image, leaving the batch dimension intact.',
'Features per image|Total scalar entries',n=>[24,24*n],
'features = 1*4*6\nprint(features, n*features)',
'Which axis indexes different examples?|Batch|Width|Channel|One batch entry corresponds to one observation.',
'Which operation exchanges axes?|Transpose|Addition|Reduction by sum|A transpose permutes the index order.',
'What must reshape preserve?|Element count|Number of axes|First dimension in every case|Every scalar must still occupy one position.')
lesson('Vectorize a forward pass',0,
'For batched Python code, store one example per row of X. A layer with F inputs and K outputs uses weights of shape K × F. Transpose the weights to line up the feature dimension with the columns of X.',
'The product has one row per example and one column per output. Broadcasting adds the same length-K bias to every row. The bias gradient sums contributions across examples, with averaging if the loss averages them.',
'Y = XWᵀ + b   ·   (B × F)(F × K) → B × K',
'X has N rows and 3 features. W has 5 rows and 3 columns. Every output uses a bias.',
'Entries in Y|Trainable parameters',n=>[5*n,20],
'outputs, inputs = 5, 3\nprint(n*outputs, outputs*(inputs+1))',
'Which dimensions must agree in the product?|Inner dimensions|Outer dimensions|All dimensions|The shared index is summed over.',
'For a dense layer with five outputs and one bias per output, how many biases are learned?|5|3|One per example|All rows share one bias vector.',
'What happens to parameters if the batch size doubles?|No change|They double|They halve|The same layer is reused for every example.')
lesson('Slide a convolution kernel',0,
'A convolutional layer reuses one small weight array across spatial locations. In common neural network implementations the operation is cross-correlation. Multiply corresponding entries without reversing the kernel, sum them and add a bias.',
'Start at the first valid patch, then move by the stride. Padding extends the input at the edges. With dilation one, a kernel of width K fits wherever its last entry stays inside the padded input.',
'Output width = floor((W + 2P − K)/S) + 1',
'A 1D signal begins [N, 2, 1, …] and has length N + 5. Use kernel [1, 0, −1], no bias, no padding and stride one.',
'First response|Output width',n=>[n-1,n+3],
'patch = [n,2,1]\nk = [1,0,-1]\nprint(sum(a*b for a,b in zip(patch,k)), n+5-3+1)',
'For kernel [1, 0, −1], which pattern yields a zero response?|Constant patch|Strictly increasing ramp|Strictly decreasing ramp|The first and last entries cancel.',
'What is shared across locations?|Kernel weights|Actual input pixels|All output values|The same detector scans the signal.',
'What does stride control?|Distance between patch starts|Number of channels|The training loss|A larger stride samples fewer positions.')
lesson('Build a compact image classifier',0,
'Each output channel of a standard convolution has a kernel spanning every input channel. A bank of filters can detect different local patterns. Apply a nonlinearity and aggregate the responses to form an image representation.',
'Global average pooling reduces each feature map to a single number. A final linear layer maps those numbers to class scores. Spatial averaging loses location detail, so consider the task before discarding it.',
'Convolution parameters = C_out × (Kₕ K𝓌 C_in + 1)',
'Apply N filters of size 3 × 3 to an RGB image. Each filter has one bias. Follow with global average pooling.',
'Convolution parameters|Pooled features per image',n=>[28*n,n],
'per_filter = 3*3*3+1\nprint(per_filter*n, n)',
'How many weights does a standard 3 × 3 RGB filter use before bias?|27|9|3|It spans three colors at nine positions.',
'Which quantity does global average pooling remove?|Spatial coordinates|Channel count|Batch count|Each map becomes one average.',
'How does doubling image width affect this convolution’s parameter count?|No change|It doubles|It halves|The kernel is shared across spatial positions.')

// A second worked case for each lesson, with the key intermediate step.
const cases = [
 ['Calibrate an altimeter','A sensor model predicts 0.9 × 100 + 4 = 94 m. A reference reads 97 m, so the signed error is 97 − 94 = 3 m. Squaring gives 9 m². A second reading with error −3 m contributes another 9 m², even though the average signed error vanishes.'],
 ['Split before scaling','Suppose training readings are 2 and 4 and a future test reading is 12. Center with the training mean (2 + 4)/2 = 3. The test value becomes 9. Centering with all three would use 6 and change even the training representation using future information.'],
 ['Specify the output','Take the same photograph and ask two questions. Counting visible apples gives a numerical target. Assigning a ripeness category gives a class target. An unsupervised system could also group the images by color, but those groups need a human interpretation.'],
 ['Choose a threshold','A fire detector catches 8 of 10 incidents and also raises 2 false alarms. Precision and recall both equal 8/10. Lowering its threshold catches one more incident and creates 3 more false alarms. Recall rises to 9/10 while precision drops to 9/14.'],
 ['Compare transfer functions','Let x = 2, w = −3 and b = 5. The net input is −6 + 5 = −1. A linear unit returns −1, a ReLU returns 0 and a logistic unit returns 1/(1 + exp(1)) ≈ 0.269. The three units share identical parameters.'],
 ['Trace two layers','Pass (2, −1) through rows (1, 1) and (−1, 2), with biases (0, 3). The preactivations are 1 and −1. ReLU gives (1, 0). A final row (3, −2) with bias 0.5 gives 3.5. Verify the count of nine parameters.'],
 ['Recover a damaged symbol','Compare (+,+,−,+) with (+,−,−,+) and (−,−,+,+). Their distances are 1 and 3. The corresponding bipolar dot products are 4 − 2 = 2 and 4 − 6 = −2. Both rules select the first prototype.'],
 ['Verify an energy drop','Two units have symmetric connection weight 2. At state (−1,+1) the first field is +2. Flipping the first sign changes energy by −(1 − (−1)) × 2 = −4. Both units now agree, and neither will flip.'],
 ['Fix a false alarm','With input (2, 1), weights (1, 0) and bias −1 the score is 1. The target is 0, so e = −1. At rate 0.5 the weights become (0, −0.5) and the bias becomes −1.5. The new score is −2 and the classification is correct.'],
 ['Construct AND','Use weights (1, 1) and bias −1.5. The four input pairs 00, 01, 10 and 11 produce −1.5, −0.5, −0.5 and 0.5. Only the last passes the threshold. Change the bias to −0.5 and check which gate appears.'],
 ['Remove a shared direction','Project (3, 1) onto (1, 1). The coefficient is (3 + 1)/(1 + 1) = 2. Subtract (2, 2) to get (1, −1). Its dot product with (1, 1) is zero. Divide by √2 to obtain a unit vector.'],
 ['Identify an unstable direction','Start at (1, 4) and apply diag(2, 0.5) twice. The states are (2, 2) and (4, 1). The same initial norm can behave quite differently when it lies along the other axis.'],
 ['See interference directly','Use keys (1, 0) and (1, 1) with targets 2 and 3. The outer-product sum gives row (5, 3). Querying (1, 0) returns 5 because both stored keys contribute. Solving both equations instead gives row (2, 1).'],
 ['Check the normal equation','For inputs 1, 2 and targets 2, 5 the fitted slope is (2 + 10)/(1 + 4) = 2.4. Residuals are −0.4 and 0.2. Their dot product with the input column is −0.4 + 0.4 = 0, the least-squares optimality condition.'],
 ['Test the step size','For L = (w − 3)² start at 5. A step of 0.25 moves to 4, reducing loss from 4 to 1. A step of 1 moves to 1 and leaves loss at 4. A step above 1 increases the distance from the minimum.'],
 ['Compare two directions','For L = x² + 4y² at (2, 1), the gradient is (4, 8). The Hessian is diag(2, 8). Solve HΔ = −g to obtain (−2, −1), landing at the origin. A uniform gradient step cannot cancel both coordinates at once.'],
 ['Fit a constant baseline','If every input equals 1, the least-squares weight is the target mean. For temperatures 18, 19 and 23 it is 20. The squared residuals 4, 1 and 9 give MSE 14/3. Use that baseline to judge a richer model.'],
 ['Track a delayed echo','Use reference samples (2, −1) and weights (0.5, 0.2). The echo estimate is 1 − 0.2 = 0.8. For microphone reading 1.1 the residual is 0.3. At rate 0.1 add (0.06, −0.03), obtaining (0.56, 0.17).'],
 ['Lecture example · a 1–2–1 network','At input 1 the two sigmoid units receive −0.75 and −0.54. Their activations are about 0.321 and 0.368. The output is 0.09 × 0.321 − 0.17 × 0.368 + 0.48 ≈ 0.446. The target 1 + sin(π/4) is about 1.707. The lecture uses full squared error, so the output sensitivity is −2 × 1.261 ≈ −2.522. Multiply by each outgoing weight and sigmoid slope a(1 − a) to get hidden sensitivities near −0.0495 and 0.0997.'],
 ['Stabilize a training step','A narrow valley can make gradient descent oscillate. With velocity v′ = 0.5v + g, old velocity 4 and gradient −1, the new velocity is 1. At rate 0.1 the weight moves by −0.1. Compare plain descent, which would move by +0.1. Momentum keeps part of the previous direction.'],
 ['Restore a checkpoint','Validation losses for five epochs are 0.80, 0.55, 0.51, 0.54 and 0.58. With patience 2 and strict improvement, stop at epoch 5 and restore epoch 3. A lower training loss at epoch 5 does not change this decision.'],
 ['Connect the penalty to a prior','Assume independent Gaussian observation noise with variance σ² and a zero-mean Gaussian weight prior with variance τ². The negative log posterior, up to constants, is SSE/(2σ²) + ‖w‖²/(2τ²). Multiplying by σ² gives λ = σ²/τ² for the half-sum loss. If you average the data term over m examples, divide λ by m too.'],
 ['Check a derivative by hand','For w = 3, L = (2w − 4)², the chain rule gives 2 × (6 − 4) × 2 = 8. A gradient step of 0.1 changes w to 2.2. The loss falls from 4 to 0.16. Check the same derivative with the PyTorch example below.'],
 ['Count the trainable values','A two-feature baseline with one output has three parameters. Replace it with Linear(2, 4), ReLU and Linear(4, 1). The first layer has 12 parameters and the last has 5. Compare their validation errors before paying the cost of the extra 14 parameters.'],
 ['Preserve the batch','Eight RGB images at 16 × 16 contain 8 × 3 × 16 × 16 = 6,144 entries. Flattening from dimension 1 gives shape (8, 768). A single vector of length 6,144 would mix independent examples.'],
 ['Catch a broadcasting bug','Subtracting a target of shape (4,) from predictions of shape (4, 1) can produce a (4, 4) grid of pairwise differences. Reshape the target to (4, 1) first. You should now have four residuals instead of sixteen.'],
 ['Detect an edge','Slide [1, 0, −1] over [2, 2, 8, 8, 8]. The three responses are −6, −6 and 0. A constant region disappears because the kernel sums to zero. A 2 × 2 max pool on values 1, 5, 3 and 2 keeps 5, whereas average pooling gives 2.75.'],
 ['Trace an image through a CNN','A batch of 8 RGB images of size 32 × 32 passes through 16 kernels of size 3 × 3 with stride 1 and padding 1. The output is (8, 16, 32, 32), using 16 × 28 = 448 parameters. A 2 × 2 pool with stride 2 halves both spatial axes. Global averaging then gives (8, 16). A 10-class head needs 16 × 10 + 10 = 170 more parameters.']
];
const torchLabs = {
 22:`import torch
device = 'cuda' if torch.cuda.is_available() else 'cpu'
w = torch.tensor(3., device=device, requires_grad=True)
loss = (2*w - 4)**2
loss.backward()
print(w.grad.item())  # 8.0
with torch.no_grad():
    w -= 0.1*w.grad
print(w.item())       # about 2.2`,
 23:`import torch
from torch import nn
torch.manual_seed(7)
x = torch.rand(100, 2)
y = (x[:, :1] - x[:, 1:]).abs()
model = nn.Sequential(nn.Linear(2, 4), nn.ReLU(), nn.Linear(4, 1))
optimizer = torch.optim.Adam(model.parameters(), lr=0.02)
loss_fn = nn.MSELoss()
for epoch in range(150):
    model.train()
    optimizer.zero_grad()
    loss = loss_fn(model(x[:80]), y[:80])
    loss.backward()
    optimizer.step()
model.eval()
with torch.no_grad():
    print(loss_fn(model(x[80:]), y[80:]).item())`,
 26:`import torch
from torch.nn.functional import conv1d
signal = torch.tensor([[[2., 2., 8., 8., 8.]]])
kernel = torch.tensor([[[1., 0., -1.]]])
print(conv1d(signal, kernel))  # -6, -6, 0`,
 27:`import torch
from torch import nn
net = nn.Sequential(
    nn.Conv2d(3, 16, 3, padding=1), nn.ReLU(),
    nn.MaxPool2d(2), nn.AdaptiveAvgPool2d(1),
    nn.Flatten(), nn.Linear(16, 10))
print(net(torch.rand(8, 3, 32, 32)).shape)
print(sum(p.numel() for p in net.parameters()))  # 618`
};

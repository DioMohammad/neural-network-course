'use strict';

// Each row is [stable lesson id, previous lesson id, section indices, bilingual title].
// Original IDs keep the corresponding lesson scores and Python lab bookmarks.
const curriculumPlan = [
 [
  [0,0,[0,1,2]], [1,1,[0,1,2]]
 ],
 [
  [28,2,[0,2],['AI, rules and neural networks','هوش مصنوعی، سیستم خبره و شبکهٔ عصبی']],
  [2,2,[1],['Supervised, unsupervised and reinforcement learning','یادگیری نظارت‌شده، بدون نظارت و تقویتی']],
  [3,3,[0,1,2],['Confusion matrix and model evaluation','ماتریس درهم‌ریختگی و ارزیابی مدل']]
 ],
 [
  [29,4,[0],['Inputs, weights and bias','ورودی، وزن و بایاس نورون']],
  [4,4,[1,2],['Activation functions','توابع فعال‌سازی']],
  [5,5,[0,1],['Multi-input neurons and dense layers','نورون چندورودی و لایهٔ تمام‌متصل']],
  [30,5,[2],['Feedforward and recurrent networks','شبکه‌های پیش‌خور و بازگشتی']]
 ],
 [
  [31,6,[0],['Classify fruit with a perceptron','طبقه‌بندی میوه با پرسپترون']],
  [6,6,[1,2],['Hamming distance and prototype competition','فاصلهٔ همینگ و رقابت الگوها']],
  [7,7,[0,1,2],['Hopfield memory and energy','حافظهٔ هاپفیلد و انرژی']]
 ],
 [
  [8,8,[0,1],['Train a single perceptron','آموزش تک‌پرسپترون']],
  [32,8,[2],['Multiple perceptrons and class codes','پرسپترون چندخروجی و کد کلاس‌ها']],
  [9,9,[0,1],['Decision boundaries, AND, OR and XOR','مرز تصمیم و دروازه‌های AND، OR و XOR']],
  [33,9,[2],['Convergence and the perceptron mistake bound','همگرایی و کران خطاهای پرسپترون']]
 ],
 [
  [34,10,[0],['Vector spaces, span and basis','فضای برداری، پوش و پایه']],
  [10,10,[1,2],['Inner products, projections and Gram–Schmidt','ضرب داخلی، تصویر و گرام‌اشمیت']],
  [35,11,[0,1],['Linear maps and change of basis','تبدیل خطی و تغییر پایه']],
  [11,11,[2],['Eigenvalues, eigenvectors and diagonalization','مقدار ویژه، بردار ویژه و قطری‌سازی']]
 ],
 [
  [12,12,[0,1],['The Hebb rule and pattern interference','قاعدهٔ هب و تداخل الگوها']],
  [36,12,[2],['Autoassociation and pattern recovery','خودتداعی و بازیابی الگو']],
  [13,13,[0],['Pseudoinverse and least-squares recall','شبه‌وارون و بازیابی کمترین مربعات']],
  [37,13,[1,2],['Hebb variants, Oja and Sanger','نسخه‌های هب، اوجا و سنگر']]
 ],
 [
  [38,14,[0],['Loss functions and Taylor approximation','تابع هزینه و تقریب تیلور']],
  [14,14,[1,2],['Gradient, Hessian and stationary points','گرادیان، هسین و نقاط ایستا']],
  [39,15,[0],['Steepest descent and step size','نزول تندترین و انتخاب اندازهٔ گام']],
  [15,15,[1],['Newton’s method','روش نیوتن']],
  [40,15,[2],['Conjugate gradient','گرادیان مزدوج']]
 ],
 [
  [16,16,[0],['ADALINE and squared error','آدالاین و میانگین مربع خطا']],
  [54,16,[1,2],['Correlation matrix and the analytical optimum','ماتریس هم‌بستگی و حل تحلیلی']],
  [17,17,[0],['The LMS learning rule','قاعدهٔ یادگیری LMS']],
  [55,28,[0],['LMS convergence and the fruit example','همگرایی LMS و مثال میوه‌ها']],
  [41,17,[1,2],['Tapped-delay filters and noise cancellation','خط تأخیر و حذف نویز تطبیقی']],
  [56,29,[0],['Adaptive echo cancellation','حذف تطبیقی پژواک']]
 ],
 [
  [18,18,[0],['Forward pass and the chain rule','گذر رو به جلو و قاعدهٔ زنجیره‌ای']],
  [42,18,[1],['The lecturer’s 1–2–1 sigmoid example','مثال شبکهٔ سیگموید ۱–۲–۱ استاد']],
  [43,18,[2],['Layer sensitivities and matrix backpropagation','حساسیت لایه‌ها و پس‌انتشار ماتریسی']],
  [19,19,[0],['ReLU and vanishing gradients','ReLU و محوشدن گرادیان']],
  [44,19,[1],['Incremental, batch and mini-batch training','آموزش افزایشی، دستهٔ کامل و دستهٔ کوچک']],
  [45,19,[2],['Momentum and faster training methods','تکانه و روش‌های سریع‌تر آموزش']]
 ],
 [
  [46,20,[0],['Generalization, interpolation and extrapolation','تعمیم، درون‌یابی و برون‌یابی']],
  [20,20,[1,2],['Learning curves and early stopping','منحنی‌های یادگیری و توقف زودهنگام']],
  [21,21,[0],['L2 regularization','تنظیم‌سازی L2']],
  [47,21,[1,2],['Bayesian regularization and evidence','تنظیم‌سازی بیزی و شواهد مدل']]
 ],
 [
  [48,22,[0],['PyTorch tensors and compute devices','تنسورهای PyTorch و دستگاه محاسبه']],
  [22,22,[1,2],['Autograd and gradient accumulation','مشتق‌گیری خودکار و انباشت گرادیان']],
  [23,23,[0,1],['Linear regression in PyTorch','رگرسیون خطی در PyTorch']],
  [49,23,[2,3],['Multilayer regression and the housing notebook','رگرسیون چندلایه و نوت‌بوک مسکن']]
 ],
 [
  [24,24,[0,1,2],['Tensor axes, indexing and reshaping','محورهای تنسور، اندیس‌گذاری و تغییر شکل']],
  [25,25,[0,1,2],['Batch computation and broadcasting','محاسبات دسته‌ای و پخش ابعاد']]
 ],
 [
  [26,26,[0],['Convolution and shared filters','کانولوشن و فیلترهای مشترک']],
  [50,26,[1,2],['Stride, padding, channels and output shapes','گام، حاشیه‌گذاری، کانال و شکل خروجی']],
  [27,27,[0],['Pooling and a small image classifier','تجمیع و طبقه‌بند کوچک تصویر']],
  [51,27,[1,2],['Train and evaluate the lecturer’s MNIST model','آموزش و ارزیابی مدل MNIST استاد']],
  [52,27,[3],['CNN architectures from LeNet to EfficientNet','معماری‌های CNN از LeNet تا EfficientNet']],
  [53,27,[4],['Transfer learning, localization and detection','یادگیری انتقالی، مکان‌یابی و آشکارسازی']]
 ]
];

const chapterLessons = curriculumPlan.map(rows=>rows.map(([id])=>id));
const lessonOrder = chapterLessons.flat();
const lessonInfo = Object.fromEntries(curriculumPlan.flatMap((rows,chapter)=>
 rows.map(([id,source,parts,title],position)=>[id,{id,source,parts,title,chapter,position}])));
const experimentLessons = {4:'neuron',6:'hamming',9:'boundary',13:'memory',39:'descent',41:'lms'};

function sectionLesson(source,section) {
 return lessonOrder.find(id=>lessonInfo[id].source===source && lessonInfo[id].parts.includes(section));
}

function localizedUnits(language) {
 const base = language ? faLessons : lessons;
 return lessonOrder.reduce((items,id)=>{
  const {source,title} = lessonInfo[id];
  const extra = topicExercises[id]?.[language];
  items[id] = extra
   ? {title:title[language],workedExample:extra[0],questions:extra.slice(1)}
   : {...base[source],title:title?.[language] ?? base[source].title};
  const adjustment = revisedQuestions[id]?.[language];
  if(adjustment)items[id].questions = items[id].questions.map((q,j)=>adjustment[j]??q);
  return items;
 },[]);
}

// Keep the existing five-question assessments focused after splitting their topics.
const revisedQuestions = {
 5: [
  {
   1:['A layer with 3 input features and 2 neurons has which weight shape?', '2 × 3', '3 × 2', '2 × 2', 'Each of the two destination neurons holds a row of three weights.'],
   2:['With zero biases, what is the net vector for input (3, 5) and identity W?', '(3, 5)', '(5, 3)', '(0, 0)', 'The first row selects the first input and the second row selects the second.']
  },
  {
   1:['لایهٔ ۳ ورودی و ۲ نورون چه شکل ماتریس وزنی دارد؟','۲ سطر و ۳ ستون','۳ سطر و ۲ ستون','۲ سطر و ۲ ستون','هر نورون مقصد یک سطر دارد و برای هر ویژگی ورودی یک وزن.'],
   2:['با بایاس صفر و ماتریس وزن همانی، ورودی (۳، ۵) چه بردار خالصی می‌دهد؟','(۳، ۵)','(۵، ۳)','(صفر، صفر)','سطر اول ورودی اول و سطر دوم ورودی دوم را برمی‌دارد.']
  }
 ],
 17: [
  {
   1:['In standard LMS with positive learning rate, what happens when the residual is zero?', 'No update on that sample', 'All weights reset', 'Every weight grows', 'The update is proportional to the residual.'],
   2:['How does LMS estimate the gradient in one update?', 'From the current sample', 'From the test set', 'From the Hessian inverse', 'It uses the input and prediction error of the current sample.']
  },
  {
   1:['در LMS با نرخ مثبت، اگر باقی‌مانده صفر باشد چه می‌شود؟','روی این نمونه گامی نمی‌زنیم','همهٔ وزن‌ها صفر می‌شوند','همهٔ وزن‌ها زیاد می‌شوند','گام با باقیمانده متناسب است.'],
   2:['LMS در هر گام گرادیان را چگونه تخمین می‌زند؟','از نمونهٔ جاری','از مجموعهٔ آزمون','از وارون هسین','ورودی و خطای پیش‌بینی نمونهٔ جاری برای تخمین به کار می‌روند.']
  }
 ],
 23: [
  {2:['Which target shape matches a batch of scalar predictions shaped (B,1)?','(B,1)','(B,B)','(1,B)','One target column aligns each target with the prediction in its own row.']},
  {2:['کدام شکل هدف با پیش‌بینی دسته‌ای (B,1) سازگار است؟','(B,1)','(B,B)','(1,B)','یک ستون هدف، هر مقدار را با پیش‌بینی همان سطر جفت می‌کند.']}
 ],
 26: [
  {2:['A width-three filter is reused across a long signal. What does each individual output examine?','A local patch of three input positions','The entire signal','Only the filter bias','Local connectivity restricts each response to the patch under the filter.']},
  {2:['فیلتر سه‌خانه‌ای روی سیگنال بلند تکرار می‌شود. هر خروجی جداگانه چه چیزی را می‌بیند؟','وصلهٔ محلی سه‌خانه‌ای','کل سیگنال','فقط بایاس فیلتر','اتصال محلی پاسخ را به ورودی زیر فیلتر محدود می‌کند.']}
 ]
};

// Replace worked cases whose topics now have their own lesson.
const focusedCases = {
 2: [
  ['Pick the learning setup','A rover learns to predict power use from labelled past trips, so that is supervised regression. Grouping unlabelled terrain traces is unsupervised. Learning a driving policy from delayed energy and travel rewards is reinforcement learning.'],
  ['روش یادگیری را انتخاب کن','مریخ‌نورد با سفرهای برچسب‌دار مصرف انرژی را پیش‌بینی می‌کند، پس رگرسیون نظارت‌شده است. گروه‌بندی ردهای بدون برچسبِ زمین بدون نظارت است. یادگیری سیاست حرکت از پاداش دیرهنگام انرژی و زمان، یادگیری تقویتی است.']
 ],
 5: [
  ['Trace a dense layer','Pass (2, −1) through rows (1, 1) and (−1, 2), with biases (0, 3). The preactivations are 1 and −1. ReLU gives (1, 0). Count four weights and two biases for this layer.'],
  ['خروجی لایهٔ تمام‌متصل را حساب کن','ورودی (۲، منفی ۱) را به سطرهای (۱، ۱) و (منفی ۱، ۲) با بایاس‌های صفر و ۳ بده. ورودی خالص ۱ و منفی ۱ می‌شود. ReLU خروجی (۱، صفر) می‌دهد. لایه چهار وزن و دو بایاس دارد.']
 ],
 17: [
  ['Update on one observation','For input 3, weight 1 and desired output 5, the prediction is 3 and the error is 2. At rate 0.1 with half squared error, add 0.1×2×3=0.6 to the weight. The new weight is 1.6.'],
  ['روی یک مشاهده گام بزن','با ورودی ۳، وزن ۱ و هدف ۵، پیش‌بینی ۳ و خطا ۲ است. با گام ۰٫۱ و نصف مربع خطا، مقدار ۰٫۱ ضربدر ۲ ضربدر ۳ یعنی ۰٫۶ را به وزن اضافه کن. وزن تازه ۱٫۶ است.']
 ],
 18: [
  ['Follow two branches','Let h=wx and y=h+2h, with x=2, w=1 and target 5. Then h=2 and y=6. The half squared-error derivative at y is 1. The identity path contributes 1 to the gradient at h, and the doubled path contributes 2. Multiply their sum by x to get a weight gradient of 6.'],
  ['گرادیان دو مسیر را جمع کن','فرض کن h حاصل w ضربدر x و y برابر h+2h است. با ورودی ۲، وزن ۱ و هدف ۵، h برابر ۲ و y برابر ۶ است. مشتق نصف مربع خطا نسبت به y برابر ۱ است. سهم مسیر اول ۱ و مسیر دارای ضریب ۲ برابر ۲ است. مجموع را در ورودی ۲ ضرب کن تا گرادیان وزن ۶ شود.']
 ],
 19: [
  ['Compare a passing gradient and a blocked gradient','For a hidden ReLU with incoming activation gradient 3, a net input of 2 lets the whole gradient through. At net input −2, the preactivation gradient is zero. When multiplying by the previous activation to form a weight gradient, the blocked unit therefore contributes zero.'],
  ['عبور یا قطع گرادیان را بررسی کن','برای ReLU پنهان، فرض کن گرادیان رسیده به فعال‌سازی ۳ است. با ورودی خالص ۲ همهٔ گرادیان عبور می‌کند. در ورودی منفی ۲، گرادیان ورودی خالص صفر است و با ضرب آن در فعال‌سازی قبلی، سهم گرادیان وزن هم صفر می‌شود.']
 ],
 21: [
  ['Balance fit and penalty','For data loss (w−6)²/2 and penalty w²/2, the derivative of their sum is (w−6)+w. It is zero at w=3. With the penalty omitted, w=6 minimizes the data loss. Compare both on unseen data before preferring either setting.'],
  ['بین برازش و جریمه تعادل بساز','برای نصف مربع اختلاف w و ۶ و جریمهٔ نصف مربع w، مشتق مجموع برابر اختلاف w و ۶ به‌علاوه w است. در w=3 مشتق صفر می‌شود. با حذف جریمه، وزن ۶ زیان داده را کمینه می‌کند. هر دو را روی دادهٔ ندیده مقایسه کن.']
 ],
 23: [
  ['Count the trainable values','A two-feature linear baseline with one output has two weights and a bias. For input (4,1), weight row (0.5,−1) and bias 2, the prediction is 3. Appending a second input row causes a second scalar prediction and does not add trainable values.'],
  ['تعداد پارامترها را بشمار','رگرسیون خطی دوویژگی با یک خروجی دو وزن و یک بایاس دارد. برای ورودی (۴، ۱)، وزن‌های ۰٫۵ و منفی ۱ و بایاس ۲، پیش‌بینی ۳ است. افزودن سطر دوم ورودی، پیش‌بینی دیگری می‌سازد و پارامتری به مدل اضافه نمی‌کند.']
 ]
};

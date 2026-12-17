'use strict';
const teaching = [];
// One entry per lesson, matching the IDs in lessons.js. Language order: English, Persian.
teaching.push(...[
  [
    {
      "title": [
        "Inputs, predictions and targets",
        "ورودی، پیش‌بینی و مقدار هدف"
      ],
      "body": [
        [
          "Imagine predicting the travel time of a delivery bike before it leaves. Distance is a feature: something available at prediction time. The measured duration is the target: the value we would like to predict. A row of historical data pairs the two. A model is a rule that maps the input to an output. With a linear model, a weight tells you how many minutes one extra kilometre adds. A bias is the prediction at zero distance, such as loading time."
        ],
        [
          "تصور کن می‌خواهی پیش از حرکت یک پیک، زمان سفر او را پیش‌بینی کنی. مسافت یک «ویژگی» است چون هنگام پیش‌بینی آن را می‌دانی. زمان اندازه‌گیری‌شده «هدف» است چون همان چیزی است که می‌خواهی حدس بزنی. هر ردیف دادهٔ گذشته این دو را کنار هم می‌گذارد. مدل قاعده‌ای است که ورودی را به خروجی می‌برد. در یک مدل خطی، وزن می‌گوید یک کیلومتر اضافه چند دقیقه به سفر می‌افزاید. بایاس پیش‌بینی در مسافت صفر است، مثلاً زمان بارگیری."
        ]
      ],
      "math": [
        "x = distance, y = wx + b, e = t − y"
      ]
    },
    {
      "title": [
        "Learn from a mistake",
        "از خطا یاد بگیر"
      ],
      "body": [
        [
          "Suppose the rules say two minutes per kilometre plus three for loading. At four kilometres the model says eleven minutes. The actual trip takes seventeen, so the signed error is positive six. On another trip an error of negative six would cancel it in the average, even though both predictions missed by six. Squaring gives 36 for each. A loss turns a prediction error into a cost. In training, an algorithm adjusts weights and bias to lower the loss across examples."
        ],
        [
          "فرض کن برای هر کیلومتر دو دقیقه و برای بارگیری سه دقیقه زمان می‌گذاریم. پیش‌بینی سفر چهارکیلومتری یازده دقیقه است. سفر در واقع هفده دقیقه طول می‌کشد، پس خطای علامت‌دار مثبت شش است. اگر خطای سفر دیگری منفی شش باشد، میانگین خطاها صفر می‌شود با اینکه هر دو پاسخ شش دقیقه خطا دارند. مربع هر خطا ۳۶ است. تابع زیان خطای پیش‌بینی را به عددی برای سنجش کیفیت تبدیل می‌کند. الگوریتم آموزش وزن و بایاس را تغییر می‌دهد تا زیان روی نمونه‌ها کمتر شود."
        ]
      ],
      "q": [
        "If the bike travels zero kilometres, what time does the rule predict?",
        "اگر مسافت پیک صفر باشد، مدل چه زمانی پیش‌بینی می‌کند؟"
      ],
      "a": [
        "Three minutes, because only the loading time remains.",
        "سه دقیقه، چون فقط زمان بارگیری باقی می‌ماند."
      ]
    },
    {
      "title": [
        "See the course as a sequence of problems",
        "مسیر یادگیری دوره"
      ],
      "body": [
        [
          "First, you will build one neuron and decide how to classify a piece of fruit. Then you will study vector geometry, associative memory and gradient descent. These give you the tools for backpropagation, which assigns responsibility for an error to weights throughout a network. Finally you will use PyTorch tensors and convolutions to work with images. Later topics in the syllabus, including radial-basis networks and physics-informed networks, give context for the types of models an engineer can choose.",
          "An RBF unit responds strongly near a centre in feature space. A physics-informed network can add a penalty for violating a differential equation or boundary condition. Neither idea requires guessing which model is best in advance. Specify the task and compare candidates with appropriate evidence."
        ],
        [
          "ابتدا یک نورون می‌سازی و یاد می‌گیری چطور میوه‌ها را دسته‌بندی کنی. سپس هندسهٔ برداری، حافظهٔ تداعی‌گر و نزول گرادیانی را یاد می‌گیری. با این ابزارها می‌توانی پس‌انتشار را بفهمی و سهم وزن‌های بخش‌های مختلف شبکه در خطا را حساب کنی. در پایان با تنسورهای PyTorch و کانولوشن روی تصویر کار می‌کنی. موضوع‌های بعدی در برنامهٔ استاد، مثل شبکه‌های پایهٔ شعاعی و شبکه‌های فیزیک‌آگاه، نمونه‌های دیگری از انتخاب مدل در مهندسی‌اند.",
          "یک واحد پایهٔ شعاعی نزدیک مرکز خود در فضای ویژگی‌ها پاسخ قوی دارد. در شبکهٔ فیزیک‌آگاه، نقض یک معادلهٔ دیفرانسیل یا شرط مرزی می‌تواند به زیان جریمه اضافه کند. برای انتخاب مدل، ابتدا مسئله را تعریف کن و سپس مدل‌ها را با معیار و دادهٔ مناسب بسنج."
        ]
      ]
    }
  ],
  [
    {
      "title": [
        "Choose a target and a baseline",
        "هدف و خط پایه را مشخص کن"
      ],
      "body": [
        [
          "To predict house prices, write down the target, units and features that will exist when the prediction is made. As a baseline, predict the median training price for every house. Train a linear model next and measure its improvement in dollars using mean absolute error. Improving on the baseline makes a neural network worth investigating. The same workflow works for classification if you choose a metric that reflects the cost of mistakes."
        ],
        [
          "برای پیش‌بینی قیمت خانه، اول هدف، واحد و ویژگی‌های موجود در زمان پیش‌بینی را مشخص کن. به‌عنوان خط پایه، میانهٔ قیمت‌های آموزشی را برای همهٔ خانه‌ها پیش‌بینی کن. سپس مدل خطی را آموزش بده و بهبود آن را با میانگین قدرمطلق خطا به واحد پول بسنج. اگر مدل پیچیده‌تر بتواند از خط پایه بهتر عمل کند، بررسی آن ارزش دارد. برای دسته‌بندی هم می‌توان همین مسیر را رفت، به‌شرط آنکه معیار هزینهٔ اشتباه‌ها را منعکس کند."
        ]
      ]
    },
    {
      "title": [
        "Give each data split one job",
        "برای هر بخش داده یک نقش تعیین کن"
      ],
      "body": [
        [
          "Training data adjusts model parameters. Validation data helps select architecture, learning rate and the stopping epoch. A test set estimates performance after those decisions. For 100 independent rides a 70/15/15 split gives 70, 15 and 15. When several records come from the same rider, put each rider in one split if the goal is to predict for new riders. For forecasting, train on earlier times and evaluate on later ones."
        ],
        [
          "دادهٔ آموزش پارامترهای مدل را تنظیم می‌کند. دادهٔ اعتبارسنجی برای انتخاب معماری، نرخ یادگیری و زمان توقف به کار می‌رود. دادهٔ آزمون پس از این تصمیم‌ها عملکرد را تخمین می‌زند. از ۱۰۰ سفر مستقل می‌توان ۷۰، ۱۵ و ۱۵ نمونه جدا کرد. اگر چند سفر از هر پیک داری و هدف تعمیم به پیک تازه است، همهٔ سفرهای یک نفر را در یک بخش بگذار. در پیش‌بینی زمانی، روی گذشته آموزش بده و با آینده بسنج."
        ]
      ]
    },
    {
      "title": [
        "Avoid leakage and record the process",
        "از نشت داده جلوگیری کن"
      ],
      "body": [
        [
          "If you standardize sensor readings, compute the mean and standard deviation on training rows and reuse those numbers for validation and test. Fitting the scaler on all rows lets information from test data influence training. For reproducibility record split indices, random seed, model settings and the metric. Hand calculations make the data flow visible. NumPy lets you implement it with arrays. PyTorch packages operations and gradients, and specialized platforms add deployment and monitoring."
        ],
        [
          "برای استانداردسازی حسگر، میانگین و انحراف معیار را با ردیف‌های آموزش حساب کن و همان عددها را روی اعتبارسنجی و آزمون به کار ببر. اگر مقیاس‌گذاری را روی همهٔ ردیف‌ها برازش کنی، اطلاعات آزمون وارد آموزش می‌شود. برای تکرارپذیری، شمارهٔ نمونه‌های هر بخش، بذر تصادفی، تنظیمات مدل و معیار را ثبت کن. محاسبهٔ دستی جریان داده را روشن می‌کند، NumPy پیاده‌سازی آرایه‌ای را ممکن می‌کند و PyTorch عملیات و مشتق‌ها را در اختیار می‌گذارد. ابزارهای صنعتی برای استقرار و پایش نیز امکانات دیگری دارند."
        ]
      ],
      "q": [
        "Which split should you use to choose the learning rate?",
        "نرخ یادگیری را با کدام بخش انتخاب می‌کنی؟"
      ],
      "a": [
        "Fit parameter updates on training data and compare candidate rates on validation data.",
        "هر نرخ را روی دادهٔ آموزش امتحان کن و نتیجهٔ نرخ‌ها را روی دادهٔ اعتبارسنجی مقایسه کن."
      ]
    }
  ],
  [
    {
      "title": [
        "Rules, learning and neural networks",
        "قواعد، یادگیری و شبکهٔ عصبی"
      ],
      "body": [
        [
          "A rule-based alarm uses instructions a person writes, such as raise an alarm above 80 degrees. A learned model can use past temperatures, vibrations and labels to estimate the chance of a fault. Both fit under the broad scope of artificial intelligence. Machine learning builds models from data, and neural networks are one family within machine learning. Expert systems represent knowledge as rules and use inference to apply them. Engineers also combine rules and learned models in hybrid systems."
        ],
        [
          "هشداردهندهٔ قاعده‌محور از دستور انسان استفاده می‌کند، مثلاً بالاتر از ۸۰ درجه هشدار بده. یک مدل یادگیرنده می‌تواند از دماها، ارتعاش‌ها و برچسب‌های گذشته احتمال خرابی را برآورد کند. هر دو در گسترهٔ هوش مصنوعی جا می‌گیرند. یادگیری ماشین از داده مدل می‌سازد و شبکه‌های عصبی یکی از خانواده‌های آن‌اند. سیستم خبره دانش را با قواعد نمایش می‌دهد و آن‌ها را با سازوکار استنتاج به کار می‌برد. مهندسان این دو رویکرد را در سامانه‌های ترکیبی هم کنار هم می‌گذارند."
        ]
      ]
    },
    {
      "title": [
        "Identify the learning signal",
        "سیگنال یادگیری را بشناس"
      ],
      "body": [
        [
          "In supervised learning every training example comes with a desired output. Predicting battery life in minutes is regression. Predicting whether the battery will fail is classification. In unsupervised learning, you might group unlabeled vibration traces by similarity. In reinforcement learning, an agent acts in an environment and receives a reward, sometimes much later. A warehouse robot has to decide which actions led to saved travel time. A sequential control problem also requires observing the consequences of those actions safely."
        ],
        [
          "در یادگیری نظارت‌شده برای هر نمونهٔ آموزشی خروجی مطلوب داریم. پیش‌بینی عمر باتری به دقیقه رگرسیون است. پیش‌بینی اینکه باتری خراب می‌شود یا نه دسته‌بندی است. در یادگیری بدون نظارت می‌توانی سیگنال‌های بی‌برچسب ارتعاش را بر اساس شباهت خوشه‌بندی کنی. در یادگیری تقویتی، عامل در محیط عمل می‌کند و پاداش می‌گیرد که ممکن است دیر برسد. ربات انبار باید بفهمد کدام تصمیم‌ها زمان رفت‌وآمد را کم کردند. در یک مسئلهٔ کنترل ترتیبی، مشاهدهٔ ایمن نتایج عمل نیز اهمیت دارد."
        ]
      ]
    },
    {
      "title": [
        "Where the idea came from",
        "ایده از کجا آمد؟"
      ],
      "body": [
        [
          "A biological neuron receives signals through dendrites and transmits signals along an axon. Synapses affect how signals pass between cells. An artificial neuron keeps a mathematical analogy: weighted inputs, a sum, then an activation. Early threshold models led to the trainable perceptron. Its limits on patterns such as XOR made multilayer learning important. Backpropagation and later increases in data and computing made deeper models practical."
        ],
        [
          "نورون زیستی از دندریت‌ها سیگنال می‌گیرد و در آکسون انتقال می‌دهد. اتصال‌های سیناپسی روی انتقال سیگنال میان سلول‌ها اثر دارند. نورون مصنوعی از این ایده یک تشبیه ریاضی نگه می‌دارد: ورودی وزن‌دار، جمع و تابع فعال‌سازی. مدل‌های آستانه‌ای اولیه به پرسپترون آموزش‌پذیر رسیدند. محدودیت آن روی الگوهایی مثل XOR اهمیت آموزش چندلایه را نشان داد. پس‌انتشار و سپس افزایش داده و توان محاسباتی، شبکه‌های عمیق‌تر را عملی کرد."
        ]
      ],
      "q": [
        "You have unlabeled satellite images and want to group them by surface texture. Which setting is it?",
        "تصاویر ماهواره‌ای بی‌برچسب را بر اساس بافت سطح گروه‌بندی می‌کنی. این چه نوع یادگیری است؟"
      ],
      "a": [
        "Unsupervised learning, because no target group is supplied with each image.",
        "بدون نظارت، چون گروه مطلوب هر تصویر همراه داده ارائه نشده است."
      ]
    }
  ],
  [
    {
      "title": [
        "Count the four outcomes",
        "چهار نتیجهٔ دسته‌بندی را بشمار"
      ],
      "body": [
        [
          "For a fault detector, an alarm on a real fault is a true positive. An alarm on a healthy unit is a false positive. A missed fault is a false negative, and a quiet healthy unit is a true negative. With 100 units and just 5 faults, predicting healthy every time gives 95% accuracy and misses every fault. Read the confusion matrix before deciding whether the model helps."
        ],
        [
          "در تشخیص خرابی، هشدار روی دستگاه خراب «مثبت درست» است. هشدار روی دستگاه سالم «مثبت کاذب» است. خرابی ازدست‌رفته «منفی کاذب» و سکوت روی دستگاه سالم «منفی درست» است. با ۱۰۰ دستگاه و فقط ۵ خرابی، مدلِ همیشه سالم دقت ۹۵ درصد دارد و همهٔ خرابی‌ها را از دست می‌دهد. پیش از سنجش ارزش مدل، ماتریس درهم‌ریختگی را بخوان."
        ]
      ]
    },
    {
      "title": [
        "Choose the metric to match the job",
        "معیار را بر اساس کاربرد انتخاب کن"
      ],
      "body": [
        [
          "Suppose ten actual faults occur and seven alarms include five real faults. The detector has five true positives, two false alarms and five missed faults. Precision answers “of the alarms, how many were real?” It is 5/7. Recall answers “of the real faults, how many did we find?” It is 5/10. Lowering a probability threshold usually increases recall, and may bring more false alarms. Choose the threshold with validation data, guided by which errors cost more."
        ],
        [
          "فرض کن ده خرابی واقعی داریم و از هفت هشدار، پنج مورد واقعی‌اند. دستگاه پنج مثبت درست، دو هشدار کاذب و پنج خرابی ازدست‌رفته دارد. Precision می‌پرسد «چند درصد هشدارها واقعی بودند؟» و جواب ۵ از ۷ است. Recall می‌پرسد «چند درصد خرابی‌های واقعی را پیدا کردیم؟» و جواب ۵ از ۱۰ است. کاهش آستانهٔ احتمال معمولاً بازخوانی را بالا می‌برد و ممکن است هشدار کاذب را بیشتر کند. آستانه را با دادهٔ اعتبارسنجی و با توجه به هزینهٔ خطاها تعیین کن."
        ]
      ],
      "math": [
        "Accuracy = (TP + TN)/(TP + TN + FP + FN) · Precision = TP/(TP + FP) · Recall = TP/(TP + FN)"
      ]
    },
    {
      "title": [
        "Know where the model is reliable",
        "محدودهٔ اعتبار مدل را بشناس"
      ],
      "body": [
        [
          "Neural networks can approximate nonlinear relationships and handle high-dimensional inputs such as images. In engineering they can act as surrogate models for expensive simulations, identify faults or estimate a control-system state. Approximation capacity tells you what a model family could represent under suitable conditions. Data coverage, distribution shifts, computational cost and error on unseen cases determine whether a particular fitted model is useful. A model trained at moderate speeds needs fresh evaluation before use outside that range."
        ],
        [
          "شبکهٔ عصبی می‌تواند رابطه‌های غیرخطی را تقریب بزند و ورودی پُربعد مثل تصویر را پردازش کند. در مهندسی از آن برای جانشینی شبیه‌سازی پرهزینه، تشخیص خرابی یا تخمین حالت سامانه استفاده می‌شود. ظرفیت تقریب دربارهٔ چیزی است که خانوادهٔ مدل در شرایط مناسب می‌تواند نمایش دهد. پوشش داده، تغییر توزیع، هزینهٔ محاسبه و خطا روی دادهٔ تازه نشان می‌دهند مدل برازش‌شده چقدر به کار می‌آید. مدلی که با سرعت‌های متوسط آموزش دیده، قبل از کاربرد بیرون آن دامنه به ارزیابی تازه نیاز دارد."
        ]
      ],
      "q": [
        "If the detector rarely raises an alarm but most alarms are real, which metric is likely high?",
        "اگر دستگاه به‌ندرت هشدار دهد اما بیشتر هشدارهایش واقعی باشند، کدام معیار احتمالاً بالاست؟"
      ],
      "a": [
        "Precision. Recall could still be low if it misses many actual faults.",
        "Precision. اگر بسیاری از خرابی‌ها از دست بروند، Recall همچنان می‌تواند پایین باشد."
      ]
    }
  ]
]);

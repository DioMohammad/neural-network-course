'use strict';
const lessonGuides = {};
Object.assign(lessonGuides, {
  "0": {
    "intro": [
      [
        "Imagine you must tell a customer when a courier will arrive. You can measure distance before departure, but arrival time is only known afterward. Write one row per trip. Circle the distance as something you know now and underline the measured time as what you want to predict. The model is the recipe that connects those two columns.",
        "There are three jobs throughout the course. Choose the form of the recipe, adjust its numbers using old trips, then see how well it works on trips you kept aside. Here the form is a straight line. The weight tells you the time per kilometre. The bias is a fixed cost you pay even at zero distance."
      ],
      [
        "فرض کن مشتری می‌پرسد پیک کی می‌رسد. مسافت را قبل از حرکت می‌دانی، اما زمان واقعی را بعد از رسیدن می‌فهمی. برای هر سفر یک ردیف بساز. دور مسافت خط بکش چون از قبل در دسترس است و زیر زمان واقعی خط بکش چون همان چیزی است که می‌خواهی پیش‌بینی کنی. مدل دستور پختی است که این دو ستون را به هم وصل می‌کند.",
        "تمام دوره سه کار را تکرار می‌کند. اول شکل دستور را انتخاب می‌کنیم، بعد عددهایش را با سفرهای گذشته تنظیم می‌کنیم و آخر روی سفرهای کنارگذاشته‌شده می‌سنجیم. شکل مدل اینجا خط راست است. وزن زمان هر کیلومتر را می‌گوید و بایاس زمان ثابتی مثل بارگیری است که حتی در مسافت صفر حساب می‌شود."
      ]
    ],
    "title": [
      "From distance to a prediction",
      "از مسافت تا پیش‌بینی"
    ],
    "steps": [
      {
        "text": [
          "Start with two minutes per kilometre and three minutes to load. For four kilometres, the travel part is eight minutes.",
          "برای هر کیلومتر دو دقیقه و برای بارگیری سه دقیقه بگیر. برای چهار کیلومتر بخش حرکت هشت دقیقه است."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mover accent=\"true\"><mi>t</mi><mo>^</mo></mover><mo>=</mo><mn>2</mn><mo stretchy=\"false\">(</mo><mn>4</mn><mo stretchy=\"false\">)</mo><mo>+</mo><mn>3</mn><mo>=</mo><mn>11</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\hat t = 2(4)+3=11\\ \\mathrm{min}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "The measured trip lasted 17 minutes, so actual minus predicted is positive six. A positive residual tells us the model underestimated.",
          "سفر ۱۷ دقیقه طول کشید. زمان واقعی منهای زمان پیش‌بینی‌شده مثبت شش است. علامت مثبت نشان می‌دهد مدل کمتر تخمین زده."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>e</mi><mo>=</mo><mn>17</mn><mo>−</mo><mn>11</mn><mo>=</mo><mn>6</mn><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msup><mi>e</mi><mn>2</mn></msup><mo>=</mo><mn>36</mn></mrow><annotation encoding=\"application/x-tex\">e=17-11=6,\\qquad e^2=36</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "A second miss of negative six cancels in the signed average, but both contribute 36 to squared error. The squared loss still detects both bad predictions.",
          "اگر خطای سفر دوم منفی شش باشد، میانگین علامت‌دار صفر می‌شود. در مربع، هر خطا ۳۶ واحد سهم دارد و هر دو اشتباه دیده می‌شوند."
        ],
        "math": []
      }
    ]
  },
  "1": {
    "intro": [
      [
        "Imagine grading a student with the very questions they already memorized. That score does not tell you how they handle new questions. A model has the same problem. Give it three separate jobs: learn from the training set, choose settings on validation, and report a final estimate from test.",
        "Pick the split based on what will really be new. For a medical device trained on multiple readings per patient, keep a patient's readings together if future patients are new. For demand forecasting, train on the past and test on later weeks. All preprocessing that learns numbers should be fitted on the training rows first."
      ],
      [
        "اگر از شاگرد دقیقاً همان سؤال‌هایی را بپرسی که جوابشان را حفظ کرده، نمره نمی‌گوید سؤال تازه را چطور حل می‌کند. مدل هم همین مسئله را دارد. سه کار را جدا کن: آموزش روی دادهٔ آموزش، انتخاب تنظیمات روی اعتبارسنجی، گزارش نهایی روی آزمون.",
        "تقسیم را بر اساس چیزی انجام بده که در کاربرد واقعی تازه خواهد بود. برای حسگری که از هر فرد چند خوانش دارد، اگر فردهای آینده تازه‌اند، همهٔ خوانش‌های یک نفر را کنار هم بگذار. برای پیش‌بینی تقاضا روی گذشته یاد بگیر و روی هفته‌های بعد بسنج. هر پیش‌پردازشی که عددی از داده یاد می‌گیرد را اول فقط روی آموزش تنظیم کن."
      ]
    ],
    "title": [
      "A tiny leakage experiment",
      "یک آزمایش کوچک نشت داده"
    ],
    "steps": [
      {
        "text": [
          "Training readings are 2 and 4; test is 12. Fit the training mean first and use it to centre every split.",
          "خوانش آموزش ۲ و ۴ و خوانش آزمون ۱۲ است. اول میانگین آموزش را پیدا کن و با همان عدد همهٔ بخش‌ها را مرکزگذاری کن."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>μ</mi><mrow><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi></mrow></msub><mo>=</mo><mo stretchy=\"false\">(</mo><mn>2</mn><mo>+</mo><mn>4</mn><mo stretchy=\"false\">)</mo><mi mathvariant=\"normal\">/</mi><mn>2</mn><mo>=</mo><mn>3</mn><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msubsup><mi>x</mi><mrow><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi></mrow><mo mathvariant=\"normal\" lspace=\"0em\" rspace=\"0em\">′</mo></msubsup><mo>=</mo><mn>12</mn><mo>−</mo><mn>3</mn><mo>=</mo><mn>9</mn></mrow><annotation encoding=\"application/x-tex\">\\mu_{\\rm train}=(2+4)/2=3,\\qquad x&#x27;_{\\rm test}=12-3=9</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "If you compute the mean from all three rows you get six. Now even the representations of the training rows depend on the future test reading. That is the leak.",
          "اگر میانگین را از هر سه ردیف بگیری به ۶ می‌رسی. در این صورت حتی نمایش داده‌های آموزش هم به نمونهٔ آیندهٔ آزمون وابسته می‌شود. نشت داده دقیقاً همین است."
        ],
        "math": []
      }
    ]
  },
  "2": {
    "intro": [
      [
        "Start with the same collection of rover images and ask what feedback is actually available. A folder with terrain labels can train a named classifier. The same images without labels can be grouped by appearance, but the computer has no way to know what name you want on each group. When a rover chooses actions and gets a reward much later, the feedback concerns the sequence of actions."
      ],
      [
        "از یک مجموعه تصویر مریخ‌نورد شروع کن و ببین چه بازخوردی واقعاً داری. اگر نوع زمین روی تصاویر نوشته شده باشد می‌توانی طبقه‌بند کلاس‌های نام‌دار آموزش بدهی. همان تصاویر بدون برچسب را می‌شود از روی شباهت گروه‌بندی کرد، اما سیستم نمی‌داند دلت می‌خواهد هر گروه چه اسمی داشته باشد. وقتی حرکت‌های ربات بعداً پاداش می‌گیرند، بازخورد به کل زنجیرهٔ عمل‌ها مربوط است."
      ]
    ],
    "title": [
      "Same sensor, three different questions",
      "یک حسگر، سه سؤال متفاوت"
    ],
    "steps": [
      {
        "text": [
          "Predict the remaining battery in minutes from labelled rides. Each ride supplies a target number, so this is supervised regression.",
          "از سفرهای برچسب‌دار، شارژ باقی‌مانده را به دقیقه پیش‌بینی کن. هر سفر یک عدد هدف می‌دهد، پس رگرسیون نظارت‌شده است."
        ],
        "math": []
      },
      {
        "text": [
          "Assign one of three terrain categories from labelled images. A category is a class, so this is supervised classification. If 16 images out of 20 are correctly labelled, accuracy is 80 percent.",
          "از تصاویر برچسب‌دار نوع زمین را به یکی از سه گروه نسبت بده. گروه یک کلاس است، پس دسته‌بندی نظارت‌شده داریم. اگر ۱۶ تصویر از ۲۰ درست برچسب بخورد، دقت ۸۰ درصد است."
        ],
        "math": []
      },
      {
        "text": [
          "Now remove the labels and group by similarity, or replace them with a reward for completing a trip. In the first case you cluster. In the second the rover must decide which actions led to the reward.",
          "حالا برچسب‌ها را حذف و براساس شباهت خوشه‌بندی کن، یا به‌جایش بابت رسیدن به مقصد پاداش بده. در اولی خوشه‌بندی داریم. در دومی مریخ‌نورد باید اثر عمل‌ها بر پاداش را یاد بگیرد."
        ],
        "math": []
      }
    ]
  },
  "3": {
    "intro": [
      [
        "If a detector calls something a failure, ask two different questions. Did the detector get its alarms right? Did it find the failures that actually happened? Both answers use the same true-positive count in the numerator but use different denominators. This is easiest to see by physically placing the four outcomes in a table."
      ],
      [
        "اگر سامانه می‌گوید خرابی رخ داده، دو سؤال جدا بپرس. هشدارهایی که داد چقدر درست بودند؟ از خرابی‌هایی که واقعاً اتفاق افتاد چقدر را پیدا کرد؟ صورت هردو کسر تعداد مثبت‌های درست است، اما مخرج‌ها فرق دارند. با گذاشتن چهار حالت در یک جدول، این تفاوت دیدنی می‌شود."
      ]
    ],
    "title": [
      "Read the confusion matrix in two directions",
      "ماتریس درهم‌ریختگی را از دو جهت بخوان"
    ],
    "steps": [
      {
        "text": [
          "Out of 100 units there are 10 faults. You catch 8, miss 2, and give 4 false alarms. Then 86 healthy units remain correctly quiet. Count only real faults to find recall.",
          "از ۱۰۰ دستگاه ۱۰ تا خراب‌اند. ۸ مورد را می‌گیری، ۲ را از دست می‌دهی و ۴ هشدار کاذب می‌دهی. بنابراین ۸۶ دستگاه سالم به‌درستی بی‌هشدار می‌مانند. برای بازخوانی فقط روی خرابی‌های واقعی حساب کن."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">Recall</mi><mo>⁡</mo><mo>=</mo><mfrac><mn>8</mn><mrow><mn>8</mn><mo>+</mo><mn>2</mn></mrow></mfrac><mo>=</mo><mn>0.80</mn></mrow><annotation encoding=\"application/x-tex\">\\operatorname{Recall}=\\frac{8}{8+2}=0.80</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Now count all alarms including false ones. Eight real alarms out of twelve give two thirds precision. A lower threshold might catch another fault and bring extra false alarms, so you need both figures.",
          "حالا همهٔ هشدارها، حتی کاذب‌ها، را بشمار. ۸ هشدار واقعی از ۱۲ می‌شود دو‌سوم. با آستانهٔ پایین‌تر شاید یک دستگاه خراب دیگر را بگیری و چند هشدار کاذب هم اضافه شود. به هر دو معیار نیاز داری."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">Precision</mi><mo>⁡</mo><mo>=</mo><mfrac><mn>8</mn><mrow><mn>8</mn><mo>+</mo><mn>4</mn></mrow></mfrac><mo>≈</mo><mn>0.667</mn></mrow><annotation encoding=\"application/x-tex\">\\operatorname{Precision}=\\frac{8}{8+4}\\approx0.667</annotation></semantics></math>"
        ]
      }
    ]
  },
  "4": {
    "intro": [
      [
        "On the graph, put the net input on the horizontal axis and the activation on the vertical axis. Pick one x position and compare curves vertically. The input weights and bias do not change between curves here; only the last rule changes. This makes it possible to see what the activation itself contributes."
      ],
      [
        "روی نمودار، ورودی خالص را روی محور افقی و فعال‌سازی را روی محور عمودی بگذار. یک نقطه روی افق انتخاب کن و از همان نقطه بالا و پایین منحنی‌ها را مقایسه کن. وزن و بایاس بین منحنی‌ها عوض نشده. فقط قانون آخر عوض شده تا اثر خود فعال‌سازی را ببینی."
      ]
    ],
    "title": [
      "Predict before opening the activation explorer",
      "پیش از باز کردن شبیه‌ساز حدس بزن"
    ],
    "steps": [
      {
        "text": [
          "Take a light sensor with weight 2 and bias −9. At input 4 the net input is −1. At input 5 it is +1. Solve the threshold by setting the net input to zero.",
          "حسگر نور با وزن ۲ و بایاس منفی ۹ بگیر. برای ورودی ۴، ورودی خالص منفی ۱ و برای ورودی ۵ مثبت ۱ است. برای پیدا کردن مرز، ورودی خالص را صفر بگذار."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mn>2</mn><mi>p</mi><mo>−</mo><mn>9</mn><mo>=</mo><mn>0</mn><mspace width=\"1em\"/><mo>⟹</mo><mspace width=\"1em\"/><mi>p</mi><mo>=</mo><mn>4.5</mn></mrow><annotation encoding=\"application/x-tex\">2p-9=0\\quad\\Longrightarrow\\quad p=4.5</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "ReLU gives 0 and 1 at those two input values. The sigmoid gives approximately 0.269 and 0.731, so even the negative net input can produce a nonzero response.",
          "ReLU برای این دو ورودی صفر و ۱ می‌دهد. سیگموید حدود ۰٫۲۶۹ و ۰٫۷۳۱ می‌دهد، پس با ورودی خالص منفی هم می‌تواند خروجی ناصفر داشته باشد."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>σ</mi><mo stretchy=\"false\">(</mo><mi>n</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mn>1</mn><mrow><mn>1</mn><mo>+</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>n</mi></mrow></msup></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\sigma(n)=\\frac{1}{1+e^{-n}}</annotation></semantics></math>"
        ]
      }
    ]
  },
  "5": {
    "intro": [
      [
        "For every output neuron ask which inputs it sees and how much it cares about each. Put that neuron's weights in one row. To compute an output, cover every other row, multiply each input by the matching weight and add the row's bias. Then move to the next neuron."
      ],
      [
        "برای هر نورون خروجی بپرس کدام ورودی‌ها را می‌بیند و به هرکدام چقدر وزن می‌دهد. وزن‌های آن را در یک سطر بنویس. برای محاسبهٔ یک خروجی بقیهٔ سطرها را بپوشان، هر ورودی را در وزن مربوط ضرب کن و بایاس همان سطر را بزن. بعد برو سراغ نورون بعد."
      ]
    ],
    "title": [
      "Two readings, three neurons",
      "دو خوانش و سه نورون"
    ],
    "steps": [
      {
        "text": [
          "Put two readings in a column and assign three rows of weights. Check the dimensions before arithmetic. Three rows times a two-entry column produces three numbers.",
          "دو خوانش را ستونی و وزن‌ها را در سه سطر بنویس. قبل از حساب شکل‌ها را چک کن. سه سطر ضربدر ستون دوعضوی باید سه عدد بدهد."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"bold\">p</mi><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>2</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>W</mi><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>2</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>2</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>b</mi><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>2</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>3</mn></mrow></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathbf p=\\begin{bmatrix}2\\\\1\\end{bmatrix},\\quad W=\\begin{bmatrix}1&amp;2\\\\-1&amp;1\\\\2&amp;-1\\end{bmatrix},\\quad b=\\begin{bmatrix}0\\\\2\\\\-3\\end{bmatrix}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "The first net value is 2+2+0=4; the second is −2+1+2=1; the third is 4−1−3=0. Apply hard limit to each entry. With the convention a zero score fires, the output is three ones.",
          "ورودی خالص اول ۲+۲+صفر یعنی ۴، دومی منفی ۲+۱+۲ یعنی ۱ و سومی ۴−۱−۳ یعنی صفر است. آستانه را روی هر عدد جدا اعمال کن. اگر طبق قرارداد در صفر هم نورون روشن شود، هر سه خروجی ۱ هستند."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"bold\">n</mi><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>4</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi mathvariant=\"bold\">a</mi><mo>=</mo><mi mathvariant=\"normal\">hardlim</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mi mathvariant=\"bold\">n</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathbf n=\\begin{bmatrix}4\\\\1\\\\0\\end{bmatrix},\\qquad \\mathbf a=\\operatorname{hardlim}(\\mathbf n)=\\begin{bmatrix}1\\\\1\\\\1\\end{bmatrix}</annotation></semantics></math>"
        ]
      }
    ]
  },
  "6": {
    "intro": [
      [
        "Perceptron used one boundary. Hamming compares the input against each stored answer. Think of going through the two codes with a ruler, counting disagreements position by position. The recurrent layer turns two similarity scores into competition. At each step both new activities must be calculated from the same old pair."
      ],
      [
        "پرسپترون یک مرز داشت. همینگ ورودی را با تک‌تک جواب‌های ذخیره‌شده می‌سنجد. انگار دو کد را کنار هم می‌گذاری و خانه‌به‌خانه اختلاف می‌شماری. لایهٔ بازگشتی دو امتیاز شباهت را وارد رقابت می‌کند. در هر گام، هر دو فعالیت تازه را از جفت قبلی حساب کن."
      ]
    ],
    "title": [
      "The lecturer’s Hamming calculation · Ch3, slide 26",
      "محاسبهٔ همینگ استاد · فصل ۳، اسلاید ۲۶"
    ],
    "steps": [
      {
        "text": [
          "The elongated orange input is (−1,−1,−1). Compared with orange it differs only in shape. Compared with apple it differs in shape and texture. The feedforward layer adds a bias of three to the two bipolar dot products.",
          "ورودی پرتقال کشیده (منفی ۱، منفی ۱، منفی ۱) است. با پرتقال مرجع فقط در شکل فرق دارد. با سیب هم در شکل و هم در بافت فرق دارد. در لایهٔ پیش‌خور به هر حاصل ضرب داخلی دوقطبی بایاس ۳ اضافه کن."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>d</mi><mi>O</mi></msub><mo>=</mo><mn>1</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"/><msub><mi>d</mi><mi>A</mi></msub><mo>=</mo><mn>2</mn><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msup><mi mathvariant=\"bold\">a</mi><mrow><mo stretchy=\"false\">(</mo><mn>1</mn><mo stretchy=\"false\">)</mo></mrow></msup><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mn>3</mn><mo>+</mo><mn>1</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mn>3</mn><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>4</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>2</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow></mrow><annotation encoding=\"application/x-tex\">d_O=1,\\quad d_A=2,\\qquad \\mathbf a^{(1)}=\\begin{bmatrix}3+1\\\\3-1\\end{bmatrix}=\\begin{bmatrix}4\\\\2\\end{bmatrix}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Use the lecturer's inhibition 0.5. Subtract half of the other's activity simultaneously. The orange unit has 4−1=3. The apple unit has 2−2=0.",
          "ضریب مهار استاد یعنی ۰٫۵ را بگذار. هم‌زمان از هر فعالیت نصف فعالیت رقیب را کم کن. واحد پرتقال ۴ منهای ۱ یعنی ۳ می‌شود و واحد سیب ۲ منهای ۲ یعنی صفر."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msubsup><mi mathvariant=\"bold\">a</mi><mn>1</mn><mrow><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo></mrow></msubsup><mo>=</mo><mi mathvariant=\"normal\">ReLU</mi><mo>⁡</mo><mtext> ⁣</mtext><mrow><mo fence=\"true\">(</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>0.5</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>0.5</mn></mrow></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>4</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>2</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo fence=\"true\">)</mo></mrow><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>3</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathbf a^{(2)}_1=\\operatorname{ReLU}\\!\\left(\\begin{bmatrix}1&amp;-0.5\\\\-0.5&amp;1\\end{bmatrix}\\begin{bmatrix}4\\\\2\\end{bmatrix}\\right)=\\begin{bmatrix}3\\\\0\\end{bmatrix}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "The next apple input is −1.5, which ReLU clips to zero. Orange stays at three. The second state matches the first updated state, so we stop and choose orange. At inhibition 0.25 the sequence is different; try both in the simulator.",
          "در گام بعد ورودی خالص سیب منفی ۱٫۵ است که ReLU آن را صفر می‌کند. پرتقال روی ۳ می‌ماند. حالت جدید با قبلی یکی است، پس توقف می‌کنیم. ضریب ۰٫۲۵ مسیر دیگری دارد. هر دو را در شبیه‌ساز امتحان کن."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>4</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>2</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo>⟶</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>3</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo>⟶</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>3</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\begin{bmatrix}4\\\\2\\end{bmatrix}\\longrightarrow\\begin{bmatrix}3\\\\0\\end{bmatrix}\\longrightarrow\\begin{bmatrix}3\\\\0\\end{bmatrix}</annotation></semantics></math>"
        ]
      }
    ]
  },
  "7": {
    "intro": [
      [
        "Hopfield answers a different question: can you turn an imperfect sensory description into the complete stored description? In the lecturer's example the state is a three-entry feature vector. The update changes the features themselves. This particular example uses symmetric saturation, so compute the new vector then clip each entry to [−1,1]. Later, the binary asynchronous model uses single-unit updates and a separate energy argument."
      ],
      [
        "هاپفیلد سؤال دیگری می‌پرسد: می‌شود توصیف ناقص حسگر را به توصیف سالم ذخیره‌شده برگرداند؟ در مثال استاد حالت یک بردار سه‌مؤلفه‌ای است و هر گام خودِ ویژگی‌ها را عوض می‌کند. این نمونه اشباع متقارن دارد: بردار را حساب کن و هر درایه را داخل بازهٔ منفی یک تا یک نگه دار. مدل دودوییِ ناهم‌زمانِ بخش بعد با تغییر تک‌نورون و استدلال انرژی بررسی می‌شود."
      ]
    ],
    "title": [
      "Restore the orange · Ch3, slides 30–31",
      "پرتقال را بازیابی کن · فصل ۳، اسلایدهای ۳۰ و ۳۱"
    ],
    "steps": [
      {
        "text": [
          "The first position should eventually be +1 and the last should be −1. The lecturer biases those two coordinates toward those values. The middle coordinate multiplies by 1.2 so it keeps its sign and grows toward a limit.",
          "مؤلفهٔ اول باید به مثبت یک و آخری به منفی یک برسد. استاد با دو بایاس آن‌ها را در همان جهت هل می‌دهد. وسطی در ۱٫۲ ضرب می‌شود تا علامتش حفظ شود و به کران برسد."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>W</mi><mo>=</mo><mi mathvariant=\"normal\">diag</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mn>0.2</mn><mo separator=\"true\">,</mo><mn>1.2</mn><mo separator=\"true\">,</mo><mn>0.2</mn><mo stretchy=\"false\">)</mo><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>b</mi><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0.9</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>0.9</mn></mrow></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo separator=\"true\">,</mo><mspace width=\"1em\"/><msub><mi mathvariant=\"bold\">a</mi><mn>0</mn></msub><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow></mrow><annotation encoding=\"application/x-tex\">W=\\operatorname{diag}(0.2,1.2,0.2),\\quad b=\\begin{bmatrix}0.9\\\\0\\\\-0.9\\end{bmatrix},\\quad \\mathbf a_0=\\begin{bmatrix}-1\\\\-1\\\\-1\\end{bmatrix}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "The first net vector is (0.7,−1.2,−1.1). Clip it to (0.7,−1,−1). In the next iteration the first score is 0.2×0.7+0.9=1.04 and clips to one. The other coordinates remain negative one.",
          "بردار خالص اول (۰٫۷، منفی ۱٫۲، منفی ۱٫۱) است. آن را به (۰٫۷، منفی ۱، منفی ۱) محدود کن. گام بعد امتیاز اول ۰٫۲ ضربدر ۰٫۷ به‌علاوه ۰٫۹ یعنی ۱٫۰۴ است و به ۱ محدود می‌شود. دو مؤلفهٔ دیگر منفی یک می‌مانند."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo>⟶</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0.7</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo>⟶</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\begin{bmatrix}-1\\\\-1\\\\-1\\end{bmatrix}\\longrightarrow \\begin{bmatrix}0.7\\\\-1\\\\-1\\end{bmatrix}\\longrightarrow \\begin{bmatrix}1\\\\-1\\\\-1\\end{bmatrix}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "One more step produces the same prototype, establishing a fixed point for this input. If the middle coordinate were zero, multiplying by 1.2 leaves it zero. Thus not every starting vector selects a stored class.",
          "یک دور دیگر همان الگو را می‌دهد و برای این ورودی نقطهٔ ثابت داریم. اگر مؤلفهٔ وسط صفر بود، ضرب در ۱٫۲ آن را عوض نمی‌کرد. پس ورودی مبهم می‌تواند به الگوی سیب یا پرتقال نرسد."
        ],
        "math": []
      }
    ]
  },
  "28": {
    "intro": [
      [
        "A greenhouse can open its vents with a rule a person writes. A trained predictor can instead look at old temperature and humidity records to estimate how much cooling it needs. In both cases the computer does something that appears intelligent. The useful distinction is where the decision rule comes from.",
        "Think of the categories as nested. AI includes rule-based reasoning and learning. In machine learning a fitted model adjusts from examples. A neural network is one kind of fitted model built from small weighted computations. Adding layers did not make early networks intelligent by itself; efficient algorithms for fitting those layers were essential."
      ],
      [
        "گلخانه می‌تواند دریچه را با یک قاعدهٔ نوشته‌شده باز کند. پیش‌بینی‌کنندهٔ آموزش‌دیده هم می‌تواند دما و رطوبت قدیمی را ببیند و مقدار سرمایش موردنیاز را تخمین بزند. هر دو تصمیم می‌گیرند. فرق مهم این است که قاعدهٔ تصمیم از کجا آمده.",
        "دسته‌ها را تودرتو ببین. هوش مصنوعی هم استدلال قاعده‌ای و هم یادگیری را شامل می‌شود. در یادگیری ماشین مدل از مثال‌ها تنظیم می‌شود. شبکهٔ عصبی یک نوع مدل یادگیرنده است که از محاسبه‌های کوچک وزن‌دار ساخته شده. چندلایه کردن شبکه به‌تنهایی کافی نبود؛ به الگوریتمی برای تنظیم وزن همهٔ لایه‌ها هم نیاز بود."
      ]
    ],
    "title": [
      "Trace one decision",
      "رد یک تصمیم را بگیر"
    ],
    "steps": [
      {
        "text": [
          "If the controller opens the vent above a threshold that an engineer typed in, point to the source of the decision: an explicit rule.",
          "اگر دریچه بالاتر از آستانه‌ای که مهندس وارد کرده باز می‌شود، منشأ تصمیم یک قاعدهٔ صریح است."
        ],
        "math": []
      },
      {
        "text": [
          "If old records adjust weights that predict tomorrow's ventilation, the decision comes from fitted data. A hybrid can use both.",
          "اگر رکوردهای قدیمی وزن‌های پیش‌بینی تهویهٔ فردا را تنظیم می‌کنند، منشأ تصمیم برازش داده است. سامانهٔ ترکیبی می‌تواند از هر دو استفاده کند."
        ],
        "math": []
      }
    ]
  },
  "29": {
    "intro": [
      [
        "Think of a neuron in two boxes. The first is a little calculator: scale the measurement and add a constant. The second looks at the calculator's result and decides what to pass on. If you skip directly to what the neuron outputs, you can get the sign or threshold wrong. Write n on one line and a on the next."
      ],
      [
        "نورون را مثل دو جعبه ببین. اولی ماشین‌حساب کوچکی است که اندازه‌گیری را ضرب می‌کند و یک ثابت جمع می‌زند. دومی نتیجهٔ ماشین‌حساب را می‌گیرد و تصمیم می‌گیرد چه مقداری عبور کند. اگر مستقیم سراغ خروجی بروی ممکن است علامت یا آستانه را اشتباه حساب کنی. n و a را در دو خط جدا بنویس."
      ]
    ],
    "title": [
      "A sensor that reacts less as the input rises",
      "حسگری که با افزایش ورودی کمتر پاسخ می‌دهد"
    ],
    "steps": [
      {
        "text": [
          "Choose input 3, weight −2 and bias 4. The multiplication gives −6, then adding 4 gives a net input of −2.",
          "ورودی ۳، وزن منفی ۲ و بایاس ۴ بگیر. ضرب منفی ۶ و پس از افزودن ۴ ورودی خالص منفی ۲ می‌شود."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>n</mi><mo>=</mo><mi>w</mi><mi>p</mi><mo>+</mo><mi>b</mi><mo>=</mo><mo stretchy=\"false\">(</mo><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mn>3</mn><mo stretchy=\"false\">)</mo><mo>+</mo><mn>4</mn><mo>=</mo><mo>−</mo><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">n=wp+b=(-2)(3)+4=-2</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Now pick the transfer function. A linear unit copies −2; ReLU clamps it to zero. The first half of the calculation is the same in both cases.",
          "حالا تابع انتقال را مشخص کن. تابع خطی منفی ۲ را کپی می‌کند ولی ReLU آن را صفر می‌کند. نیمهٔ اول محاسبه در هر دو یکی است."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>a</mi><mrow><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">r</mi></mrow></msub><mo>=</mo><mo>−</mo><mn>2</mn><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi>a</mi><mrow><mi mathvariant=\"normal\">R</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">L</mi><mi mathvariant=\"normal\">U</mi></mrow></msub><mo>=</mo><mi>max</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mn>0</mn><mo separator=\"true\">,</mo><mo>−</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">a_{\\rm linear}=-2,\\qquad a_{\\mathrm{ReLU}}=\\max(0,-2)=0</annotation></semantics></math>"
        ]
      }
    ]
  },
  "30": {
    "intro": [
      [
        "Think of an image classifier and a thermometer with a memory. The image goes forward through one calculation after another, and a fresh image can be processed independently. The thermometer might smooth readings by sending its previous result back into the next calculation. Draw the feedback arrow through a delay; it carries the previous step, so it avoids needing today's answer to compute itself."
      ],
      [
        "طبقه‌بند تصویر را با دماسنج حافظه‌دار مقایسه کن. تصویر در چند محاسبهٔ پشت‌سرهم جلو می‌رود و تصویر بعدی می‌تواند مستقل پردازش شود. دماسنج برای هموار کردن دما شاید نتیجهٔ قبلی‌اش را وارد محاسبهٔ بعدی کند. پیکان برگشت را از یک تأخیر عبور بده. جواب گام قبل وارد می‌شود و جواب امروز به خودش وابسته نیست."
      ]
    ],
    "title": [
      "Follow a stored value through time",
      "مقدار ذخیره‌شده را در زمان دنبال کن"
    ],
    "steps": [
      {
        "text": [
          "Start at a(0)=1 and let each state equal half of the previous state plus 0.4. The first three results are 0.9, 0.85 and 0.825.",
          "از a(0)=1 شروع کن. هر وضعیت را نصف قبلی به‌علاوه ۰٫۴ بگیر. سه جواب اول ۰٫۹، ۰٫۸۵ و ۰٫۸۲۵ هستند."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>a</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msub><mo>=</mo><mn>0.5</mn><msub><mi>a</mi><mi>k</mi></msub><mo>+</mo><mn>0.4</mn><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi>a</mi><mo>∗</mo></msub><mo>=</mo><mfrac><mn>0.4</mn><mrow><mn>1</mn><mo>−</mo><mn>0.5</mn></mrow></mfrac><mo>=</mo><mn>0.8</mn></mrow><annotation encoding=\"application/x-tex\">a_{k+1}=0.5a_k+0.4,\\qquad a_*=\\frac{0.4}{1-0.5}=0.8</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Set the new state equal to the old one to locate the fixed point. Each step halves the distance to 0.8. Write a separate index for layer number and for time when you read a recurrent diagram.",
          "برای نقطهٔ ثابت، وضعیت تازه و قبلی را برابر بگذار. هر گام فاصله تا ۰٫۸ را نصف می‌کند. در شکل بازگشتی شمارهٔ لایه و گام زمانی را با دو اندیس جدا دنبال کن."
        ],
        "math": []
      }
    ]
  },
  "31": {
    "intro": [
      [
        "Before calculating, look at the two fruits. A sensor code has a prescribed order: shape, texture, weight. In the professor's idealized model a round fruit scores +1 in shape, an elongated fruit −1. A smooth surface scores +1, a rough surface −1. Both stored fruits are light. Texture is therefore enough to split these two prototypes."
      ],
      [
        "قبل از حساب به شکل دو میوه نگاه کن. ترتیب کد حسگر را ثابت نگه دار: شکل، بافت، وزن. در مدل ساده‌شدهٔ استاد، گرد بودن در مؤلفهٔ شکل مثبت یک و کشیده بودن منفی یک می‌گیرد. سطح صاف مثبت و سطح زبر منفی است. هر دو میوهٔ مرجع سبک‌اند. در این مثال، بافت برای جداسازی کافی است."
      ]
    ],
    "title": [
      "The lecturer’s elongated orange · Ch3, slide 17",
      "پرتقال کشیده در مثال استاد · فصل ۳، اسلاید ۱۷"
    ],
    "steps": [
      {
        "text": [
          "The two prototypes differ in just the middle position. Choose a weight row that reads only that position. Set bias to zero.",
          "دو الگو فقط در خانهٔ وسط فرق دارند. سطر وزن را طوری بگیر که فقط همان خانه را بخواند و بایاس را صفر بگذار."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi mathvariant=\"bold\">p</mi><mi>O</mi></msub><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo separator=\"true\">,</mo><mspace width=\"1em\"/><msub><mi mathvariant=\"bold\">p</mi><mi>A</mi></msub><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>W</mi><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center center center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathbf p_O=\\begin{bmatrix}1\\\\-1\\\\-1\\end{bmatrix},\\quad \\mathbf p_A=\\begin{bmatrix}1\\\\1\\\\-1\\end{bmatrix},\\quad W=\\begin{bmatrix}0&amp;1&amp;0\\end{bmatrix}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "The elongated orange flips its first feature. Multiplying by the weight row discards the changed shape, leaving −1 from the texture. A symmetric threshold returns −1, the orange label.",
          "در پرتقال کشیده، ویژگی اول عوض می‌شود. سطر وزن تغییر شکل را نادیده می‌گیرد، چون ضریب آن صفر است. فقط بافت منفی یک می‌ماند. تابع آستانه‌ای متقارن خروجی منفی یک، یعنی برچسب پرتقال، می‌دهد."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">hardlims</mi><mo>⁡</mo><mtext> ⁣</mtext><mrow><mo fence=\"true\">(</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center center center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo fence=\"true\">)</mo></mrow><mo>=</mo><mo>−</mo><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">\\operatorname{hardlims}\\!\\left(\\begin{bmatrix}0&amp;1&amp;0\\end{bmatrix}\\begin{bmatrix}-1\\\\-1\\\\-1\\end{bmatrix}\\right)=-1</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Ask what would happen to a smooth but elongated fruit. This model will call it apple. The example teaches the separating rule, and you still have to test whether that rule works on real fruit.",
          "حالا برای میوهٔ کشیده با سطح صاف پیش‌بینی کن. مدل به آن برچسب سیب می‌دهد. این کار قاعدهٔ جداسازی را نشان می‌دهد و برای کاربرد روی میوهٔ واقعی هنوز باید آزمایش کنی."
        ],
        "math": []
      }
    ]
  }
});

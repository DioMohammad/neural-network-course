'use strict';
// One entry per lesson, matching the IDs in lessons.js. Language order: English, Persian.
teaching.push(...[
  [
    {
      "title": [
        "Follow a signal through a neuron",
        "مسیر سیگنال در نورون"
      ],
      "body": [
        [
          "Start with one number p, such as a light measurement. Multiply it by a weight w and add bias b. The result n is the net input. The output a is what remains after the transfer function f maps n. A negative weight makes an increase in p decrease n. The bias shifts n by a fixed amount, so the input at which the neuron switches on can be learned."
        ],
        [
          "با یک عدد p شروع کن، مثلاً شدت نور. آن را در وزن w ضرب کن و بایاس b را اضافه کن. نتیجه n ورودی خالص است. خروجی a از اعمال تابع انتقال f به n به دست می‌آید. وزن منفی باعث می‌شود با افزایش p مقدار n کم شود. بایاس یک مقدار ثابت به n اضافه می‌کند و اجازه می‌دهد محل فعال شدن نورون یاد گرفته شود."
        ]
      ],
      "math": [
        "n = wp + b · a = f(n)"
      ]
    },
    {
      "title": [
        "Compare transfer functions on the same input",
        "توابع انتقال را روی یک ورودی مقایسه کن"
      ],
      "body": [
        [
          "Hard limit returns 0 for negative n and 1 from zero upward. Symmetric hard limit uses −1 and +1. Pure linear returns n. Saturating linear clamps n to [0,1] or [−1,1]. Log-sigmoid maps the real line smoothly to (0,1), and tanh maps it to (−1,1). ReLU keeps positive inputs and replaces negative ones with zero. At n = −2, hard limit and ReLU both return 0, linear returns −2, and sigmoid returns about 0.119. At n = 2, hard limit returns 1, ReLU and linear return 2, and sigmoid is about 0.881."
        ],
        [
          "تابع آستانه‌ای برای n منفی صفر می‌دهد و از صفر به بالا یک. نسخهٔ متقارن خروجی منفی یک و مثبت یک دارد. تابع خطی خود n را می‌دهد. خطی اشباع‌شونده مقدار را در بازهٔ صفر تا یک یا منفی یک تا یک محدود می‌کند. سیگموید خط حقیقی را نرم به بازهٔ باز صفر تا یک و تانژانت هذلولوی به بازهٔ باز منفی یک تا یک می‌برد. ReLU بخش مثبت را حفظ و منفی را صفر می‌کند. در n برابر منفی دو، آستانه‌ای و ReLU صفرند، خطی منفی دو و سیگموید حدود ۰٫۱۱۹ است. در n برابر دو، جواب‌ها به‌ترتیب ۱، ۲، ۲ و حدود ۰٫۸۸۱ هستند."
        ]
      ],
      "math": [
        "sigmoid(n) = 1/(1 + exp(−n)) · ReLU(n) = max(0,n)"
      ],
      "q": [
        "For w = 2 and b = −6, which p gives the switching point of the hard-limit neuron?",
        "اگر وزن ۲ و بایاس منفی ۶ باشد، نورون آستانه‌ای در کدام ورودی تغییر حالت می‌دهد؟"
      ],
      "a": [
        "At p = 3, since 2 × 3 − 6 = 0.",
        "در p برابر ۳، چون دو برابر سه منهای شش صفر است."
      ]
    },
    {
      "title": [
        "Decide what a neuron can express",
        "توان یک نورون را بسنج"
      ],
      "body": [
        [
          "An activation changes the meaning and range of the output. Use a linear output for a freely varying measurement, a sigmoid for a score between zero and one, or a hard limit for a binary threshold decision. A sigmoid value in that range can serve as a model probability when the model is trained and evaluated for that purpose. Keep the distinction between the net input and the final output when debugging."
        ],
        [
          "فعال‌سازی معنی و دامنهٔ خروجی را تغییر می‌دهد. برای اندازه‌گیری با دامنهٔ آزاد از خروجی خطی، برای امتیاز بین صفر و یک از سیگموید و برای تصمیم دودویی از آستانه استفاده کن. عدد سیگموید می‌تواند برآورد احتمال باشد وقتی مدل برای آن هدف آموزش و ارزیابی شود. هنگام بررسی خطا فرق ورودی خالص و خروجی نهایی را در نظر بگیر."
        ]
      ]
    }
  ],
  [
    {
      "title": [
        "Collect inputs in a vector",
        "ورودی‌ها را در بردار جمع کن"
      ],
      "body": [
        [
          "A vector is an ordered list. Set p = (3, 5) for temperature and vibration, then give their weights as w = (2, −1). The dot product multiplies corresponding entries and adds them, so n = 2×3 − 1×5 + 2 = 3 with bias 2. Change the order of the features and the same weights describe a different model. Keep a fixed input convention."
        ],
        [
          "بردار یک فهرست مرتب است. دما و ارتعاش را در بردار p برابر (۳، ۵) و وزن‌ها را ۲ و منفی ۱ قرار بده. ضرب داخلی مؤلفه‌های متناظر را ضرب و حاصل‌ها را جمع می‌کند. با بایاس ۲، ورودی خالص برابر ۶ منهای ۵ به‌علاوه ۲ یعنی ۳ می‌شود. اگر ترتیب ویژگی‌ها عوض شود، همین وزن‌ها مدل دیگری را توصیف می‌کنند. قرارداد ورودی را ثابت نگه دار."
        ]
      ]
    },
    {
      "title": [
        "Stack neurons into a layer",
        "چند نورون را به یک لایه تبدیل کن"
      ],
      "body": [
        [
          "Each row of W holds one destination neuron's weights. Each column belongs to one source feature. For two inputs and three outputs W has shape 3×2 and b has three entries. With W rows (1, 0), (0, 1) and (1, −1), input (4, 6), and zero bias, the net vector is (4, 6, −2). Apply ReLU per entry to get (4, 6, 0). The layer uses six weights and three biases."
        ],
        [
          "هر سطر W وزن‌های یک نورون مقصد است و هر ستون به یک ویژگی مبدأ مربوط می‌شود. برای دو ورودی و سه خروجی، شکل W سه در دو است و b سه مؤلفه دارد. اگر سطرها به‌ترتیب (۱، صفر)، (صفر، ۱) و (۱، منفی ۱) باشند، ورودی (۴، ۶) و بایاس صفر بردار خالص (۴، ۶، منفی ۲) می‌دهند. ReLU را مؤلفه‌به‌مؤلفه اعمال کن تا (۴، ۶، صفر) حاصل شود. لایه شش وزن و سه بایاس دارد."
        ]
      ],
      "math": [
        "n⁽ᵐ⁾ = W⁽ᵐ⁾a⁽ᵐ⁻¹⁾ + b⁽ᵐ⁾ · a⁽ᵐ⁾ = f⁽ᵐ⁾(n⁽ᵐ⁾) · a⁽⁰⁾ = p"
      ]
    },
    {
      "title": [
        "Follow layers and recurrence",
        "لایه‌های متوالی و بازگشت"
      ],
      "body": [
        [
          "In a feedforward network the output of one layer becomes the input of the next. If every activation is linear, multiplying the matrices and combining the biases collapses the stack to one affine map. A nonlinear hidden layer lets later layers combine curved or piecewise-linear features. A recurrent network also takes its previous state as input. For h[k] = 0.5h[k−1] + p[k], start at zero and send inputs 2, 0, 0. The state goes 2, 1, 0.5. The delay stores the previous sample. In continuous time, an integrator accumulates a rate into a state."
        ],
        [
          "در شبکهٔ پیش‌خور، خروجی هر لایه ورودی لایهٔ بعدی است. اگر همهٔ فعال‌سازی‌ها خطی باشند، می‌توان ماتریس‌ها و بایاس‌ها را ترکیب کرد و به یک نگاشت افاین رسید. لایهٔ پنهان غیرخطی به لایه‌های بعد اجازه می‌دهد ویژگی‌های خمیده یا تکه‌خطی را ترکیب کنند. شبکهٔ بازگشتی وضعیت قبلی را هم ورودی می‌گیرد. فرض کن وضعیت تازه نصف وضعیت قبل به‌علاوه ورودی باشد. از صفر شروع کن و ورودی‌های ۲، صفر و صفر بده. وضعیت‌ها ۲، ۱ و ۰٫۵ می‌شوند. تأخیر نمونهٔ قبلی را نگه می‌دارد. در زمان پیوسته، انتگرال‌گیر نرخ تغییر را به وضعیت تبدیل می‌کند."
        ]
      ],
      "q": [
        "How many parameters connect a layer with 4 inputs to 3 neurons with one bias each?",
        "برای اتصال ۴ ورودی به ۳ نورون با یک بایاس برای هر نورون چند پارامتر داریم؟"
      ],
      "a": [
        "4×3 + 3 = 15.",
        "دوازده وزن و سه بایاس، یعنی ۱۵."
      ]
    }
  ],
  [
    {
      "title": [
        "Turn fruit into features",
        "میوه را به بردار ویژگی تبدیل کن"
      ],
      "body": [
        [
          "In the lecturer's sorting example, measurements describe shape, texture and weight. Encode each as +1 or −1. A perceptron can use a weighted sum and a threshold. For a two-feature illustration take w = (−1, 1) and b = −1, so the boundary is −p₁ + p₂ − 1 = 0. For (−1,+1) the score is +1 and the unit fires. For (+1,−1) the score is −3. A strange fruit near the boundary can be assigned incorrectly because the classifier only sees the chosen features."
        ],
        [
          "در مثال مرتب‌سازی میوهٔ استاد، شکل، بافت و وزن را اندازه می‌گیریم و هر ویژگی را مثبت یا منفی یک می‌گذاریم. پرسپترون جمع وزن‌دار و آستانه دارد. برای مثال دوویژگی با وزن‌های منفی ۱ و مثبت ۱ و بایاس منفی ۱، مرز تصمیم جایی است که منفی ویژگی اول به‌علاوه ویژگی دوم منهای ۱ صفر شود. ورودی (منفی ۱، مثبت ۱) امتیاز ۱ و ورودی (مثبت ۱، منفی ۱) امتیاز منفی ۳ می‌گیرد. میوهٔ غیرعادی نزدیک مرز ممکن است به‌اشتباه برچسب بخورد، چون مدل فقط ویژگی‌های انتخاب‌شده را می‌بیند."
        ]
      ]
    },
    {
      "title": [
        "Score a prototype by agreements",
        "شباهت به الگوی مرجع"
      ],
      "body": [
        [
          "Hamming distance counts positions where two equal-length patterns differ. In bipolar coding a matching coordinate contributes +1 to the dot product and a mismatch contributes −1. For length L and d differences, the dot product is L−2d. A Hamming network stores one prototype per feedforward row and adds bias L, giving nonnegative scores. The recurrent competition then suppresses alternatives."
        ],
        [
          "فاصلهٔ همینگ تعداد جایگاه‌های متفاوت در دو الگوی هم‌طول است. در کدگذاری دوقطبی، مؤلفهٔ یکسان به ضرب داخلی ۱ و مؤلفهٔ متفاوت منفی ۱ اضافه می‌کند. برای طول L و d تفاوت، ضرب داخلی برابر L منهای دو برابر d است. شبکهٔ همینگ در هر سطر لایهٔ پیش‌خور یک الگوی مرجع می‌گذارد و بایاس L امتیازها را نامنفی می‌کند. لایهٔ بازگشتیِ رقابتی گزینه‌های دیگر را ضعیف می‌کند."
        ]
      ]
    },
    {
      "title": [
        "Work one round of the competition",
        "یک دور رقابت را حساب کن"
      ],
      "body": [
        [
          "Store (+1,+1,−1) and (−1,−1,+1). The observed pattern (+1,−1,−1) has dot products 1 and −1, so the feedforward outputs are 4 and 2. With inhibition ε = 0.25, update both units by taking their own score minus ε times the other score and clipping at zero. The first round gives 3.5 and 1. The next gives 3.25 and 0.125. The third gives 3.21875 and 0. The first prototype wins. With multiple units the suppression uses the sum of all the competing units. Decide what to report for ties."
        ],
        [
          "دو الگوی (۱، ۱، منفی ۱) و (منفی ۱، منفی ۱، ۱) را ذخیره کن. مشاهدهٔ (۱، منفی ۱، منفی ۱) ضرب داخلی ۱ و منفی ۱ می‌دهد، پس خروجی پیش‌خور ۴ و ۲ است. با ضریب مهار ۰٫۲۵، از امتیاز هر واحد یک‌چهارم امتیاز واحد دیگر را کم کن و مقدار را از صفر پایین‌تر نبر. دور اول ۳٫۵ و ۱ و دور دوم ۳٫۲۵ و ۰٫۱۲۵ و دور سوم ۳٫۲۱۸۷۵ و صفر می‌دهد. الگوی اول برنده است. با بیش از دو واحد، از مجموع امتیاز دیگران استفاده کن. برای حالت تساوی نیز قاعده داشته باش."
        ]
      ],
      "math": [
        "aᵢ[k+1] = max(0, aᵢ[k] − ε Σⱼ≠ᵢ aⱼ[k])"
      ],
      "q": [
        "Two prototypes have dot products 3 and 7 with the same input. Which is closer?",
        "ضرب داخلی دو الگو با ورودی یکسان ۳ و ۷ است. کدام نزدیک‌تر است؟"
      ],
      "a": [
        "The second. A larger bipolar dot product means fewer mismatches.",
        "دومی. ضرب داخلی دوقطبی بزرگ‌تر یعنی مؤلفه‌های متفاوت کمتر."
      ]
    }
  ],
  [
    {
      "title": [
        "Let the state feed back",
        "وضعیت شبکه را به خودش برگردان"
      ],
      "body": [
        [
          "A Hopfield-type network starts from an input pattern and updates the state using recurrent connections. One neuron sees a local field h formed by its neighbours. Set its new bipolar state to +1 for h positive and −1 for h negative. Keep its old state for a tie. The aim is to move a noisy pattern into the neighbourhood of a stored state. A fixed point is unchanged when any one neuron is updated."
        ],
        [
          "شبکهٔ نوع هاپفیلد از یک الگوی ورودی شروع می‌کند و وضعیت را با اتصال‌های بازگشتی تغییر می‌دهد. میدان محلی h هر نورون از وضعیت همسایه‌ها ساخته می‌شود. برای میدان مثبت وضعیت تازه مثبت یک و برای میدان منفی، منفی یک است. میدان صفر وضعیت را نگه می‌دارد. هدف آن است که الگوی نویزی به حوالی یک وضعیت ذخیره‌شده برسد. نقطهٔ ثابت با به‌روزرسانی هیچ نورونی تغییر نمی‌کند."
        ]
      ]
    },
    {
      "title": [
        "Restore one corrupted bit",
        "یک بیت خراب را بازیابی کن"
      ],
      "body": [
        [
          "Three units have +1 between each pair and zero self-weights. Start at (+1,+1,−1). Update unit 3 first. Its field is 1+1=2, so the new state is (+1,+1,+1). Every field is then +2 and the state stays fixed. Starting at the all-negative state also stays fixed. The same weights can therefore have multiple attractors. An initial state outside the desired basin can reach the wrong attractor."
        ],
        [
          "سه نورون داریم که وزن هر جفت ۱ و وزن اتصال به خود صفر است. از (۱، ۱، منفی ۱) شروع کن و ابتدا نورون سوم را به‌روز کن. میدان آن جمع دو مقدار ۱ یعنی ۲ است و وضعیت به (۱، ۱، ۱) می‌رسد. پس از آن میدان هر نورون مثبت دو است و وضعیت ثابت می‌ماند. وضعیت همه‌منفی هم ثابت است. بنابراین یک مجموعه وزن می‌تواند چند جذب‌کننده داشته باشد و ورودی دور از الگوی مطلوب ممکن است به حالت دیگری برسد."
        ]
      ]
    },
    {
      "title": [
        "Use energy to reason about stability",
        "پایداری را با انرژی بررسی کن"
      ],
      "body": [
        [
          "With symmetric weights and zero diagonal, the quadratic energy counts pair interactions once. Changing one state changes energy by minus the state difference times its local field. For the flip from −1 to +1 at field +2, energy falls by 4. This argument uses asynchronous updates, one neuron at a time. Simultaneous updates can behave differently. In the lecture's fruit comparison, the perceptron uses a boundary, Hamming compares explicit prototypes and Hopfield seeks an attractor."
        ],
        [
          "برای وزن‌های متقارن و قطر صفر، انرژی درجه‌دو اثر هر جفت را یک بار می‌شمارد. تغییر انرژی برابر منفیِ تغییر وضعیت ضربدر میدان همان نورون است. تغییر از منفی یک به مثبت یک در میدان ۲ انرژی را ۴ واحد پایین می‌آورد. استدلال برای به‌روزرسانی ناهم‌زمان، یعنی هر بار یک نورون، برقرار است. تغییر هم‌زمان می‌تواند رفتار متفاوتی داشته باشد. در مسئلهٔ میوه، پرسپترون از مرز، همینگ از الگوی مرجع و هاپفیلد از وضعیت جذب‌کننده استفاده می‌کند."
        ]
      ],
      "math": [
        "E = −½sᵀWs · ΔE = −(sᵢ′ − sᵢ)hᵢ"
      ],
      "q": [
        "A neuron has state +1 and local field −3. What is its next state and ΔE?",
        "وضعیت یک نورون مثبت ۱ و میدان آن منفی ۳ است. وضعیت بعدی و تغییر انرژی چقدر است؟"
      ],
      "a": [
        "State −1, and energy change −6.",
        "وضعیت منفی ۱ و تغییر انرژی منفی ۶ است."
      ]
    }
  ],
  [
    {
      "title": [
        "Move the boundary only after mistakes",
        "مرز را بعد از اشتباه اصلاح کن"
      ],
      "body": [
        [
          "A perceptron predicts 1 when the score is at least zero. If its output matches the target, the error is zero. For a missed positive the error is +1. Add a scaled copy of the input to the weights and add the step size to the bias. For a false positive, subtract them. The updated score on that same example changes by ηe(‖p‖²+1), in the desired direction. The learning rate η is positive."
        ],
        [
          "پرسپترون وقتی امتیاز نامنفی باشد خروجی ۱ می‌دهد. اگر خروجی با هدف برابر باشد، خطا صفر است. در مثبت ازدست‌رفته خطا ۱ است. یک نسخهٔ مقیاس‌خورده از ورودی به وزن‌ها و اندازهٔ گام به بایاس اضافه کن. برای مثبت کاذب، آن‌ها را کم کن. در همان نمونه تغییر امتیاز برابر نرخ یادگیری ضربدر خطا ضربدر مجموع مربع طول بردار و یک است؛ بنابراین علامت خطا جهت تغییر را مشخص می‌کند."
        ]
      ],
      "math": [
        "e = t − a · w′ = w + ηep · b′ = b + ηe"
      ]
    },
    {
      "title": [
        "Run a short training sequence",
        "یک توالی کوتاه آموزش"
      ],
      "body": [
        [
          "Train on p = +1 with target 1 and p = −1 with target 0. Start with w = b = 0 and η = 1. The first example is classified correctly at score 0. The second also initially scores 0, wrongly predicting 1. Its error −1 gives w′ = 1 and b′ = −1. Recheck both examples. Scores are 0 and −2, so the outputs are now 1 and 0. An epoch is one pass through the training examples."
        ],
        [
          "روی ورودی مثبت یک با هدف ۱ و منفی یک با هدف صفر آموزش بده. وزن و بایاس را صفر و نرخ را یک بگیر. نمونهٔ اول با امتیاز صفر درست طبقه‌بندی می‌شود. امتیاز نمونهٔ دوم هم ابتدا صفر است و اشتباه خروجی ۱ می‌گیرد. خطای منفی یک به وزن تازه ۱ و بایاس تازه منفی ۱ می‌رسد. هر دو را بررسی کن. امتیازها صفر و منفی ۲ و خروجی‌ها ۱ و صفر هستند. یک دور آموزش یعنی یک بار عبور از نمونه‌ها."
        ]
      ]
    },
    {
      "title": [
        "Extend to several classes and outputs",
        "گسترش به چند خروجی و کلاس"
      ],
      "body": [
        [
          "One row of W and one bias form each neuron's boundary. Compute the error vector using the target code, then update each row by its own error times the input. Four quadrants, for instance, can be encoded with two sign tests: whether x₁ is nonnegative and whether x₂ is nonnegative. Each combination gives a different two-bit code. With a one-hot target, define what to do if several neurons fire or none does."
        ],
        [
          "هر سطر W و بایاس متناظر یک مرز می‌سازد. خطا را با کد هدف به‌صورت برداری حساب کن و هر سطر را با خطای نورون خودش ضربدر ورودی تغییر بده. برای چهار ربع صفحه، دو آزمون علامت کافی است: آیا x₁ نامنفی است و آیا x₂ نامنفی است. از ترکیب دو پاسخ، چهار کد دوبیتی می‌گیری. با هدف تک‌فعال، مشخص کن اگر چند نورون فعال شدند یا هیچ‌کدام فعال نشد چه تصمیمی می‌گیری."
        ]
      ],
      "q": [
        "With p = (2, −1), t = 0, a = 1 and η = 0.5, what changes are added to w and b?",
        "با ورودی (۲، منفی ۱)، هدف صفر، خروجی ۱ و گام ۰٫۵، چه تغییری به وزن و بایاس اضافه می‌شود؟"
      ],
      "a": [
        "Δw = (−1, +0.5), Δb = −0.5.",
        "تغییر وزن‌ها منفی ۱ و مثبت ۰٫۵ و تغییر بایاس منفی ۰٫۵ است."
      ]
    }
  ],
  [
    {
      "title": [
        "Read a boundary from its geometry",
        "مرز تصمیم را هندسی بخوان"
      ],
      "body": [
        [
          "On wᵀp+b=0 every point has the same dot product with w. Subtract two points on this line. Their displacement has dot product zero with w, so w is perpendicular to the line. To design the boundary p₂ = 2 with positives above it, choose w = (0,1), then set b = −2 using a point on the boundary. Verify points from both classes."
        ],
        [
          "روی مرز، ضرب داخلی همهٔ نقاط با وزن عدد ثابتی است. دو نقطهٔ روی خط را از هم کم کن. جابه‌جایی حاصل با w ضرب داخلی صفر دارد، پس w بر خط عمود است. برای مرز افقی p₂ برابر ۲ و کلاس مثبت در بالای آن، وزن‌ها را صفر و یک بگذار و از یک نقطهٔ روی مرز به بایاس منفی دو برس. سپس یک نقطه از هر کلاس را بررسی کن."
        ]
      ]
    },
    {
      "title": [
        "See the XOR obstruction",
        "محدودیت XOR را ببین"
      ],
      "body": [
        [
          "AND fires only at (1,1), so weights (1,1) and bias −1.5 work. OR needs bias −0.5 with those same weights. XOR fires at (1,0) and (0,1). The midpoint of the two positive points is also the midpoint of the two negatives (0,0) and (1,1). A linear score at a midpoint equals the average of the endpoint scores. It cannot be both nonnegative and negative there. Two hidden ReLU units computing max(0,x₁−x₂) and max(0,x₂−x₁) give a sum equal to XOR for binary inputs."
        ],
        [
          "در AND فقط (۱، ۱) فعال است، پس دو وزن ۱ و بایاس منفی ۱٫۵ کافی‌اند. OR با همان وزن‌ها بایاس منفی ۰٫۵ می‌خواهد. در XOR نقاط (۱، صفر) و (صفر، ۱) مثبت‌اند. وسط این دو نقطه همان وسط دو نقطهٔ منفی (صفر، صفر) و (۱، ۱) است. امتیاز خطی وسط برابر میانگین امتیاز دو انتهاست و نمی‌تواند هم نامنفی و هم منفی باشد. دو واحد پنهان ReLU که قسمت مثبت تفاضل مؤلفه‌ها را در دو جهت می‌گیرند، با جمع خروجی خود XOR را برای ورودی دودویی می‌سازند."
        ]
      ]
    },
    {
      "title": [
        "Prove the mistake bound",
        "کران تعداد خطاها را به دست بیاور"
      ],
      "body": [
        [
          "Include the bias by appending 1 to each input z. Write labels as ±1, start at w = 0, and update w ← w + yz on a mistake. Assume a unit separator u with y(uᵀz) ≥ γ > 0 and all ‖z‖ ≤ R. After m mistakes, alignment uᵀw grows by at least mγ. The squared length grows by at most R² per mistake, since y(wᵀz) ≤ 0 when an update is needed. Cauchy–Schwarz gives mγ ≤ ‖w‖ ≤ R√m. Thus m ≤ (R/γ)². A smaller margin can allow more mistakes. XOR violates the separator assumption, so use a stopping limit when separability is unknown."
        ],
        [
          "برای درنظرگرفتن بایاس، ۱ را به ورودی z اضافه کن و برچسب‌ها را مثبت و منفی یک بگیر. از وزن صفر شروع کن و هنگام اشتباه yz را به w اضافه کن. فرض کن جداکنندهٔ واحد u داریم که ضرب داخلی علامت‌دار آن با هر نمونه دست‌کم γ مثبت است، و طول هر نمونه حداکثر R است. بعد از m اشتباه، هم‌جهتی وزن با u حداقل mγ می‌شود. در هر اشتباه، مربع طول وزن حداکثر R² زیاد می‌شود چون جملهٔ ضرب داخلی علامت‌دار وزن قبلی و نمونه نامثبت است. از نابرابری کوشی‌ـ‌شوارتس نتیجه می‌گیریم mγ از طول وزن و طول وزن از R√m بیشتر نیست. بنابراین تعداد اشتباه‌ها حداکثر مربع نسبت R به γ است. XOR فرض جداپذیری را نقض می‌کند. اگر جداپذیری داده معلوم نیست، برای آموزش سقف دور تعیین کن."
        ]
      ],
      "q": [
        "If the margin γ doubles and R stays fixed, what happens to the bound?",
        "اگر حاشیهٔ γ دو برابر شود و R ثابت بماند، کران چه تغییری می‌کند؟"
      ],
      "a": [
        "It becomes one quarter as large.",
        "به یک‌چهارم می‌رسد."
      ]
    }
  ]
]);

'use strict';
// One entry per lesson, matching the IDs in lessons.js. Language order: English, Persian.
teaching.push(...[
  [
    {
      "title": [
        "Trace a computation forwards and backwards",
        "مسیر محاسبه را رفت و برگشت طی کن"
      ],
      "body": [
        [
          "A forward pass produces a prediction using fixed weights. Backpropagation computes how sensitive the loss is to each weight. The optimizer then uses those derivatives to update the weights. Suppose h=wx, y=2h and L=(y−t)²/2. With x=4, w=1 and t=6, the forward values are h=4, y=8 and L=2. The backward pass starts with ∂L/∂y=2. The constant 2 doubles that derivative, then ∂h/∂w=4 multiplies it again. The weight derivative is 16. A step size of 0.01 gives w′=0.84, y′=6.72 and loss 0.2592."
        ],
        [
          "گذر رو به جلو با وزن‌های ثابت پیش‌بینی می‌سازد. پس‌انتشار حساسیت زیان به هر وزن را حساب می‌کند و بهینه‌ساز از مشتق‌ها برای به‌روزرسانی استفاده می‌کند. فرض کن h حاصل w ضربدر x، خروجی دو برابر h و زیان نصف مربع خطا باشد. با x برابر ۴، وزن ۱ و هدف ۶، در گذر جلو h=4، y=8 و L=2 است. گذر عقب از مشتق ۲ نسبت به y شروع می‌شود. مشتق از ضریب ۲ عبور می‌کند و دو برابر می‌شود. سپس با مشتق h نسبت به w یعنی ۴ ضرب می‌شود. مشتق وزن ۱۶ است. با گام ۰٫۰۱ وزن ۰٫۸۴، پیش‌بینی ۶٫۷۲ و زیان ۰٫۲۵۹۲ می‌شود."
        ]
      ]
    },
    {
      "title": [
        "Work through the lecturer's sigmoid network",
        "مثال شبکهٔ سیگموید استاد را حل کن"
      ],
      "body": [
        [
          "In the 1–2–1 example the lecturer samples the target 1+sin(πp/4) from −2 to 2. At p=1 the two hidden inputs are −0.75 and −0.54. Sigmoid turns them into approximately 0.321 and 0.368. The output neuron takes 0.09 times the first minus 0.17 times the second plus 0.48, yielding 0.446. Target ≈1.707, so the residual t−a is 1.261. The lecture uses full squared error, so the output sensitivity is about −2.522.",
          "Multiply that sensitivity by the outgoing weight and by a(1−a) for each hidden unit. The hidden sensitivities are about −0.0495 and +0.0997. For an incoming weight at a hidden unit, multiply its sensitivity by p=1. With rate 0.1, the first incoming hidden weight increases by roughly 0.00495. The first output weight increases by about 0.0810 because its derivative is −2.522×0.321. Compute both derivatives with the old weights before applying either update.",
          "To reproduce all numbers, initialize hidden weights to −0.27 and −0.41, hidden biases to −0.48 and −0.13, output weights to 0.09 and −0.17, and output bias to 0.48. After one update at p=1, the hidden weights are about (−0.2651, −0.4200), hidden biases (−0.4751, −0.1400), output weights (0.1709, −0.0772) and output bias 0.7322. The table of new values is for the next forward pass; the derivatives all used the starting values."
        ],
        [
          "در مثال شبکهٔ ۱–۲–۱، استاد تابع 1+sin(πp/4) را از منفی ۲ تا ۲ نمونه‌برداری می‌کند. در p=1 ورودی خالص دو نورون پنهان منفی ۰٫۷۵ و منفی ۰٫۵۴ است. سیگموید آن‌ها را حدود ۰٫۳۲۱ و ۰٫۳۶۸ می‌کند. لایهٔ خروجی اولی را در ۰٫۰۹ و دومی را در منفی ۰٫۱۷ ضرب می‌کند و بایاس ۰٫۴۸ می‌افزاید. حاصل حدود ۰٫۴۴۶ است. هدف حدود ۱٫۷۰۷ و باقیماندهٔ هدف منهای خروجی ۱٫۲۶۱ است. با قرارداد مربع کامل خطا، حساسیت خروجی حدود منفی ۲٫۵۲۲ می‌شود.",
          "حساسیت خروجی را برای هر نورون پنهان در وزن خروجی متناظر و مشتق سیگموید یعنی a(1−a) ضرب کن. حساسیت‌های پنهان حدود منفی ۰٫۰۴۹۵ و مثبت ۰٫۰۹۹۷ می‌شوند. مشتق وزن ورودی هر نورون پنهان حاصل حساسیت در p=1 است. با گام ۰٫۱، وزن ورودی نورون پنهان اول حدود ۰٫۰۰۴۹۵ زیاد می‌شود. وزن خروجی اول هم حدود ۰٫۰۸۱۰ زیاد می‌شود، چون مشتقش حاصل منفی ۲٫۵۲۲ ضربدر ۰٫۳۲۱ است. هر دو مشتق را با وزن‌های قبلی حساب کن و سپس همهٔ وزن‌ها را تغییر بده.",
          "برای بازسازی همهٔ عددها، وزن‌های پنهان را منفی ۰٫۲۷ و منفی ۰٫۴۱، بایاس‌های پنهان را منفی ۰٫۴۸ و منفی ۰٫۱۳، وزن‌های خروجی را ۰٫۰۹ و منفی ۰٫۱۷ و بایاس خروجی را ۰٫۴۸ بگذار. بعد از یک گام در p=1، وزن‌های پنهان حدود منفی ۰٫۲۶۵۱ و منفی ۰٫۴۲۰۰، بایاس‌های پنهان منفی ۰٫۴۷۵۱ و منفی ۰٫۱۴۰۰، وزن‌های خروجی ۰٫۱۷۰۹ و منفی ۰٫۰۷۷۲ و بایاس خروجی ۰٫۷۳۲۲ می‌شوند. از اعداد تازه در گذر بعدی استفاده کن. همهٔ مشتق‌های این گام با مقادیر اولیه حساب شدند."
        ]
      ],
      "code": [
        "from math import exp, sin, pi",
        "p, rate = 1.0, 0.1",
        "w, b = [-0.27, -0.41], [-0.48, -0.13]",
        "v, c = [0.09, -0.17], 0.48",
        "a = [1 / (1 + exp(-(wi*p + bi))) for wi, bi in zip(w, b)]",
        "y = sum(vi*ai for vi, ai in zip(v, a)) + c",
        "target = 1 + sin(pi*p/4)",
        "s_out = 2 * (y - target)",
        "s_hidden = [s_out*vi*ai*(1-ai) for vi, ai in zip(v, a)]",
        "print(\"prediction, target:\", y, target)",
        "print(\"hidden weights:\", [wi - rate*si*p for wi, si in zip(w, s_hidden)])",
        "print(\"hidden biases:\", [bi - rate*si for bi, si in zip(b, s_hidden)])",
        "print(\"output weights:\", [vi - rate*s_out*ai for vi, ai in zip(v, a)])",
        "print(\"output bias:\", c - rate*s_out)"
      ]
    },
    {
      "title": [
        "Write the layer equations",
        "معادله‌های لایه‌ها را بنویس"
      ],
      "body": [
        [
          "The Jacobian of one vector with respect to another collects derivatives in a matrix. For elementwise activations its local Jacobian is diagonal. Define the sensitivity vector sᵐ as ∂L/∂nᵐ. For full squared error the last layer starts with 2(aᴹ−t) multiplied elementwise by its activation slope. Earlier layers receive the transposed next weight matrix times the next sensitivity, then multiply by their own slope. This sums all paths to each unit. A weight gradient is the outer product of sensitivity and previous activation. A bias has derivative one at its own neuron."
        ],
        [
          "ژاکوبین یک بردار نسبت به بردار دیگر ماتریس مشتق‌هاست. برای فعال‌سازی مؤلفه‌ای، ژاکوبین محلی قطری است. حساسیت لایهٔ m را مشتق زیان نسبت به ورودی خالص آن لایه تعریف کن. برای مربع کامل خطا، در خروجی دو برابر اختلاف پیش‌بینی و هدف را مؤلفه‌به‌مؤلفه در شیب فعال‌سازی ضرب کن. در لایهٔ قبل، ترانهادهٔ وزن لایهٔ بعد را در حساسیت بعد ضرب کن و سپس در شیب فعال‌سازی همان لایه ضرب مؤلفه‌ای بزن. این کار اثر مسیرهای خروجی هر نورون را جمع می‌کند. گرادیان وزن ضرب خارجی حساسیت و فعال‌سازی قبلی و گرادیان بایاس همان حساسیت است."
        ]
      ],
      "math": [
        "sᵐ = f′(nᵐ) ⊙ ((Wᵐ⁺¹)ᵀsᵐ⁺¹) · ∇WᵐL = sᵐ(aᵐ⁻¹)ᵀ · ∇bᵐL = sᵐ"
      ],
      "q": [
        "One activation enters two downstream paths, contributing gradient +2 and −0.5. What reaches it?",
        "یک فعال‌سازی از دو مسیر پایین‌دست گرادیان ۲ و منفی ۰٫۵ می‌گیرد. چه مقداری به آن می‌رسد؟"
      ],
      "a": [
        "Add path contributions, giving 1.5.",
        "سهم مسیرها را جمع کن؛ نتیجه ۱٫۵ است."
      ]
    }
  ],
  [
    {
      "title": [
        "Learn from the local slope",
        "از شیب محلی تابع استفاده کن"
      ],
      "body": [
        [
          "ReLU's slope is 1 above zero and 0 below zero. At its kink a convention is needed; this course uses zero. If n=4 and incoming sensitivity to the activation is 3, the net sensitivity is 3. If n=−4, it is zero. Sigmoid's derivative a(1−a) is at most 0.25, and near saturation it is much smaller. Many small derivatives in a deep stack can cause vanishing gradients. A ReLU unit that is inactive on all training examples receives zero gradient through that activation."
        ],
        [
          "شیب ReLU بالای صفر ۱ و پایین صفر صفر است. در نقطهٔ شکست از قرارداد صفر استفاده می‌کنیم. اگر ورودی خالص ۴ و حساسیت رسیده به فعال‌سازی ۳ باشد، حساسیت ورودی خالص ۳ است. در ورودی منفی ۴، صفر است. مشتق سیگموید حداکثر ۰٫۲۵ است و نزدیک اشباع خیلی کوچک‌تر می‌شود. ضرب چند مشتق کوچک در شبکهٔ عمیق می‌تواند گرادیان را محو کند. واحد ReLU که روی همهٔ نمونه‌ها خاموش است، از آن فعال‌سازی گرادیان صفر دریافت می‌کند."
        ]
      ]
    },
    {
      "title": [
        "Choose when to update",
        "زمان به‌روزرسانی را انتخاب کن"
      ],
      "body": [
        [
          "Incremental training updates after each example. Batch training updates after processing the full training set. Mini-batches balance throughput and frequent updates. If two gradients at the same weights are 2 and −1, their mean is 0.5; two incremental updates also evaluate the second gradient at changed weights. Keep the sum-versus-mean convention explicit when comparing rates. In function approximation, a larger network can fit complicated functions and can also respond strongly between samples. Several starts help assess sensitivity to initialization and local minima."
        ],
        [
          "آموزش افزایشی پس از هر نمونه و آموزش دستهٔ کامل بعد از کل مجموعه به‌روزرسانی می‌کند. دستهٔ کوچک میان سرعت پردازش و تعداد به‌روزرسانی تعادل برقرار می‌کند. اگر دو گرادیان در وزن‌های یکسان ۲ و منفی ۱ باشند میانگین ۰٫۵ است؛ در دو گام افزایشی گرادیان دوم در وزن تغییرکرده حساب می‌شود. هنگام مقایسهٔ نرخ‌ها مشخص کن معیار جمع است یا میانگین. در تقریب تابع، شبکهٔ بزرگ‌تر می‌تواند رفتار پیچیده را برازش دهد و بین نمونه‌ها هم زیاد نوسان کند. چند شروع مختلف کمک می‌کند اثر مقداردهی اولیه و کمینه‌های محلی را بسنجی."
        ]
      ]
    },
    {
      "title": [
        "Speed up training and monitor failure",
        "آموزش را سریع‌تر کن و شکست را تشخیص بده"
      ],
      "body": [
        [
          "Initialize hidden units with varied small weights so they do not all learn the same features. Scaling inputs helps avoid saturating sigmoid units. In the lecture, steepest-descent backpropagation is followed by momentum, variable learning rates, conjugate-gradient backpropagation and Levenberg–Marquardt. Momentum keeps part of the previous update and adds the new downhill term. An adaptive rule can raise the rate after improvement and reduce it when a candidate step sharply increases the loss. Classical conjugate gradient uses gradient history and a line search. For least squares, LM uses the Jacobian J of residuals: solve (JᵀJ+μI)Δ=−Jᵀr for half squared error. Large μ damps the step, while small μ approaches Gauss–Newton. For large networks storing J and solving the system can be expensive."
        ],
        [
          "وزن‌های کوچک ولی متفاوت بگذار تا همهٔ نورون‌های پنهان ویژگی یکسان یاد نگیرند. مقیاس‌بندی ورودی به دور ماندن سیگموید از اشباع کمک می‌کند. در جزوه پس از پس‌انتشار با نزول تندترین، تکانه، نرخ متغیر، گرادیان مزدوج و لونبرگ–مارکوارت می‌آیند. تکانه بخشی از گام قبلی را نگه می‌دارد و جملهٔ سرازیری جدید را اضافه می‌کند. روش نرخ متغیر می‌تواند هنگام بهبود نرخ را زیاد و اگر گام پیشنهادی هزینه را زیاد کرد آن را کم کند. گرادیان مزدوج کلاسیک از تاریخچهٔ گرادیان و خط‌جست‌وجو استفاده می‌کند. برای کمترین مربعات، LM با ژاکوبین باقیمانده‌ها دستگاه زیر را برای نصف مربع خطا حل می‌کند. μ بزرگ گام را میرا می‌کند و μ کوچک به گاوس–نیوتن نزدیک می‌شود. ذخیرهٔ ژاکوبین و حل دستگاه برای شبکهٔ بزرگ پرهزینه است."
        ]
      ],
      "math": [
        "Δwₖ = ρΔwₖ₋₁ − ηgₖ · (JᵀJ + μI)Δ = −Jᵀr"
      ],
      "q": [
        "If the outgoing weight from a hidden unit is zero, can that specific path carry its gradient backwards?",
        "اگر وزن خروجی یک نورون پنهان صفر باشد، آن مسیر می‌تواند سهمی در گرادیان نورون داشته باشد؟"
      ],
      "a": [
        "Its contribution is zero. Other paths from the same unit can still contribute.",
        "سهم همان مسیر صفر است. مسیرهای دیگر از همان واحد می‌توانند سهم داشته باشند."
      ]
    }
  ],
  [
    {
      "title": [
        "Distinguish interpolation, extrapolation and memorization",
        "درون‌یابی، برون‌یابی و حفظ‌کردن را تشخیص بده"
      ],
      "body": [
        [
          "Generalization means useful predictions on unseen data drawn from the intended situation. Interpolation predicts between known examples, while extrapolation predicts outside their range. In the lecture, a small and a large network can both fit training samples of a curved function, yet the larger network can wiggle between them. Outside the sampled region even a smooth network may be unreliable. Ockham's principle favours a simpler explanation when evidence supports several comparably accurate models."
        ],
        [
          "تعمیم یعنی پیش‌بینی مفید برای دادهٔ ندیده‌ای که از شرایط کاربرد می‌آید. درون‌یابی بین نمونه‌های شناخته‌شده و برون‌یابی بیرون محدودهٔ آن‌هاست. در مثال استاد، شبکهٔ کوچک و بزرگ ممکن است هر دو نقاط آموزشی یک تابع خمیده را برازش کنند ولی مدل بزرگ‌تر بین نقاط نوسان کند. بیرون ناحیهٔ نمونه‌برداری حتی شبکهٔ هموار هم ممکن است نامطمئن باشد. اصل اُکام وقتی چند مدل دقت مشابه دارند ترجیح می‌دهد توضیح ساده‌تر را در نظر بگیریم."
        ]
      ]
    },
    {
      "title": [
        "Follow two learning curves",
        "دو منحنی یادگیری را دنبال کن"
      ],
      "body": [
        [
          "Suppose validation losses over six epochs are 0.62, 0.43, 0.36, 0.39, 0.42, 0.44 while training loss drops throughout. Epoch 3 is the best observed checkpoint. With patience 2 and strict improvement, epochs 4 and 5 exhaust patience, so stop at 5 and restore epoch 3. Use validation data for this decision and test data for the final estimate. A small or unrepresentative validation set makes the curve noisy or misleading. Cross-validation can help when data is scarce."
        ],
        [
          "فرض کن زیان اعتبارسنجی طی شش دور ۰٫۶۲، ۰٫۴۳، ۰٫۳۶، ۰٫۳۹، ۰٫۴۲ و ۰٫۴۴ باشد و زیان آموزش همیشه کم شود. بهترین نقطهٔ ذخیره‌شده دور ۳ است. با شکیبایی دو دور و شرط بهبود اکید، دورهای ۴ و ۵ صبر را تمام می‌کنند. در دور ۵ متوقف شو و وزن دور ۳ را برگردان. این تصمیم را با اعتبارسنجی بگیر و تخمین نهایی را با آزمون. مجموعهٔ اعتبارسنجی کوچک یا غیرنماینده منحنی را پرنوسان یا گمراه‌کننده می‌کند. با دادهٔ کم، اعتبارسنجی متقاطع می‌تواند کمک کند."
        ]
      ]
    },
    {
      "title": [
        "Diagnose and design an experiment",
        "مشکل را تشخیص بده و آزمایش طراحی کن"
      ],
      "body": [
        [
          "If both training and validation errors are large, the model may be too restricted, the optimization may be unfinished, or the measurements may be noisy. If training error is low and validation error high, test a smaller model or regularization and check that data split reflects deployment. For time series or clustered images, a random split can leak similar observations. Compare two candidate networks with the same data preparation, metrics and split, then report test errors and the domain those errors represent."
        ],
        [
          "اگر خطای آموزش و اعتبارسنجی هر دو زیاد باشند، ممکن است مدل محدود، آموزش ناقص یا اندازه‌گیری نویزی باشد. اگر خطای آموزش کم و اعتبارسنجی زیاد است، مدل کوچک‌تر یا تنظیم‌سازی را بسنج و بررسی کن که تقسیم داده به کاربرد واقعی شبیه باشد. در سری زمانی یا تصاویر گروهی، تقسیم تصادفی می‌تواند داده‌های بسیار مشابه را به دو بخش ببرد. دو شبکه را با آماده‌سازی یکسان، معیارهای مشترک و تقسیم یکسان مقایسه کن و پس از آن خطای آزمون و دامنهٔ اعتبارش را گزارش کن."
        ]
      ],
      "q": [
        "Validation is best at epoch 7 and worsens for four straight epochs. With patience 3, when do you stop and what do you restore?",
        "بهترین اعتبارسنجی در دور ۷ است و زیان چهار دور پیاپی بدتر می‌شود. با صبر ۳ چه زمانی متوقف می‌شوی و چه وزنی را برمی‌گردانی؟"
      ],
      "a": [
        "Stop after epoch 10 and restore epoch 7.",
        "پس از دور ۱۰ توقف کن و وزن‌های دور ۷ را برگردان."
      ]
    }
  ],
  [
    {
      "title": [
        "Penalize a parameter's magnitude",
        "بزرگی پارامتر را جریمه کن"
      ],
      "body": [
        [
          "Add λ‖w‖²/2 to the data loss. For one weight w=4 and λ=0.5, the penalty is 4 and its derivative is 2. For squared-error fitting, L2 moves solutions toward zero and can reduce sensitivity to noise. Too much regularization can erase real patterns. A scalar example takes E_D=(w−3)² and E_W=w². With equal penalties F=(w−3)²+w², so zero derivative gives w=1.5. Choose the coefficient on validation data or estimate it through a specified statistical model."
        ],
        [
          "λ برابر نصف مربع نرم وزن‌ها را به زیان داده اضافه کن. برای وزن ۴ و λ برابر ۰٫۵، جریمه ۴ و مشتقش ۲ است. در برازش مربع خطا، L2 جواب را به صفر نزدیک می‌کند و حساسیت به نویز می‌تواند کمتر شود. تنظیم‌سازی زیاد حتی الگوی واقعی را کم‌رنگ می‌کند. در مثال تک‌وزن، خطای داده مربع اختلاف w و ۳ و جریمه مربع w است. با ضرایب مساوی، از مشتق صفر به w برابر ۱٫۵ می‌رسی. ضریب را با دادهٔ اعتبارسنجی انتخاب کن یا با یک مدل آماری مشخص تخمین بزن."
        ]
      ]
    },
    {
      "title": [
        "Apply Bayes' rule to weights",
        "قاعدهٔ بیز را به وزن‌ها اعمال کن"
      ],
      "body": [
        [
          "A prior describes plausible weights before observing training data. The likelihood measures how well proposed weights explain the observations under a noise model. Multiplying them and normalizing gives a posterior distribution. If observation errors are independent Gaussian and the prior is a zero-mean isotropic Gaussian, their negative log densities contribute βE_D and αE_W. Minimizing the sum gives the maximum-a-posteriori (MAP) weights. A multivariate Gaussian uses covariance Σ to describe which weight directions are uncertain and correlated."
        ],
        [
          "پیشین مشخص می‌کند پیش از دیدن داده چه وزن‌هایی محتمل‌اند. درست‌نمایی نشان می‌دهد وزن پیشنهادی با مدل نویز چقدر مشاهدات را توضیح می‌دهد. ضرب این دو و نرمال‌سازی، توزیع پسین را می‌سازد. با خطای مشاهدهٔ گاوسی مستقل و پیشین گاوسی همسانگرد با میانگین صفر، منفی لگاریتم آن‌ها به صورت βE_D و αE_W ظاهر می‌شود. کمینه کردن مجموع، وزن‌های بیشینهٔ پسین یا MAP را می‌دهد. در گاوسی چندمتغیره، کوواریانس Σ عدم‌قطعیت و هم‌بستگی در راستاهای مختلف وزن را نمایش می‌دهد."
        ]
      ],
      "math": [
        "p(w | D,α,β) ∝ p(D | w,β)p(w | α) · F = βE_D + αE_W"
      ]
    },
    {
      "title": [
        "Estimate regularization from evidence",
        "شدت تنظیم‌سازی را از شواهد تخمین بزن"
      ],
      "body": [
        [
          "The second Bayesian level integrates the likelihood times the prior over weights to score α and β. The lecture approximates the posterior near the MAP point by a Gaussian using the curvature H of F, with covariance H⁻¹. With sum-of-squares definitions for E_D and E_W, the resulting updates use γ=n−2α tr(H⁻¹), α=γ/(2E_W), β=(N−γ)/(2E_D). Here n counts parameters and N counts scalar residuals. In a parameter direction strongly supported by data, curvature is large and its subtraction from γ is small. A weakly supported direction contributes little to the effective parameter count. In practice alternate a weight optimization step, a Gauss–Newton curvature estimate and hyperparameter updates. This approximation requires a well-conditioned local fit."
        ],
        [
          "سطح دوم بیز وزن‌ها را در حاصل‌ضرب درست‌نمایی و پیشین انتگرال می‌گیرد تا برای α و β شواهد به دست بیاورد. جزوه پسین اطراف نقطهٔ MAP را با گاوسی و انحنای H تابع F تقریب می‌زند. کوواریانس این تقریب وارون H است. با تعریف خطای داده و وزن به صورت مجموع مربع‌ها، به‌روزرسانی‌ها از γ=n−2α tr(H⁻¹)، α=γ/(2E_W) و β=(N−γ)/(2E_D) استفاده می‌کنند. n تعداد پارامتر و N تعداد باقیماندهٔ عددی است. جهت دارای شواهد قوی انحنای بزرگ دارد، بنابراین سهم کسرش از γ کوچک است. جهت کم‌پشتوانه سهم کمی در تعداد مؤثر پارامترها دارد. در عمل بین بهینه‌سازی وزن، تخمین انحنای گاوس–نیوتن و تنظیم ابرپارامترها رفت‌وبرگشت کن. این تقریب به برازش محلی خوش‌شرط نیاز دارد."
        ]
      ],
      "q": [
        "Holding β fixed, what does increasing α do to MAP weights in this model?",
        "با ثابت بودن β، افزایش α چه اثری روی وزن‌های MAP می‌گذارد؟"
      ],
      "a": [
        "It increases the cost of large weights and typically shrinks them.",
        "هزینهٔ وزن‌های بزرگ را زیاد می‌کند و معمولاً وزن‌ها را کوچک‌تر می‌کند."
      ]
    }
  ],
  [
    {
      "title": [
        "Start with a tensor and a device",
        "با تنسور و دستگاه شروع کن"
      ],
      "body": [
        [
          "The tensor notebook builds a two-row, three-column tensor. Shape tells you the dimension sizes, dtype says how elements are represented and device tells where the data lives. Float32 usually takes 4 bytes per number, so one million values take about 4 MB before overhead. The accelerators notebook transfers a matrix to a compute device. Use CUDA if available, otherwise CPU, and put inputs and model parameters on the same device. Small operations can run faster on CPU when transfer and setup dominate. Synchronize before timing asynchronous GPU operations."
        ],
        [
          "نوت‌بوک تنسور یک آرایهٔ دو سطر و سه ستون می‌سازد. shape اندازهٔ محورها، dtype نمایش عدد و device محل داده را می‌گوید. float32 معمولاً ۴ بایت برای هر عدد است، پس یک میلیون مقدار پیش از سربار حدود ۴ مگابایت می‌خواهد. نوت‌بوک شتاب‌دهنده ماتریس را به دستگاه محاسبه می‌برد. اگر CUDA موجود است می‌توانی از آن استفاده کنی وگرنه CPU. ورودی و پارامترهای مدل باید روی یک دستگاه باشند. برای عملیات کوچک ممکن است هزینهٔ انتقال باعث شود CPU سریع‌تر باشد. پیش از زمان‌گیری کار ناهم‌زمان GPU، دستگاه را همگام کن."
        ]
      ]
    },
    {
      "title": [
        "Follow autograd's graph",
        "گراف مشتق‌گیری خودکار را دنبال کن"
      ],
      "body": [
        [
          "Set requires_grad=True on a floating-point leaf tensor x=5. Build f=x². The forward operation saves what its derivative will need. Calling f.backward() computes x.grad=10. A gradient step of rate 0.1 gives x=4. Build a fresh forward pass to get the next derivative, 8. Gradients accumulate in .grad until cleared. Changing values in place can invalidate saved information, and parameter updates should be done outside gradient tracking. detach and no_grad are useful when evaluating a model or converting a tensor used for plotting."
        ],
        [
          "برای تنسور اعشاری برگ x=5، گزینهٔ requires_grad را فعال کن و f=x² بساز. عمل رو به جلو اطلاعات لازم برای مشتق را نگه می‌دارد. با f.backward() گرادیان x برابر ۱۰ می‌شود. گام با نرخ ۰٫۱ مقدار x را به ۴ می‌رساند. برای مشتق بعدی از مقدار تازه دوباره تابع را بساز تا جواب ۸ شود. مشتق‌ها در ‎.grad جمع می‌شوند تا پاکشان کنی. تغییر درجا ممکن است اطلاعات ذخیره‌شدهٔ گراف را نامعتبر کند و تغییر پارامتر باید بیرون از ردیابی مشتق انجام شود. detach و no_grad برای ارزیابی یا تبدیل تنسور به‌منظور رسم مفیدند."
        ]
      ]
    },
    {
      "title": [
        "Verify each step with code",
        "هر گام را با کد بررسی کن"
      ],
      "body": [
        [
          "Follow the loss and gradient for two updates. If you skip clearing x.grad, the second gradient printed includes the first and becomes 18. An optimizer usually clears model gradients before a new forward/backward pass, except when accumulating deliberately over several micro-batches."
        ],
        [
          "زیان و گرادیان را طی دو گام دنبال کن. اگر پاک کردن x.grad را حذف کنی، خروجی دوم مشتق اول را هم شامل می‌شود و ۱۸ چاپ می‌شود. در آموزش معمول پیش از گذر جدید گرادیان‌های مدل را پاک می‌کنند، مگر اینکه عمداً بخواهند گرادیان چند زیردسته را جمع کنند."
        ]
      ],
      "code": [
        "import torch",
        "x = torch.tensor(5.0, requires_grad=True)",
        "for _ in range(2):",
        "    loss = x.square()",
        "    loss.backward()",
        "    print(loss.item(), x.grad.item())",
        "    with torch.no_grad():",
        "        x -= 0.1 * x.grad",
        "    x.grad = None"
      ],
      "q": [
        "If you run two separately built passes for x² at x=2 without clearing the gradient, what appears in .grad?",
        "اگر برای x² در x=2 دو گذر مستقل بسازی و گرادیان را پاک نکنی، ‎.grad چه مقداری دارد؟"
      ],
      "a": [
        "4+4=8.",
        "چهار به‌علاوه چهار، یعنی ۸."
      ]
    }
  ],
  [
    {
      "title": [
        "Connect the low-level and high-level models",
        "پیاده‌سازی سطح پایین و بالا را به هم وصل کن"
      ],
      "body": [
        [
          "The California Housing notebooks use eight input features and one target. The low-level model stores weights and bias directly, predicts with X@w+b, computes MSE and applies a gradient step. The high-level model uses nn.Linear(8,1) and torch.optim.SGD. The weights live in model.parameters(). A target shaped (B,) can broadcast with a prediction shaped (B,1) to an unintended (B,B) error grid. Reshape the target to (B,1) and confirm both shapes before training."
        ],
        [
          "نوت‌بوک‌های قیمت مسکن کالیفرنیا هشت ویژگی و یک هدف دارند. در مدل سطح پایین وزن و بایاس را مستقیم می‌سازی، با X@w+b پیش‌بینی می‌کنی، MSE را حساب می‌کنی و گام گرادیان می‌زنی. در سطح بالا nn.Linear(8,1) و torch.optim.SGD این نقش را دارند و وزن‌ها از model.parameters() به دست می‌آیند. هدف با شکل (B,) ممکن است در تفریق از خروجی (B,1) به جدول خطای (B,B) پخش شود. هدف را (B,1) کن و هر دو شکل را پیش از آموزش بررسی کن."
        ]
      ]
    },
    {
      "title": [
        "Walk a complete training step",
        "یک گام کامل آموزش را اجرا کن"
      ],
      "body": [
        [
          "With just one sample x=2, target 5, w=1 and b=0, prediction is 2 and squared loss is 9. Backpropagation gives ∂L/∂w=−12 and ∂L/∂b=−6. At rate 0.1, the new values are 2.2 and 0.6, producing 5 on this sample. In code, clear gradients, run the forward pass, compute loss, call backward, then step. If using a DataLoader, shuffling training batches can reduce ordering effects. Evaluation should run with model.eval() and no gradient tracking, especially when dropout or batch normalization is present."
        ],
        [
          "برای یک نمونه با ورودی ۲، هدف ۵ و وزن ۱ و بایاس صفر، پیش‌بینی ۲ و مربع خطا ۹ است. پس‌انتشار مشتق وزن منفی ۱۲ و مشتق بایاس منفی ۶ را می‌دهد. با نرخ ۰٫۱، وزن ۲٫۲ و بایاس ۰٫۶ می‌شود و این نمونه را ۵ پیش‌بینی می‌کند. در کد گرادیان قبلی را پاک کن، گذر جلو، زیان و backward را اجرا کن و سپس گام بزن. در DataLoader به‌هم‌زدن ترتیبِ دادهٔ آموزش اثر ترتیب را کم می‌کند. ارزیابی را با model.eval() و بدون ردیابی مشتق انجام بده، به‌خصوص اگر Dropout یا BatchNorm داری."
        ]
      ],
      "code": [
        "import torch",
        "from torch import nn",
        "x = torch.tensor([[2.0], [3.0], [4.0]])",
        "target = torch.tensor([[5.0], [7.0], [9.0]])",
        "model = nn.Linear(1, 1)",
        "optimizer = torch.optim.SGD(model.parameters(), lr=0.03)",
        "for _ in range(100):",
        "    optimizer.zero_grad()",
        "    loss = nn.functional.mse_loss(model(x), target)",
        "    loss.backward()",
        "    optimizer.step()",
        "model.eval()",
        "with torch.no_grad():",
        "    print(model(torch.tensor([[5.0]])))"
      ]
    },
    {
      "title": [
        "Extend linear regression to an MLP",
        "رگرسیون خطی را به شبکهٔ چندلایه گسترش بده"
      ],
      "body": [
        [
          "The MLP notebook replaces a single linear layer with an nn.Sequential stack. For example, Linear(8,16), ReLU, Linear(16,1) yields one numerical prediction for each row and has 8×16+16+16+1=161 parameters. Fit scalers on training data only, compare the regression and MLP on the same held-out split, then inspect residuals in the original target units. A useful exercise is to compare predictions on houses with different feature ranges, not just the average score."
        ],
        [
          "در نوت‌بوک MLP، یک لایهٔ خطی با زنجیرهٔ nn.Sequential جایگزین می‌شود. مثلاً Linear(8,16)، سپس ReLU و Linear(16,1) برای هر سطر یک پیش‌بینی می‌دهد و ۱۶۱ پارامتر دارد. مقیاس‌گذاری را فقط با دادهٔ آموزش برازش کن، مدل خطی و MLP را روی همان دادهٔ کنارگذاشته‌شده مقایسه کن و باقیمانده‌ها را در واحد اصلی هدف ببین. یک تمرین مفید مقایسهٔ پیش‌بینی برای خانه‌هایی با دامنه‌های ویژگی متفاوت در کنار مقایسهٔ میانگین خطاست."
        ]
      ],
      "q": [
        "43 samples use batches of size 10 with drop_last=False. How many optimizer steps are there in four epochs?",
        "برای ۴۳ نمونه، اندازهٔ دسته ۱۰ و حذف نکردن دستهٔ ناقص، در چهار دور چند گام بهینه‌سازی داریم؟"
      ],
      "a": [
        "Five per epoch and twenty in total.",
        "هر دور پنج گام و در مجموع بیست گام."
      ]
    },
    {
      "title": [
        "Recreate the California Housing notebook workflow",
        "مسیر نوت‌بوک مسکن کالیفرنیا را بازسازی کن"
      ],
      "body": [
        [
          "The three regression notebooks split housing rows into 70% training, 15% validation and 15% test. The low-level version updates explicit weight and bias tensors. The high-level linear model delegates update bookkeeping to an optimizer. The MLP notebook adds hidden widths 50 and 40 before the scalar output. With eight inputs and biases for every output unit this MLP has 2,531 parameters. These are three versions of the same experiment: use the same split and record validation and test losses in the same units."
        ],
        [
          "سه نوت‌بوک رگرسیون دادهٔ مسکن را به ۷۰ درصد آموزش، ۱۵ درصد اعتبارسنجی و ۱۵ درصد آزمون تقسیم می‌کنند. نسخهٔ سطح پایین تنسورهای وزن و بایاس را مستقیم به‌روز می‌کند. نسخهٔ خطی سطح بالا مدیریت گام را به بهینه‌ساز می‌سپارد. نوت‌بوک MLP پیش از خروجی عددی دو لایهٔ پنهان با عرض ۵۰ و ۴۰ دارد. با هشت ورودی و یک بایاس برای هر نورون، این MLP دارای ۲۵۳۱ پارامتر است. هر سه نسخه را با تقسیم یکسان اجرا کن و خطاهای اعتبارسنجی و آزمون را در واحد یکسان ثبت کن."
        ]
      ],
      "math": [
        "8×50 + 50 + 50×40 + 40 + 40×1 + 1 = 2531"
      ]
    }
  ]
]);

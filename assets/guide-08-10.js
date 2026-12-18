'use strict';
Object.assign(lessonGuides, {
  "16": {
    "intro": [
      [
        "Imagine two thermometers that both correctly say a room is warm, but one says 21°C and the other 35°C. A classifier only checks which side of a threshold each reading lands on. ADALINE trains on the actual numeric output, so a response can have the correct sign and still give a large learning error."
      ],
      [
        "دو دماسنج را تصور کن که هر دو درست می‌گویند اتاق گرم است اما یکی ۲۱ و دیگری ۳۵ درجه می‌خواند. طبقه‌بند فقط نگاه می‌کند عدد کدام سمت آستانه است. آدالاین موقع آموزش خود خروجی عددی را می‌سنجد. پس ممکن است علامت درست و خطای آموزش همچنان زیاد باشد."
      ]
    ],
    "title": [
      "Correct class, wrong amplitude",
      "کلاس درست، دامنهٔ خروجی نادرست"
    ],
    "steps": [
      {
        "text": [
          "The target is +1 and net input is 0.2. A symmetric threshold gives +1 and a zero class error. ADALINE copies 0.2. Its error is 0.8 and the square is 0.64.",
          "هدف مثبت ۱ و ورودی خالص ۰٫۲ است. آستانهٔ متقارن خروجی مثبت ۱ و خطای کلاس صفر می‌دهد. آدالاین ۰٫۲ را کپی می‌کند، خطایش ۰٫۸ و مربعش ۰٫۶۴ است."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>a</mi><mo>=</mo><mi>n</mi><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>e</mi><mo>=</mo><mi>t</mi><mo>−</mo><mi>a</mi><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi mathvariant=\"normal\">MSE</mi><mo>⁡</mo><mo>=</mo><mfrac><mn>1</mn><mi>N</mi></mfrac><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>N</mi></munderover><msubsup><mi>e</mi><mi>k</mi><mn>2</mn></msubsup></mrow><annotation encoding=\"application/x-tex\">a=n,\\qquad e=t-a,\\qquad \\operatorname{MSE}=\\frac1N\\sum_{k=1}^N e_k^2</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "For four residuals (−0.5,0.5,−1,1), first square each, then divide their sum 2.5 by four. The MSE is 0.625. The RMSE is about 0.791 in the units of the original target.",
          "چهار باقیماندهٔ منفی ۰٫۵، ۰٫۵، منفی ۱ و ۱ را جداگانه مربع کن. جمع ۲٫۵ را بر چهار تقسیم کن تا MSE برابر ۰٫۶۲۵ شود. جذر آن حدود ۰٫۷۹۱ و هم‌واحد با هدف اصلی است."
        ],
        "math": []
      }
    ]
  },
  "17": {
    "intro": [
      [
        "Imagine a stream of measurements arriving one at a time. Waiting to compute the full correlation matrix after every reading would slow adaptation. LMS takes a local step from the current input and residual. Once a new reading arrives, repeat with the updated weights. The response is still a linear number while you train."
      ],
      [
        "فرض کن اندازه‌گیری‌ها یکی‌یکی می‌آیند. بازسازی ماتریس هم‌بستگی کامل بعد از هر خوانش، سازگاری را کند می‌کند. LMS از ورودی جاری و باقیمانده یک گام محلی می‌سازد. با رسیدن خوانش بعدی، با وزن تازه تکرار کن. هنگام آموزش، خروجی هنوز عدد خطی است."
      ]
    ],
    "title": [
      "One LMS step and its two conventions",
      "یک گام LMS و علت وجود دو قرارداد"
    ],
    "steps": [
      {
        "text": [
          "Use p=(2,1), W=(1,−1), bias zero and t=3. The unthresholded output is 1 and the residual is 2. With the full squared error and α=0.1, the common multiplier is 2αe=0.4.",
          "ورودی (۲، ۱)، وزن‌های (۱، منفی ۱)، بایاس صفر و هدف ۳ را بگیر. خروجی خطی ۱ و باقیمانده ۲ است. با مربع کامل خطا و نرخ ۰٫۱، ضریب مشترک دو برابر نرخ ضربدر خطا یعنی ۰٫۴ است."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi>W</mi><mo>+</mo></msup><mo>=</mo><mi>W</mi><mo>+</mo><mn>2</mn><mi>α</mi><mi>e</mi><mtext> </mtext><msup><mi>p</mi><mi mathvariant=\"sans-serif\">T</mi></msup><mo>=</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo separator=\"true\">,</mo><mo>−</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>+</mo><mn>0.4</mn><mo stretchy=\"false\">(</mo><mn>2</mn><mo separator=\"true\">,</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mo stretchy=\"false\">(</mo><mn>1.8</mn><mo separator=\"true\">,</mo><mo>−</mo><mn>0.6</mn><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">W^+=W+2\\alpha e\\,p^\\mathsf T=(1,-1)+0.4(2,1)=(1.8,-0.6)</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Because the augmented last input is 1, the bias increases by 0.4. The half-square convention puts no 2 in the formula; using η=2α makes the update identical. Compare conventions before copying a learning rate.",
          "چون آخرین ورودی توسعه‌یافته ۱ است، بایاس ۰٫۴ زیاد می‌شود. در قرارداد نصف مربع ضریب ۲ دیده نمی‌شود. اگر η را دو برابر α بگیری گام یکسان است. پیش از کپی نرخ یادگیری بدان جزوه یا کد از کدام قرارداد استفاده می‌کند."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi>b</mi><mo>+</mo></msup><mo>=</mo><mn>0.4</mn><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msup><mi>w</mi><mo>+</mo></msup><mo>=</mo><mi>w</mi><mo>+</mo><mi>η</mi><mi>e</mi><mtext> </mtext><mi>p</mi><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>η</mi><mo>=</mo><mn>2</mn><mi>α</mi></mrow><annotation encoding=\"application/x-tex\">b^+=0.4,\\qquad w^+=w+\\eta e\\,p,\\quad \\eta=2\\alpha</annotation></semantics></math>"
        ]
      }
    ]
  },
  "18": {
    "intro": [
      [
        "Forward propagation follows the recipe in execution order. Backpropagation asks how a tiny change upstream affects the final loss. On the way back, every operator multiplies by its own local slope. If a number affects the result through two different paths, add both contributions when those paths meet."
      ],
      [
        "گذر جلو دستور محاسبه را به ترتیب اجرا می‌کند. پس‌انتشار می‌پرسد یک تغییر کوچک در ابتدای مسیر چقدر زیان آخر را تغییر می‌دهد. در برگشت، هر گره گرادیان رسیده را در شیب محلی خودش ضرب می‌کند. اگر یک عدد از دو مسیر اثر دارد، هنگام رسیدن به آن، سهم هر دو را جمع کن."
      ]
    ],
    "title": [
      "Follow a scalar signal and its derivative",
      "مسیر یک عدد و مشتقش را دنبال کن"
    ],
    "steps": [
      {
        "text": [
          "At x=4 and w=1, compute h=wx=4 and y=2h=8. With target 6 and half squared error the loss is 2. The output derivative is +2.",
          "با x برابر ۴ و وزن ۱، h برابر ۴ و خروجی دو برابر آن یعنی ۸ است. هدف ۶ و نصف مربع خطا ۲ است. مشتق نسبت به خروجی مثبت ۲ است."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><mi>L</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>w</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><mi>L</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>y</mi></mrow></mfrac><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><mi>y</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>h</mi></mrow></mfrac><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><mi>h</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>w</mi></mrow></mfrac><mo>=</mo><mn>2</mn><mo>⋅</mo><mn>2</mn><mo>⋅</mo><mn>4</mn><mo>=</mo><mn>16</mn></mrow><annotation encoding=\"application/x-tex\">\\frac{\\partial L}{\\partial w}=\\frac{\\partial L}{\\partial y}\\frac{\\partial y}{\\partial h}\\frac{\\partial h}{\\partial w}=2\\cdot2\\cdot4=16</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "A rate of 0.01 subtracts 0.16 from w. Rerun the forward pass with w=0.84 and get y=6.72. The error shrank, which is an immediate check of the update sign.",
          "با گام ۰٫۰۱، مقدار ۰٫۱۶ از وزن کم کن. گذر جلو با وزن ۰٫۸۴ خروجی ۶٫۷۲ می‌دهد. کوچک شدن خطا جهت گام را کنترل می‌کند."
        ],
        "math": []
      }
    ]
  },
  "19": {
    "intro": [
      [
        "Think of a gate during the backward pass. For ReLU above zero the gate is open and gradient passes unchanged. Below zero, a small input change still produces zero output, so this path contributes no gradient. For sigmoid far from zero the gate is only partly open. Repeating small slopes across layers can make early gradients tiny."
      ],
      [
        "در گذر عقب به دریچه فکر کن. در ReLU بالای صفر دریچه باز است و گرادیان بدون تغییر عبور می‌کند. زیر صفر، تغییر کوچک هنوز خروجی صفر می‌دهد و سهم گرادیان این مسیر صفر است. در سیگموید دور از صفر دریچه نیمه‌باز است. ضرب چندین شیب کوچک می‌تواند گرادیان لایه‌های اول را محو کند."
      ]
    ],
    "title": [
      "Trace a positive and a negative preactivation",
      "ورودی خالص مثبت و منفی را مقایسه کن"
    ],
    "steps": [
      {
        "text": [
          "An upstream gradient of three arrives. At z=2 the slope is one, so the derivative at z is three. At z=−2 it is zero.",
          "گرادیان رسیده ۳ است. در z برابر ۲ شیب ۱ و مشتق نسبت به z برابر ۳ می‌شود. در z برابر منفی ۲ شیب و مشتق صفرند."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><mi>L</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>z</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mi mathvariant=\"normal\">∂</mi><mi>L</mi></mrow><mrow><mi mathvariant=\"normal\">∂</mi><mi>a</mi></mrow></mfrac><mtext> </mtext><msub><mn mathvariant=\"bold\">1</mn><mrow><mi>z</mi><mo>&gt;</mo><mn>0</mn></mrow></msub></mrow><annotation encoding=\"application/x-tex\">\\frac{\\partial L}{\\partial z}=\\frac{\\partial L}{\\partial a}\\,\\mathbf 1_{z&gt;0}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "With an input p=4, the weight gradient is 12 in the open case and 0 in the blocked case. For comparison, four sigmoid slopes of 0.1 multiply to 0.0001 before the weights are considered.",
          "اگر ورودی p برابر ۴ باشد، گرادیان وزن در حالت باز ۱۲ و در حالت بسته صفر است. برای مقایسه، چهار شیب سیگموید ۰٫۱ پیش از اثر وزن‌ها حاصل‌ضرب ۰٫۰۰۰۱ می‌دهند."
        ],
        "math": []
      }
    ]
  },
  "20": {
    "intro": [
      [
        "Read the training and validation curves together. The training curve tells you how well the model fits the examples it sees. The validation curve gives an early signal about fresh examples. Save weights when it improves. Patience is a limit on waiting for a later improvement, and does not change which checkpoint is best."
      ],
      [
        "منحنی آموزش و اعتبارسنجی را با هم بخوان. آموزش می‌گوید مدل دادهٔ دیده‌شده را چقدر برازش کرده. اعتبارسنجی دربارهٔ نمونهٔ تازه خبر می‌دهد. وقتی بهتر شد وزن‌ها را ذخیره کن. شکیبایی مدت انتظار برای بهبود بعدی است و بهترین نقطهٔ قبلی را تغییر نمی‌دهد."
      ]
    ],
    "title": [
      "Stop later, restore earlier",
      "دیرتر توقف کن، وزن زودتر را برگردان"
    ],
    "steps": [
      {
        "text": [
          "Validation losses are 0.62, 0.43, 0.36, 0.39 and 0.42. The third is best. With patience two, epochs four and five are two misses, so stop after epoch five.",
          "زیان‌های اعتبارسنجی ۰٫۶۲، ۰٫۴۳، ۰٫۳۶، ۰٫۳۹ و ۰٫۴۲ هستند. دور سوم بهترین است. با شکیبایی دو، دورهای چهار و پنج دو عدم بهبودند. بعد از دور پنج توقف کن."
        ],
        "math": []
      },
      {
        "text": [
          "Restore epoch three rather than the weights from the end of training. Once choices are fixed, evaluate those restored weights on a separate test set.",
          "وزن دور سوم را برگردان چون بهترین اعتبارسنجی را دارد. وقتی تصمیم‌ها نهایی شد، همان وزن بازگردانی‌شده را روی مجموعهٔ آزمون جدا بسنج."
        ],
        "math": []
      }
    ]
  },
  "21": {
    "intro": [
      [
        "A model can fit training noise by using large coefficients that cancel each other at the observed points. L2 adds a cost for large weights. The optimiser then balances a better fit with a smaller weight norm. Decide how much you trust this trade-off using validation data."
      ],
      [
        "مدل ممکن است با ضرایب خیلی بزرگ که روی نقاط دیده‌شده همدیگر را خنثی می‌کنند، نویز را حفظ کند. L2 برای وزن بزرگ هزینه می‌گذارد. بهینه‌ساز بین برازش بهتر و نرم کوچک‌تر تعادل می‌سازد. اندازهٔ این تعادل را روی اعتبارسنجی بسنج."
      ]
    ],
    "title": [
      "Watch a one-weight estimate shrink",
      "کوچک شدن یک وزن را حساب کن"
    ],
    "steps": [
      {
        "text": [
          "Let the data loss be half of (w−6)². Alone, its minimum is at six. Add w²/2 with equal strength. The derivative of the sum is w−6+w and vanishes at three.",
          "زیان داده را نصف مربع w منهای ۶ بگیر. کمینهٔ آن به تنهایی در ۶ است. با جریمهٔ w²/2 و شدت مساوی، مشتق مجموع w−6+w است و در ۳ صفر می‌شود."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>L</mi><mrow><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">l</mi></mrow></msub><mo>=</mo><msub><mi>L</mi><mrow><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi></mrow></msub><mo>+</mo><mfrac><mi>λ</mi><mn>2</mn></mfrac><mo stretchy=\"false\">∥</mo><mi>w</mi><msubsup><mo stretchy=\"false\">∥</mo><mn>2</mn><mn>2</mn></msubsup><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi mathvariant=\"normal\">∇</mi><mi>w</mi></msub><msub><mi>L</mi><mrow><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">l</mi></mrow></msub><mo>=</mo><msub><mi mathvariant=\"normal\">∇</mi><mi>w</mi></msub><msub><mi>L</mi><mrow><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi></mrow></msub><mo>+</mo><mi>λ</mi><mi>w</mi></mrow><annotation encoding=\"application/x-tex\">L_{\\rm total}=L_{\\rm data}+\\frac{\\lambda}{2}\\lVert w\\rVert_2^2,\\qquad \\nabla_w L_{\\rm total}=\\nabla_w L_{\\rm data}+\\lambda w</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Increase the coefficient to shrink the estimate further. Too much shrinkage also removes real signals. Compare held-out error against the baseline fit.",
          "با ضریب بیشتر برآورد باز هم کوچک‌تر می‌شود. اگر جریمه زیاد باشد حتی الگوی واقعی هم محو می‌شود. مقایسه را با خطای دادهٔ کنارگذاشته‌شده انجام بده."
        ],
        "math": []
      }
    ]
  },
  "41": {
    "intro": [
      [
        "A microphone or sensor can hear a useful signal mixed with a predictable disturbance. The reference gives a clue about the disturbance. A tapped delay line feeds the present and earlier reference samples to ADALINE so the filter can adjust both amplitude and phase. The filter output estimates noise. The subtraction output is the signal you want to keep."
      ],
      [
        "حسگر معمولاً سیگنال مفید را مخلوط با اغتشاش می‌بیند. مرجع سرنخی دربارهٔ اغتشاش می‌دهد. خط تأخیر نمونهٔ جاری و قبلی مرجع را به آدالاین می‌فرستد تا فیلتر هم دامنه و هم فاز را تنظیم کند. خروجی فیلتر تخمین نویز است. چیزی که نگه می‌داریم حاصل تفریق است."
      ]
    ],
    "title": [
      "The lecturer’s sinusoidal noise example · Ch8, slides 31–36",
      "مثال نویز سینوسی استاد · فصل ۸، اسلایدهای ۳۱ تا ۳۶"
    ],
    "steps": [
      {
        "text": [
          "A 60 Hz reference is sampled at 180 Hz, so three samples make a cycle. Put its current and previous values into z. Average z zᵀ and zt over a full period, using independence to drop the clean signal's correlation with the reference.",
          "مرجع ۶۰ هرتز با نرخ ۱۸۰ نمونه در ثانیه اندازه‌گیری شده، پس یک دوره سه نمونه است. مقدار جاری و قبلی را در z بگذار. حاصل‌ضرب‌های z zᵀ و zt را روی یک دوره میانگین بگیر. به دلیل استقلال، هم‌بستگی سیگنال مفید با مرجع در امیدریاضی صفر است."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>v</mi><mi>k</mi></msub><mo>=</mo><mn>1.2</mn><mi>sin</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mn>2</mn><mi>π</mi><mi>k</mi><mi mathvariant=\"normal\">/</mi><mn>3</mn><mo stretchy=\"false\">)</mo><mo separator=\"true\">,</mo><mspace width=\"1em\"/><msub><mi>m</mi><mi>k</mi></msub><mo>=</mo><mn>0.12</mn><mi>sin</mi><mo>⁡</mo><mo stretchy=\"false\">(</mo><mn>2</mn><mi>π</mi><mi>k</mi><mi mathvariant=\"normal\">/</mi><mn>3</mn><mo>+</mo><mi>π</mi><mi mathvariant=\"normal\">/</mi><mn>2</mn><mo stretchy=\"false\">)</mo><mo separator=\"true\">,</mo><mspace width=\"1em\"/><msub><mi>z</mi><mi>k</mi></msub><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><msub><mi>v</mi><mi>k</mi></msub></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><msub><mi>v</mi><mrow><mi>k</mi><mo>−</mo><mn>1</mn></mrow></msub></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow></mrow><annotation encoding=\"application/x-tex\">v_k=1.2\\sin(2\\pi k/3),\\quad m_k=0.12\\sin(2\\pi k/3+\\pi/2),\\quad z_k=\\begin{bmatrix}v_k\\\\v_{k-1}\\end{bmatrix}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "The resulting correlation matrix has diagonal 0.72 and off-diagonal −0.36. With the lecturer’s rounded cross-correlation value −0.0624, solving gives weights close to (−0.0578,−0.1156).",
          "قطر ماتریس هم‌بستگی ۰٫۷۲ و خارج قطر منفی ۰٫۳۶ است. با مقدار گرد‌شدهٔ استاد برای هم‌بستگی متقاطع، یعنی منفی ۰٫۰۶۲۴، حل دستگاه وزن‌هایی نزدیک منفی ۰٫۰۵۷۸ و منفی ۰٫۱۱۵۶ می‌دهد."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0.72</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>0.36</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>0.36</mn></mrow></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0.72</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><msub><mi>w</mi><mo>∗</mo></msub><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>0.0624</mn></mrow></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\begin{bmatrix}0.72&amp;-0.36\\\\-0.36&amp;0.72\\end{bmatrix}w_*=\\begin{bmatrix}0\\\\-0.0624\\end{bmatrix}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "If the noise estimate equals the interference, the residual e still contains the original signal. Its power for a uniform signal on [−0.2,0.2] is 0.2²/3≈0.0133. The graph shows why the goal is that the bottom trace follows the clean trace, not that it becomes a flat line.",
          "اگر نویز تخمینی با اغتشاش برابر شود، باقیماندهٔ e هنوز خود سیگنال اصلی را دارد. توان سیگنال یکنواخت بین منفی ۰٫۲ و مثبت ۰٫۲ برابر مربع ۰٫۲ تقسیم بر ۳، حدود ۰٫۰۱۳۳ است. در نمودار، خط پایین باید خط سیگنال تمیز را دنبال کند. صاف و صفر شدن آن هدف نیست."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>t</mi><mo>=</mo><mi>s</mi><mo>+</mo><mi>m</mi><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>e</mi><mo>=</mo><mi>t</mi><mo>−</mo><mover accent=\"true\"><mi>m</mi><mo>^</mo></mover><mo>=</mo><mi>s</mi><mo>+</mo><mo stretchy=\"false\">(</mo><mi>m</mi><mo>−</mo><mover accent=\"true\"><mi>m</mi><mo>^</mo></mover><mo stretchy=\"false\">)</mo><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi>F</mi><mi>min</mi><mo>⁡</mo></msub><mo>=</mo><mi>E</mi><mo stretchy=\"false\">[</mo><msup><mi>s</mi><mn>2</mn></msup><mo stretchy=\"false\">]</mo></mrow><annotation encoding=\"application/x-tex\">t=s+m,\\qquad e=t-\\hat m=s+(m-\\hat m),\\qquad F_{\\min}=E[s^2]</annotation></semantics></math>"
        ]
      }
    ]
  },
  "42": {
    "intro": [
      [
        "Draw a line down the middle of the page. Put the forward values on the left and backward sensitivities on the right. First fill the entire left side with the original weights. Then walk backwards with those same weights. Update only after computing all derivatives so you don't mix two different networks."
      ],
      [
        "صفحه را به دو بخش تقسیم کن. سمت اول مقدارهای گذر جلو و سمت دوم حساسیت‌های گذر عقب. اول همهٔ گذر جلو را با وزن‌های اولیه بنویس. بعد با همان وزن‌ها به عقب برگرد. فقط بعد از تمام شدن مشتق‌ها وزن را به‌روز کن تا دو شبکهٔ متفاوت را قاطی نکنی."
      ]
    ],
    "title": [
      "Put the exact 1–2–1 calculation in order · Ch9, slides 35–38",
      "محاسبهٔ شبکهٔ ۱–۲–۱ استاد به ترتیب · فصل ۹، اسلایدهای ۳۵ تا ۳۸"
    ],
    "steps": [
      {
        "text": [
          "At p=1 the hidden scores are −0.75 and −0.54. The sigmoids output about 0.321 and 0.368. The output layer uses weights 0.09 and −0.17 and adds 0.48.",
          "در ورودی ۱، امتیازهای پنهان منفی ۰٫۷۵ و منفی ۰٫۵۴ هستند. سیگموید آن‌ها حدود ۰٫۳۲۱ و ۰٫۳۶۸ می‌دهد. لایهٔ خروجی در وزن‌های ۰٫۰۹ و منفی ۰٫۱۷ ضرب و ۰٫۴۸ جمع می‌کند."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi>a</mi><mrow><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo></mrow></msup><mo>=</mo><mn>0.09</mn><mo stretchy=\"false\">(</mo><mn>0.321</mn><mo stretchy=\"false\">)</mo><mo>−</mo><mn>0.17</mn><mo stretchy=\"false\">(</mo><mn>0.368</mn><mo stretchy=\"false\">)</mo><mo>+</mo><mn>0.48</mn><mo>≈</mo><mn>0.446</mn></mrow><annotation encoding=\"application/x-tex\">a^{(2)}=0.09(0.321)-0.17(0.368)+0.48\\approx0.446</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "The target is about 1.707. With full squared error and a linear last activation, the output sensitivity is about −2.522. Multiply it by the second output weight and the second sigmoid slope to get the second hidden sensitivity.",
          "هدف حدود ۱٫۷۰۷ است. با مربع کامل خطا و خروجی خطی، حساسیت خروجی حدود منفی ۲٫۵۲۲ می‌شود. برای حساسیت نورون پنهان دوم، آن را در وزن خروجی دوم و شیب سیگموید همان نورون ضرب کن."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi>s</mi><mrow><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo></mrow></msup><mo>=</mo><mn>2</mn><mo stretchy=\"false\">(</mo><mn>0.446</mn><mo>−</mo><mn>1.707</mn><mo stretchy=\"false\">)</mo><mo>≈</mo><mo>−</mo><mn>2.522</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"/><msubsup><mi>s</mi><mn>2</mn><mrow><mo stretchy=\"false\">(</mo><mn>1</mn><mo stretchy=\"false\">)</mo></mrow></msubsup><mo>≈</mo><mo stretchy=\"false\">(</mo><mo>−</mo><mn>2.522</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mo>−</mo><mn>0.17</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mn>0.368</mn><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mn>0.368</mn><mo stretchy=\"false\">)</mo><mo>≈</mo><mn>0.0997</mn></mrow><annotation encoding=\"application/x-tex\">s^{(2)}=2(0.446-1.707)\\approx-2.522,\\quad s_2^{(1)}\\approx(-2.522)(-0.17)(0.368)(1-0.368)\\approx0.0997</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "At rate 0.1, subtract 0.00997 from the second hidden weight −0.41. It becomes about −0.4200. Compare with the simulation code in the original worked solution below.",
          "با گام ۰٫۱ باید ۰٫۰۰۹۹۷ از وزن پنهان دوم، یعنی منفی ۰٫۴۱، کم کنی. وزن تازه حدود منفی ۰٫۴۲۰۰ است. آن را با خروجی کد کامل پایین درس مقایسه کن."
        ],
        "math": []
      }
    ]
  },
  "43": {
    "intro": [
      [
        "If one hidden neuron feeds several later neurons, ask how much it contributed to each one. The backward pass adds those effects. A transposed matrix is a shorthand for that same accounting. Keep three boxes in mind: collect downstream effects, multiply by the local slope, then form a parameter derivative with the source activation."
      ],
      [
        "اگر یک نورون پنهان به چند نورون بعدی وصل است، بپرس روی تک‌تکشان چقدر اثر گذاشته. گذر عقب این اثرها را جمع می‌کند. ضرب ماتریس ترانهاده خلاصهٔ همین حساب است. سه جعبه را نگه دار: جمع اثرهای بعدی، ضرب در شیب محلی، و ساخت مشتق وزن با خروجی نورون مبدأ."
      ]
    ],
    "title": [
      "Compute one entry of matrix backpropagation by hand",
      "یک درایه از پس‌انتشار ماتریسی را دستی حساب کن"
    ],
    "steps": [
      {
        "text": [
          "The next sensitivities are 2 and −1. A hidden neuron feeds them with weights 3 and 4. The accumulated effect is 3×2+4×(−1)=2 before applying the hidden slope.",
          "حساسیت‌های بعد ۲ و منفی ۱ هستند. یک نورون پنهان با وزن ۳ و ۴ به آن‌ها وصل است. اثر جمع‌شده ۶ منهای ۴ یعنی ۲ است، پیش از آنکه شیب پنهان حساب شود."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi>s</mi><mrow><mo stretchy=\"false\">(</mo><mi>m</mi><mo stretchy=\"false\">)</mo></mrow></msup><mo>=</mo><msup><mi>f</mi><mo mathvariant=\"normal\" lspace=\"0em\" rspace=\"0em\">′</mo></msup><mo stretchy=\"false\">(</mo><msup><mi>n</mi><mrow><mo stretchy=\"false\">(</mo><mi>m</mi><mo stretchy=\"false\">)</mo></mrow></msup><mo stretchy=\"false\">)</mo><mo>⊙</mo><mo stretchy=\"false\">(</mo><msup><mi>W</mi><mrow><mo stretchy=\"false\">(</mo><mi>m</mi><mo>+</mo><mn>1</mn><mo stretchy=\"false\">)</mo></mrow></msup><msup><mo stretchy=\"false\">)</mo><mi mathvariant=\"sans-serif\">T</mi></msup><msup><mi>s</mi><mrow><mo stretchy=\"false\">(</mo><mi>m</mi><mo>+</mo><mn>1</mn><mo stretchy=\"false\">)</mo></mrow></msup></mrow><annotation encoding=\"application/x-tex\">s^{(m)}=f&#x27;(n^{(m)})\\odot (W^{(m+1)})^\\mathsf T s^{(m+1)}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "If the local slope is 0.5, this unit’s sensitivity is 1. A weight from a previous activation of 0.7 sees gradient 0.7, and its bias sees gradient 1.",
          "اگر شیب محلی ۰٫۵ باشد، حساسیت این نورون ۱ است. وزنی که ورودی‌اش خروجی ۰٫۷ لایهٔ قبلی است گرادیان ۰٫۷ می‌گیرد و بایاس گرادیان ۱."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi mathvariant=\"normal\">∇</mi><msup><mi>W</mi><mrow><mo stretchy=\"false\">(</mo><mi>m</mi><mo stretchy=\"false\">)</mo></mrow></msup></msub><mi>L</mi><mo>=</mo><msup><mi>s</mi><mrow><mo stretchy=\"false\">(</mo><mi>m</mi><mo stretchy=\"false\">)</mo></mrow></msup><mo stretchy=\"false\">(</mo><msup><mi>a</mi><mrow><mo stretchy=\"false\">(</mo><mi>m</mi><mo>−</mo><mn>1</mn><mo stretchy=\"false\">)</mo></mrow></msup><msup><mo stretchy=\"false\">)</mo><mi mathvariant=\"sans-serif\">T</mi></msup><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi mathvariant=\"normal\">∇</mi><msup><mi>b</mi><mrow><mo stretchy=\"false\">(</mo><mi>m</mi><mo stretchy=\"false\">)</mo></mrow></msup></msub><mi>L</mi><mo>=</mo><msup><mi>s</mi><mrow><mo stretchy=\"false\">(</mo><mi>m</mi><mo stretchy=\"false\">)</mo></mrow></msup></mrow><annotation encoding=\"application/x-tex\">\\nabla_{W^{(m)}} L=s^{(m)}(a^{(m-1)})^\\mathsf T,\\qquad \\nabla_{b^{(m)}} L=s^{(m)}</annotation></semantics></math>"
        ]
      }
    ]
  },
  "44": {
    "intro": [
      [
        "An epoch counts how many times you have passed through the data. A step counts actual parameter updates. Imagine reading 23 practice solutions. You may adjust your strategy after each, after five, or only after reading all twenty-three. The feedback arrives at different times even though the same papers are read."
      ],
      [
        "دور آموزش می‌شمارد چند بار کل داده را دیده‌ای. گام مشخص می‌کند چند بار پارامتر را تغییر داده‌ای. ۲۳ برگهٔ تمرین را تصور کن. می‌توانی بعد از هر برگه، بعد از پنج برگه یا بعد از خواندن همه تصمیم تازه بگیری. برگه‌ها همان هستند اما زمان دریافت بازخورد فرق می‌کند."
      ]
    ],
    "title": [
      "Count incomplete groups",
      "دستهٔ ناقص را هم حساب کن"
    ],
    "steps": [
      {
        "text": [
          "For 23 examples with size five, make four complete groups and a last group of three. Without dropping the last group, it still produces a gradient step.",
          "۲۳ نمونه را با دستهٔ پنج‌تایی به چهار دستهٔ کامل و یک دستهٔ سه‌تایی تقسیم کن. اگر دستهٔ آخر را حذف نمی‌کنی، برای آن هم یک گام داری."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>N</mi><mrow><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">s</mi></mrow></msub><mo>=</mo><mn>3</mn><mrow><mo fence=\"true\">⌈</mo><mfrac><mn>23</mn><mn>5</mn></mfrac><mo fence=\"true\">⌉</mo></mrow><mo>=</mo><mn>15</mn></mrow><annotation encoding=\"application/x-tex\">N_{\\mathrm{steps}}=3\\left\\lceil\\frac{23}{5}\\right\\rceil=15</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "In one full-batch update all gradients come from the same weights. With two incremental updates, the second gradient sees the weights changed by the first. That is why averaging their directions is not generally equivalent.",
          "در گام دستهٔ کامل، همهٔ گرادیان‌ها در وزن مشترک محاسبه می‌شوند. در آموزش افزایشی، گرادیان دوم تغییر وزن گام اول را می‌بیند. پس میانگین ساده لزوماً همان نتیجه را نمی‌دهد."
        ],
        "math": []
      }
    ]
  },
  "45": {
    "intro": [
      [
        "A narrow valley produces a telltale trace: the update alternates across the valley while making slow progress along it. Momentum carries part of the previous update forward, which smooths quick changes of direction. A rate schedule changes the size of the new contribution. A damped least-squares method instead changes the local linear system."
      ],
      [
        "درهٔ باریک مسیر آشنایی دارد: گام‌ها یک بار سمت راست و دفعهٔ بعد چپ دره‌اند و در امتداد آن آهسته جلو می‌روند. تکانه بخشی از گام قبلی را نگه می‌دارد و تغییر سریع جهت را هموار می‌کند. برنامهٔ نرخ یادگیری اندازهٔ سهم جدید را تغییر می‌دهد. روش کمترین مربعات میرا خود دستگاه خطی محلی را عوض می‌کند."
      ]
    ],
    "title": [
      "Use the previous direction without losing the sign",
      "اثر گام قبلی را با علامت درست وارد کن"
    ],
    "steps": [
      {
        "text": [
          "Take previous update −0.2, coefficient 0.9 and new downhill contribution −0.05. Add both signed values: the carried part is −0.18, so the new update is −0.23.",
          "گام قبلی منفی ۰٫۲، ضریب ۰٫۹ و سهم سرازیری جدید منفی ۰٫۰۵ است. اثر گام قبلی منفی ۰٫۱۸ و جمع با سهم جدید منفی ۰٫۲۳ می‌شود."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><msub><mi>w</mi><mi>k</mi></msub><mo>=</mo><mi>ρ</mi><mi mathvariant=\"normal\">Δ</mi><msub><mi>w</mi><mrow><mi>k</mi><mo>−</mo><mn>1</mn></mrow></msub><mo>−</mo><mi>η</mi><msub><mi>g</mi><mi>k</mi></msub></mrow><annotation encoding=\"application/x-tex\">\\Delta w_k=\\rho\\Delta w_{k-1}-\\eta g_k</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "For Levenberg–Marquardt, a larger damping term makes the linear solve more conservative. Compare the intent: momentum smooths the path, while damping protects a least-squares step when curvature information is unreliable.",
          "در لونبرگ–مارکوارت، میرایی بزرگ‌تر دستگاه گام را محافظه‌کارتر می‌کند. نقش‌ها را جدا کن: تکانه مسیر را هموار می‌کند و میرایی وقتی مدل انحنا نامطمئن است، گام کمترین مربعات را کنترل می‌کند."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mo stretchy=\"false\">(</mo><msup><mi>J</mi><mi mathvariant=\"sans-serif\">T</mi></msup><mi>J</mi><mo>+</mo><mi>μ</mi><mi>I</mi><mo stretchy=\"false\">)</mo><mi mathvariant=\"normal\">Δ</mi><mo>=</mo><mo>−</mo><msup><mi>J</mi><mi mathvariant=\"sans-serif\">T</mi></msup><mi>r</mi></mrow><annotation encoding=\"application/x-tex\">(J^\\mathsf T J+\\mu I)\\Delta=-J^\\mathsf T r</annotation></semantics></math>"
        ]
      }
    ]
  },
  "46": {
    "intro": [
      [
        "Suppose two students both get every practice question correct. One understands the rule and one memorized the questions. To tell which is which, ask a new question in the same range. Then ask a harder question outside it. Both tests are useful, but they measure different risks."
      ],
      [
        "دو شاگرد همهٔ سؤال‌های تمرین را درست جواب می‌دهند. یکی قاعده را فهمیده و یکی سؤال‌ها را حفظ کرده. اول یک سؤال تازه در همان محدوده بپرس تا فرق روشن شود. بعد سؤال بیرون آن محدوده را امتحان کن. هر دو مفیدند ولی ریسک متفاوتی می‌سنجند."
      ]
    ],
    "title": [
      "Inspect a fit between the dots",
      "بین نقاط برازش را بررسی کن"
    ],
    "steps": [
      {
        "text": [
          "A battery model was trained from 10°C to 35°C. An unseen reading at 20°C tests interpolation. Data at −10°C tests extrapolation, where chemistry and device behaviour may change.",
          "مدل باتری با دماهای ۱۰ تا ۳۵ درجه آموزش دیده. نمونهٔ ندیده در ۲۰ درجه درون‌یابی را می‌سنجد. دمای منفی ۱۰ برون‌یابی است و شاید رفتار دستگاه آنجا عوض شود."
        ],
        "math": []
      },
      {
        "text": [
          "Two curves on the figure can pass near the same training points and disagree between them. Decide with held-out examples in the region the model will actually serve.",
          "دو منحنی در شکل می‌توانند نزدیک همان نقاط آموزش عبور کنند و بینشان اختلاف داشته باشند. انتخاب را با نمونه‌های کنارگذاشته‌شده در محدودهٔ کاربرد واقعی انجام بده."
        ],
        "math": []
      }
    ]
  },
  "47": {
    "intro": [
      [
        "Before seeing data, you may consider small weights more plausible. That is a prior. The observations then score how well each possible weight explains the data. A posterior combines the two. The best posterior point can move away from a noisy observation when the prior is stronger."
      ],
      [
        "پیش از دیدن داده‌ها شاید وزن‌های کوچک را محتمل‌تر بدانی. این پیشین است. داده‌ها بیان می‌کنند هر وزن چقدر مشاهده‌ها را توضیح می‌دهد. پسین این دو را کنار هم می‌گذارد. وقتی پیشین قوی‌تر است، نقطهٔ محتمل نهایی می‌تواند از بهترین برازش مشاهدهٔ نویزی فاصله بگیرد."
      ]
    ],
    "title": [
      "Translate assumptions into a penalty",
      "فرض‌ها را به تابع جریمه تبدیل کن"
    ],
    "steps": [
      {
        "text": [
          "Under independent zero-mean Gaussian observation noise, the negative log likelihood contributes a multiple of squared data errors. The independent zero-mean Gaussian prior adds a multiple of the squared weights.",
          "با نویز گاوسی مستقل و میانگین صفر، منفی لگاریتم درست‌نمایی ضریبی از مجموع مربع خطای داده می‌سازد. پیشین گاوسی مستقلِ حول صفر ضریبی از مربع وزن‌ها اضافه می‌کند."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>p</mi><mo stretchy=\"false\">(</mo><mi>w</mi><mo>∣</mo><mi>D</mi><mo separator=\"true\">,</mo><mi>α</mi><mo separator=\"true\">,</mo><mi>β</mi><mo stretchy=\"false\">)</mo><mo>∝</mo><mi>p</mi><mo stretchy=\"false\">(</mo><mi>D</mi><mo>∣</mo><mi>w</mi><mo separator=\"true\">,</mo><mi>β</mi><mo stretchy=\"false\">)</mo><mi>p</mi><mo stretchy=\"false\">(</mo><mi>w</mi><mo>∣</mo><mi>α</mi><mo stretchy=\"false\">)</mo><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>F</mi><mo>=</mo><mi>β</mi><msub><mi>E</mi><mi>D</mi></msub><mo>+</mo><mi>α</mi><msub><mi>E</mi><mi>W</mi></msub></mrow><annotation encoding=\"application/x-tex\">p(w\\mid D,\\alpha,\\beta)\\propto p(D\\mid w,\\beta)p(w\\mid\\alpha),\\qquad F=\\beta E_D+\\alpha E_W</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Take E_D=(w−4)², E_W=w² and β=1. For α=1 the derivative is 4w−8 and the solution is two. For α=3 the derivative is 8w−8 and the solution is one. Evidence goes a step further by integrating over weights to score possible α and β.",
          "خطای داده را (w−4)² و جریمه را w² و β را ۱ بگیر. با α برابر ۱ مشتق 4w−8 و جواب ۲ است. با α برابر ۳ مشتق 8w−8 و جواب ۱ می‌شود. شواهد مدل یک قدم جلوتر می‌رود و برای مقایسهٔ α و β روی وزن‌های ممکن انتگرال می‌گیرد."
        ],
        "math": []
      }
    ]
  },
  "54": {
    "intro": [
      [
        "In a straight-line model there is a slope and an intercept. By attaching a constant 1 to each sample, the intercept can share the same arithmetic as the slope. Then R measures which input columns vary together and h measures how each input column lines up with the targets. The normal equations balance both effects."
      ],
      [
        "در مدل خطی هم شیب داریم و هم عرض از مبدأ. با چسباندن یک ثابت ۱ به هر نمونه، عرض از مبدأ وارد همان حساب وزن‌ها می‌شود. حالا R هم‌تغییری ستون‌های ورودی را جمع‌بندی می‌کند و h می‌گوید هر ستون با هدف چقدر همراه است. معادلات نرمال بین این دو توازن ایجاد می‌کنند."
      ]
    ],
    "title": [
      "Derive and solve the two-coefficient case",
      "جواب تحلیلی شیب و بایاس را دستی به‌دست بیاور"
    ],
    "steps": [
      {
        "text": [
          "Take observations (1,4) and (3,8). Append one, form the outer product of each augmented input with itself and average. Average target times input separately.",
          "مشاهده‌های (۱، ۴) و (۳، ۸) را بگیر. به ورودی هرکدام یک بچسبان و ضرب خارجی بردار توسعه‌یافته با خودش را میانگین بگیر. ضرب هدف در ورودی را هم جدا میانگین بگیر."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>z</mi><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mi>p</mi></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>R</mi><mo>=</mo><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mrow><mo fence=\"true\">(</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo>+</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>9</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>3</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>3</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo fence=\"true\">)</mo></mrow><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>5</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>2</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>2</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>h</mi><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>14</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>6</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow></mrow><annotation encoding=\"application/x-tex\">z=\\begin{bmatrix}p\\\\1\\end{bmatrix},\\quad R=\\tfrac12\\left(\\begin{bmatrix}1&amp;1\\\\1&amp;1\\end{bmatrix}+\\begin{bmatrix}9&amp;3\\\\3&amp;1\\end{bmatrix}\\right)=\\begin{bmatrix}5&amp;2\\\\2&amp;1\\end{bmatrix},\\quad h=\\begin{bmatrix}14\\\\6\\end{bmatrix}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Expand the mean squared error to get a constant, linear term and quadratic term. Setting its gradient to zero gives Rx=h. The lower row gives b=6−2w; substitute into the top row to get w=2 and b=2.",
          "میانگین مربع خطا را باز کن تا جملهٔ ثابت، خطی و درجه‌دو داشته باشی. گرادیان صفر معادلهٔ Rx=h را می‌دهد. سطر دوم بایاس را ۶ منهای دو برابر وزن می‌دهد. در سطر اول جای‌گذاری کن تا وزن ۲ و بایاس ۲ شود."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>F</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>c</mi><mo>−</mo><mn>2</mn><msup><mi>x</mi><mi mathvariant=\"sans-serif\">T</mi></msup><mi>h</mi><mo>+</mo><msup><mi>x</mi><mi mathvariant=\"sans-serif\">T</mi></msup><mi>R</mi><mi>x</mi><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi mathvariant=\"normal\">∇</mi><mi>F</mi><mo>=</mo><mn>2</mn><mo stretchy=\"false\">(</mo><mi>R</mi><mi>x</mi><mo>−</mo><mi>h</mi><mo stretchy=\"false\">)</mo><mo separator=\"true\">,</mo><mspace width=\"1em\"/><msub><mi>x</mi><mo>∗</mo></msub><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>2</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>2</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow></mrow><annotation encoding=\"application/x-tex\">F(x)=c-2x^\\mathsf T h+x^\\mathsf T R x,\\quad \\nabla F=2(Rx-h),\\quad x_*=\\begin{bmatrix}2\\\\2\\end{bmatrix}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Check against both samples: 2×1+2=4 and 2×3+2=8. If R were singular, a direct inverse could fail even when there are solutions. Solve the least-squares system in that case.",
          "جواب را روی هر دو نمونه کنترل کن. دو برابر ۱ با ۲ جمع می‌شود و ۴ می‌دهد. دو برابر ۳ با ۲ جمع می‌شود و ۸ می‌دهد. اگر R تکین باشد، وارون مستقیم ممکن نیست حتی اگر جواب داشته باشیم. دستگاه کمترین مربعات حل کن."
        ],
        "math": []
      }
    ]
  },
  "55": {
    "intro": [
      [
        "The learning rate is the control you can turn. If training swings back and forth, check the most curved direction. In the exact expected-MSE quadratic, each independent direction scales its error by a factor. A negative factor means a sign flip, and magnitude greater than one means growth. Real stochastic LMS can need a smaller rate for quiet convergence."
      ],
      [
        "نرخ یادگیری پیچ تنظیم توست. اگر آموزش از این سو به آن سو می‌پرد، پُرانحناترین راستا را بررسی کن. در MSE امیدریاضی، خطای هر راستای مستقل با ضریبی عوض می‌شود. منفی شدن ضریب یعنی تغییر علامت و قدرمطلق بزرگ‌تر از یک یعنی رشد. LMS تصادفی برای رفتار آرام ممکن است نرخ کوچک‌تری بخواهد."
      ]
    ],
    "title": [
      "The lecturer’s orange-and-apple LMS · Ch8, slides 21–24",
      "همگرایی LMS با پرتقال و سیب · فصل ۸، اسلایدهای ۲۱ تا ۲۴"
    ],
    "steps": [
      {
        "text": [
          "Take prototypes pO=(1,−1,−1) and pA=(1,1,−1) with targets −1 and +1. Averaging their outer products gives R. The first and third entries move together with opposite signs, so one direction has zero eigenvalue.",
          "پرتقال (۱، منفی ۱، منفی ۱) با هدف منفی ۱ و سیب (۱، ۱، منفی ۱) با هدف مثبت ۱ را بگیر. میانگین ضرب خارجی‌هایشان R است. مؤلفهٔ اول و سوم با علامت مخالف وابسته‌اند، پس یک راستا مقدار ویژهٔ صفر دارد."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>R</mi><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center center center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>λ</mi><mo>∈</mo><mo stretchy=\"false\">{</mo><mn>0</mn><mo separator=\"true\">,</mo><mn>1</mn><mo separator=\"true\">,</mo><mn>2</mn><mo stretchy=\"false\">}</mo></mrow><annotation encoding=\"application/x-tex\">R=\\begin{bmatrix}1&amp;0&amp;-1\\\\0&amp;1&amp;0\\\\-1&amp;0&amp;1\\end{bmatrix},\\qquad \\lambda\\in\\{0,1,2\\}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "For the full-square convention use 0<α<1/2 in the directions with positive eigenvalues. Pick α=0.2. Starting at zero, orange gives error −1 and updated weights (−0.4,0.4,0.4). Apple then predicts −0.4, so its error is +1.4 and it moves the weights to (0.16,0.96,−0.16).",
          "در قرارداد مربع کامل، برای راستاهای مقدار ویژهٔ مثبت α باید بین صفر و ۰٫۵ باشد. ۰٫۲ را انتخاب کن. از وزن صفر، پرتقال خطای منفی ۱ و وزن‌های (منفی ۰٫۴، ۰٫۴، ۰٫۴) می‌دهد. سیب بعد با همین وزن‌ها منفی ۰٫۴ پیش‌بینی می‌شود. خطای مثبت ۱٫۴ وزن‌ها را به (۰٫۱۶، ۰٫۹۶، منفی ۰٫۱۶) می‌برد."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><mi>α</mi><mo>&lt;</mo><mfrac><mn>1</mn><mrow><msub><mi>λ</mi><mi>max</mi><mo>⁡</mo></msub><mo stretchy=\"false\">(</mo><mi>R</mi><mo stretchy=\"false\">)</mo></mrow></mfrac><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msup><mi>x</mi><mo>+</mo></msup><mo>−</mo><msub><mi>x</mi><mo>∗</mo></msub><mo>=</mo><mo stretchy=\"false\">(</mo><mi>I</mi><mo>−</mo><mn>2</mn><mi>α</mi><mi>R</mi><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mo>∗</mo></msub><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">0&lt;\\alpha&lt;\\frac1{\\lambda_{\\max}(R)},\\qquad x^+ - x_*=(I-2\\alpha R)(x-x_*)</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "On another orange the output is −0.64 and error −0.36. The weights become (0.016,1.104,−0.016). The limiting texture-only solution is (0,1,0) from zero initialization, but any (c,1,c) predicts both prototypes correctly.",
          "روی پرتقال بعدی خروجی منفی ۰٫۶۴ و خطا منفی ۰٫۳۶ است. وزن‌ها (۰٫۰۱۶، ۱٫۱۰۴، منفی ۰٫۰۱۶) می‌شوند. از شروع صفر به جواب مبتنی بر بافت (صفر، ۱، صفر) نزدیک می‌شویم. هر وزن (c,1,c) هم روی هر دو الگوی ذخیره‌شده درست است."
        ],
        "math": []
      }
    ]
  },
  "56": {
    "intro": [
      [
        "When a speaker plays the far-end voice, a delayed copy can enter the local microphone. We already have the far-end samples, so use them as a reference. The microphone mixes the local speaker and the returning echo. The filter learns the path from the loudspeaker to the microphone, and subtracts its predicted echo from the mixture."
      ],
      [
        "وقتی صدای طرف مقابل از بلندگو پخش می‌شود، نسخه‌ای با تأخیر می‌تواند دوباره وارد میکروفون محلی شود. نمونه‌های طرف مقابل را از قبل داریم، پس مرجع خوبی‌اند. میکروفون گفتار نزدیک و پژواک را مخلوط می‌کند. فیلتر مسیر بلندگو تا میکروفون را یاد می‌گیرد و پژواک تخمینی را کم می‌کند."
      ]
    ],
    "title": [
      "Rework the example from our echo session",
      "حل دوبارهٔ مثال جلسهٔ حذف پژواک"
    ],
    "steps": [
      {
        "text": [
          "The wanted signal is 5, and the echo adds 1.5, so the microphone measures 6.5. If the filter estimates echo as 1.4, subtract it from 6.5, not from 5.",
          "سیگنال مفید ۵ و پژواک ۱٫۵ است، پس میکروفون ۶٫۵ می‌خواند. اگر فیلتر اکو را ۱٫۴ تخمین بزند، آن را از ۶٫۵ کم کن، چون همان مقدار مخلوط را اندازه گرفته‌ای."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>5</mn><mo>+</mo><mn>1.5</mn><mo>=</mo><mn>6.5</mn><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>e</mi><mo>=</mo><mn>6.5</mn><mo>−</mo><mn>1.4</mn><mo>=</mo><mn>5.1</mn></mrow><annotation encoding=\"application/x-tex\">t=5+1.5=6.5,\\qquad e=6.5-1.4=5.1</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "The leftover echo is 0.1 and its square is 0.01. The loss e² at this sample is 26.01 because it also contains wanted speech. Separating these numbers helps you interpret whether the canceller is doing its job.",
          "اکوی باقی‌مانده ۰٫۱ و مربعش ۰٫۰۱ است. مربع e در آن نمونه ۲۶٫۰۱ است چون خود گفتار مفید را هم دارد. این دو عدد را جدا بخوان تا عملکرد حذف‌کننده را درست ارزیابی کنی."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>e</mi><mo>−</mo><mi>s</mi><mo>=</mo><mn>0.1</mn><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mo stretchy=\"false\">(</mo><mi>e</mi><mo>−</mo><mi>s</mi><msup><mo stretchy=\"false\">)</mo><mn>2</mn></msup><mo>=</mo><mn>0.01</mn><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msup><mi>e</mi><mn>2</mn></msup><mo>=</mo><mn>26.01</mn></mrow><annotation encoding=\"application/x-tex\">e-s=0.1,\\qquad (e-s)^2=0.01,\\qquad e^2=26.01</annotation></semantics></math>"
        ]
      }
    ]
  }
});

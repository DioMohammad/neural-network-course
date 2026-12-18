'use strict';
Object.assign(lessonGuides, {
  "8": {
    "intro": [
      [
        "Imagine sliding a boundary until it stops making mistakes. You do not know the right boundary in advance, but each labelled point tells you whether the current line is on the wrong side of that point. On a correct answer leave the weights alone. On a mistake, change the score in the direction the target asks for."
      ],
      [
        "مرز را مثل خطی ببین که آن را جابه‌جا می‌کنی تا نمونه‌ها در سمت درست قرار بگیرند. خط مناسب را از اول نمی‌دانی، ولی برچسب هر نقطه به تو می‌گوید خط فعلی آن را غلط دسته‌بندی کرده یا نه. پاسخ درست وزن را عوض نمی‌کند. اگر اشتباه کردی، امتیاز را به سمتی تغییر بده که هدف می‌خواهد."
      ]
    ],
    "title": [
      "Correct a false alarm without guessing a sign",
      "یک هشدار کاذب را با دنبال‌کردن علامت اصلاح کن"
    ],
    "steps": [
      {
        "text": [
          "Input (2,1) and weights (1,0) give weighted sum 2. Add bias −1 to get score 1. The model fires, while the target is zero. Compute target minus output, which is −1.",
          "ورودی (۲، ۱) و وزن (۱، صفر) مجموع وزن‌دار ۲ می‌دهد. بایاس منفی ۱ را اضافه کن تا امتیاز ۱ شود. مدل روشن شده ولی هدف صفر است. هدف منهای خروجی منفی ۱ می‌شود."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>e</mi><mo>=</mo><mi>t</mi><mo>−</mo><mi>a</mi><mo>=</mo><mn>0</mn><mo>−</mo><mn>1</mn><mo>=</mo><mo>−</mo><mn>1</mn><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi mathvariant=\"normal\">Δ</mi><mi>w</mi><mo>=</mo><mi>η</mi><mi>e</mi><mtext> </mtext><mi>p</mi></mrow><annotation encoding=\"application/x-tex\">e=t-a=0-1=-1,\\qquad \\Delta w=\\eta e\\,p</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "With step size 0.5, add (−1,−0.5) to the weights and −0.5 to bias. Rerun the same input. New score is −2, so the unit is now silent.",
          "با گام ۰٫۵، تغییر وزن (منفی ۱، منفی ۰٫۵) و تغییر بایاس منفی ۰٫۵ است. همان ورودی را دوباره بده. امتیاز تازه منفی ۲ و نورون خاموش است."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msup><mi>w</mi><mo mathvariant=\"normal\" lspace=\"0em\" rspace=\"0em\">′</mo></msup><mo>=</mo><mo stretchy=\"false\">(</mo><mn>0</mn><mo separator=\"true\">,</mo><mo>−</mo><mn>0.5</mn><mo stretchy=\"false\">)</mo><mo separator=\"true\">,</mo><mspace width=\"1em\"/><msup><mi>b</mi><mo mathvariant=\"normal\" lspace=\"0em\" rspace=\"0em\">′</mo></msup><mo>=</mo><mo>−</mo><mn>1.5</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"/><msup><mi>n</mi><mo mathvariant=\"normal\" lspace=\"0em\" rspace=\"0em\">′</mo></msup><mo>=</mo><mn>0</mn><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>−</mo><mn>0.5</mn><mo stretchy=\"false\">(</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>−</mo><mn>1.5</mn><mo>=</mo><mo>−</mo><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">w&#x27;=(0,-0.5),\\quad b&#x27;=-1.5,\\quad n&#x27;=0(2)-0.5(1)-1.5=-2</annotation></semantics></math>"
        ]
      }
    ]
  },
  "9": {
    "intro": [
      [
        "The decision boundary is where the score changes sign. Instead of trying to guess a slope by looking at the weights, temporarily ignore the threshold and set the raw score to zero. Then test one point on each side so you can label the regions."
      ],
      [
        "مرز تصمیم جایی است که علامت امتیاز عوض می‌شود. برای فهمیدن شیب از روی وزن‌ها، موقتاً تابع آستانه را کنار بگذار و امتیاز خام را صفر کن. بعد از هر سمت یک نقطه را امتحان کن تا برچسب ناحیه معلوم شود."
      ]
    ],
    "title": [
      "From the equation to the picture and back",
      "از معادله به شکل و از شکل به معادله"
    ],
    "steps": [
      {
        "text": [
          "For weights (3,−2) and bias 6, solve for the vertical coordinate. At the origin the score is +6, so that point belongs to the positive region even though it sits below the line.",
          "برای وزن‌های (۳، منفی ۲) و بایاس ۶، مختصات عمودی را از معادله درآور. در مبدأ امتیاز مثبت ۶ است. پس مبدأ با اینکه پایین خط است، به ناحیهٔ مثبت تعلق دارد."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mn>3</mn><msub><mi>p</mi><mn>1</mn></msub><mo>−</mo><mn>2</mn><msub><mi>p</mi><mn>2</mn></msub><mo>+</mo><mn>6</mn><mo>=</mo><mn>0</mn><mspace width=\"1em\"/><mo>⟹</mo><mspace width=\"1em\"/><msub><mi>p</mi><mn>2</mn></msub><mo>=</mo><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mfrac><mn>3</mn><mn>2</mn></mfrac></mstyle><msub><mi>p</mi><mn>1</mn></msub><mo>+</mo><mn>3</mn></mrow><annotation encoding=\"application/x-tex\">3p_1-2p_2+6=0\\quad\\Longrightarrow\\quad p_2=\\tfrac32p_1+3</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "For XOR the midpoint of the two positive corners equals the midpoint of the two negative corners. The raw score is affine. At a midpoint it must be the mean of the endpoints, so those two statements cannot assign opposite signs to one point.",
          "در XOR، نقطهٔ وسط دو گوشهٔ مثبت با نقطهٔ وسط دو گوشهٔ منفی یکی است. امتیاز در وسط میانگین امتیاز دو انتهاست. بنابراین امتیازِ یک نقطه نمی‌تواند هم مثبت و هم منفی باشد. در شکل، قطرها را دنبال کن تا دلیل را ببینی."
        ],
        "math": []
      }
    ]
  },
  "10": {
    "intro": [
      [
        "Projection is the foot of the perpendicular. Imagine dropping a vertical rod from the tip of a vector to the target line. The piece on the line is your projection. The leftover vector is perpendicular to the line. The division by the target's squared length corrects for the choice of a long or short arrow along that line."
      ],
      [
        "تصویر بردار، پای عمود است. تصور کن از نوک بردار خطی عمود بر راستای دلخواه می‌اندازی. برداری که روی آن راستا می‌افتد تصویر است و بردار باقی‌مانده عمود بر آن است. تقسیم بر مربع طول بردار مبنا اثر بلند یا کوتاه بودن پیکان روی همان راستا را جبران می‌کند."
      ]
    ],
    "title": [
      "Use projection to make a new orthogonal direction",
      "با تصویر یک راستای عمود بساز"
    ],
    "steps": [
      {
        "text": [
          "Take u=(1,1) and x=(3,1). Their dot product is 4, and the squared length of u is 2. The projection is twice u, namely (2,2).",
          "u برابر (۱، ۱) و x برابر (۳، ۱) است. ضرب داخلی ۴ و مربع طول u برابر ۲ است. تصویر دو برابر u یعنی (۲، ۲) می‌شود."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mrow><mi mathvariant=\"normal\">proj</mi><mo>⁡</mo></mrow><mi>u</mi></msub><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mrow><msup><mi>u</mi><mi mathvariant=\"sans-serif\">T</mi></msup><mi>x</mi></mrow><mrow><msup><mi>u</mi><mi mathvariant=\"sans-serif\">T</mi></msup><mi>u</mi></mrow></mfrac><mi>u</mi><mo>=</mo><mn>2</mn><mo stretchy=\"false\">(</mo><mn>1</mn><mo separator=\"true\">,</mo><mn>1</mn><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\operatorname{proj}_{u}(x)=\\frac{u^\\mathsf T x}{u^\\mathsf T u}u=2(1,1)</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Subtract the projection to get (1,−1). Verify its inner product with (1,1) is zero. Divide both perpendicular vectors by their lengths to get the orthonormal pair. This subtract-and-normalize pattern is Gram–Schmidt.",
          "تصویر را کم کن تا (۱، منفی ۱) بماند. ضرب داخلی آن با (۱، ۱) صفر است. هر دو بردار عمود را بر طول خود تقسیم کن تا زوج متعامدِ واحد به دست بیاید. این کم‌کردن و یکه‌سازی، گرام‌اشمیت است."
        ],
        "math": []
      }
    ]
  },
  "11": {
    "intro": [
      [
        "Put several arrows through the same linear map. Most change direction. An eigenvector is a direction that lies on its own line after the map, so multiplication just stretches, shrinks or flips it. This matters when you repeat the same update hundreds of times: each component along an eigenvector follows a simple power law."
      ],
      [
        "چند پیکان را از یک تبدیل عبور بده. بیشترشان جهتشان عوض می‌شود. بردار ویژه بعد از تبدیل روی خط خودش می‌ماند. تبدیل فقط بزرگ، کوچک یا معکوسش می‌کند. اگر یک به‌روزرسانی را صد بار تکرار کنی، هر مؤلفهٔ ویژه با توان مشخصی تغییر می‌کند."
      ]
    ],
    "title": [
      "Verify both eigenvectors by multiplication",
      "هر دو بردار ویژه را با ضرب کنترل کن"
    ],
    "steps": [
      {
        "text": [
          "For rows (2,1) and (0,3), the determinant equation has diagonal factors 2−λ and 3−λ. Test (1,0) for λ=2 and (1,1) for λ=3.",
          "برای ماتریس با سطرهای (۲، ۱) و (صفر، ۳)، معادله دترمینان دو عامل قطری ۲ منهای λ و ۳ منهای λ دارد. (۱، صفر) را برای λ برابر ۲ و (۱، ۱) را برای λ برابر ۳ امتحان کن."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>A</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo separator=\"true\">,</mo><mn>0</mn><msup><mo stretchy=\"false\">)</mo><mi mathvariant=\"sans-serif\">T</mi></msup><mo>=</mo><mn>2</mn><mo stretchy=\"false\">(</mo><mn>1</mn><mo separator=\"true\">,</mo><mn>0</mn><msup><mo stretchy=\"false\">)</mo><mi mathvariant=\"sans-serif\">T</mi></msup><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>A</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo separator=\"true\">,</mo><mn>1</mn><msup><mo stretchy=\"false\">)</mo><mi mathvariant=\"sans-serif\">T</mi></msup><mo>=</mo><mn>3</mn><mo stretchy=\"false\">(</mo><mn>1</mn><mo separator=\"true\">,</mo><mn>1</mn><msup><mo stretchy=\"false\">)</mo><mi mathvariant=\"sans-serif\">T</mi></msup></mrow><annotation encoding=\"application/x-tex\">A(1,0)^\\mathsf T=2(1,0)^\\mathsf T,\\qquad A(1,1)^\\mathsf T=3(1,1)^\\mathsf T</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Start with (2,1), the sum of those two arrows. After two applications the components are multiplied by 4 and 9, so the result is (13,9).",
          "از (۲، ۱)، جمع آن دو پیکان، شروع کن. بعد از دو بار اعمال تبدیل، مؤلفه‌ها به‌ترتیب ۴ و ۹ برابر می‌شوند و جمعشان (۱۳، ۹) است."
        ],
        "math": []
      }
    ]
  },
  "12": {
    "intro": [
      [
        "Think of a cue playing several recordings at once. Each recording has a volume equal to the dot product between the cue and its stored key. A pair of perpendicular unit keys keeps the recordings separated. Overlapping keys let some volume from a second recording leak into the first."
      ],
      [
        "نشانه را مثل وسیله‌ای ببین که چند ضبط را هم‌زمان پخش می‌کند. حجم صدای هر ضبط همان ضرب داخلی نشانه و کلید ذخیره‌شدهٔ آن است. دو کلید عمود و واحد صداها را جدا نگه می‌دارند. اگر کلیدها هم‌پوشانی داشته باشند، بخشی از ضبط دوم همراه اول شنیده می‌شود."
      ]
    ],
    "title": [
      "Predict interference before multiplying",
      "قبل از ضرب، تداخل را پیش‌بینی کن"
    ],
    "steps": [
      {
        "text": [
          "Store keys (1,0) and (1,1) with scalar targets 2 and 3. Add their target-by-key products. The resulting row is (5,3).",
          "کلیدهای (۱، صفر) و (۱، ۱) را با هدف‌های ۲ و ۳ ذخیره کن. حاصل‌ضرب هر هدف در کلیدش را جمع کن تا سطر (۵، ۳) حاصل شود."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>W</mi><mo>=</mo><mn>2</mn><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo>+</mo><mn>3</mn><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>5</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>3</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow></mrow><annotation encoding=\"application/x-tex\">W=2\\begin{bmatrix}1&amp;0\\end{bmatrix}+3\\begin{bmatrix}1&amp;1\\end{bmatrix}=\\begin{bmatrix}5&amp;3\\end{bmatrix}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Query using (1,0). Both dots equal 1, so you get 2+3=5. Identify which extra term produced the error. Normalizing alone changes volumes; breaking the overlap requires a different set of directions or a different learning rule.",
          "با (۱، صفر) جست‌وجو کن. هر دو ضرب داخلی ۱ هستند و ۲+۳ یعنی ۵ می‌گیری. جمله‌ای که خطا ساخته را مشخص کن. واحد کردن طول کلیدها شدت را عوض می‌کند ولی برای رفع هم‌پوشانی به جهت یا قاعدهٔ دیگری نیاز داریم."
        ],
        "math": []
      }
    ]
  },
  "13": {
    "intro": [
      [
        "Unlike the raw Hebb sum, least squares asks both stored pairs to agree with the same model. Put the key vectors next to each other as columns. The system then says what each column must produce. Solving this simultaneous problem explains why the pseudoinverse fixes interference for independent keys."
      ],
      [
        "کمترین مربعات از هر دو جفت ذخیره‌شده می‌خواهد با یک مدل مشترک سازگار شوند. کلیدها را کنار هم به‌صورت ستون بگذار تا معلوم شود خروجی هر ستون چه باید باشد. حل هم‌زمان همین معادلات دلیل رفع تداخل با شبه‌وارون در کلیدهای مستقل است."
      ]
    ],
    "title": [
      "Solve the two cue equations first",
      "اول دو معادلهٔ نشانه را دستی حل کن"
    ],
    "steps": [
      {
        "text": [
          "For key (1,0) require target 2. Then weight one is 2. For key (1,1) require target 3. With the first weight fixed, the second is 1.",
          "برای کلید (۱، صفر) هدف ۲ است؛ پس وزن اول ۲ می‌شود. برای کلید (۱، ۱) هدف ۳ است و با ثابت بودن وزن اول، وزن دوم ۱ می‌شود."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>w</mi><mn>1</mn></msub><mo>=</mo><mn>2</mn><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi>w</mi><mn>1</mn></msub><mo>+</mo><msub><mi>w</mi><mn>2</mn></msub><mo>=</mo><mn>3</mn><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>W</mi><mo>=</mo><mo stretchy=\"false\">[</mo><mn>2</mn><mtext>  </mtext><mn>1</mn><mo stretchy=\"false\">]</mo></mrow><annotation encoding=\"application/x-tex\">w_1=2,\\qquad w_1+w_2=3,\\qquad W=[2\\ \\ 1]</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "If both keys were (1,0), you would require 2 and 3 from the same weighted sum. The compromise is the mean 2.5. A singular system is a cue to use a least-squares or pseudoinverse solver.",
          "اگر هر دو کلید (۱، صفر) بودند، از همان جمع وزن‌دار هم ۲ و هم ۳ می‌خواستی. سازش، میانگین ۲٫۵ است. در حالت تکین از حل‌کنندهٔ کمترین مربعات یا شبه‌وارون استفاده کن."
        ],
        "math": []
      }
    ]
  },
  "14": {
    "intro": [
      [
        "The gradient is a list of slopes, one per coordinate. When you fix the other coordinates, it tells you whether increasing a single parameter raises the loss. The Hessian tells you how those slopes change. Look at a bowl and a saddle. Both can have zero slope at their centres; the bend reveals what happens when you move."
      ],
      [
        "گرادیان فهرست شیب‌هاست، یکی برای هر مختصات. اگر بقیه ثابت باشند می‌گوید با زیاد کردن یک پارامتر زیان چقدر عوض می‌شود. هسین تغییر شیب‌ها را می‌سنجد. به کاسه و زین نگاه کن. در مرکز هر دو ممکن است شیب صفر باشد ولی خمیدگی اثر حرکت را نشان می‌دهد."
      ]
    ],
    "title": [
      "Classify a stationary point",
      "نوع نقطهٔ ایستا را تشخیص بده"
    ],
    "steps": [
      {
        "text": [
          "Take F(x,y)=3x²−y². Its gradient vanishes at the origin. Restrict to y=0 to get uphill behaviour. Restrict to x=0 to get downhill behaviour.",
          "تابع 3x²−y² را بگیر. گرادیان در مبدأ صفر است. اگر روی y=0 حرکت کنی هزینه بالا می‌رود. اگر روی x=0 بروی هزینه پایین می‌رود."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">∇</mi><mi>F</mi><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mn>6</mn><mi>x</mi></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>2</mn><mi>y</mi></mrow></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi>H</mi><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>6</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>2</mn></mrow></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\nabla F=\\begin{bmatrix}6x\\\\-2y\\end{bmatrix},\\qquad H=\\begin{bmatrix}6&amp;0\\\\0&amp;-2\\end{bmatrix}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "The opposite signs on the diagonal of this Hessian are the two principal curvatures. The origin is a saddle, so zero gradient alone is insufficient to identify a minimum.",
          "علامت متفاوت دو درایهٔ قطری، دو انحنای اصلی این مثال را نشان می‌دهد. مبدأ زینی است؛ با صفر بودن گرادیان به‌تنهایی نمی‌توان نوع نقطه را تشخیص داد."
        ],
        "math": []
      }
    ]
  },
  "15": {
    "intro": [
      [
        "Gradient descent chooses one multiplier for the whole gradient. Newton estimates the bowl locally and uses its curvature to scale each direction differently. Where the surface is very curved it can take a smaller step in that direction. On a genuine positive definite quadratic the local bowl is the exact global surface."
      ],
      [
        "نزول گرادیانی یک ضریب مشترک برای کل گرادیان می‌گذارد. نیوتن شکل کاسه را نزدیک نقطه تخمین می‌زند و به کمک انحنا در هر راستا مقیاس متفاوت می‌دهد. در جهت پُرانحنا می‌تواند کوچک‌تر قدم بردارد. در تابع درجهٔ دوم مثبت معین، مدل محلی همان سطح اصلی است."
      ]
    ],
    "title": [
      "Find the minimum with a linear solve",
      "کمینه را از حل دستگاه خطی پیدا کن"
    ],
    "steps": [
      {
        "text": [
          "At (2,1) for F=x²+4y² the gradient is (4,8) and the diagonal curvatures are 2 and 8. Solve for each component of the displacement using the equation.",
          "در نقطهٔ (۲، ۱) برای F=x²+4y²، گرادیان (۴، ۸) و انحناهای قطر ۲ و ۸ هستند. هر مؤلفهٔ جابه‌جایی را از دستگاه پیدا کن."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>2</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>8</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mi mathvariant=\"normal\">Δ</mi><mo>=</mo><mo>−</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>4</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>8</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mspace width=\"1em\"/><mo>⟹</mo><mspace width=\"1em\"/><mi mathvariant=\"normal\">Δ</mi><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>2</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\begin{bmatrix}2&amp;0\\\\0&amp;8\\end{bmatrix}\\Delta=-\\begin{bmatrix}4\\\\8\\end{bmatrix}\\quad\\Longrightarrow\\quad\\Delta=\\begin{bmatrix}-2\\\\-1\\end{bmatrix}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Adding the displacement reaches (0,0). A single ordinary gradient rate could not do that from this start because it would need to be 1/2 for x and 1/8 for y.",
          "با اضافه کردن جابه‌جایی به (صفر، صفر) می‌رسی. یک نرخ معمول مشترک از همین نقطه کافی نیست چون برای x باید نصف و برای y یک‌هشتم باشد."
        ],
        "math": []
      }
    ]
  },
  "32": {
    "intro": [
      [
        "Several perceptrons share the same input but act like several different yes/no questions. One row might ask whether the horizontal coordinate is positive; another might ask about the vertical coordinate. Compute all outputs first, then make one error per output. A mistake by one unit does not automatically alter the other row."
      ],
      [
        "چند پرسپترون یک ورودی مشترک می‌گیرند اما مثل چند سؤال بله‌خیر جدا هستند. یک سطر می‌پرسد مختصات افقی مثبت است یا نه، دیگری دربارهٔ مختصات عمودی سؤال می‌کند. اول همهٔ خروجی‌ها را حساب کن و برای هر خروجی یک خطا بگذار. اشتباه یک نورون خودبه‌خود سطر نورون دیگر را تغییر نمی‌دهد."
      ]
    ],
    "title": [
      "Locate the row that needs a correction",
      "سطر نیازمند اصلاح را پیدا کن"
    ],
    "steps": [
      {
        "text": [
          "Take input (−2,3) with target (0,1). Predicted code (1,1) gives errors (−1,0). Only unit one has a false positive.",
          "ورودی (منفی ۲، ۳)، هدف (صفر، ۱) و پیش‌بینی (۱، ۱) است. خطاها (منفی ۱، صفر) هستند. فقط نورون اول مثبت کاذب داده."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>W</mi><mo>=</mo><mi mathvariant=\"bold\">e</mi><msup><mi mathvariant=\"bold\">p</mi><mi mathvariant=\"sans-serif\">T</mi></msup><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>2</mn></mrow></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>3</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>2</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>3</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>0</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\Delta W=\\mathbf e\\mathbf p^\\mathsf T\n =\\begin{bmatrix}-1\\\\0\\end{bmatrix}\\begin{bmatrix}-2&amp;3\\end{bmatrix}\n =\\begin{bmatrix}2&amp;-3\\\\0&amp;0\\end{bmatrix}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "At learning rate one, subtract one from the first bias and leave the second bias untouched. Do not copy the same correction into both rows.",
          "با نرخ یک، از بایاس اول یک کم کن و بایاس دوم را دست نزن. اصلاح سطر اول را برای دومی کپی نکن."
        ],
        "math": []
      }
    ]
  },
  "33": {
    "intro": [
      [
        "The convergence proof compares the learned direction with a known good separator. It never needs to know that separator in the algorithm. It only uses the fact that every mistake adds at least some alignment toward it. Meanwhile the length of the weight grows only with the square root of the mistake count. Eventually both trends cannot continue together."
      ],
      [
        "اثبات همگرایی جهت وزن‌های فعلی را با یک جداکنندهٔ درست مقایسه می‌کند. الگوریتم لازم نیست آن جداکننده را بداند. استدلال فقط از این استفاده می‌کند که هر اشتباه حداقل مقداری هم‌جهتی به آن اضافه می‌کند، درحالی‌که طول وزن حداکثر مثل جذر تعداد اشتباه‌ها رشد می‌کند. بعد از مدتی هر دو روند نمی‌توانند هم‌زمان برقرار باشند."
      ]
    ],
    "title": [
      "Read the mistake bound one inequality at a time",
      "کران اشتباه را نامساوی‌به‌نامساوی بخوان"
    ],
    "steps": [
      {
        "text": [
          "Append one to the input so bias is included and assume every signed projection along a unit separator is at least γ. After m mistakes the projection of the updated weights on that separator is at least mγ.",
          "برای بایاس عدد یک را به ورودی بچسبان و فرض کن تصویر علامت‌دار هر نمونه روی جداکنندهٔ واحد حداقل γ است. پس از m اشتباه، تصویر وزنِ یادگرفته‌شده روی آن راستا حداقل mγ است."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>m</mi><mi>γ</mi><mo>≤</mo><msup><mi>u</mi><mi mathvariant=\"sans-serif\">T</mi></msup><msub><mi>w</mi><mi>m</mi></msub><mo>≤</mo><mo stretchy=\"false\">∥</mo><msub><mi>w</mi><mi>m</mi></msub><mo stretchy=\"false\">∥</mo><mo>≤</mo><mi>R</mi><msqrt><mi>m</mi></msqrt></mrow><annotation encoding=\"application/x-tex\">m\\gamma\\le u^\\mathsf T w_m\\le\\lVert w_m\\rVert\\le R\\sqrt m</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "If R=5 and γ=0.5 the bound is 100 weight corrections. If γ doubles, the bound is 25. This bounds mistakes, including a correction on a misclassified example, and does not prescribe that many training epochs.",
          "اگر R برابر ۵ و γ برابر ۰٫۵ باشد، کران ۱۰۰ اصلاح وزن است. با دو برابر شدن γ به ۲۵ می‌رسد. عدد مربوط به اصلاح هنگام اشتباه است. تعداد دور آموزش را از آن مستقیماً نمی‌خوانیم."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>m</mi><mo>≤</mo><msup><mrow><mo fence=\"true\">(</mo><mfrac><mi>R</mi><mi>γ</mi></mfrac><mo fence=\"true\">)</mo></mrow><mn>2</mn></msup></mrow><annotation encoding=\"application/x-tex\">m\\le\\left(\\frac R\\gamma\\right)^2</annotation></semantics></math>"
        ]
      }
    ]
  },
  "34": {
    "intro": [
      [
        "To test a vector space, ask two questions with any two members: can I add them and stay inside, and can I multiply one by any number and stay inside? Once the space is fixed, a basis is a small kit that builds all its vectors with exactly one choice of coefficients for each vector."
      ],
      [
        "برای تشخیص فضای برداری دو سؤال بپرس. دو عضو دلخواه را جمع کنم داخل مجموعه می‌مانم؟ یکی را در هر عددی ضرب کنم باز داخل می‌مانم؟ وقتی فضا معلوم شد، پایه را مثل جعبه ابزار کوچکی ببین که همهٔ بردارها را می‌سازد و ضرایب ساخت هر بردار یکتاست."
      ]
    ],
    "title": [
      "A line that passes the test and a line that fails",
      "یک خط که فضای برداری هست و یکی که نیست"
    ],
    "steps": [
      {
        "text": [
          "For y=2x, every point is a scalar multiple of (1,2). All linear combinations stay on the line. This one nonzero vector is a basis and the line has dimension one.",
          "برای y=2x همهٔ نقاط مضرب (۱، ۲) هستند. هر ترکیب خطی روی همان خط می‌ماند. یک بردار ناصفر برای پایه کافی است و بعد خط یک است."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mo stretchy=\"false\">(</mo><mi>x</mi><mo separator=\"true\">,</mo><mn>2</mn><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mi>x</mi><mo stretchy=\"false\">(</mo><mn>1</mn><mo separator=\"true\">,</mo><mn>2</mn><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">(x,2x)=x(1,2)</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "On y=2x+1, the vector (0,1) belongs but scaling it by zero leaves the line. That shifted line fails closure. Draw both relative to the origin and see the difference.",
          "روی y=2x+1، نقطهٔ (صفر، ۱) هست ولی ضرب آن در صفر ما را از خط بیرون می‌برد. خط جابه‌جا شده شرط بسته‌بودن ندارد. هر دو را نسبت به مبدأ در شکل ببین."
        ],
        "math": []
      }
    ]
  },
  "35": {
    "intro": [
      [
        "A matrix is a record of what a map does to basis arrows. Any vector is a mixture of those arrows, so if you know where the basis arrows go you can predict where every vector goes. A change of basis is a new way to write the same arrows in coordinates."
      ],
      [
        "ماتریس رفتار تبدیل روی پیکان‌های پایه را ثبت می‌کند. هر بردار ترکیبی از آن‌هاست. وقتی مقصد بردارهای پایه را می‌دانی، مقصد هر بردار را می‌توانی بسازی. تغییر پایه فقط شیوهٔ نوشتن مختصات همان پیکان‌هاست."
      ]
    ],
    "title": [
      "Build a map from two pictures",
      "تبدیل را از جای دو پیکان بساز"
    ],
    "steps": [
      {
        "text": [
          "Suppose the first unit arrow maps to (2,1), and the second to (−1,3). Put those images in the columns. For x=(3,2), take three times the first arrow image plus twice the second.",
          "فرض کن تصویر پیکان واحد اول (۲، ۱) و تصویر دومی (منفی ۱، ۳) باشد. این دو را ستون کن. برای x برابر (۳، ۲)، سه برابر تصویر اول به‌علاوه دو برابر تصویر دوم را بگیر."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>A</mi><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>2</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>1</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>1</mn></mstyle></mtd><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>3</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mi>A</mi><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>3</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>2</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo>=</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>4</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>9</mn></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow></mrow><annotation encoding=\"application/x-tex\">A=\\begin{bmatrix}2&amp;-1\\\\1&amp;3\\end{bmatrix},\\quad A\\begin{bmatrix}3\\\\2\\end{bmatrix}=\\begin{bmatrix}4\\\\9\\end{bmatrix}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "When coordinates use a new input basis S, first multiply by S to reach standard coordinates. Apply A, then multiply by the inverse of the output basis T. Read the equation from right to left to see the processing order.",
          "اگر مختصات ورودی در پایهٔ جدید S است، اول در S ضرب کن تا استاندارد شود. A را اعمال کن و بعد نتیجه را با وارون پایهٔ خروجی T بیان کن. رابطه را از راست به چپ بخوان تا ترتیب معلوم شود."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>A</mi><mrow><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">w</mi></mrow></msub><mo>=</mo><msup><mi>T</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mi>A</mi><mi>S</mi></mrow><annotation encoding=\"application/x-tex\">A_{\\rm new}=T^{-1}AS</annotation></semantics></math>"
        ]
      }
    ]
  },
  "36": {
    "intro": [
      [
        "In an associative memory you give an incomplete pattern and ask for the original. Think of one part of a printed digit behind a strip of paper. Enter zero for the hidden bits so they contribute nothing to similarity. Enter −1 when you actually saw a white pixel in a bipolar code. Those are different kinds of evidence."
      ],
      [
        "در حافظهٔ تداعی‌گر یک الگوی ناقص می‌دهی و نمونهٔ سالم می‌خواهی. تصور کن قسمتی از رقم زیر نوار کاغذ پنهان است. برای بخش پنهان صفر بگذار تا در تشخیص شباهت سهمی نداشته باشد. منفی یک یعنی واقعاً دیده‌ای پیکسل سفید است. این دو نوع نشانه را قاطی نکن."
      ]
    ],
    "title": [
      "Recover one missing coordinate by projection",
      "یک مؤلفهٔ حذف‌شده را با تصویر بازیابی کن"
    ],
    "steps": [
      {
        "text": [
          "Store only the unit direction (1,1,0)/√2. The available cue (1,0,0) has projection length 1/√2 along it. Multiply that number by the stored direction.",
          "فقط جهت واحد (۱، ۱، صفر) تقسیم بر جذر ۲ را ذخیره کن. نشانهٔ (۱، صفر، صفر) در آن جهت ضریب یک تقسیم بر جذر ۲ دارد. ضریب را در جهت ذخیره‌شده ضرب کن."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>u</mi><mo stretchy=\"false\">(</mo><msup><mi>u</mi><mi mathvariant=\"sans-serif\">T</mi></msup><mi>q</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mfrac><mn>1</mn><msqrt><mn>2</mn></msqrt></mfrac><mfrac><mrow><mo stretchy=\"false\">(</mo><mn>1</mn><mo separator=\"true\">,</mo><mn>1</mn><mo separator=\"true\">,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></mrow><msqrt><mn>2</mn></msqrt></mfrac><mo>=</mo><mo stretchy=\"false\">(</mo><mn>0.5</mn><mo separator=\"true\">,</mo><mn>0.5</mn><mo separator=\"true\">,</mo><mn>0</mn><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">u(u^\\mathsf T q)=\\frac{1}{\\sqrt2}\\frac{(1,1,0)}{\\sqrt2}=(0.5,0.5,0)</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "The second coordinate reappeared because the model only outputs vectors along the memorized pattern. If another pattern matches the visible part just as well, the missing piece can be ambiguous.",
          "مؤلفهٔ دوم برگشت چون خروجی باید روی جهت الگوی حفظ‌شده باشد. اگر الگوی دیگری قسمت دیده‌شدهٔ یکسان داشته باشد، حدس بخش گمشده می‌تواند مبهم شود."
        ],
        "math": []
      }
    ]
  },
  "37": {
    "intro": [
      [
        "Repeating the same experience should not always double its influence forever. Pure Hebb can keep growing because it adds a similar positive contribution at every repeat. Decay, error correction and Oja’s normalization change what is subtracted. Ask which problem each one is trying to solve."
      ],
      [
        "تکرار یک تجربه قرار نیست اثرش را تا بی‌نهایت زیاد کند. هب ساده می‌تواند با هر تکرار سهم مشابهی اضافه و وزن را بزرگ‌تر کند. فراموشی، تصحیح خطا و پایدارسازی اوجا جملهٔ کاهشی متفاوت دارند. مشخص کن هر کدام چه مشکلی را حل می‌کنند."
      ]
    ],
    "title": [
      "Compare growth with decay",
      "رشد وزن را با فراموشی مقایسه کن"
    ],
    "steps": [
      {
        "text": [
          "Start at zero and add two on every step. The sequence is 2,4,6. Now use half of the previous weight plus two. It becomes 2,3,3.5. A fixed point satisfies w=0.5w+2, yielding 4.",
          "از صفر شروع کن و هر دفعه ۲ اضافه کن. دنباله ۲، ۴، ۶ است. حالا نصف وزن قبلی را با ۲ جمع کن. دنباله ۲، ۳، ۳٫۵ می‌شود. در نقطهٔ ثابت w با 0.5w+2 برابر است، پس به ۴ می‌رسیم."
        ],
        "math": []
      },
      {
        "text": [
          "Oja’s rule modifies the weight along its own direction, with magnitude depending on the output. Sanger’s rule also subtracts contributions from earlier outputs so later units can focus on other principal directions.",
          "اوجا در راستای خود وزن جمله‌ای کم می‌کند که اندازه‌اش به خروجی بستگی دارد. سنگر سهم خروجی‌های پیشین را هم کم می‌کند تا واحدهای بعدی بتوانند جهت‌های اصلی دیگری پیدا کنند."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">Δ</mi><mi>w</mi><mo>=</mo><mi>η</mi><mi>y</mi><mo stretchy=\"false\">(</mo><mi>p</mi><mo>−</mo><mi>y</mi><mi>w</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">\\Delta w=\\eta y(p-yw)</annotation></semantics></math>"
        ]
      }
    ]
  },
  "38": {
    "intro": [
      [
        "Imagine zooming in on a curved road. Very close to one spot it looks like a straight tangent. Zoom out slightly and you notice the bend. Taylor’s approximation does the same for the cost: current height, local slope and then curvature."
      ],
      [
        "روی جاده‌ای خمیده بزرگ‌نمایی کن. خیلی نزدیک به یک نقطه، مسیر شبیه خط مماس است. کمی دورتر انحنا را هم می‌بینی. تقریب تیلور برای هزینه چنین کاری می‌کند: ارتفاع فعلی، شیب محلی و سپس انحنا."
      ]
    ],
    "title": [
      "See what the second-order term adds",
      "اثر جملهٔ مرتبهٔ دوم را ببین"
    ],
    "steps": [
      {
        "text": [
          "For F(w)=w² near w=2, the height is 4, the slope is 4 and the second derivative is 2. Move by 0.1. The tangent estimates 4.4.",
          "تابع F(w)=w² نزدیک w=2 مقدار ۴، شیب ۴ و مشتق دوم ۲ دارد. ۰٫۱ جلو برو. خط مماس مقدار ۴٫۴ تخمین می‌زند."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>F</mi><mo stretchy=\"false\">(</mo><mi>w</mi><mo>+</mo><mi mathvariant=\"normal\">Δ</mi><mo stretchy=\"false\">)</mo><mo>≈</mo><mi>F</mi><mo stretchy=\"false\">(</mo><mi>w</mi><mo stretchy=\"false\">)</mo><mo>+</mo><msup><mi>F</mi><mo mathvariant=\"normal\" lspace=\"0em\" rspace=\"0em\">′</mo></msup><mo stretchy=\"false\">(</mo><mi>w</mi><mo stretchy=\"false\">)</mo><mi mathvariant=\"normal\">Δ</mi><mo>+</mo><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><msup><mi>F</mi><mrow><mo mathvariant=\"normal\">′</mo><mo mathvariant=\"normal\">′</mo></mrow></msup><mo stretchy=\"false\">(</mo><mi>w</mi><mo stretchy=\"false\">)</mo><msup><mi mathvariant=\"normal\">Δ</mi><mn>2</mn></msup></mrow><annotation encoding=\"application/x-tex\">F(w+\\Delta)\\approx F(w)+F&#x27;(w)\\Delta+\\tfrac12F&#x27;&#x27;(w)\\Delta^2</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Curvature adds 0.01, giving 4.41, the same as the true square of 2.1. For a general function the agreement is only local, so check the scale of the step.",
          "انحنا ۰٫۰۱ اضافه می‌کند تا ۴٫۴۱ شود که همان مربع واقعی ۲٫۱ است. برای تابع کلی، تقریب فقط نزدیک نقطه خوب است. اندازهٔ گام را بررسی کن."
        ],
        "math": []
      }
    ]
  },
  "39": {
    "intro": [
      [
        "Imagine walking downhill. The gradient tells you the steepest uphill direction. Reverse it, then choose how far to go. A small step can be slow; a big step can throw you over the valley. In a long narrow valley, watch the steep coordinate first because it limits a safe fixed rate."
      ],
      [
        "راه رفتن روی سراشیبی را تصور کن. گرادیان جهت بیشترین سربالایی را می‌دهد. جهتش را برگردان و بعد اندازهٔ قدم را تعیین کن. قدم کوچک می‌تواند کند باشد و قدم بزرگ ممکن است تو را به سوی دیگر دره پرت کند. در درهٔ باریک، مختصات پرشیب سقف نرخ ثابت را محدود می‌کند."
      ]
    ],
    "title": [
      "Try stable and unstable steps",
      "یک گام پایدار و یک گام ناپایدار امتحان کن"
    ],
    "steps": [
      {
        "text": [
          "For F=(x²+8y²)/2 from (3,2), the gradient is (3,16). Step 0.1 gives (2.7,0.4). The y component moves very close to zero in one step.",
          "برای نصف مجموع x² و 8y² از (۳، ۲) شروع کن. گرادیان (۳، ۱۶) است. با گام ۰٫۱ به (۲٫۷، ۰٫۴) می‌رسی و مؤلفهٔ y به صفر نزدیک می‌شود."
        ],
        "math": []
      },
      {
        "text": [
          "Repeat from the same start with rate 0.3. Now y becomes −2.8, larger in magnitude. The limiting eigenvalue is 8, so the stability interval ends at 0.25.",
          "از همان نقطه با گام ۰٫۳ دوباره شروع کن. y برابر منفی ۲٫۸ می‌شود که قدرمطلقش بزرگ‌تر است. بزرگ‌ترین مقدار ویژه ۸ است، پس بازهٔ پایدار تا ۰٫۲۵ ادامه دارد."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>y</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msub><mo>=</mo><mo stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mn>8</mn><mi>η</mi><mo stretchy=\"false\">)</mo><msub><mi>y</mi><mi>k</mi></msub><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mi mathvariant=\"normal\">∣</mi><mn>1</mn><mo>−</mo><mn>8</mn><mi>η</mi><mi mathvariant=\"normal\">∣</mi><mo>&lt;</mo><mn>1</mn></mrow><annotation encoding=\"application/x-tex\">y_{k+1}=(1-8\\eta)y_k,\\qquad |1-8\\eta|&lt;1</annotation></semantics></math>"
        ]
      }
    ]
  },
  "40": {
    "intro": [
      [
        "If one search direction partly undoes the last step, you zigzag. Conjugate gradient chooses directions that are independent with respect to the curvature, so an exact line search in the next direction preserves the earlier quadratic improvement. Think of stretched contour ellipses, where ordinary visual perpendicularity does not capture how the cost bends."
      ],
      [
        "وقتی جهت جدید بخشی از پیشرفت قدم قبل را خراب کند، مسیری زیگزاگی می‌گیری. گرادیان مزدوج جهت‌ها را با توجه به انحنا مستقل می‌کند تا خط‌جست‌وجوی دقیق در جهت بعد پیشرفت قبلی را حفظ کند. به منحنی‌های تراز کشیده فکر کن؛ عمود بودن معمول به‌تنهایی انحنا را حساب نمی‌کند."
      ]
    ],
    "title": [
      "Construct two curvature-conjugate directions",
      "دو جهت مزدوج نسبت به انحنا بساز"
    ],
    "steps": [
      {
        "text": [
          "For H=diag(1,4), choose d₁=(2,1) and d₂=(2,−1). Their ordinary dot product is 3. Multiply the second direction by H before taking the dot product. The weighted result is zero.",
          "برای هسین قطری (۱، ۴)، جهت‌های (۲، ۱) و (۲، منفی ۱) را بگیر. ضرب داخلی معمول ۳ است. این بار اول جهت دوم را در H ضرب کن و بعد ضرب داخلی بگیر. جواب وزن‌دار صفر می‌شود."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msubsup><mi>d</mi><mn>1</mn><mi mathvariant=\"sans-serif\">T</mi></msubsup><mi>H</mi><msub><mi>d</mi><mn>2</mn></msub><mo>=</mo><mo stretchy=\"false\">(</mo><mn>2</mn><mo separator=\"true\">,</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mrow><mo fence=\"true\">[</mo><mtable rowspacing=\"0.16em\" columnalign=\"center\" columnspacing=\"1em\"><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mn>2</mn></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel=\"0\" displaystyle=\"false\"><mrow><mo>−</mo><mn>4</mn></mrow></mstyle></mtd></mtr></mtable><mo fence=\"true\">]</mo></mrow><mo>=</mo><mn>4</mn><mo>−</mo><mn>4</mn><mo>=</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">d_1^\\mathsf T H d_2=(2,1)\\begin{bmatrix}2\\\\-4\\end{bmatrix}=4-4=0</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "If the gradient is zero along the first direction after line search, changing x by a multiple of the second direction adds zero to that directional derivative. This is the reason earlier work survives.",
          "اگر بعد از خط‌جست‌وجو مشتق راستای اول صفر شود، رفتن در راستای دوم مقدار صفر به مشتق راستای اول اضافه می‌کند. این دلیل حفظ نتیجهٔ مرحلهٔ قبل است."
        ],
        "math": []
      }
    ]
  }
});

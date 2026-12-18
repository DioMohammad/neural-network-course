'use strict';
Object.assign(lessonGuides, {
  "22": {
    "intro": [
      [
        "Autograd is like writing a receipt for every calculation. It remembers which values went into each operation so it can apply the chain rule later. After backward, a leaf’s .grad stores a running total. Updating the parameter outside gradient tracking and clearing that total makes the next iteration use a fresh derivative."
      ],
      [
        "مشتق‌گیری خودکار مثل نگه داشتن رسید هر محاسبه است. ثبت می‌کند هر عملیات چه ورودی داشته تا بعد قانون زنجیره‌ای را اجرا کند. پس از backward، مقدار .grad در متغیر برگ مجموع گرادیان‌های گذشته را نگه می‌دارد. بیرون از ردیابی مشتق پارامتر را تغییر بده و این مجموع را پاک کن تا گام بعد مشتق تازه داشته باشد."
      ]
    ],
    "title": [
      "Why does the second derivative print 18?",
      "چرا چاپ دوم گرادیان می‌تواند ۱۸ باشد؟"
    ],
    "steps": [
      {
        "text": [
          "Start x=5 and compute L=x². The derivative is 10. A gradient step of rate 0.1 gives x=4. Rebuild the graph from that new x, then compute the second derivative, which is 8.",
          "از x=5 و L=x² شروع کن. مشتق ۱۰ است. با گام ۰٫۱ به x=4 می‌رسی. گراف را برای مقدار جدید بساز تا مشتق این گام ۸ شود."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mfrac><mi>d</mi><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><msup><mi>x</mi><mn>2</mn></msup><mo>=</mo><mn>2</mn><mi>x</mi><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msup><mi>x</mi><mo>+</mo></msup><mo>=</mo><mn>5</mn><mo>−</mo><mn>0.1</mn><mo stretchy=\"false\">(</mo><mn>10</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>4</mn></mrow><annotation encoding=\"application/x-tex\">\\frac{d}{dx}x^2=2x,\\qquad x^+=5-0.1(10)=4</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "If you didn't clear the old .grad, backward adds 8 to 10 and the field reads 18. Print both variants. In gradient accumulation you do this on purpose, while ordinary training calls zero_grad before the next backward.",
          "اگر .grad قبلی را پاک نکرده باشی، backward مقدار ۸ را به ۱۰ اضافه می‌کند و میدان ۱۸ می‌شود. هر دو حالت را در کد چاپ کن. در انباشت گرادیان این کار عمدی است، اما برای گام معمول قبل از گذر عقب بعدی zero_grad را می‌زنیم."
        ],
        "math": []
      }
    ]
  },
  "23": {
    "intro": [
      [
        "Read a training loop as four sentences. Make a prediction. Measure how far it is from the target. Find which parameters caused that error. Step in the opposite direction. Clear old gradients before the next round. First do those operations for one row by hand to make the code intelligible."
      ],
      [
        "حلقهٔ آموزش را با چهار جمله بخوان. پیش‌بینی کن. فاصله از هدف را بسنج. سهم هر پارامتر در خطا را با مشتق پیدا کن. در جهت مخالف گام بزن. برای دور بعد گرادیان قدیمی را پاک کن. اول روی یک ردیف دستی انجام بده تا کد معنی پیدا کند."
      ]
    ],
    "title": [
      "Compare the manual update to optimizer.step()",
      "گام دستی را با optimizer.step() مقایسه کن"
    ],
    "steps": [
      {
        "text": [
          "Input 2, target 5, w=1 and b=0 give y=2 and full squared loss 9. The derivative at y is −6. Multiply by 2 for the weight gradient and by 1 for the bias gradient.",
          "ورودی ۲، هدف ۵، وزن ۱ و بایاس صفر خروجی ۲ و مربع خطای ۹ می‌دهند. مشتق نسبت به خروجی منفی ۶ است. برای گرادیان وزن آن را در ۲ و برای بایاس در ۱ ضرب کن."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi mathvariant=\"normal\">∂</mi><mi>w</mi></msub><mi>L</mi><mo>=</mo><mn>2</mn><mo stretchy=\"false\">(</mo><mi>y</mi><mo>−</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mi>x</mi><mo>=</mo><mo>−</mo><mn>12</mn><mo separator=\"true\">,</mo><mspace width=\"2em\"/><msub><mi mathvariant=\"normal\">∂</mi><mi>b</mi></msub><mi>L</mi><mo>=</mo><mn>2</mn><mo stretchy=\"false\">(</mo><mi>y</mi><mo>−</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mo>−</mo><mn>6</mn></mrow><annotation encoding=\"application/x-tex\">\\partial_w L=2(y-t)x=-12,\\qquad \\partial_b L=2(y-t)=-6</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "At rate 0.1, the new weight and bias are 2.2 and 0.6. Execute one forward pass after the step and get 5. This demonstrates the calculation on this one sample; evaluate the model on new data too.",
          "با گام ۰٫۱ وزن تازه ۲٫۲ و بایاس ۰٫۶ است. یک بار دیگر گذر جلو حساب کن تا ۵ بگیری. این حساب روی همان یک نمونه را نشان می‌دهد. برای ارزیابی، دادهٔ تازه هم لازم است."
        ],
        "math": []
      }
    ]
  },
  "24": {
    "intro": [
      [
        "Picture a tray of postcards. The batch axis chooses which postcard, the channel axis chooses which colour layer, and height and width choose the pixel. Before indexing or flattening, say aloud which axis you intend to change. You can have the correct number of entries and still mix entries from different samples."
      ],
      [
        "سینی کارت‌پستال را تصور کن. محور دسته مشخص می‌کند کدام کارت، محور کانال کدام لایهٔ رنگ و ارتفاع و عرض کدام پیکسل. قبل از اندیس‌گذاری یا تخت کردن، بگو کدام محور را می‌خواهی تغییر دهی. برابر بودن تعداد درایه‌ها تضمین نمی‌کند نمونه‌های مختلف را قاطی نکرده‌ای."
      ]
    ],
    "title": [
      "Flatten each picture while keeping the batch",
      "هر تصویر را جداگانه تخت کن"
    ],
    "steps": [
      {
        "text": [
          "Eight RGB images of size four by six have shape (8,3,4,6). Each image has 3×4×6=72 entries. The whole batch contains 576 numbers.",
          "هشت تصویر RGB چهار در شش شکل (۸، ۳، ۴، ۶) دارند. هر تصویر ۳ ضربدر ۴ ضربدر ۶ یعنی ۷۲ درایه دارد. کل دسته ۵۷۶ عدد دارد."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mo stretchy=\"false\">(</mo><mn>8</mn><mo separator=\"true\">,</mo><mn>3</mn><mo separator=\"true\">,</mo><mn>4</mn><mo separator=\"true\">,</mo><mn>6</mn><mo stretchy=\"false\">)</mo><mo>⟶</mo><mo stretchy=\"false\">(</mo><mn>8</mn><mo separator=\"true\">,</mo><mn>72</mn><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">(8,3,4,6)\\longrightarrow(8,72)</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Flatten starting at the channel axis to keep one row per image. A shape of (576,) also holds 576 entries but loses the separate examples.",
          "از محور کانال تخت کن تا برای هر تصویر یک سطر بماند. شکل (۵۷۶،) هم ۵۷۶ عدد دارد ولی جدایی نمونه‌ها را از دست می‌دهد."
        ],
        "math": []
      }
    ]
  },
  "25": {
    "intro": [
      [
        "Write the same two dot products for the first row and then the second row of a batch. You are repeating the same recipe with the same weights. Matrix multiplication lays all those repeated operations into one expression. Broadcasting is a separate rule: it expands a singleton dimension, and can silently choose the wrong one if you neglect shape."
      ],
      [
        "برای ردیف اول دسته دو ضرب داخلی و برای ردیف دوم همان دو ضرب را بنویس. دستور و وزن‌ها ثابت‌اند. ضرب ماتریسی همهٔ عملیات تکراری را در یک عبارت می‌گذارد. پخش ابعاد قاعده‌ای جداست که محورِ اندازه‌یک را گسترش می‌دهد و اگر شکل‌ها را چک نکنی ممکن است بی‌صدا محور اشتباه را انتخاب کند."
      ]
    ],
    "title": [
      "Spot a four-by-four loss that should have four entries",
      "جدول خطای چهار در چهار را که باید چهار عضو داشته باشد شناسایی کن"
    ],
    "steps": [
      {
        "text": [
          "You have four predictions shaped (4,1) and four targets shaped (4,). Align their dimensions from the right. The target behaves like one row of length four. Subtracting forms a 4×4 array of pairwise differences.",
          "چهار پیش‌بینی با شکل (۴، ۱) و چهار هدف با شکل (۴،) داری. ابعاد را از راست هم‌راستا کن. هدف شبیه یک سطر چهارستونی است. تفریق، جدول ۴ در ۴ اختلاف جفت‌به‌جفت می‌سازد."
        ],
        "math": []
      },
      {
        "text": [
          "Reshape targets to a column so each row is paired with its own prediction. The result is (4,1). Test a non-square batch as well to catch accidentally matched axes.",
          "هدف‌ها را ستونی کن تا هر سطر با پیش‌بینی خودش جفت شود. نتیجه (۴، ۱) است. یک دستهٔ غیرمربعی را هم امتحان کن تا برابری تصادفی محور‌ها خطا را پنهان نکند."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>Y</mi><mo>=</mo><mi>X</mi><msup><mi>W</mi><mi mathvariant=\"sans-serif\">T</mi></msup><mo>+</mo><mi>b</mi><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mo stretchy=\"false\">(</mo><mi>B</mi><mo separator=\"true\">,</mo><mi>F</mi><mo stretchy=\"false\">)</mo><mo stretchy=\"false\">(</mo><mi>F</mi><mo separator=\"true\">,</mo><mi>K</mi><mo stretchy=\"false\">)</mo><mo>⟶</mo><mo stretchy=\"false\">(</mo><mi>B</mi><mo separator=\"true\">,</mo><mi>K</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">Y=XW^\\mathsf T+b,\\qquad (B,F)(F,K)\\longrightarrow(B,K)</annotation></semantics></math>"
        ]
      }
    ]
  },
  "26": {
    "intro": [
      [
        "A convolution filter is like a small stencil that you slide over a signal. It reads only the patch under the stencil, computes one weighted sum and moves on with the same weights. Reusing the stencil lets a feature mean the same thing whether it appears on the left or on the right."
      ],
      [
        "فیلتر کانولوشن مثل شابلون کوچکی است که روی سیگنال می‌لغزد. فقط وصلهٔ زیر شابلون را می‌خواند، جمع وزن‌دار می‌گیرد و با همان وزن‌ها جلو می‌رود. تکرار فیلتر یعنی یک ویژگی اگر چپ یا راست پیدا شد با دستور یکسان تشخیص داده می‌شود."
      ]
    ],
    "title": [
      "Find a contrast edge with three numbers",
      "با سه عدد یک لبهٔ روشنایی پیدا کن"
    ],
    "steps": [
      {
        "text": [
          "Slide kernel [1,0,−1] along [2,2,8,8,8]. At the first position multiply and sum the window [2,2,8]. The result is −6. At the second window [2,8,8] you again get −6.",
          "هستهٔ [۱، صفر، منفی ۱] را روی [۲، ۲، ۸، ۸، ۸] بلغزان. در موقعیت اول پنجرهٔ [۲، ۲، ۸] را ضرب و جمع کن؛ نتیجه منفی ۶ است. در پنجرهٔ دوم [۲، ۸، ۸] دوباره منفی ۶ می‌شود."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mn>1</mn><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>+</mo><mn>0</mn><mo stretchy=\"false\">(</mo><mn>2</mn><mo stretchy=\"false\">)</mo><mo>−</mo><mn>1</mn><mo stretchy=\"false\">(</mo><mn>8</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mo>−</mo><mn>6</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"/><mn>1</mn><mo stretchy=\"false\">(</mo><mn>8</mn><mo stretchy=\"false\">)</mo><mo>+</mo><mn>0</mn><mo stretchy=\"false\">(</mo><mn>8</mn><mo stretchy=\"false\">)</mo><mo>−</mo><mn>1</mn><mo stretchy=\"false\">(</mo><mn>8</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0</mn></mrow><annotation encoding=\"application/x-tex\">1(2)+0(2)-1(8)=-6,\\quad 1(8)+0(8)-1(8)=0</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "At the third window all values match, so the positive and negative weights cancel. The kernel responds to a change in brightness, not the brightness level itself. In PyTorch the given kernel is not reversed.",
          "در پنجرهٔ سوم همه برابرند و اثر وزن مثبت و منفی همدیگر را خنثی می‌کند. فیلتر تغییر روشنایی را می‌بیند. در Conv2d رایج، هسته با همان ترتیب داده‌شده اعمال می‌شود."
        ],
        "math": []
      }
    ]
  },
  "27": {
    "intro": [
      [
        "Pooling looks at a small neighbourhood and summarizes it. If a strong edge moves one pixel within a region, its maximum might remain the same. That helps classification tolerate small shifts but discards the exact location. Track what changes at each layer: channels, height and width, or the final class axis."
      ],
      [
        "تجمیع به یک همسایگی نگاه می‌کند و یک خلاصه از آن می‌دهد. اگر لبهٔ قوی یک پیکسل در همان همسایگی جابه‌جا شود، بیشینه ممکن است همان بماند. برای دسته‌بندی تحمل جابه‌جایی خوب است، اما مکان دقیق از دست می‌رود. در هر لایه بگو کدام تغییر کرده: کانال، ارتفاع و عرض، یا تعداد کلاس."
      ]
    ],
    "title": [
      "Follow one patch and then the whole image",
      "اول یک وصله و سپس کل تصویر را دنبال کن"
    ],
    "steps": [
      {
        "text": [
          "In the patch with rows (1,5) and (2,4), max pooling returns 5; average pooling returns (1+5+2+4)/4=3. Choose which statistic matches the features you care about.",
          "در وصله با سطرهای (۱، ۵) و (۲، ۴)، بیشینه ۵ و میانگین مجموع چهار عدد تقسیم بر چهار یعنی ۳ است. ببین کدام خلاصه اطلاعاتی را که لازم داری نگه می‌دارد."
        ],
        "math": []
      },
      {
        "text": [
          "For eight images with 16 feature maps of size 28×28, pooling by two keeps 16 maps but halves height and width. A global average gives one number for each map. Only the last linear layer turns those features into 10 scores.",
          "برای هشت تصویر با ۱۶ نقشهٔ ۲۸ در ۲۸، تجمیع دوتایی ۱۶ کانال را نگه می‌دارد ولی عرض و ارتفاع نصف می‌شوند. میانگین سراسری یک عدد به ازای هر نقشه می‌دهد. لایهٔ خطی آخر آن‌ها را به ۱۰ امتیاز تبدیل می‌کند."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mo stretchy=\"false\">(</mo><mn>8</mn><mo separator=\"true\">,</mo><mn>16</mn><mo separator=\"true\">,</mo><mn>28</mn><mo separator=\"true\">,</mo><mn>28</mn><mo stretchy=\"false\">)</mo><mo>→</mo><mo stretchy=\"false\">(</mo><mn>8</mn><mo separator=\"true\">,</mo><mn>16</mn><mo separator=\"true\">,</mo><mn>14</mn><mo separator=\"true\">,</mo><mn>14</mn><mo stretchy=\"false\">)</mo><mo>→</mo><mo stretchy=\"false\">(</mo><mn>8</mn><mo separator=\"true\">,</mo><mn>16</mn><mo stretchy=\"false\">)</mo><mo>→</mo><mo stretchy=\"false\">(</mo><mn>8</mn><mo separator=\"true\">,</mo><mn>10</mn><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">(8,16,28,28)\\to(8,16,14,14)\\to(8,16)\\to(8,10)</annotation></semantics></math>"
        ]
      }
    ]
  },
  "48": {
    "intro": [
      [
        "A tensor is a collection of numbers with three extra pieces of information you will check often. Shape tells you the size of every axis, dtype tells you how each number is stored, and device says where the data is. Two arrays can look identical when printed and still fail to multiply because one is on a GPU and the other is on the CPU."
      ],
      [
        "تنسور مجموعه‌ای از عددهاست با سه ویژگی مهم. shape اندازهٔ هر محور را می‌گوید، dtype می‌گوید هر عدد چگونه ذخیره شده و device می‌گوید داده کجاست. دو آرایه ممکن است هنگام چاپ یکسان باشند ولی ضربشان خطا بدهد چون یکی روی GPU و دیگری روی CPU است."
      ]
    ],
    "title": [
      "Estimate memory before moving the tensor",
      "پیش از انتقال، اندازهٔ حافظه را تخمین بزن"
    ],
    "steps": [
      {
        "text": [
          "Shape (1000,1000) means one million entries. Float32 uses four bytes per entry, about 4 MB for the values. With float64 the values use about 8 MB.",
          "شکل هزار در هزار یعنی یک میلیون درایه. float32 چهار بایت به ازای هر عدد می‌خواهد، حدود ۴ مگابایت برای مقادیر. با float64 حدود ۸ مگابایت می‌شود."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mn>1000</mn><mo>⋅</mo><mn>1000</mn><mo>⋅</mo><mn>4</mn><mo>=</mo><mn>4</mn><mtext> </mtext><mn>000</mn><mtext> </mtext><mn>000</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">b</mi><mi mathvariant=\"normal\">y</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">s</mi></mrow></mrow><annotation encoding=\"application/x-tex\">1000\\cdot1000\\cdot4=4\\,000\\,000\\ \\mathrm{bytes}</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Moving to CUDA changes where those bytes live. It does not change the shape. Inspect the model and input device before measuring speed or diagnosing a dtype error.",
          "انتقال به CUDA فقط محل حافظه را تغییر می‌دهد. شکل عوض نمی‌شود. پیش از سنجش سرعت یا رفع خطای نوع داده، دستگاه مدل و ورودی را کنترل کن."
        ],
        "math": []
      }
    ]
  },
  "49": {
    "intro": [
      [
        "A linear regressor fits one plane in feature space. A multilayer perceptron can splice together several linear regions, allowing its slope to change across the input space. That helps only if the pattern in fresh samples really needs the extra flexibility. Compare both on the same validation split."
      ],
      [
        "رگرسیون خطی در فضای ویژگی یک صفحه برازش می‌کند. شبکهٔ چندلایه چند ناحیهٔ خطی را کنار هم قرار می‌دهد و شیب می‌تواند با ورودی عوض شود. این انعطاف فقط وقتی مفید است که الگوی دادهٔ تازه به آن نیاز داشته باشد. مدل خطی و شبکه را روی اعتبارسنجی یکسان مقایسه کن."
      ]
    ],
    "title": [
      "Count through the lecturer’s housing MLP",
      "پارامترهای MLP مسکن استاد را لایه‌به‌لایه بشمار"
    ],
    "steps": [
      {
        "text": [
          "The data has eight features per house. The hidden layers have widths 50 and 40. The first linear layer uses 400 weights plus 50 biases. The next needs 2000 weights plus 40 biases.",
          "هر خانه هشت ویژگی دارد. دو لایهٔ پنهان عرض ۵۰ و ۴۰ دارند. اولی ۴۰۰ وزن و ۵۰ بایاس دارد و دومی ۲۰۰۰ وزن و ۴۰ بایاس می‌خواهد."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mn>8</mn><mo>⋅</mo><mn>50</mn><mo>+</mo><mn>50</mn><mo>+</mo><mn>50</mn><mo>⋅</mo><mn>40</mn><mo>+</mo><mn>40</mn><mo>+</mo><mn>40</mn><mo>⋅</mo><mn>1</mn><mo>+</mo><mn>1</mn><mo>=</mo><mn>2531</mn></mrow><annotation encoding=\"application/x-tex\">8\\cdot50+50+50\\cdot40+40+40\\cdot1+1=2531</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "The final layer outputs one price per row using 41 parameters. The total is 2531. The baseline uses only nine. Keep preprocessing and metric fixed so you measure the difference from architecture.",
          "لایهٔ آخر با ۴۱ پارامتر برای هر سطر یک قیمت می‌دهد. مجموع ۲۵۳۱ است و مدل خط پایه فقط ۹ پارامتر دارد. آماده‌سازی داده و معیار را ثابت نگه دار تا اثر معماری را بسنجی."
        ],
        "math": []
      }
    ]
  },
  "50": {
    "intro": [
      [
        "Do not memorize output shape as a rule without a picture. Imagine indexing every window start. Padding adds room at both ends, stride skips potential start points, and the final full window must fit inside the padded input. Channels determine how many slices are summed for one window, not how far the filter slides."
      ],
      [
        "اندازهٔ خروجی را بدون تصویر حفظ نکن. جای شروع همهٔ پنجره‌ها را شماره بزن. حاشیه‌گذاری در دو طرف جا اضافه می‌کند، گام بعضی شروع‌ها را رد می‌کند و آخرین پنجره باید کامل داخل عرض جدید جا شود. کانال‌ها تعیین می‌کنند چند برش در هر پنجره جمع می‌شود و به تعداد جابه‌جایی ربطی ندارند."
      ]
    ],
    "title": [
      "Count the windows before using the formula",
      "قبل از فرمول، پنجره‌ها را بشمار"
    ],
    "steps": [
      {
        "text": [
          "Input width seven with one zero on each side gives width nine. A width-three kernel with stride two can start at zero, two, four and six. Four results.",
          "عرض ورودی ۷ با یک صفر در هر طرف، ۹ می‌شود. هستهٔ سه‌خانه‌ای با گام دو می‌تواند از صفر، ۲، ۴ و ۶ شروع کند. چهار خروجی داریم."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>W</mi><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></msub><mo>=</mo><mrow><mo fence=\"true\">⌊</mo><mfrac><mrow><mi>W</mi><mo>+</mo><mn>2</mn><mi>P</mi><mo>−</mo><mi>D</mi><mo stretchy=\"false\">(</mo><mi>K</mi><mo>−</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>−</mo><mn>1</mn></mrow><mi>S</mi></mfrac><mo fence=\"true\">⌋</mo></mrow><mo>+</mo><mn>1</mn><mo>=</mo><mrow><mo fence=\"true\">⌊</mo><mfrac><mrow><mn>7</mn><mo>+</mo><mn>2</mn><mo>−</mo><mn>3</mn></mrow><mn>2</mn></mfrac><mo fence=\"true\">⌋</mo></mrow><mo>+</mo><mn>1</mn><mo>=</mo><mn>4</mn></mrow><annotation encoding=\"application/x-tex\">W_{\\mathrm{out}}=\\left\\lfloor\\frac{W+2P-D(K-1)-1}{S}\\right\\rfloor+1=\\left\\lfloor\\frac{7+2-3}{2}\\right\\rfloor+1=4</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "For an RGB 3×3 filter, multiply by three input channels and then add one bias. Sixteen filters create sixteen output maps and 448 trainable values.",
          "در فیلتر RGB سه در سه، اندازهٔ مکانی را در سه کانال ضرب کن و بعد یک بایاس اضافه کن. شانزده فیلتر یعنی شانزده نقشه و ۴۴۸ مقدار قابل آموزش."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mn>16</mn><mo stretchy=\"false\">(</mo><mn>3</mn><mo>⋅</mo><mn>3</mn><mo>⋅</mo><mn>3</mn><mo>+</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>448</mn></mrow><annotation encoding=\"application/x-tex\">16(3\\cdot3\\cdot3+1)=448</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "In the lecturer’s Conv_Layer notebook, the two RGB images are reordered from channels-last to channels-first, then cropped to height 70 and width 120. There are 32 filters of size 7×7, stride one and zero padding. Each dimension loses six positions, so the shape is (2,32,64,114).",
          "در نوت‌بوک Conv_Layer استاد، محور کانال دو تصویر RGB از آخر به قبل از ارتفاع و عرض می‌رود. سپس به ارتفاع ۷۰ و عرض ۱۲۰ برش می‌خورند. ۳۲ فیلتر ۷ در ۷ با گام یک و حاشیهٔ صفر داریم. از هر بُعد مکانی شش خانه کم می‌شود، پس شکل خروجی (۲، ۳۲، ۶۴، ۱۱۴) است."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mo stretchy=\"false\">(</mo><mn>2</mn><mo separator=\"true\">,</mo><mn>3</mn><mo separator=\"true\">,</mo><mn>70</mn><mo separator=\"true\">,</mo><mn>120</mn><mo stretchy=\"false\">)</mo><mover><mo stretchy=\"true\" minsize=\"3.0em\">→</mo><mpadded width=\"+0.6em\" lspace=\"0.3em\"><mrow><mn>32</mn><mtext>  </mtext><mrow><mi mathvariant=\"normal\">f</mi><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">s</mi></mrow></mrow></mpadded></mover><mo stretchy=\"false\">(</mo><mn>2</mn><mo separator=\"true\">,</mo><mn>32</mn><mo separator=\"true\">,</mo><mn>64</mn><mo separator=\"true\">,</mo><mn>114</mn><mo stretchy=\"false\">)</mo><mo separator=\"true\">,</mo><mspace width=\"2em\"/><mn>32</mn><mo stretchy=\"false\">(</mo><mn>3</mn><mo>⋅</mo><mn>7</mn><mo>⋅</mo><mn>7</mn><mo>+</mo><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mn>4736</mn></mrow><annotation encoding=\"application/x-tex\">(2,3,70,120)\\xrightarrow{32\\;\\mathrm{filters}}(2,32,64,114),\\qquad 32(3\\cdot7\\cdot7+1)=4736</annotation></semantics></math>"
        ]
      }
    ]
  },
  "51": {
    "intro": [
      [
        "When opening the lecturer's MNIST notebook, follow tensor shapes instead of trying to remember a line such as Linear(2304,128). Work out where 2304 comes from. At the end, give one raw score per class to the loss, and compare the highest score with the label for evaluation."
      ],
      [
        "هنگام باز کردن نوت‌بوک MNIST استاد، شکل تنسورها را دنبال کن و به‌جای حفظ Linear(2304,128) ببین ۲۳۰۴ از کجا آمده. در آخر یک امتیاز خام به ازای هر کلاس به تابع زیان بده. برای ارزیابی، شمارهٔ بیشترین امتیاز را با هدف مقایسه کن."
      ]
    ],
    "title": [
      "Reproduce the MNIST dimensions and the epoch metric",
      "شکل مدل MNIST و معیار کل دور را حساب کن"
    ],
    "steps": [
      {
        "text": [
          "The three pools shrink each spatial axis from 28 to 14 to 7 to 3. Odd size seven has only three full width-two windows. With 256 output maps, flattening produces 2304 features per image.",
          "سه تجمیع هر محور را از ۲۸ به ۱۴، ۷ و ۳ می‌رسانند. در طول فرد ۷ فقط سه پنجرهٔ دوتایی کامل جا می‌شود. با ۲۵۶ نقشهٔ خروجی، تخت کردن برای هر تصویر ۲۳۰۴ ویژگی می‌دهد."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mn>256</mn><mo>⋅</mo><mn>3</mn><mo>⋅</mo><mn>3</mn><mo>=</mo><mn>2304</mn></mrow><annotation encoding=\"application/x-tex\">256\\cdot3\\cdot3=2304</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "If batch one gets 48/64 correct and batch two 7/8, pool the counts rather than averaging the percentages. Turn off Dropout with eval() during this check.",
          "اگر دستهٔ اول ۴۸ از ۶۴ و دومی ۷ از ۸ درست داشته باشد، شمار درست‌ها و نمونه‌ها را جمع کن. درصدها را ساده میانگین نگیر. در ارزیابی با eval()، Dropout را خاموش کن."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">Accuracy</mi><mo>⁡</mo><mo>=</mo><mfrac><mrow><mn>48</mn><mo>+</mo><mn>7</mn></mrow><mrow><mn>64</mn><mo>+</mo><mn>8</mn></mrow></mfrac><mo>≈</mo><mn>76.4</mn><mi mathvariant=\"normal\">%</mi></mrow><annotation encoding=\"application/x-tex\">\\operatorname{Accuracy}=\\frac{48+7}{64+8}\\approx76.4\\%</annotation></semantics></math>"
        ]
      }
    ]
  },
  "52": {
    "intro": [
      [
        "Architecture names are easier to remember as answers to constraints. A stack of small filters builds a larger receptive field. Parallel branches look at the same input at different scales. A residual block adds a shortcut so a layer can focus on learning a change, while preserving information on another path."
      ],
      [
        "اسم معماری‌ها را به نیازشان وصل کن. چند فیلتر کوچک روی هم میدان پذیرش بزرگ‌تر می‌سازند. شاخه‌های موازی یک ورودی را در مقیاس‌های مختلف می‌بینند. بلوک باقیمانده مسیر میان‌بر می‌گذارد تا یک شاخه اصلاح را یاد بگیرد و مسیر دیگر اطلاعات را منتقل کند."
      ]
    ],
    "title": [
      "Test a plain block and a residual block",
      "بلوک ساده و بلوک باقیمانده را امتحان کن"
    ],
    "steps": [
      {
        "text": [
          "For an input x and a learned branch F(x), imagine F(x) currently returns zero. The plain output is zero. In a residual block the shortcut adds x so the result is still x.",
          "برای ورودی x و شاخهٔ یادگیرندهٔ F(x)، فرض کن فعلاً شاخه خروجی صفر می‌دهد. بلوک ساده صفر می‌دهد. بلوک باقیمانده خود x را اضافه می‌کند و ورودی عبور می‌کند."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi>y</mi><mo>=</mo><mi>x</mi><mo>+</mo><mi>F</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">y=x+F(x)</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "If spatial shapes differ, supply a projection on the shortcut before addition. Compare candidate models on the same data and measure latency on the target device rather than relying on one accuracy value.",
          "اگر شکل‌ها متفاوت‌اند، پیش از جمع روی میان‌بر نگاشت بگذار تا هم‌شکل شوند. مدل‌ها را روی دادهٔ مشترک بسنج و زمان پاسخ را روی دستگاه مقصد اندازه بگیر."
        ],
        "math": []
      }
    ]
  },
  "53": {
    "intro": [
      [
        "A classifier answers what is present. A detector also tells you where each object is. If a pretrained model already learns useful edges and textures, you can fit a new output head on your images. A head for classification produces scores; a localization head adds coordinates, and detection handles multiple boxes."
      ],
      [
        "طبقه‌بند می‌گوید چه چیزی در تصویر هست. آشکارساز اضافه می‌گوید هر شیء کجاست. اگر بدنهٔ ازپیش‌آموزش‌دیده لبه‌ها و بافت مفید را یاد گرفته، می‌توانی سر جدید برای تصاویر خودت آموزش بدهی. سر طبقه‌بندی امتیاز می‌دهد، سر مکان‌یابی مختصات اضافه می‌کند و آشکارسازی چند جعبه دارد."
      ]
    ],
    "title": [
      "Decide which box survives",
      "انتخاب کن کدام جعبه باقی بماند"
    ],
    "steps": [
      {
        "text": [
          "Two boxes of the same class overlap with area 60. Each has area 80, so their union is 100. Their overlap ratio is 0.6. If the threshold is 0.5, standard NMS can keep the higher-score box and drop the duplicate.",
          "دو جعبهٔ هم‌کلاس ۶۰ واحد اشتراک دارند. مساحت هریک ۸۰ است، پس اجتماع ۱۰۰ است و نسبت ۰٫۶. اگر آستانه ۰٫۵ باشد، NMS جعبهٔ با امتیاز بالاتر را نگه می‌دارد و جعبهٔ تکراری را حذف می‌کند."
        ],
        "math": [
          "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><mi mathvariant=\"normal\">IoU</mi><mo>⁡</mo><mo>=</mo><mfrac><mn>60</mn><mrow><mn>80</mn><mo>+</mo><mn>80</mn><mo>−</mo><mn>60</mn></mrow></mfrac><mo>=</mo><mn>0.6</mn></mrow><annotation encoding=\"application/x-tex\">\\operatorname{IoU}=\\frac{60}{80+80-60}=0.6</annotation></semantics></math>"
        ]
      },
      {
        "text": [
          "Choose the threshold on validation images with nearby objects. If the threshold is too aggressive, boxes for two separate objects might overlap and one could be lost.",
          "آستانه را با تصاویر اعتبارسنجی شامل اشیای نزدیک تنظیم کن. اگر بیش از حد سخت‌گیر باشی، جعبه‌های دو شیء جدا ممکن است هم‌پوشانی داشته باشند و یکی حذف شود."
        ],
        "math": []
      }
    ]
  }
});

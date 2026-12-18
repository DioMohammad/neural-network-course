'use strict';
// Each language has a worked example followed by three graded questions.
const topicExercises = {
  "28": [
    [
      "A greenhouse uses a rule to open a vent at 30°C. A second controller learns from past temperature and humidity readings to predict the need for ventilation. The first uses a written threshold. The second fits a model from observations. A hybrid controller could keep the fixed opening rule as a guard and use the learned model below that threshold.",
      [
        "Which design fits parameters from past measurements?",
        "The learned predictor",
        "The fixed thermostat",
        "A thermometer on its own",
        "The predictor uses training observations to adjust its mapping."
      ],
      [
        "What does a hybrid controller combine in this example?",
        "Written rules and a learned model",
        "Two physical thermometers",
        "One fixed rule repeated twice",
        "It uses outcomes of both symbolic and learned decisions."
      ],
      [
        "Which simplified mechanism links an artificial neuron to its biological inspiration?",
        "Inputs have different influences on the output",
        "Each neuron copies a brain cell exactly",
        "Every output must be a disease diagnosis",
        "Weights represent how strongly signals contribute."
      ]
    ],
    [
      "گلخانه بالای ۳۰ درجه با یک قاعده دریچه را باز می‌کند. کنترل‌گر دوم با دما و رطوبت ثبت‌شده نیاز به تهویه را پیش‌بینی می‌کند. اولی آستانه‌ای نوشته‌شده دارد و دومی با مشاهده‌ها برازش می‌شود. در مدل ترکیبی، قاعدهٔ ثابت می‌تواند نقش محافظ داشته باشد و مدل یادگرفته‌شده قبل از رسیدن به آستانه پیشنهاد بدهد.",
      [
        "کدام روش پارامترها را با اندازه‌گیری‌های گذشته تنظیم می‌کند؟",
        "پیش‌بینی‌کنندهٔ یادگیرنده",
        "ترموستات با حد ثابت",
        "دماسنج تنها",
        "پیش‌بینی‌کننده با نمونه‌های آموزش نگاشت خود را تنظیم می‌کند."
      ],
      [
        "کنترل‌گر ترکیبی در این مثال چه چیزهایی را کنار هم قرار می‌دهد؟",
        "قواعد نوشته‌شده و مدل یادگیرنده",
        "دو دماسنج فیزیکی",
        "دو بار اجرای یک قاعدهٔ ثابت",
        "تصمیم مبتنی بر قاعده با خروجی مدل داده‌محور ترکیب می‌شود."
      ],
      [
        "کدام سازوکار سادهٔ نورون مصنوعی از ایدهٔ نورون زیستی می‌آید؟",
        "ورودی‌ها به اندازه‌های متفاوت بر خروجی اثر می‌گذارند",
        "کپی دقیق ساختار سلول مغز",
        "خروجی فقط تشخیص بیماری است",
        "وزن‌ها شدت اثر سیگنال‌ها را مدل می‌کنند."
      ]
    ]
  ],
  "29": [
    [
      "A temperature sensor sends p=4. Set w=−2 and b=9. Multiply first to get −8, then add 9 to get net input 1. Increase p to 5 and the net input falls to −1. The negative weight changes the slope, while the bias shifts both calculations by 9.",
      [
        "For p=3, w=2 and b=−4, what is the net input?",
        "2",
        "6",
        "−2",
        "Multiply 2 by 3 and then add −4."
      ],
      [
        "If p=0, which term determines the net input?",
        "The bias",
        "The input weight",
        "The product of two biases",
        "The weighted input is zero, so the net input equals the bias."
      ],
      [
        "What is the effect of replacing a positive weight with a negative one?",
        "Increasing p now decreases the net input",
        "The bias becomes zero",
        "The net input stops depending on p",
        "The weight is the slope of the affine input calculation."
      ]
    ],
    [
      "حسگر دما ورودی ۴ را می‌فرستد. وزن را منفی ۲ و بایاس را ۹ بگذار. اول ضرب کن تا منفی ۸ شود و سپس ۹ را اضافه کن تا ورودی خالص ۱ شود. با افزایش ورودی به ۵، ورودی خالص به منفی ۱ می‌رسد. وزن منفی علامت شیب را تعیین کرد و بایاس هر دو محاسبه را ۹ واحد جابه‌جا کرد.",
      [
        "با ورودی ۳، وزن ۲ و بایاس منفی ۴، ورودی خالص چقدر است؟",
        "۲",
        "۶",
        "منفی ۲",
        "حاصل ضرب ۲ در ۳ را با منفی ۴ جمع کن."
      ],
      [
        "وقتی ورودی صفر است، ورودی خالص را کدام جمله تعیین می‌کند؟",
        "بایاس",
        "وزن ورودی",
        "حاصل‌ضرب دو بایاس",
        "حاصل‌ضرب وزن و ورودی صفر می‌شود و فقط بایاس می‌ماند."
      ],
      [
        "با جایگزینی وزن مثبت با وزن منفی چه تغییری رخ می‌دهد؟",
        "با افزایش ورودی، ورودی خالص کم می‌شود",
        "بایاس صفر می‌شود",
        "ورودی خالص دیگر به ورودی وابسته نیست",
        "علامت وزن جهت شیب رابطه را تعیین می‌کند."
      ]
    ]
  ],
  "30": [
    [
      "A device keeps a running signal h[k]=0.5h[k−1]+p[k]. Start at zero and send 4, then 0, then 0. Its states are 4, 2 and 1. A memoryless rule y[k]=p[k] gives 4, 0 and 0 instead. The recurring state carries part of the old pulse into the next sample.",
      [
        "Which quantity gives the recurrent example memory?",
        "The previous state",
        "The current prediction error alone",
        "The label of the activation function",
        "The previous state feeds into the next computation."
      ],
      [
        "Two consecutive scalar linear layers both have zero bias and weights 2 and 3. What is their combined weight?",
        "6",
        "5",
        "1",
        "The second layer multiplies the first layer's result by three."
      ],
      [
        "What allows a feedforward stack to express a nonlinear map?",
        "A nonlinear activation between layers",
        "Only increasing the number of linear layers",
        "Setting every bias to zero",
        "Compositions of affine layers are still affine. Nonlinear activations change that."
      ]
    ],
    [
      "دستگاهی وضعیت جدید را از نصف وضعیت قبلی به‌علاوه ورودی جاری می‌سازد. از صفر شروع کن و ورودی‌های ۴، صفر و صفر بده. وضعیت‌ها ۴، ۲ و ۱ می‌شوند. قاعدهٔ بدون حافظه که خروجی‌اش همان ورودی است ۴، صفر و صفر می‌دهد. وضعیت بازگشتی بخشی از اثر پالس قبلی را به نمونهٔ بعد می‌برد.",
      [
        "کدام کمیت به مثال بازگشتی حافظه می‌دهد؟",
        "وضعیت قبلی",
        "فقط خطای پیش‌بینی جاری",
        "نام تابع فعال‌سازی",
        "وضعیت قبلی وارد محاسبهٔ وضعیت بعدی می‌شود."
      ],
      [
        "دو لایهٔ خطی تک‌عددی با بایاس صفر و وزن‌های ۲ و ۳ داریم. وزن معادل چیست؟",
        "۶",
        "۵",
        "۱",
        "لایهٔ دوم حاصل لایهٔ اول را در ۳ ضرب می‌کند."
      ],
      [
        "چه چیزی امکان نگاشت غیرخطی در شبکهٔ پیش‌خور را می‌دهد؟",
        "فعال‌سازی غیرخطی میان لایه‌ها",
        "فقط افزایش تعداد لایه‌های خطی",
        "صفر کردن همهٔ بایاس‌ها",
        "ترکیب نگاشت‌های افاین باز هم افاین است. فعال‌سازی غیرخطی این محدودیت را برمی‌دارد."
      ]
    ]
  ],
  "31": [
    [
      "For a two-sensor sorter, encode texture and shape as bipolar features. Make a fruit belong to class 1 when roughness minus roundness is at least 1. A fruit coded (1,−1) then scores 1 after subtracting the threshold. A fruit coded (1,1) scores −1. The two classes occupy different sides of one line.",
      [
        "With weights (−1,1) and bias −1, what is the score of (−1,1)?",
        "1",
        "−1",
        "3",
        "The weighted features add to 2, then the bias subtracts 1."
      ],
      [
        "What describes the separating line for a two-input hard-limit neuron?",
        "All points with net input zero",
        "Only fruits in the training data",
        "All points having input zero in both sensors",
        "Zero is the threshold on the weighted sum including bias."
      ],
      [
        "Two fruits have identical sensor codes. What can this classifier output for them?",
        "The same class for both",
        "Different classes based on their names",
        "A random class for each",
        "The decision depends only on the two encoded measurements."
      ]
    ],
    [
      "برای مرتب‌ساز دوحسگری، زبری و گردی را دوقطبی کدگذاری کن. وقتی زبری منهای گردی حداقل ۱ باشد، میوه در کلاس ۱ می‌رود. نمونهٔ (۱، منفی ۱) پس از کم‌کردن آستانه امتیاز ۱ و نمونهٔ (۱، ۱) امتیاز منفی ۱ می‌گیرد. دو کلاس در دو سوی یک خط‌اند.",
      [
        "با وزن‌های منفی ۱ و ۱ و بایاس منفی ۱، امتیاز ورودی (منفی ۱، ۱) چقدر است؟",
        "۱",
        "منفی ۱",
        "۳",
        "جمع وزن‌دار ۲ است و بایاس یک واحد کم می‌کند."
      ],
      [
        "خط جداساز نورون آستانه‌ای دوورودی چگونه تعریف می‌شود؟",
        "همهٔ نقاطی با ورودی خالص صفر",
        "فقط میوه‌های موجود در دادهٔ آموزش",
        "فقط نقاط با مقدار صفر در هر دو حسگر",
        "آستانه روی مجموع وزن‌دار پس از افزودن بایاس، صفر است."
      ],
      [
        "اگر دو میوه کد حسگر یکسان داشته باشند، طبقه‌بند چه پاسخی می‌دهد؟",
        "کلاس یکسان برای هر دو",
        "کلاس متفاوت از روی نام میوه",
        "کلاس تصادفی برای هر کدام",
        "تصمیم فقط به اندازه‌گیری‌های کدگذاری‌شده وابسته است."
      ]
    ]
  ],
  "32": [
    [
      "Encode quadrants using whether each of two coordinates is nonnegative. At (−2,3) the target is (0,1). If the two units predict (1,1), the error vector is (−1,0). At unit step size, only the first row changes, by (2,−3), and its bias decreases by one.",
      [
        "In a perceptron layer with two neurons, how many rows does its weight matrix have?",
        "Two",
        "One",
        "One for every training sample",
        "Each destination neuron has one row."
      ],
      [
        "A row has zero output error on the current example. What is its update?",
        "Zero",
        "The input vector",
        "Twice the target",
        "The row update multiplies its own error by the input vector."
      ],
      [
        "What do two independent binary sign tests supply?",
        "Up to four codes",
        "Only two codes",
        "Eight codes",
        "Each of two bits has two states, giving four combinations."
      ]
    ],
    [
      "ربع‌های صفحه را با نامنفی‌بودن دو مختصات کدگذاری کن. در نقطهٔ (منفی ۲، ۳)، هدف (صفر، ۱) است. اگر خروجی (۱، ۱) باشد، خطا (منفی ۱، صفر) است. با نرخ یک فقط سطر اول به اندازهٔ (۲، منفی ۳) عوض می‌شود و بایاسش یک واحد کم می‌شود.",
      [
        "در لایهٔ پرسپترون با دو نورون، ماتریس وزن چند سطر دارد؟",
        "دو",
        "یک",
        "به تعداد نمونه‌های آموزشی",
        "هر سطر مربوط به یک نورون مقصد است."
      ],
      [
        "خطای یک نورون در نمونهٔ جاری صفر است. تغییر سطر وزنش چقدر است؟",
        "صفر",
        "برابر بردار ورودی",
        "دو برابر مقدار هدف",
        "تغییر سطر حاصل‌ضرب خطای همان نورون در بردار ورودی است."
      ],
      [
        "از دو آزمون دودویی مستقلِ علامت حداکثر چند کد حاصل می‌شود؟",
        "چهار",
        "دو",
        "هشت",
        "دو بیت داریم و هر بیت دو حالت دارد."
      ]
    ]
  ],
  "33": [
    [
      "For augmented input norms at most 5 and signed margins at least 0.5, the mistake bound is (5/0.5)²=100. It bounds weight updates, so an epoch that classifies every point correctly adds no mistake. If rescaling the geometry yields a margin of 1 at the same norm bound, the bound is 25.",
      [
        "With R=4 and γ=2, what mistake bound follows?",
        "4",
        "2",
        "8",
        "The bound is the square of R divided by γ as a ratio."
      ],
      [
        "What is the key geometric assumption for the bound?",
        "A separating hyperplane with positive margin exists",
        "All features are binary",
        "Every class has exactly the same count",
        "A positive margin lets alignment with the separator grow on every mistake."
      ],
      [
        "Why is a constant 1 appended to input vectors in the proof?",
        "To include bias as another weight",
        "To double every coordinate",
        "To guarantee a unit norm",
        "The corresponding weight is multiplied by one, adding the bias term."
      ]
    ],
    [
      "اگر نرم ورودی‌های توسعه‌یافته حداکثر ۵ و حاشیهٔ علامت‌دار حداقل ۰٫۵ باشد، کران اشتباه ۱۰۰ است. این تعداد مربوط به گام‌های اصلاح وزن است و دور بدون اشتباه چیزی به آن اضافه نمی‌کند. اگر حاشیه با همان کران نرم به ۱ برسد، کران اشتباه ۲۵ می‌شود.",
      [
        "اگر R برابر ۴ و γ برابر ۲ باشد، کران اشتباه چقدر است؟",
        "۴",
        "۲",
        "۸",
        "کران از مربع نسبت R به γ به‌دست می‌آید."
      ],
      [
        "فرض هندسی اصلی برای کران پرسپترون چیست؟",
        "جداکننده‌ای با حاشیهٔ مثبت وجود دارد",
        "همهٔ ویژگی‌ها دودویی هستند",
        "تعداد نمونهٔ همهٔ کلاس‌ها برابر است",
        "حاشیهٔ مثبت باعث می‌شود هم‌راستایی با جداکننده در هر اشتباه حداقل مقداری رشد کند."
      ],
      [
        "چرا در اثبات عدد ثابت ۱ به بردار ورودی اضافه می‌شود؟",
        "تا بایاس به‌شکل یک وزن دیگر وارد شود",
        "تا هر مؤلفه دو برابر شود",
        "تا نرم بردار یک شود",
        "وزنِ متناظر در ۱ ضرب می‌شود و جملهٔ بایاس را اضافه می‌کند."
      ]
    ]
  ],
  "34": [
    [
      "Consider colour codes (1,0), (0,1) and (1,1). The third is the sum of the first two, so all three are dependent. The first two still span the plane. For example, produce (5,−2) by taking five times the first minus twice the second. These two vectors form a basis.",
      [
        "What dimension has the span of two nonzero parallel plane vectors?",
        "One",
        "Two",
        "Zero",
        "Their combinations stay on the same line through the origin."
      ],
      [
        "Which set cannot be a vector space under ordinary addition and scaling?",
        "Pairs whose first coordinate is always one",
        "All pairs of real numbers",
        "All pairs with second coordinate zero",
        "Scaling by zero must produce a vector that is still in the set."
      ],
      [
        "What must a basis do?",
        "Span the space and be linearly independent",
        "Contain every vector in the space",
        "Contain a zero vector",
        "Independence gives unique coefficients and span gives existence."
      ]
    ],
    [
      "سه کد (۱، صفر)، (صفر، ۱) و (۱، ۱) را ببین. سومی جمع دو بردار اول است، پس مجموعهٔ سه‌تایی وابسته است. دو بردار اول کل صفحه را می‌پوشانند. مثلاً نقطهٔ (۵، منفی ۲) را از پنج برابر اولی منهای دو برابر دومی می‌گیریم. این دو بردار یک پایه می‌سازند.",
      [
        "پوش دو بردار ناصفر موازی در صفحه چه بُعدی دارد؟",
        "یک",
        "دو",
        "صفر",
        "ترکیب‌هایشان روی یک خط از مبدأ می‌ماند."
      ],
      [
        "کدام مجموعه با جمع و ضرب معمول فضای برداری نیست؟",
        "زوج‌هایی که مؤلفهٔ اولشان همیشه یک است",
        "همهٔ زوج‌های اعداد حقیقی",
        "زوج‌هایی که مؤلفهٔ دومشان صفر است",
        "ضرب در صفر باید برداری بسازد که هنوز در خود مجموعه باشد."
      ],
      [
        "پایه چه شرطی دارد؟",
        "مستقل خطی باشد و فضا را بپوشاند",
        "همهٔ بردارهای فضا را شامل شود",
        "بردار صفر را در خود داشته باشد",
        "پوش، وجود ضرایب و استقلال، یکتایی ضرایب را تضمین می‌کند."
      ]
    ]
  ],
  "35": [
    [
      "Use a linear map whose standard matrix has columns (2,0) and (0,3). Introduce the same swapped basis (0,1),(1,0) at both ends. Coordinates (1,0) in that basis now point along the second standard axis, so they scale by 3. The new matrix has diagonal (3,2), while the physical map stays the same.",
      [
        "What does the second column of the standard matrix contain?",
        "The image of the second standard basis vector",
        "The image of zero",
        "The sum of all output vectors",
        "Matrix multiplication by the second unit vector selects column two."
      ],
      [
        "In A_new=T⁻¹AS, what does S do first?",
        "Converts new input coordinates to standard coordinates",
        "Changes the output back to input coordinates",
        "Subtracts a translation",
        "The columns of S are the new input basis written in standard coordinates."
      ],
      [
        "What must a linear map return for zero input?",
        "Zero",
        "Its largest eigenvalue",
        "A nonzero learned bias",
        "Scaling any permitted input by zero gives zero output under linearity."
      ]
    ],
    [
      "ماتریس تبدیل در پایهٔ استاندارد ستون‌های (۲، صفر) و (صفر، ۳) دارد. پایهٔ جابه‌جاشدهٔ (صفر، ۱) و (۱، صفر) را در ورودی و خروجی بگذار. مختصات (۱، صفر) در پایهٔ تازه در جهت محور دوم استاندارد است و سه برابر می‌شود. قطر ماتریس در پایهٔ تازه (۳، ۲) است و خود تبدیل فیزیکی عوض نشده است.",
      [
        "ستون دوم ماتریس در پایهٔ استاندارد چیست؟",
        "تصویر بردار پایهٔ استاندارد دوم",
        "تصویر بردار صفر",
        "جمع همهٔ بردارهای خروجی",
        "ضرب ماتریس در بردار واحد دوم، ستون دوم را برمی‌دارد."
      ],
      [
        "در A_new=T⁻¹AS، عمل S در گام اول چیست؟",
        "مختصات جدید ورودی را به استاندارد می‌برد",
        "مختصات خروجی را به ورودی برمی‌گرداند",
        "یک جابه‌جایی ثابت کم می‌کند",
        "ستون‌های S پایهٔ جدید ورودی را در مختصات استاندارد نشان می‌دهند."
      ],
      [
        "تبدیل خطی برای ورودی صفر چه خروجی می‌دهد؟",
        "صفر",
        "بزرگ‌ترین مقدار ویژه",
        "یک بایاس یادگرفته‌شدهٔ ناصفر",
        "خاصیت خطی می‌گوید با ضرب ورودی در صفر، خروجی هم صفر می‌شود."
      ]
    ]
  ],
  "36": [
    [
      "Store the unit pattern (1,1,0)/√2 as both cue and target. A damaged cue (1,0,0) projects onto it with coefficient 1/√2, producing (0.5,0.5,0). The missing second coordinate reappears because the output must lie along the stored direction.",
      [
        "What training pair defines an autoassociative memory?",
        "A pattern mapped to itself",
        "A pattern mapped to an unrelated class index",
        "Two different targets for every key",
        "The desired output is the complete version of the input pattern."
      ],
      [
        "Why use zero for an occluded bipolar pixel?",
        "It contributes no evidence to the dot product",
        "It means the pixel was seen to be off",
        "It forces the output pixel to zero",
        "A zero cue component contributes neither a match nor a mismatch."
      ],
      [
        "What happens to noise perpendicular to the span of stored orthonormal patterns?",
        "Projection removes it",
        "Projection doubles it",
        "Projection turns it into a new target",
        "All of its inner products with the stored directions are zero."
      ]
    ],
    [
      "بردار واحد (۱، ۱، صفر) تقسیم بر جذر ۲ را هم ورودی و هم هدف بگذار. ورودی ناقص (۱، صفر، صفر) در آن راستا ضریب تصویر یک تقسیم بر جذر ۲ دارد و خروجی (۰٫۵، ۰٫۵، صفر) می‌شود. مؤلفهٔ دوم برمی‌گردد چون خروجی باید در راستای الگوی ذخیره‌شده باشد.",
      [
        "چه جفت آموزشی حافظهٔ خودتداعی را می‌سازد؟",
        "الگو به خودش نگاشت می‌شود",
        "الگو به برچسب یک کلاس نامرتبط نگاشت می‌شود",
        "هر کلید دو هدف متفاوت دارد",
        "خروجی مطلوب نسخهٔ کامل همان الگوی ورودی است."
      ],
      [
        "چرا برای پیکسل پوشیده در کد دوقطبی از صفر استفاده می‌کنیم؟",
        "در ضرب داخلی شواهدی اضافه نمی‌کند",
        "یعنی خاموش بودن پیکسل مشاهده شده",
        "خروجی پیکسل را به صفر مجبور می‌کند",
        "صفر به امتیاز شباهت سهم مثبت یا منفی نمی‌دهد."
      ],
      [
        "نویز عمود بر پوش الگوهای متعامد واحد چه می‌شود؟",
        "تصویر آن را حذف می‌کند",
        "تصویر آن را دو برابر می‌کند",
        "تصویر آن را به هدف جدید تبدیل می‌کند",
        "تمام ضرب‌های داخلی آن با الگوهای ذخیره‌شده صفر است."
      ]
    ]
  ],
  "37": [
    [
      "A scalar Hebb rule starts at w=0 and adds 2 each time the same training pair appears, giving 2, 4 and 6. With decay factor 0.5 on the previous weight, the sequence is 2, 3 and 3.5. Old contributions fade and a constant input approaches a finite weight of 4.",
      [
        "An error-correcting association exactly recalls the target. What is the next update from that pair?",
        "Zero",
        "The full target outer product again",
        "The negative of the current weight",
        "The correction term uses target minus current output."
      ],
      [
        "What does Oja’s extra term counteract?",
        "Unbounded weight growth",
        "The existence of a principal direction",
        "The requirement to centre data",
        "It subtracts a component along the current weight."
      ],
      [
        "How does Sanger’s rule help learn more than one direction?",
        "It accounts for projections on previously learned directions",
        "It gives all units identical updates",
        "It removes every input component",
        "Earlier learned components are removed so later outputs can describe additional directions."
      ]
    ],
    [
      "قاعدهٔ هب تک‌وزن از صفر شروع و با تکرار جفت یکسان هر بار ۲ اضافه می‌کند: ۲، ۴ و ۶. اگر وزن قبلی را در ضریب ۰٫۵ ضرب کنیم، دنباله ۲، ۳ و ۳٫۵ می‌شود. اثر داده‌های قبلی کم می‌شود و ورودی ثابت وزن را به ۴ نزدیک می‌کند.",
      [
        "اگر الگوریتم تداعیِ تصحیح خطا هدف را دقیق یادآوری کند، گام بعد آن جفت چقدر است؟",
        "صفر",
        "دوباره کل ضرب خارجی هدف",
        "منفی وزن فعلی",
        "جملهٔ اصلاح با اختلاف هدف و خروجی تناسب دارد."
      ],
      [
        "جملهٔ تکمیلی اوجا جلوی چه چیزی را می‌گیرد؟",
        "رشد بی‌حد وزن",
        "وجود راستای اصلی",
        "لزوم مرکزگذاری داده",
        "بخشی در جهت وزن فعلی کم می‌شود."
      ],
      [
        "قاعدهٔ سنگر چطور بیش از یک جهت یاد می‌گیرد؟",
        "تصویر روی راستاهای یادگرفته‌شدهٔ قبلی را در نظر می‌گیرد",
        "به‌روزرسانی همهٔ خروجی‌ها را یکسان می‌کند",
        "همهٔ مؤلفه‌های ورودی را حذف می‌کند",
        "با کم کردن سهم جهت‌های قبلی، جهت‌های تازه قابل استخراج می‌شوند."
      ]
    ]
  ],
  "38": [
    [
      "Approximate F(w)=w² near w=2. At the expansion point, F=4 and the slope is 4. For a change of 0.1, the linear estimate is 4.4. The curvature correction is 0.01, so the second-order value is 4.41, exactly 2.1².",
      [
        "Which information does a first-order Taylor approximation use?",
        "The value and slope at the expansion point",
        "Only the curvature",
        "Every future sample",
        "The first-order expression adds a linear correction to the current value."
      ],
      [
        "For F(w)=2w², what is the quadratic correction when Δw=0.5?",
        "0.5",
        "2",
        "0.25",
        "Half of the second derivative 4 times 0.5 squared is 0.5."
      ],
      [
        "Why usually take a small change when using a low-order Taylor model?",
        "Omitted higher-order terms are smaller nearby",
        "The current value becomes zero",
        "Large steps always have a smaller cost",
        "The Taylor approximation describes local behaviour."
      ]
    ],
    [
      "تابع F(w)=w² را دور w=2 تقریب بزن. مقدار تابع ۴ و شیب ۴ است. با تغییر ۰٫۱ تخمین خطی ۴٫۴ می‌شود. جملهٔ انحنا ۰٫۰۱ اضافه می‌کند و تقریب مرتبهٔ دوم ۴٫۴۱ است، یعنی همان مربع ۲٫۱.",
      [
        "تقریب مرتبهٔ اول تیلور از چه اطلاعاتی استفاده می‌کند؟",
        "مقدار و شیب در نقطهٔ بسط",
        "فقط انحنا",
        "همهٔ نمونه‌های آینده",
        "تقریب مرتبهٔ اول اصلاح خطی را به مقدار فعلی اضافه می‌کند."
      ],
      [
        "برای F(w)=2w² و تغییر وزن ۰٫۵، جملهٔ درجه‌دوم چقدر است؟",
        "۰٫۵",
        "۲",
        "۰٫۲۵",
        "نصف مشتق دوم یعنی نصف ۴ را در مربع ۰٫۵ ضرب کن."
      ],
      [
        "چرا با تقریب مرتبهٔ پایین تیلور معمولاً تغییر کوچک انتخاب می‌کنیم؟",
        "جمله‌های حذف‌شده نزدیک نقطهٔ بسط کوچک‌ترند",
        "مقدار فعلی صفر می‌شود",
        "گام بزرگ همیشه زیان را کمتر می‌کند",
        "بسط کوتاه، رفتار محلی را توصیف می‌کند."
      ]
    ]
  ],
  "39": [
    [
      "For F(x,y)=(x²+8y²)/2 from (3,2), the gradient is (3,16). With rate 0.1 the next position is (2.7,0.4). With rate 0.3 the y coordinate jumps to −2.8 and moves farther from zero. The stability limit for this surface is 2/8=0.25.",
      [
        "For a positive definite quadratic with maximum eigenvalue 4, which fixed rate is stable?",
        "0.25",
        "0.75",
        "1",
        "The rate must be strictly between zero and 2/4."
      ],
      [
        "A scalar weight is 3 with gradient −2 and rate 0.5. What is the next weight?",
        "4",
        "2",
        "3",
        "Subtract the rate times the negative gradient."
      ],
      [
        "What can cause zig-zagging in steepest descent?",
        "Different curvatures along different directions",
        "An identically zero gradient everywhere",
        "Exactly reaching the minimum each step",
        "With stretched contours, the steep direction can alternate across the valley."
      ]
    ],
    [
      "برای تابع نصف مجموع x² و 8y² از (۳، ۲) شروع کن. گرادیان (۳، ۱۶) است. با گام ۰٫۱ به (۲٫۷، ۰٫۴) می‌رسی. با گام ۰٫۳، مؤلفهٔ y به منفی ۲٫۸ می‌پرد و از صفر دورتر می‌شود. حد پایداری این سطح ۲ تقسیم بر ۸ یعنی ۰٫۲۵ است.",
      [
        "برای تابع درجه‌دوی مثبت معین با بیشترین مقدار ویژهٔ ۴، کدام نرخ ثابت پایدار است؟",
        "۰٫۲۵",
        "۰٫۷۵",
        "۱",
        "نرخ باید اکیداً بین صفر و ۲ تقسیم بر ۴ باشد."
      ],
      [
        "وزن ۳، گرادیان منفی ۲ و گام ۰٫۵ است. وزن بعدی چیست؟",
        "۴",
        "۲",
        "۳",
        "نرخ ضربدر گرادیان منفی را از وزن فعلی کم کن."
      ],
      [
        "چه عاملی می‌تواند باعث زیگزاگ در نزول تندترین شود؟",
        "انحناهای متفاوت در راستاهای مختلف",
        "گرادیان در تمام نقاط دقیقاً صفر است",
        "در هر گام دقیقاً به کمینه می‌رسیم",
        "در سطح کشیده، گام‌ها می‌توانند بین دو سوی دره رفت‌وبرگشت کنند."
      ]
    ]
  ],
  "40": [
    [
      "On the positive-definite quadratic F=(x²+4y²)/2 with H diagonal (1,4), the directions (1,0) and (0,1) are H-conjugate. Starting at (3,2), minimizing first along the x axis sets x to zero; then changing y cannot undo that result because the cross term is zero.",
      [
        "What does H-conjugacy require of distinct directions d and q?",
        "dᵀHq=0",
        "d=q",
        "H=0",
        "The Hessian defines the inner product used to relate search directions."
      ],
      [
        "How is the first search direction usually chosen in conjugate gradient?",
        "The negative initial gradient",
        "The initial parameter vector",
        "The largest training label",
        "Later steps combine the new negative gradient with the previous direction."
      ],
      [
        "What is the exact step bound for an n-dimensional positive-definite quadratic in ideal arithmetic?",
        "At most n steps",
        "Always one step",
        "Always 2n steps",
        "Exact line search in conjugate directions eliminates independent quadratic error components."
      ]
    ],
    [
      "در تابع نصف مجموع x² و 4y² با هسین قطری (۱، ۴)، جهت‌های (۱، صفر) و (صفر، ۱) نسبت به H مزدوج‌اند. از (۳، ۲)، کمینه‌کردن در جهت اول x را صفر می‌کند. تغییر بعدی y آن نتیجه را برهم نمی‌زند چون جملهٔ مختلط صفر است.",
      [
        "شرط مزدوج‌بودن دو جهت متفاوت d و q نسبت به H چیست؟",
        "dᵀHq=0",
        "d=q",
        "H=0",
        "رابطهٔ جهت‌ها با ضرب داخلی وزن‌دارِ هسین سنجیده می‌شود."
      ],
      [
        "در گرادیان مزدوج جهت جست‌وجوی اول معمولاً چگونه تعیین می‌شود؟",
        "منفی گرادیان اولیه",
        "بردار پارامتر اولیه",
        "بزرگ‌ترین برچسب آموزش",
        "گام‌های بعد منفی گرادیان تازه را با جهت قبلی ترکیب می‌کنند."
      ],
      [
        "برای مسئلهٔ درجه‌دوی مثبت معین n بعدی در حساب دقیق، کران تعداد گام چیست؟",
        "حداکثر n گام",
        "همیشه یک گام",
        "همیشه ۲n گام",
        "خط‌جست‌وجوی دقیق در جهت‌های مزدوج مؤلفه‌های مستقل خطا را حذف می‌کند."
      ]
    ]
  ],
  "41": [
    [
      "A microphone measures 1.8. The reference now and one sample ago are 2 and 1, with weights 0.4 and 0.2. The estimated noise is 1.0, so the output after subtraction is 0.8. With step 0.1 the two weights increase by 0.16 and 0.08 during this LMS update.",
      [
        "What belongs in the reference channel of an adaptive noise canceller?",
        "A signal correlated with the disturbance",
        "A perfect copy of the wanted signal",
        "Always zero",
        "Correlated variations give the filter information about noise."
      ],
      [
        "What does a two-tap reference vector contain in this lesson?",
        "Current and previous reference samples",
        "Two desired outputs for the same sample",
        "Both weights but no samples",
        "The delay line exposes past samples as predictor inputs."
      ],
      [
        "For a perfect noise estimate and a nonzero wanted signal, what is the subtraction output?",
        "The wanted signal",
        "Zero",
        "The reference signal",
        "Subtracting the estimated disturbance leaves the desired component."
      ]
    ],
    [
      "میکروفن ۱٫۸ را اندازه می‌گیرد. مرجع جاری و قبلی ۲ و ۱ و وزن‌ها ۰٫۴ و ۰٫۲ هستند. نویز تخمینی ۱ و خروجی پس از تفریق ۰٫۸ است. در این به‌روزرسانی LMS با نرخ ۰٫۱، وزن‌ها به اندازهٔ ۰٫۱۶ و ۰٫۰۸ زیاد می‌شوند.",
      [
        "در کانال مرجع حذف نویز تطبیقی چه می‌خواهیم؟",
        "سیگنال هم‌بسته با اغتشاش",
        "نسخهٔ دقیق سیگنال مفید",
        "همیشه صفر",
        "تغییرات هم‌بسته دربارهٔ نویز شواهد می‌دهند."
      ],
      [
        "بردار مرجع دوتایی در این درس شامل چیست؟",
        "نمونهٔ مرجع جاری و قبلی",
        "دو هدف برای یک نمونه",
        "فقط دو وزن و بدون نمونه",
        "خط تأخیر نمونه‌های قبلی را به ورودی پیش‌بینی‌کننده تبدیل می‌کند."
      ],
      [
        "با تخمین دقیق نویز و سیگنال مفید ناصفر، خروجی تفریق چیست؟",
        "سیگنال مفید",
        "صفر",
        "سیگنال مرجع",
        "با کسر اغتشاش، مؤلفهٔ مطلوب باقی می‌ماند."
      ]
    ]
  ],
  "42": [
    [
      "Reuse the lecturer’s input p=1. The output sensitivity is about −2.522, and the second hidden activation is 0.368. Their product is −0.928, the gradient of the second output weight. At rate 0.1, subtract −0.0928 from −0.17 to get about −0.0772.",
      [
        "If a sigmoid activation is 0.5, what is its local slope?",
        "0.25",
        "0.5",
        "1",
        "Use a(1−a), so each factor is 0.5."
      ],
      [
        "The example predicts 0.446 and the target is 1.707. With full squared error, what is the approximate output sensitivity?",
        "−2.522",
        "+1.261",
        "−1.261",
        "The linear output has slope one and the full squared error gives twice prediction minus target."
      ],
      [
        "Which weights are used to calculate the hidden sensitivities in this step?",
        "The old output weights",
        "The already updated output weights",
        "Zero weights",
        "The whole gradient is evaluated at the parameters used for the forward pass."
      ]
    ],
    [
      "ورودی p=1 مثال استاد را بردار. حساسیت خروجی حدود منفی ۲٫۵۲۲ و فعال‌سازی پنهان دوم ۰٫۳۶۸ است. حاصل‌ضرب حدود منفی ۰٫۹۲۸، گرادیان وزن دوم خروجی است. با نرخ ۰٫۱، از منفی ۰٫۱۷ مقدار منفی ۰٫۰۹۲۸ را کم کن تا حدود منفی ۰٫۰۷۷۲ به‌دست بیاید.",
      [
        "اگر فعال‌سازی سیگموید ۰٫۵ باشد، شیب محلی چند است؟",
        "۰٫۲۵",
        "۰٫۵",
        "۱",
        "در رابطهٔ a(1−a)، هر دو ضریب ۰٫۵ هستند."
      ],
      [
        "پیش‌بینی حدود ۰٫۴۴۶ و هدف ۱٫۷۰۷ است. با مربع کامل خطا، حساسیت خروجی تقریباً چیست؟",
        "منفی ۲٫۵۲۲",
        "مثبت ۱٫۲۶۱",
        "منفی ۱٫۲۶۱",
        "شیب خروجی خطی یک است و مشتق مربع کامل دو برابر اختلاف پیش‌بینی و هدف است."
      ],
      [
        "برای حساسیت لایهٔ پنهان در این گام از کدام وزن‌ها استفاده می‌شود؟",
        "وزن‌های خروجی قبلی",
        "وزن‌های خروجی به‌روزشده",
        "وزن‌های صفر",
        "کل گرادیان باید در همان نقطهٔ گذر رو به جلو محاسبه شود."
      ]
    ]
  ],
  "43": [
    [
      "Suppose the next-layer sensitivity is (2,−1). One hidden neuron connects to those units with weights 3 and 4. The sensitivity reaching its activation is 3×2+4×(−1)=2. Its local slope 0.5 makes the preactivation sensitivity 1. This is one coordinate of the transposed matrix product followed by elementwise multiplication.",
      [
        "What is the gradient of W in terms of sensitivity s and previous activations a?",
        "s aᵀ",
        "aᵀs as a dot product",
        "s+a",
        "Each entry is one destination sensitivity times one source activation."
      ],
      [
        "Why use the transpose of the next weight matrix in backpropagation?",
        "It maps next-layer sensitivity contributions back to previous units",
        "It rotates images by 90 degrees",
        "It removes the need for local slopes",
        "Directions of summation reverse relative to the forward multiplication."
      ],
      [
        "With 3 output units and 5 input activations, what is the shape of ∇W?",
        "3×5",
        "5×3",
        "3×3",
        "A parameter gradient has the same shape as its parameter matrix."
      ]
    ],
    [
      "حساسیت‌های لایهٔ بعدی ۲ و منفی ۱ هستند. یک نورون پنهان با وزن‌های ۳ و ۴ به آن‌ها وصل است. حساسیت رسیده به فعال‌سازی آن ۶ منهای ۴ یعنی ۲ است. شیب محلی ۰٫۵ حساسیت ورودی خالص را ۱ می‌کند. این یک مؤلفه از ضرب ماتریس ترانهاده و سپس ضرب مؤلفه‌ای است.",
      [
        "گرادیان W بر حسب حساسیت s و فعال‌سازی لایهٔ قبل a چیست؟",
        "s aᵀ",
        "ضرب داخلی aᵀs",
        "s+a",
        "هر درایه یک حساسیت مقصد ضربدر یک فعال‌سازی مبدأ است."
      ],
      [
        "چرا در پس‌انتشار ترانهادهٔ وزن لایهٔ بعد به کار می‌رود؟",
        "سهم حساسیت‌های بعدی را به نورون‌های لایهٔ قبل برمی‌گرداند",
        "تصویرها را ۹۰ درجه می‌چرخاند",
        "نیاز به مشتق محلی را حذف می‌کند",
        "جهت جمع اثرها نسبت به ضرب گذر جلو برعکس می‌شود."
      ],
      [
        "با ۳ خروجی و ۵ فعال‌سازی ورودی، شکل گرادیان W چیست؟",
        "۳ سطر و ۵ ستون",
        "۵ سطر و ۳ ستون",
        "۳ سطر و ۳ ستون",
        "ماتریس گرادیان همان شکل ماتریس پارامتر را دارد."
      ]
    ]
  ],
  "44": [
    [
      "A dataset contains 23 examples. With size 5 and no dropped remainder, the five batches contain 5, 5, 5, 5 and 3 examples. Three epochs yield 15 updates. With full batches, the same three epochs have three updates; with one example per update they have 69.",
      [
        "31 examples, batch size 8, no dropped remainder. How many updates per epoch?",
        "4",
        "3",
        "8",
        "Three full batches and one remainder make four."
      ],
      [
        "Why can two sequential updates differ from one averaged update?",
        "The second gradient sees changed weights",
        "Averages always eliminate gradients",
        "The dataset becomes smaller after each step",
        "The batch average uses gradients calculated at one parameter state."
      ],
      [
        "What distinguishes an epoch from an optimizer step?",
        "An epoch is a pass through the training data",
        "An epoch always uses only one example",
        "An optimizer step must visit the entire set",
        "One epoch can include many updates."
      ]
    ],
    [
      "مجموعهٔ ۲۳ نمونه‌ای با اندازهٔ دستهٔ ۵ و بدون حذف انتها در پنج دستهٔ ۵، ۵، ۵، ۵ و ۳تایی جا می‌گیرد. سه دور یعنی ۱۵ گام. در دستهٔ کامل سه گام و در آموزش تک‌نمونه‌ای ۶۹ گام داریم.",
      [
        "۳۱ نمونه و دستهٔ ۸تایی بدون حذف انتها چند گام در هر دور دارد؟",
        "۴",
        "۳",
        "۸",
        "سه دستهٔ کامل و یک دستهٔ ناقص داریم."
      ],
      [
        "چرا دو گام متوالی لزوماً با یک گام میانگین یکسان نیستند؟",
        "گرادیان دوم در وزن تغییرکرده حساب می‌شود",
        "میانگین همواره گرادیان را حذف می‌کند",
        "داده در هر گام کوچک‌تر می‌شود",
        "گرادیان‌های میانگینِ دسته در یک نقطهٔ ثابتِ پارامتر محاسبه می‌شوند."
      ],
      [
        "فرق یک دور با یک گام بهینه‌ساز چیست؟",
        "دور یعنی یک بار عبور از دادهٔ آموزش",
        "دور همیشه فقط یک نمونه دارد",
        "هر گام باید کل داده را ببیند",
        "یک دور می‌تواند چندین گام داشته باشد."
      ]
    ]
  ],
  "45": [
    [
      "Momentum uses the previous update −0.2 with coefficient 0.9 and a fresh downhill step of −0.05. Its new update is 0.9×(−0.2)−0.05=−0.23. If the fresh step points slightly uphill along this coordinate, the moving average may still point downhill overall.",
      [
        "What does momentum keep from the previous step?",
        "Part of the previous update",
        "The complete training labels",
        "Only a changed learning rate",
        "The carried term smooths update directions."
      ],
      [
        "A candidate update sharply increases loss. What is a typical variable-rate response?",
        "Reduce the learning rate",
        "Double it blindly",
        "Delete the training examples",
        "A smaller step may respect local curvature better."
      ],
      [
        "In Levenberg–Marquardt, what does increasing μ do?",
        "Damps the proposed update",
        "Increases the output width",
        "Turns off all biases",
        "The added diagonal term makes the linear solve more conservative."
      ]
    ],
    [
      "تکانه از به‌روزرسانی قبلی منفی ۰٫۲ با ضریب ۰٫۹ و گام سرازیری تازهٔ منفی ۰٫۰۵ استفاده می‌کند. گام جدید منفی ۰٫۱۸ منهای ۰٫۰۵ یعنی منفی ۰٫۲۳ است. اگر گام تازه در این مختصات کمی جهت مخالف بگیرد، اثر گام‌های قبلی ممکن است هنوز جهت کلی را حفظ کند.",
      [
        "تکانه چه چیزی از گام قبلی نگه می‌دارد؟",
        "بخشی از تغییر قبلی",
        "کل برچسب‌های آموزش",
        "فقط یک نرخ یادگیری جدید",
        "جملهٔ باقی‌مانده جهت گام‌ها را هموارتر می‌کند."
      ],
      [
        "اگر یک گام پیشنهادی زیان را شدیداً افزایش دهد، پاسخ رایجِ نرخ متغیر چیست؟",
        "نرخ یادگیری را کم می‌کند",
        "نرخ را بی‌قید دو برابر می‌کند",
        "نمونه‌های آموزش را حذف می‌کند",
        "گام کوچک‌تر ممکن است با انحنای محلی سازگارتر باشد."
      ],
      [
        "افزایش μ در لونبرگ–مارکوارت چه اثری دارد؟",
        "گام پیشنهادی را میرا می‌کند",
        "تعداد خروجی‌ها را زیاد می‌کند",
        "همهٔ بایاس‌ها را خاموش می‌کند",
        "جملهٔ قطری اضافه باعث محافظه‌کارانه‌تر شدن گام می‌شود."
      ]
    ]
  ],
  "46": [
    [
      "Suppose a model learns battery runtime at temperatures from 10°C to 35°C. Predicting at 20°C between measured cases is interpolation. Predicting at −10°C is extrapolation: the battery could behave differently there. Accuracy on held-out warm conditions does not measure that cold-weather performance.",
      [
        "Which case is extrapolation for training inputs between 0 and 4?",
        "Predicting at x=6",
        "Predicting at x=3",
        "Predicting at x=0",
        "Six is outside the input range seen during training."
      ],
      [
        "Two models fit all training points equally well. What helps compare generalization?",
        "Performance on held-out cases in the intended domain",
        "Training loss alone",
        "Number of characters in their names",
        "Unseen, relevant samples test how well the fitted patterns carry over."
      ],
      [
        "A flexible model oscillates sharply between well-fitted observations. What should you inspect?",
        "Unseen examples between those points",
        "Only whether the training hit zero loss",
        "Only the last training sample",
        "Interpolation can be poor even when training inputs are predicted exactly."
      ]
    ],
    [
      "مدلی مدت کار باتری را از داده‌های ۱۰ تا ۳۵ درجه یاد می‌گیرد. پیش‌بینی در ۲۰ درجه بین مشاهده‌ها درون‌یابی است. پیش‌بینی در منفی ۱۰ برون‌یابی است چون باتری ممکن است آنجا رفتار دیگری داشته باشد. دقت روی نمونه‌های گرمِ کنارگذاشته‌شده عملکرد سرما را اندازه نمی‌گیرد.",
      [
        "برای ورودی‌های آموزشی بین صفر و ۴، کدام مورد برون‌یابی است؟",
        "پیش‌بینی در x=6",
        "پیش‌بینی در x=3",
        "پیش‌بینی در x=0",
        "مقدار ۶ بیرون دامنهٔ دیده‌شده است."
      ],
      [
        "دو مدل دادهٔ آموزش را یکسان برازش می‌دهند. تعمیمشان را چطور مقایسه می‌کنی؟",
        "عملکرد روی نمونهٔ کنارگذاشته‌شده در دامنهٔ کاربرد",
        "فقط زیان آموزش",
        "تعداد حرف‌های نام مدل‌ها",
        "نمونهٔ ندیده و مرتبط نشان می‌دهد الگوی یادگرفته‌شده چقدر قابل استفاده است."
      ],
      [
        "مدل منعطف بین داده‌های دقیقاً برازش‌شده شدید نوسان می‌کند. چه چیز را بررسی می‌کنی؟",
        "نمونه‌های ندیده بین همان نقاط",
        "فقط صفر بودن زیان آموزش",
        "فقط آخرین نمونهٔ آموزش",
        "درون‌یابی می‌تواند با وجود برازش دقیق نقاط ضعیف باشد."
      ]
    ]
  ],
  "47": [
    [
      "Suppose the data term is (w−4)², the weight penalty is w² and β=1. With α=1, setting the derivative to zero gives w=2. With α=3, the MAP objective is (w−4)²+3w² and its derivative is 8w−8, so w=1. The stronger zero-centred prior shrinks the estimate.",
      [
        "Which probability describes weight beliefs before observing the training set?",
        "The prior",
        "The posterior",
        "Recall",
        "The prior is combined with the data likelihood to obtain the posterior."
      ],
      [
        "What does MAP select?",
        "Parameters at the posterior maximum",
        "Parameters at the prior maximum regardless of data",
        "The largest training target",
        "Both the weights’ prior plausibility and the observed data enter the posterior."
      ],
      [
        "What does the evidence calculation integrate over?",
        "Possible weights",
        "Epoch numbers",
        "Only the optimal prediction",
        "Integrating weights provides a score for hyperparameters such as α and β."
      ]
    ],
    [
      "فرض کن جملهٔ داده (w−4)² و جریمهٔ وزن w² و β برابر ۱ است. با α برابر ۱، مشتق صفر در w=2 است. با α برابر ۳، مشتق تابع هدف MAP برابر 8w−8 و جواب w=1 می‌شود. پیشینِ قوی‌ترِ حول صفر، برآورد را کوچک‌تر کرد.",
      [
        "کدام احتمال باور دربارهٔ وزن قبل از دیدن دادهٔ آموزش را بیان می‌کند؟",
        "پیشین",
        "پسین",
        "بازخوانی",
        "پیشین با درست‌نمایی ترکیب می‌شود تا پسین به‌دست بیاید."
      ],
      [
        "برآورد MAP چه پارامترهایی را انتخاب می‌کند؟",
        "نقطهٔ بیشینهٔ پسین",
        "بیشینهٔ پیشین بدون توجه به داده",
        "بزرگ‌ترین هدف آموزش",
        "سازگاری وزن با پیشین و داده هر دو در پسین اثر دارند."
      ],
      [
        "برای محاسبهٔ شواهد مدل، انتگرال روی چه چیزی گرفته می‌شود؟",
        "وزن‌های ممکن",
        "شمارهٔ دورهای آموزش",
        "فقط پیش‌بینی بهینه",
        "انتگرال وزن‌ها به ابرپارامترهایی مثل α و β امتیاز می‌دهد."
      ]
    ]
  ],
  "48": [
    [
      "A float32 tensor with shape (1000,1000) contains a million entries. At four bytes per entry it uses about 4 MB for its values. Moving it to CUDA changes where those bytes live. Changing it to float64 instead would use about 8 MB.",
      [
        "What does dtype describe?",
        "How tensor elements are represented",
        "Where the tensor is stored",
        "How many dimensions it has",
        "For instance, float32 and float64 use different element representations."
      ],
      [
        "A GPU model receives a CPU input tensor. What usually needs fixing first?",
        "Place input and model on the same device",
        "Change all labels to strings",
        "Double the number of layers",
        "Ordinary operations expect operands on compatible devices."
      ],
      [
        "Why synchronize before measuring the completion time of GPU work?",
        "Kernel calls can be asynchronous",
        "It changes the tensor shape",
        "It converts float32 to float16",
        "Without waiting, the timer may record dispatch rather than completion."
      ]
    ],
    [
      "تنسور float32 با شکل هزار در هزار، یک میلیون درایه دارد. با چهار بایت برای هر درایه، مقادیرش حدود ۴ مگابایت جا می‌گیرند. انتقال به CUDA محل حافظه را عوض می‌کند. تغییر نوع به float64 حافظهٔ مقادیر را به حدود ۸ مگابایت می‌رساند.",
      [
        "dtype بیانگر چیست؟",
        "شیوهٔ نمایش درایه‌های تنسور",
        "محل ذخیرهٔ تنسور",
        "تعداد محورهای تنسور",
        "برای مثال float32 و float64 نمایش عددی متفاوتی دارند."
      ],
      [
        "مدل روی GPU است و ورودی روی CPU. نخست چه چیزی را اصلاح می‌کنی؟",
        "مدل و ورودی را روی یک دستگاه می‌گذاری",
        "همهٔ برچسب‌ها را رشته می‌کنی",
        "لایه‌ها را دو برابر می‌کنی",
        "عملیات معمول انتظار دارند عملوندها روی دستگاه‌های سازگار باشند."
      ],
      [
        "چرا هنگام سنجش زمان پایان کار GPU باید همگام‌سازی کنیم؟",
        "اجرای عملیات می‌تواند ناهم‌زمان باشد",
        "شکل تنسور را عوض می‌کند",
        "float32 را float16 می‌کند",
        "بدون انتظار ممکن است زمان ارسال کار به‌جای اتمامش ثبت شود."
      ]
    ]
  ],
  "49": [
    [
      "Make a regressor with three inputs, a hidden layer of four ReLU units, then one output. The hidden layer has 3×4+4=16 parameters, and the output has 4+1=5, for 21 total. Its output shape for eight homes is (8,1). Compare it against a single linear layer using the same split.",
      [
        "Why insert ReLU between two affine layers?",
        "To allow nonlinear relationships",
        "To force the output into probabilities",
        "To increase the number of target columns",
        "Without a nonlinear activation the two maps combine into one affine map."
      ],
      [
        "What makes a comparison of the linear and MLP housing models comparable?",
        "Use the same data split and metric",
        "Give only one model access to test targets during fitting",
        "Pick a different validation sample for every conclusion",
        "Shared evaluation conditions isolate the model choice."
      ],
      [
        "Two inputs, three hidden units, one output, and a bias per neuron. How many parameters?",
        "13",
        "9",
        "7",
        "The hidden layer has 6 weights plus 3 biases; the output has 3 weights plus 1 bias."
      ]
    ],
    [
      "رگرسوری با سه ورودی، چهار واحد پنهان ReLU و یک خروجی بساز. لایهٔ پنهان ۱۶ و خروجی ۵ پارامتر دارد، در مجموع ۲۱. برای هشت خانه شکل پیش‌بینی (۸، ۱) است. آن را با یک لایهٔ خطی روی همان تقسیم داده مقایسه کن.",
      [
        "چرا بین دو لایهٔ افاین ReLU می‌گذاریم؟",
        "برای مدل کردن رابطه‌های غیرخطی",
        "برای احتمال‌کردن خروجی",
        "برای زیاد کردن تعداد ستون‌های هدف",
        "دو نگاشت افاین پشت‌سرهم در صورت نبود فعال‌سازی غیرخطی به یک نگاشت افاین تبدیل می‌شوند."
      ],
      [
        "برای مقایسهٔ مدل خطی و MLP در دادهٔ مسکن چه کاری می‌کنی؟",
        "تقسیم داده و معیار را یکسان می‌گیری",
        "به یکی از مدل‌ها هنگام برازش هدف‌های آزمون می‌دهی",
        "برای هر نتیجه نمونهٔ اعتبارسنجی را تغییر می‌دهی",
        "شرایط مشترک کمک می‌کند اثر انتخاب مدل را جدا بسنجی."
      ],
      [
        "مدل دو ورودی، سه واحد پنهان، یک خروجی و بایاس برای هر نورون چند پارامتر دارد؟",
        "۱۳",
        "۹",
        "۷",
        "لایهٔ اول ۹ و لایهٔ آخر ۴ پارامتر دارد."
      ]
    ]
  ],
  "50": [
    [
      "Send an RGB image of width 6 through five 3×3 filters with padding 1 and stride 2. The padded width is 8, so starts 0, 2 and 4 give width 3. There are five maps; each filter has 27 weights and one bias. The total is 140 parameters.",
      [
        "For width 7, kernel 3, stride 2 and padding 1, what is the output width?",
        "4",
        "3",
        "7",
        "The full windows start at 0, 2, 4 and 6 on the width-nine padded input."
      ],
      [
        "How many weights are in one 3×3 filter with two input channels, excluding bias?",
        "18",
        "9",
        "6",
        "The filter has one 3×3 slice for each input channel."
      ],
      [
        "Eight filters in a standard Conv2d produce how many output channels?",
        "8",
        "The batch size",
        "The input width",
        "One feature map results from each filter."
      ]
    ],
    [
      "تصویر RGB با عرض ۶ را از پنج فیلتر ۳ در ۳ با حاشیهٔ ۱ و گام ۲ بگذران. عرض با حاشیه ۸ است و شروع‌های صفر، ۲ و ۴ عرض خروجی ۳ می‌دهند. پنج نقشه داریم و هر فیلتر ۲۷ وزن و یک بایاس دارد. مجموع پارامترها ۱۴۰ است.",
      [
        "برای عرض ۷، هسته ۳، گام ۲ و حاشیه ۱، عرض خروجی چند است؟",
        "۴",
        "۳",
        "۷",
        "در ورودیِ حاشیه‌دار با عرض ۹، پنجره‌ها از صفر، ۲، ۴ و ۶ شروع می‌شوند."
      ],
      [
        "یک فیلتر ۳ در ۳ با دو کانال ورودی بدون بایاس چند وزن دارد؟",
        "۱۸",
        "۹",
        "۶",
        "برای هر کانال، یک برش ۳ در ۳ وزن داریم."
      ],
      [
        "هشت فیلتر در Conv2d استاندارد چند کانال خروجی می‌دهند؟",
        "۸",
        "به تعداد اعضای دسته",
        "به اندازهٔ عرض ورودی",
        "هر فیلتر یک نقشهٔ ویژگی می‌سازد."
      ]
    ]
  ],
  "51": [
    [
      "In a digit classifier, a batch gives 48 correct out of 64, and the last batch gives 7 correct out of 8. The total is 55/72, about 76.4%. Averaging the two batch percentages would give 81.25%, which overweights the smaller batch.",
      [
        "Which model output is supplied to CrossEntropyLoss in this lesson?",
        "Raw logits",
        "Argmax class indices from the model",
        "Rounded probabilities",
        "The loss computes log-softmax internally and expects one score per class."
      ],
      [
        "After 28→14→7→3 pooling, how many values are in 256 maps of spatial size 3×3?",
        "2304",
        "768",
        "256",
        "Multiply map count by both spatial dimensions."
      ],
      [
        "What should happen to Dropout while evaluating a trained PyTorch classifier?",
        "It is disabled with model.eval()",
        "It must drop every activation",
        "It is applied to integer targets",
        "Evaluation mode uses all learned activations with the proper scaling."
      ]
    ],
    [
      "طبقه‌بند رقم در دستهٔ اول ۴۸ پاسخ درست از ۶۴ و در دستهٔ آخر ۷ از ۸ دارد. دقت کل ۵۵ از ۷۲، یعنی حدود ۷۶٫۴ درصد است. میانگین سادهٔ درصد هر دسته ۸۱٫۲۵ می‌شود و به دستهٔ کوچک وزن اضافی می‌دهد.",
      [
        "در این درس چه خروجی مدل را به CrossEntropyLoss می‌دهیم؟",
        "امتیازهای خام کلاس‌ها",
        "کلاس انتخابی مدل با argmax",
        "احتمال‌های گرد‌شده",
        "تابع زیان خودش log-softmax می‌گیرد و برای هر کلاس امتیاز می‌خواهد."
      ],
      [
        "پس از تجمیع ۲۸ به ۱۴ به ۷ به ۳، در ۲۵۶ نقشهٔ ۳ در ۳ چند مقدار داریم؟",
        "۲۳۰۴",
        "۷۶۸",
        "۲۵۶",
        "تعداد نقشه‌ها را در هر دو اندازهٔ مکانی ضرب کن."
      ],
      [
        "برای ارزیابی طبقه‌بند آموزش‌دیده، تکلیف Dropout چیست؟",
        "با model.eval() غیرفعال می‌شود",
        "همهٔ فعال‌سازی‌ها را صفر می‌کند",
        "روی برچسب‌های صحیح اعمال می‌شود",
        "در حالت ارزیابی فعال‌سازی‌های آموخته‌شده با مقیاس مناسب استفاده می‌شوند."
      ]
    ]
  ],
  "52": [
    [
      "To compare a standard block with a residual one, start at input x and give both a branch F(x). If F(x)=0, the standard block outputs zero and the residual block outputs x. The latter can preserve information while learning corrections. For different input and output channel counts, project the shortcut to match the output shape.",
      [
        "Which idea defines the basic ResNet block?",
        "Add a shortcut to the learned transformation",
        "Use a different kernel at every image location",
        "Flatten all inputs before every layer",
        "The shortcut gives x+F(x), potentially with a projection."
      ],
      [
        "Which design uses parallel branches with different receptive-field sizes?",
        "Inception",
        "A single fixed linear layer",
        "One max pooling output alone",
        "Inception joins features computed at different spatial scales."
      ],
      [
        "For a model that will run on a phone, what should be measured on the device?",
        "Latency and resource use alongside accuracy",
        "Only the number of architecture papers",
        "Only the training loss",
        "Deployment constraints affect which model is practically useful."
      ]
    ],
    [
      "دو بلوک را با ورودی x و شاخهٔ F(x) مقایسه کن. اگر F(x)=0 باشد، بلوک ساده صفر و بلوک باقیمانده خود x را می‌دهد. مسیر دوم اطلاعات را حفظ می‌کند و شاخهٔ دیگر اصلاح را یاد می‌گیرد. اگر تعداد کانال‌ها فرق داشته باشد، میان‌بُر را به شکل خروجی نگاشت بده.",
      [
        "ایدهٔ بلوک پایهٔ ResNet چیست؟",
        "جمع مسیر میان‌بُر با تبدیل یادگرفته‌شده",
        "هستهٔ متفاوت در هر مکان تصویر",
        "تخت‌سازی قبل از هر لایه",
        "خروجی x+F(x) است و در صورت نیاز میان‌بُر تغییر شکل می‌یابد."
      ],
      [
        "کدام طراحی شاخه‌های موازی با میدان پذیرش متفاوت دارد؟",
        "Inception",
        "یک لایهٔ خطی ثابت",
        "یک خروجی بیشینه‌گیری به تنهایی",
        "این معماری ویژگی‌های مقیاس‌های مکانی مختلف را کنار هم قرار می‌دهد."
      ],
      [
        "برای مدلی که روی تلفن اجرا می‌شود، چه چیزهایی را روی دستگاه اندازه می‌گیریم؟",
        "زمان پاسخ و مصرف منابع در کنار دقت",
        "فقط تعداد مقاله‌های معماری",
        "فقط زیان آموزش",
        "محدودیت‌های اجرای واقعی روی مناسب‌بودن مدل اثر دارد."
      ]
    ]
  ],
  "53": [
    [
      "Suppose a pretrained classifier has 1000 outputs. A three-class task can reuse its feature extractor and replace the head with three logits. For localization, add four box coordinates. If a detector returns two high-overlap boxes of the same class, NMS ranks by score and can suppress the weaker duplicate.",
      [
        "What is a usual first step when transferring a classifier to a new label set?",
        "Replace the classification head",
        "Erase the backbone and keep all old labels",
        "Remove preprocessing from the input pipeline",
        "The pretrained features can be reused with outputs for the new classes."
      ],
      [
        "What extra information must localization provide beyond class scores?",
        "Object position and box size",
        "Only the training epoch",
        "The identity of a GPU",
        "A box typically gives a centre and width and height."
      ],
      [
        "What is NMS designed to suppress?",
        "Overlapping duplicate detections",
        "Every detection with a high score",
        "All feature channels",
        "It keeps a strong box and filters weaker overlaps of the same class."
      ]
    ],
    [
      "فرض کن طبقه‌بند ازپیش‌آموزش‌دیده ۱۰۰۰ خروجی دارد. برای مسئلهٔ سه‌کلاسه، استخراج‌کنندهٔ ویژگی را نگه دار و سر مدل را با سه امتیاز عوض کن. برای مکان‌یابی چهار مختصات جعبه اضافه کن. اگر آشکارساز دو جعبهٔ هم‌کلاس با هم‌پوشانی زیاد بدهد، NMS می‌تواند جعبهٔ کم‌امتیاز تکراری را حذف کند.",
      [
        "اولین گام رایج برای انتقال طبقه‌بند به مجموعه برچسب تازه چیست؟",
        "جایگزینی سر طبقه‌بندی",
        "پاک کردن بدنه و حفظ برچسب‌های قدیمی",
        "حذف پیش‌پردازش ورودی",
        "ویژگی‌های قبلی را می‌توان با خروجی‌های متناسب با کلاس‌های جدید استفاده کرد."
      ],
      [
        "مکان‌یابی علاوه بر امتیاز کلاس به چه اطلاعاتی نیاز دارد؟",
        "موقعیت شیء و اندازهٔ جعبه",
        "فقط دور آموزش",
        "شناسهٔ GPU",
        "جعبه معمولاً از مرکز، عرض و ارتفاع تشکیل می‌شود."
      ],
      [
        "NMS برای حذف چه چیزی طراحی شده؟",
        "آشکارسازی‌های تکراری با هم‌پوشانی زیاد",
        "همهٔ پیش‌بینی‌های پُرامتیاز",
        "تمام کانال‌های ویژگی",
        "جعبهٔ قوی نگه داشته می‌شود و هم‌پوشانی‌های ضعیف‌تر همان کلاس حذف می‌شوند."
      ]
    ]
  ],
  "54": [
    [
      "For samples (1,4) and (3,8), solve slope and intercept together. A line through both points has slope 2 and intercept 2, yielding zero residual at both points.",
      [
        "What is the final component of the augmented input?",
        "1",
        "The target",
        "The error",
        "The constant one multiplies the bias."
      ],
      [
        "What equation holds at a stationary point of the expected MSE?",
        "Rw=h",
        "w=R+h",
        "R=0",
        "Its gradient is 2(Rw−h)."
      ],
      [
        "How many entries are in h for three features with a bias?",
        "Four",
        "Three",
        "Nine",
        "The constant bias feature expands z to four entries."
      ]
    ],
    [
      "برای نمونه‌های (۱، ۴) و (۳، ۸)، شیب و عرض از مبدأ را با هم پیدا کن. خط از هر دو می‌گذرد و شیب و بایاس هر دو ۲ هستند. پس باقی‌مانده در هر دو نقطه صفر است.",
      [
        "مؤلفهٔ پایانی ورودی توسعه‌یافته چیست؟",
        "۱",
        "هدف",
        "خطا",
        "عدد ثابت یک در بایاس ضرب می‌شود."
      ],
      [
        "در نقطهٔ ایستای MSE امیدریاضی کدام معادله برقرار است؟",
        "Rw=h",
        "w=R+h",
        "R=0",
        "گرادیان برابر دو برابر Rw−h است."
      ],
      [
        "برای سه ویژگی و یک بایاس، h چند عضو دارد؟",
        "چهار",
        "سه",
        "نه",
        "ورودی ثابتِ بایاس تعداد مؤلفه‌های z را به چهار می‌رساند."
      ]
    ]
  ],
  "55": [
    [
      "For λ=2 and full-square loss, α=0.2 gives error multiplier 1−2×0.2×2=0.2. With α=0.6 the same direction has multiplier −1.4 and diverges.",
      [
        "For λmax=2, which rate is inside the stated mean-convergence bound?",
        "0.2",
        "0.5",
        "0.6",
        "The strict upper limit is 1/2."
      ],
      [
        "Why can the fruit example have many optimal weights?",
        "R has a zero eigenvalue",
        "Both targets are zero",
        "The gradient ignores the inputs",
        "One direction is invisible to the training pairs."
      ],
      [
        "Can constant-rate LMS fluctuate near the best fit?",
        "Yes, individual residuals can remain",
        "No, all gradients vanish at every sample",
        "Only if the weights are imaginary",
        "A zero expected gradient does not imply a zero sample gradient."
      ]
    ],
    [
      "با مقدار ویژهٔ ۲ و مربع کامل خطا، گام ۰٫۲ ضریب خطای ۰٫۲ می‌دهد. با گام ۰٫۶ ضریب منفی ۱٫۴ می‌شود و آن راستا واگراست.",
      [
        "اگر بزرگ‌ترین مقدار ویژه ۲ باشد، کدام نرخ داخل کران همگرایی میانگین است؟",
        "۰٫۲",
        "۰٫۵",
        "۰٫۶",
        "کران بالا نیم است و خود نیم در بازه نیست."
      ],
      [
        "چرا مثال میوه چند جواب بهینه می‌تواند داشته باشد؟",
        "R مقدار ویژهٔ صفر دارد",
        "هر دو هدف صفرند",
        "گرادیان ورودی را نادیده می‌گیرد",
        "یک جهت برای جفت‌های آموزش قابل مشاهده نیست."
      ],
      [
        "آیا LMS با گام ثابت می‌تواند نزدیک جواب بهینه نوسان کند؟",
        "بله، خطای تک‌نمونه می‌تواند ناصفر بماند",
        "خیر، همهٔ گرادیان‌های نمونه صفر می‌شوند",
        "فقط با وزن مختلط",
        "امید گرادیان صفر، گرادیان هر نمونه را صفر نمی‌کند."
      ]
    ]
  ],
  "56": [
    [
      "When primary speech plus echo measures 9 and the echo estimate is 2.6, subtract to get 6.4. If true speech was 6, the residual echo is 0.4.",
      [
        "What signal is fed as a reference?",
        "Far-end incoming speech",
        "Only the desired local speech",
        "A constant zero",
        "The echo comes from the far-end signal."
      ],
      [
        "What do we subtract from the microphone?",
        "The estimated echo",
        "The local speaker signal",
        "Every time delay",
        "Subtraction aims to remove only the predicted returning sound."
      ],
      [
        "If a perfect filter leaves nonzero near-end speech, did it fail?",
        "No, the wanted component should remain",
        "Yes, output must be zero",
        "Yes, only the echo should remain",
        "Success concerns removing echo rather than erasing the conversation."
      ]
    ],
    [
      "وقتی گفتار و پژواک جمعاً ۹ اندازه‌گیری می‌شوند و تخمین پژواک ۲٫۶ است، خروجی تفریق ۶٫۴ است. اگر گفتار اصلی ۶ بوده، اکو ۰٫۴ مانده است.",
      [
        "کدام سیگنال را برای مرجع به فیلتر می‌دهیم؟",
        "گفتار ورودی طرف مقابل",
        "فقط گفتار مطلوب محلی",
        "صفر ثابت",
        "پژواک از سیگنال طرف مقابل می‌آید."
      ],
      [
        "چه چیزی را از سیگنال میکروفون کم می‌کنیم؟",
        "پژواک تخمینی",
        "سیگنال گویندهٔ محلی",
        "همهٔ تأخیرهای زمانی",
        "هدف تفریق، حذف صدای برگشتی قابل پیش‌بینی است."
      ],
      [
        "اگر با حذف کامل اکو هنوز گفتار محلی ناصفر باشد، فیلتر شکست خورده؟",
        "خیر، مؤلفهٔ مطلوب باید بماند",
        "بله، خروجی باید صفر باشد",
        "بله، باید فقط پژواک بماند",
        "موفقیت یعنی حذف اکو، نه حذف گفت‌وگو."
      ]
    ]
  ]
};

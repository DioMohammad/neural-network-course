'use strict';
// One entry per lesson, matching the IDs in lessons.js. Language order: English, Persian.
teaching.push(...[
  [
    {
      "title": [
        "Build a vector space from simple operations",
        "فضای برداری را از عمل‌های ساده بساز"
      ],
      "body": [
        [
          "A vector can be a pair of numbers, a sampled signal or even a polynomial. A vector space lets you add its elements and scale them and stay inside the space. The polynomials a+bt are closed under these operations. The set of pairs with first entry 1 is not closed because (1,0)+(1,0)=(2,0). The span is everything you can build by linear combinations. Independent vectors have no nontrivial combination equal to zero. A basis is independent and spans the space. Its size is the dimension."
        ],
        [
          "بردار می‌تواند یک زوج عدد، سیگنال نمونه‌برداری‌شده یا حتی چندجمله‌ای باشد. در فضای برداری با جمع و ضرب در عدد همچنان داخل فضا می‌مانی. چندجمله‌ای‌های a+bt این ویژگی را دارند. مجموعهٔ زوج‌هایی که مؤلفهٔ اولشان ۱ است بسته نیست چون جمع (۱، صفر) با خودش (۲، صفر) می‌شود. پوش (Span) همهٔ ترکیب‌های خطی قابل ساخت است. بردارهای مستقل فقط با ضرایب صفر ترکیب صفر می‌سازند. پایه مجموعه‌ای مستقل و پوشاننده است و شمار اعضایش بُعد نام دارد."
        ]
      ]
    },
    {
      "title": [
        "Measure length and angle",
        "طول و زاویه را اندازه بگیر"
      ],
      "body": [
        [
          "The Euclidean inner product of x and u adds coordinate products. The norm is the square root of the inner product of x with itself. For nonzero vectors the inner product equals the product of lengths times the cosine of their angle. Perpendicular nonzero vectors have zero dot product and are independent. If the detector direction is u=(2,0) and x=(6,4), the projection coefficient is (12/4)=3, so the projected vector is (6,0). The residual (0,4) has zero dot product with u."
        ],
        [
          "ضرب داخلی اقلیدسی حاصل‌ضرب مؤلفه‌های متناظر را جمع می‌کند. نرم، جذر ضرب داخلی بردار در خودش است. ضرب داخلی دو بردار ناصفر برابر حاصل‌ضرب طول‌ها در کسینوس زاویه است. بردارهای عمود ناصفر ضرب داخلی صفر دارند و مستقل‌اند. اگر جهت حسگر u برابر (۲، صفر) و x برابر (۶، ۴) باشد، ضریب تصویر ۱۲ تقسیم بر ۴ یعنی ۳ است. تصویر (۶، صفر) و باقیمانده (صفر، ۴) است که با u ضرب داخلی صفر دارد."
        ]
      ],
      "math": [
        "projᵤ(x) = u(uᵀx)/(uᵀu)"
      ]
    },
    {
      "title": [
        "Construct coordinates in harder bases",
        "مختصات در پایه‌های غیراستاندارد"
      ],
      "body": [
        [
          "Gram–Schmidt starts with one basis vector, removes its projection from the next and normalizes both. From (1,1) and (1,0) the second residual is (0.5,−0.5), perpendicular to (1,1). A nonorthogonal basis can also represent vectors. For columns (1,0) and (1,1), writing x=(4,1) in this basis means solving c₁+c₂=4 and c₂=1. The coordinates are (3,1). The rows of the inverse basis matrix are reciprocal vectors; their dot products with x extract its coordinates."
        ],
        [
          "گرام‌اشمیت از یک بردار پایه شروع می‌کند، تصویر بردار دوم روی اول را از آن کم می‌کند و سپس بردارها را واحد می‌کند. از (۱، ۱) و (۱، صفر)، باقی‌ماندهٔ دوم (۰٫۵، منفی ۰٫۵) و عمود بر (۱، ۱) است. پایهٔ غیرمتعامد هم بردار را نمایش می‌دهد. اگر ستون‌های پایه (۱، صفر) و (۱، ۱) باشند، برای نمایش (۴، ۱) باید مجموع ضرایب ۴ و ضریب دوم ۱ باشد. پس مختصات (۳، ۱) است. سطرهای وارون ماتریس پایه بردارهای دوگان‌اند و ضرب داخلی آن‌ها با x مختصات را استخراج می‌کند."
        ]
      ],
      "q": [
        "Are (2,1) and (4,2) a basis of the plane?",
        "آیا (۲، ۱) و (۴، ۲) پایهٔ صفحه‌اند؟"
      ],
      "a": [
        "No. The second is twice the first, so their span is a line.",
        "خیر. دومی دو برابر اولی است، پس پوش آن‌ها فقط یک خط است."
      ]
    }
  ],
  [
    {
      "title": [
        "Read a matrix by its columns",
        "ماتریس را از ستون‌هایش بخوان"
      ],
      "body": [
        [
          "A linear map preserves addition and scaling. It therefore takes zero to zero. Its columns tell you where the standard basis vectors go. If e₁ goes to (0,1) and e₂ to (−1,0), then (3,2) goes to (−2,3). This is a rotation through 90 degrees. Adding a nonzero bias would make it affine. Domain and range can have different dimensions, as when sensor channels are mapped to two control variables."
        ],
        [
          "تبدیل خطی جمع و ضرب در عدد را حفظ می‌کند، پس صفر را به صفر می‌برد. ستون‌های ماتریس تصویر بردارهای پایهٔ استانداردند. اگر e₁ به (صفر، ۱) و e₂ به (منفی ۱، صفر) برود، (۳، ۲) به (منفی ۲، ۳) می‌رود. این دوران ۹۰ درجه است. اضافه کردن بایاس غیرصفر نگاشت را افاین می‌کند. بُعد دامنه و برد می‌تواند متفاوت باشد، مثلاً وقتی چند کانال حسگر را به دو متغیر کنترلی نگاشت می‌کنی."
        ]
      ]
    },
    {
      "title": [
        "Change coordinate systems",
        "دستگاه مختصات را عوض کن"
      ],
      "body": [
        [
          "Let S have the new input basis as its columns and T the new output basis. Starting at new input coordinates c, multiply by S to get the vector in standard coordinates, apply A, then multiply by T⁻¹ to express the output in the new basis. When S=T this is a similarity transform. A rotation in the plane looks different in a skew basis, although it still maps the same physical arrows."
        ],
        [
          "ستون‌های S را پایهٔ تازهٔ ورودی و ستون‌های T را پایهٔ تازهٔ خروجی بگیر. از مختصات تازهٔ c شروع کن، با S به مختصات استاندارد برو، A را اعمال کن و با وارون T خروجی را در پایهٔ جدید بنویس. وقتی S و T یکی باشند تبدیل تشابه است. ماتریس دوران در یک پایهٔ کج متفاوت به نظر می‌رسد، درحالی‌که همان بردارهای فیزیکی را می‌چرخاند."
        ]
      ],
      "math": [
        "A_new = T⁻¹AS"
      ]
    },
    {
      "title": [
        "Find invariant directions",
        "جهت‌های ویژه را پیدا کن"
      ],
      "body": [
        [
          "An eigenvector keeps its line under the map, multiplying by its eigenvalue λ. Solve det(A−λI)=0 and then (A−λI)v=0 for a nonzero vector. In A with rows (2,1), (0,3), the determinant equation is (2−λ)(3−λ)=0. The eigenvectors can be (1,0) and (1,1). Put them in the columns of V and the eigenvalues on D's diagonal. Then A=VDV⁻¹ and Aᵏ=VDᵏV⁻¹. A real 90-degree rotation has no real eigenvector, and repeated eigenvalues do not guarantee a full eigenbasis."
        ],
        [
          "بردار ویژه پس از تبدیل روی خط خودش می‌ماند و در مقدار ویژه λ ضرب می‌شود. ابتدا دترمینان A منهای λI را صفر کن، سپس دستگاه همگن را برای بردار ناصفر حل کن. برای A با سطرهای (۲، ۱) و (صفر، ۳)، معادله دترمینان حاصل‌ضرب ۲ منهای λ در ۳ منهای λ است. بردارهای ویژه می‌توانند (۱، صفر) و (۱، ۱) باشند. آن‌ها را ستون‌های V و مقدارهای ویژه را قطر D بگذار. در این صورت A برابر V D V⁻¹ و توان آن با به‌توان‌رساندن D به دست می‌آید. دوران ۹۰ درجه بردار ویژهٔ حقیقی ندارد و مقدار ویژهٔ تکراری وجود پایهٔ کامل ویژه را تضمین نمی‌کند."
        ]
      ],
      "q": [
        "What direction grows fastest under repeated application of the example matrix?",
        "در تکرار ماتریس مثال، کدام جهت سریع‌تر رشد می‌کند؟"
      ],
      "a": [
        "Along (1,1), whose component grows by a factor of three each time.",
        "در جهت (۱، ۱) که مؤلفهٔ آن هر بار سه برابر می‌شود."
      ]
    }
  ],
  [
    {
      "title": [
        "Write a memory as a matrix",
        "حافظه را به صورت ماتریس بنویس"
      ],
      "body": [
        [
          "A linear associator maps a cue p to an output a=Wp. To link input pᵢ with target tᵢ, Hebb's rule adds the outer product tᵢpᵢᵀ. Each entry describes a pairwise co-activation of one input and one target component. With two orthonormal cues (1,0) and (0,1) and scalar targets 4 and 3, the stored row is (4,3). The first cue retrieves 4. A mixed cue (1,2) gives 4+2×3=10."
        ],
        [
          "تداعی‌گر خطی نشانهٔ p را با Wp به خروجی می‌برد. برای پیوند نشانهٔ pᵢ و هدف tᵢ، قاعدهٔ هب حاصل‌ضرب خارجی هدف در ترانهادهٔ ورودی را اضافه می‌کند. هر درایه هم‌فعالی یک مؤلفهٔ ورودی و یک مؤلفهٔ هدف را ثبت می‌کند. با دو ورودی متعامدِ واحد (۱، صفر) و (صفر، ۱) و هدف‌های ۴ و ۳، سطر حافظه (۴، ۳) است. نشانهٔ اول ۴ را برمی‌گرداند و نشانهٔ ترکیبی (۱، ۲) عدد ۱۰ می‌دهد."
        ]
      ],
      "math": [
        "W = Σᵢ tᵢpᵢᵀ · Wq = Σᵢ tᵢ(pᵢᵀq)"
      ]
    },
    {
      "title": [
        "Predict when patterns interfere",
        "تداخل الگوها را پیش‌بینی کن"
      ],
      "body": [
        [
          "On recall, each stored target is multiplied by the cue's dot product with its stored key. If the keys are orthonormal, the matching key supplies 1 and every other key supplies 0. Try p₁=(1,0), p₂=(1,1) and targets 1 and 2. Hebb gives W=(3,2). Feeding p₁ returns 3 because p₂ overlaps with it. Normalization removes a key's extra length; it does not make overlapping directions perpendicular."
        ],
        [
          "هنگام بازیابی، هر هدف در ضرب داخلی نشانه با کلید خودش ضرب می‌شود. برای کلیدهای متعامد و واحد، کلید منطبق ۱ و بقیه صفر می‌دهند. کلیدهای (۱، صفر) و (۱، ۱) و هدف‌های ۱ و ۲ را امتحان کن. هب سطر (۳، ۲) را می‌دهد. نشانهٔ اول خروجی ۳ می‌گیرد چون کلید دوم با آن هم‌پوشانی دارد. واحد کردن طول کلید، بزرگی اضافی را می‌گیرد اما جهت‌ها را عمود نمی‌کند."
        ]
      ]
    },
    {
      "title": [
        "Restore missing parts of a pattern",
        "بخش گم‌شدهٔ الگو را بازیابی کن"
      ],
      "body": [
        [
          "Autoassociation uses the same pattern as cue and target. Think of a printed digit represented on the lecturer's 6×5 grid by 30 bipolar entries. Store clean prototypes, replace hidden entries of a test digit by zero, and inspect the signs of Wq. Zero is neutral evidence, whereas −1 says the pixel was seen to be off. With an orthonormal basis of stored patterns, W is the projection onto their span. A vague or heavily occluded cue may overlap most with the wrong prototype."
        ],
        [
          "در خودتداعی، ورودی و هدف همان الگو هستند. رقم چاپ‌شده در شبکهٔ ۶ در ۵ مثال استاد را با ۳۰ مؤلفهٔ دوقطبی نمایش بده. الگوهای سالم را ذخیره کن، مؤلفه‌های پوشیدهٔ رقم آزمون را صفر بگذار و علامت Wq را بخوان. صفر یعنی شواهدی نداریم، ولی منفی یک یعنی خاموش بودن پیکسل دیده شده است. اگر الگوها پایه‌ای متعامد و واحد بسازند، W تصویر روی پوش آن‌هاست. یک نشانهٔ مبهم یا شدیداً پوشیده ممکن است بیشترین هم‌پوشانی را با الگوی اشتباه داشته باشد."
        ]
      ],
      "q": [
        "With two orthonormal vectors and target equal to the cue, what happens to a component perpendicular to both?",
        "با دو بردار متعامد واحد و هدف برابر ورودی، مؤلفهٔ عمود بر هر دو چه می‌شود؟"
      ],
      "a": [
        "Both dot products with it are zero, so that component disappears in recall.",
        "هر دو ضرب داخلی صفرند، پس آن مؤلفه در بازیابی حذف می‌شود."
      ]
    }
  ],
  [
    {
      "title": [
        "Fit all stored pairs at once",
        "همهٔ جفت‌ها را یکجا برازش کن"
      ],
      "body": [
        [
          "Place keys in the columns of P and targets in the columns of T. Recall wants WP≈T. The pseudoinverse solution W=TP⁺ minimizes squared recall errors and chooses a minimum-norm solution among ties. For full column rank, P⁺=(PᵀP)⁻¹Pᵀ. You can fit nonorthogonal independent keys exactly. In the previous example the desired row is (1,1), since p₁ recalls 1 and p₂ recalls 1+1=2. For rank deficiency, compute the pseudoinverse with singular value decomposition. Duplicated keys with conflicting targets cannot both be recalled exactly."
        ],
        [
          "کلیدها را ستون‌های P و اهداف را ستون‌های T بگذار. می‌خواهیم WP تا حد ممکن به T نزدیک شود. جواب شبه‌وارون، TP⁺، مجموع مربع خطاها را کمینه می‌کند و بین جواب‌های هم‌ارزش کمترین نرم را دارد. اگر ستون‌ها مستقل باشند، شبه‌وارون از وارون ماتریس گرَم ضربدر ترانهادهٔ P به دست می‌آید. کلیدهای مستقل غیرمتعامد هم دقیق برازش می‌شوند. در مثال قبل سطر (۱، ۱) مطلوب است، چون از کلید اول ۱ و از دوم ۱ به‌علاوه ۱ به دست می‌آید. در کمبود رتبه از تجزیهٔ مقادیر منفرد استفاده کن. یک کلید تکراری با دو هدف متفاوت نمی‌تواند هر دو را دقیق بازیابی کند."
        ]
      ],
      "math": [
        "W = TP⁺ · P⁺ = (PᵀP)⁻¹Pᵀ (full column rank)"
      ]
    },
    {
      "title": [
        "Update with a residual or forgetting",
        "اصلاح با خطا یا فراموشی"
      ],
      "body": [
        [
          "Basic supervised Hebb adds the target outer product each time. Repeating the same pair can keep increasing the weights. An error-correcting rule replaces t with t−Wp, so a correctly recalled pair contributes zero. An unsupervised Hebb rule uses the neuron's own output a instead of the target. Weight decay can reduce old contributions. With w′=(1−λ)w+ηap, a fixed ap drives a smoothed state whose past samples receive geometrically decreasing weights."
        ],
        [
          "هب نظارت‌شده هر بار ضرب خارجی هدف را اضافه می‌کند. تکرار یک جفت می‌تواند وزن‌ها را بزرگ‌تر کند. قاعدهٔ تصحیح خطا به‌جای t از t−Wp استفاده می‌کند و سهم جفتی که درست بازیابی شده صفر می‌شود. قاعدهٔ بدون نظارت هب به‌جای هدف، خروجی a را می‌گذارد. برای فراموشی تدریجی می‌توان وزن قبلی را در ۱ منهای λ ضرب کرد و سپس ηap را اضافه کرد. سهم نمونه‌های قدیمی با نسبت هندسی کم می‌شود."
        ]
      ]
    },
    {
      "title": [
        "See the connection to principal directions",
        "ارتباط با راستای اصلی داده"
      ],
      "body": [
        [
          "Oja's normalization is a useful extension. For scalar output y=wᵀp, the update ηy(p−yw) adds a term that counteracts unbounded growth. With suitably centred data and a small learning rate, the leading direction of covariance can emerge. A multi-output variant such as Sanger's rule subtracts projections on previously learned directions to estimate more principal components. Use this as a bridge to principal component analysis."
        ],
        [
          "نرمال‌سازی اوجا یک تکمیل مفید است. اگر خروجی y ضرب داخلی وزن و ورودی باشد، به‌روزرسانی ηy(p−yw) جمله‌ای دارد که جلوی رشد بی‌حد وزن را می‌گیرد. با دادهٔ مرکزگذاری‌شده و گام کوچک، راستای اصلی کوواریانس می‌تواند استخراج شود. نسخهٔ چندخروجی مانند قاعدهٔ سنگر تصویر روی راستاهای قبلی را کم می‌کند تا مؤلفه‌های اصلی بیشتری به دست بیاید. این ایده راهی برای فهم تحلیل مؤلفه‌های اصلی است."
        ]
      ],
      "q": [
        "One key x=1 occurs with targets 2 and 10. Which weight minimizes total squared error?",
        "کلید x برابر ۱ با هدف‌های ۲ و ۱۰ دیده می‌شود. کدام وزن مجموع مربع خطا را کمینه می‌کند؟"
      ],
      "a": [
        "The average, 6, giving residuals −4 and +4.",
        "میانگین یعنی ۶ که باقیمانده‌های منفی و مثبت ۴ می‌دهد."
      ]
    }
  ],
  [
    {
      "title": [
        "Turn performance into a function",
        "عملکرد را به تابع تبدیل کن"
      ],
      "body": [
        [
          "A performance index assigns a scalar cost to any parameter setting. For a single adjustable weight use F(w)=(w−3)². Its derivative is the slope of its tangent. Near w₀, Taylor's formula starts with the current value plus slope times Δw. Curvature adds half the second derivative times Δw². Around w₀=4 the expansion is 1+2Δw+Δw², exactly because F is quadratic. At Δw=−0.1, the linear estimate is 0.8 and the true cost is 0.81."
        ],
        [
          "شاخص عملکرد به هر تنظیم پارامتر یک هزینهٔ عددی می‌دهد. برای یک وزن از مربع اختلاف w و ۳ استفاده کن. مشتق شیب خط مماس است. بسط تیلور از مقدار فعلی و شیب ضربدر تغییر وزن شروع می‌شود و جملهٔ انحنا را به‌شکل نصف مشتق دوم ضربدر مربع تغییر اضافه می‌کند. دور w برابر ۴، بسط ۱ به‌علاوه دو برابر تغییر و مربع تغییر است. برای تغییر منفی ۰٫۱، تخمین خطی ۰٫۸ و مقدار واقعی ۰٫۸۱ است."
        ]
      ]
    },
    {
      "title": [
        "Read a gradient and a Hessian",
        "گرادیان و هسین را بخوان"
      ],
      "body": [
        [
          "For F(x,y)=x²+4y² the gradient is (2x,8y). It collects slopes with respect to each coordinate. Along a unit direction d the slope is gᵀd, largest along the gradient and smallest opposite it. Second derivatives form the Hessian H. Here its diagonal is (2,8), so the bowl bends more along y. At (1,1), a step of size 0.1 along −g takes you to (0.8,0.2) and drops F from 5 to 0.8."
        ],
        [
          "برای F برابر x²+4y²، گرادیان (۲x، ۸y) است، یعنی شیب نسبت به هر مختصات. شیب در راستای واحد d ضرب داخلی گرادیان و d است. بیشترین شیب هم‌جهت گرادیان و کمترین خلاف آن است. مشتق‌های دوم هسین را می‌سازند. اینجا قطر آن (۲، ۸) است و سطح در راستای y خمیدگی بیشتری دارد. از (۱، ۱) با نرخ گام ۰٫۱ در جهت منفی گرادیان به (۰٫۸، ۰٫۲) می‌رسی و هزینه از ۵ به ۰٫۸ می‌رسد."
        ]
      ],
      "math": [
        "F(x+Δ) ≈ F(x) + gᵀΔ + ½ΔᵀHΔ · D_d F = gᵀd"
      ]
    },
    {
      "title": [
        "Identify stationary points",
        "نقاط ایستا را تشخیص بده"
      ],
      "body": [
        [
          "At a smooth interior minimum the gradient vanishes. At a stationary point a positive-definite Hessian gives a strict local minimum, and an indefinite Hessian gives a saddle. A semidefinite Hessian can leave the question open: x⁴ and −x⁴ both have zero curvature at the origin. A weak minimum can be flat in a direction, as in F=x², where any point with x=0 minimizes it. A global minimum beats all feasible points, while a local minimum only compares with nearby points."
        ],
        [
          "در کمینهٔ داخلیِ هموار گرادیان صفر است. در نقطهٔ ایستا، هسین مثبت معین کمینهٔ محلی اکید و هسین نامعین نقطهٔ زینی می‌دهد. هسین نیمه‌معین ممکن است کافی نباشد: x به توان چهار و منفی آن هر دو در مبدأ انحنای صفر دارند. کمینهٔ ضعیف می‌تواند در یک راستا تخت باشد، مثل F=x² که هر نقطه با x صفر آن را کمینه می‌کند. کمینهٔ سراسری با همهٔ نقاط مجاز مقایسه می‌شود و کمینهٔ محلی با همسایه‌ها."
        ]
      ],
      "q": [
        "For F=x²−y², what is the origin?",
        "مبدأ در F=x²−y² چه نوع نقطه‌ای است؟"
      ],
      "a": [
        "A saddle. Cost rises along x and falls along y.",
        "زینی. در راستای x هزینه زیاد و در راستای y کم می‌شود."
      ]
    }
  ],
  [
    {
      "title": [
        "Choose a step for steepest descent",
        "گام مناسب نزول تندترین را انتخاب کن"
      ],
      "body": [
        [
          "A quadratic has the form F(x)=c+bᵀx+½xᵀHx. Diagonalizing symmetric H rotates the coordinates to its principal curvatures. Equal positive eigenvalues give circular contours, distinct positive values give stretched ellipses, opposite signs give a saddle, and zero can give a flat direction. A nonzero linear term along the zero-curvature direction can make the quadratic unbounded. For positive-definite H, steepest descent using fixed η converges when 0<η<2/λ_max. Exact line search along −g uses η=(gᵀg)/(gᵀHg)."
        ],
        [
          "تابع درجه‌دو از ثابت، جملهٔ خطی و نصف فرم درجه‌دوی هسین ساخته می‌شود. قطری‌سازی هسین متقارن مختصات را به راستاهای انحنای اصلی می‌برد. مقدارهای ویژهٔ مثبت مساوی تراز دایره‌ای، مثبت متفاوت بیضی کشیده، علامت مخالف سطح زینی و صفر احتمال راستای تخت می‌دهند. اگر مؤلفهٔ خطی در راستای بدون انحنا ناصفر باشد، تابع ممکن است از پایین کران نداشته باشد. برای هسین مثبت معین، نزول تندترین با گام ثابت بین صفر و دو تقسیم بر بزرگ‌ترین مقدار ویژه همگراست. خط‌جست‌وجوی دقیق در خلاف گرادیان نرخ را از نسبت مربع طول گرادیان به فرم درجه‌دوی هسین در راستای گرادیان می‌دهد."
        ]
      ]
    },
    {
      "title": [
        "Use Newton's local model",
        "از تقریب محلی نیوتن استفاده کن"
      ],
      "body": [
        [
          "Newton minimizes the quadratic Taylor model by solving HΔ=−g. With F=x²+4y² at (1,1), g=(2,8), H=diag(2,8), and Δ=(−1,−1). One step reaches the minimum for this exact quadratic. On a nonquadratic objective, H may change, be nearly singular or give a direction that increases the cost. Damping, a line search or a trust region can improve the step. Solve a linear system instead of explicitly computing H⁻¹."
        ],
        [
          "روش نیوتن دستگاه HΔ=−g را برای کمینه کردن مدل درجه‌دوی تیلور حل می‌کند. برای F=x²+4y² در (۱، ۱)، گرادیان (۲، ۸) و هسین قطری (۲، ۸) است. گام (منفی ۱، منفی ۱) در یک مرحله به کمینه می‌رسد. برای تابع غیردرجه‌دو، هسین می‌تواند عوض شود، نزدیک تکین باشد یا جهت افزایش هزینه به دست دهد. میرایی، خط‌جست‌وجو یا ناحیهٔ اعتماد گام را بهتر می‌کنند. دستگاه خطی حل کن تا نیاز به ساخت صریح وارون هسین نباشد."
        ]
      ]
    },
    {
      "title": [
        "Use conjugate directions to avoid undoing earlier work",
        "با جهت‌های مزدوج پیشرفت گام قبل را حفظ کن"
      ],
      "body": [
        [
          "In conjugate gradient on a positive-definite quadratic, directions satisfy dᵢᵀHdⱼ=0 for i≠j. Start at d₀=−g₀. Minimize along it with α=−gᵀd/(dᵀHd), update x, then use d_new=−g_new+βd. Fletcher–Reeves uses β=‖g_new‖²/‖g‖². Polak–Ribière uses g_newᵀ(g_new−g)/‖g‖². In exact arithmetic with exact line search, a positive-definite quadratic in n dimensions is solved in at most n steps. For a nonlinear function, search along each direction and restart with the negative gradient as needed."
        ],
        [
          "در گرادیان مزدوج برای تابع درجه‌دوی مثبت معین، حاصل‌ضرب dᵢᵀHdⱼ برای دو جهت متفاوت صفر است. از منفی گرادیان شروع کن، با α در همان جهت هزینه را کمینه کن و نقطه را جلو ببر. جهت تازه منفی گرادیان تازه به‌علاوه β برابر جهت قبل است. در فلچر–ریوز، β نسبت مربع طول گرادیان تازه به قبلی است. در پولاک–ریبیِر، صورت ضرب داخلی گرادیان تازه و اختلاف گرادیان‌هاست. در حساب دقیق و با خط‌جست‌وجوی دقیق، تابع درجه‌دوی مثبت معین n بعدی حداکثر در n گام حل می‌شود. برای تابع غیرخطی، خط‌جست‌وجو انجام بده و در صورت نیاز جهت را با منفی گرادیان از نو شروع کن."
        ]
      ],
      "math": [
        "α = −gᵀd/(dᵀHd) · d_new = −g_new + βd"
      ],
      "q": [
        "If the largest eigenvalue of H is 10, is a fixed steepest-descent rate of 0.5 stable for every start?",
        "اگر بزرگ‌ترین مقدار ویژهٔ هسین ۱۰ باشد، نرخ ثابت ۰٫۵ برای هر نقطهٔ شروع پایدار است؟"
      ],
      "a": [
        "No. The upper limit is 0.2, and the factor along that eigenvector is 1−0.5×10=−4.",
        "خیر. کران بالا ۰٫۲ است و ضریب در آن جهت ۱ منهای ۵ یعنی منفی ۴ می‌شود."
      ]
    }
  ],
  [
    {
      "title": [
        "Replace the hard decision with a linear output",
        "خروجی آستانه‌ای را با خروجی خطی جایگزین کن"
      ],
      "body": [
        [
          "ADALINE stands for adaptive linear neuron. Training uses the real-valued score wᵀp+b, so small changes in weights lead to small changes in error. A classifier can threshold the score at inference. Perceptron training uses a hard class decision and adjusts on mistakes. ADALINE minimizes a quadratic measure of errors, making the error surface easier to analyze."
        ],
        [
          "آدالاین یعنی نورون خطی تطبیقی. در آموزش از امتیاز حقیقی wᵀp+b استفاده می‌شود، پس تغییر کوچک وزن خطا را پیوسته عوض می‌کند. در کاربرد دسته‌بندی می‌توان بعد از آموزش روی امتیاز آستانه گذاشت. آموزش پرسپترون با تصمیم آستانه‌ای کار می‌کند و هنگام اشتباه وزن‌ها را تغییر می‌دهد. آدالاین معیار درجه‌دوی خطا را کمینه می‌کند و تحلیل سطح خطا آسان‌تر می‌شود."
        ]
      ]
    },
    {
      "title": [
        "Derive the normal equations",
        "معادلات نرمال را به دست بیاور"
      ],
      "body": [
        [
          "Append 1 to p to get z and include b in w. Expand E[(t−wᵀz)²]. The constant term is E[t²], the linear term is −2wᵀh with h=E[zt], and the quadratic term is wᵀRw with R=E[zzᵀ]. R is the input correlation matrix. Set the derivative −2h+2Rw to zero. If R is invertible, solving Rw=h gives the minimum MSE solution. For finite data use averages or a least-squares solver. Redundant features can make R singular."
        ],
        [
          "برای ترکیب بایاس با وزن‌ها، ۱ را به p اضافه کن تا z ساخته شود. امید ریاضی مربع اختلاف هدف و wᵀz را باز کن. جملهٔ ثابت E[t²]، جملهٔ خطی منفی دو برابر wᵀh با h=E[zt] و جملهٔ درجه‌دو wᵀRw است که R=E[zzᵀ] ماتریس هم‌بستگی ورودی است. مشتق منفی ۲h به‌علاوه ۲Rw را صفر کن. اگر R وارون‌پذیر باشد، حل دستگاه Rw=h کمینهٔ MSE را می‌دهد. برای دادهٔ محدود از میانگین نمونه‌ای یا حل‌کنندهٔ کمترین مربعات استفاده کن. ویژگی تکراری می‌تواند ماتریس را تکین کند."
        ]
      ],
      "math": [
        "MSE = E[t²] − 2wᵀh + wᵀRw · Rw* = h"
      ]
    },
    {
      "title": [
        "Fit a simple calibration",
        "یک کالیبراسیون ساده برازش کن"
      ],
      "body": [
        [
          "For zero bias take measured pairs (1,2), (2,5). Then w*=(1×2+2×5)/(1²+2²)=2.4. The predicted values are 2.4 and 4.8, residuals −0.4 and +0.2, and MSE 0.10. Weighting residuals by the input gives 1×(−0.4)+2×0.2=0, which matches the stationary condition. A bias allows an offset in addition to slope, and two different input values then allow an exact line through these two pairs."
        ],
        [
          "با بایاس صفر دو جفت (۱، ۲) و (۲، ۵) را بگیر. صورت رابطهٔ وزن بهینه ۱۲ و مخرج ۵ است، پس وزن ۲٫۴ می‌شود. پیش‌بینی‌ها ۲٫۴ و ۴٫۸، باقیمانده‌ها منفی ۰٫۴ و مثبت ۰٫۲ و MSE برابر ۰٫۱۰ است. اگر باقیمانده‌ها را در ورودی خود ضرب و جمع کنی، منفی ۰٫۴ و مثبت ۰٫۴ همدیگر را خنثی می‌کنند؛ این همان شرط ایستایی است. با بایاس می‌توان عرض از مبدأ هم تنظیم کرد و یک خط دقیق از این دو نقطه گذراند."
        ]
      ],
      "q": [
        "If every input is zero and there is no bias, can training identify a unique weight?",
        "اگر همهٔ ورودی‌ها صفر و مدل بدون بایاس باشد، آموزش وزن یکتا می‌دهد؟"
      ],
      "a": [
        "No. Every weight predicts zero, so the loss is the same for all weights.",
        "خیر. هر وزن خروجی صفر می‌دهد و زیان در همهٔ وزن‌ها یکسان است."
      ]
    }
  ],
  [
    {
      "title": [
        "Estimate the gradient from one sample",
        "گرادیان را با یک نمونه تخمین بزن"
      ],
      "body": [
        [
          "The expected gradient uses the entire data distribution. Widrow–Hoff learning, or LMS, uses the current sample to estimate it. For half squared error the gradient is −ez. Update w by adding ηez. If the objective is the full squared error, its derivative includes another factor of two, normally absorbed into the learning rate. The expected one-sample gradient equals the population gradient under representative sampling; individual steps can still fluctuate. A small step adapts slowly and usually leaves less steady-state fluctuation."
        ],
        [
          "گرادیانِ امیدریاضی کل توزیع داده را دربر می‌گیرد. یادگیری ویدرو–هاف یا LMS با نمونهٔ جاری آن را تخمین می‌زند. برای نصف مربع خطا، گرادیان منفی ez است و ηez به وزن اضافه می‌شود. در قرارداد مربع کامل، مشتق ضریب دو دارد که معمولاً در نرخ یادگیری جذب می‌شود. با نمونه‌گیری نماینده، امید گرادیان تک‌نمونه با گرادیان جمعیت برابر است ولی هر گام می‌تواند نوسان کند. گام کوچک کندتر سازگار می‌شود و معمولاً نوسان ماندگار را کم می‌کند."
        ]
      ],
      "math": [
        "y[k] = w[k]ᵀz[k] · e[k] = t[k] − y[k] · w[k+1] = w[k] + ηe[k]z[k]"
      ]
    },
    {
      "title": [
        "Understand a tapped-delay filter",
        "فیلتر خط تأخیر را بفهم"
      ],
      "body": [
        [
          "A tapped delay line builds a vector from the current input and earlier samples. For current reference 2 and past reference −1, with weights (0.5,0.25), the predicted disturbance is 0.75. If the measured signal is 1.75, the residual is 1. With η=0.1, add (0.2,−0.1) to the weights, giving (0.7,0.15). Repeating this process lets the filter track changed noise paths."
        ],
        [
          "خط تأخیر از ورودی جاری و نمونه‌های قبلی بردار می‌سازد. اگر مرجع جاری ۲ و مرجع قبلی منفی ۱ و وزن‌ها (۰٫۵، ۰٫۲۵) باشند، اغتشاش پیش‌بینی‌شده ۰٫۷۵ است. با اندازه‌گیری ۱٫۷۵، باقیمانده ۱ می‌شود. با گام ۰٫۱ تغییر وزن‌ها (۰٫۲، منفی ۰٫۱) و وزن تازه (۰٫۷، ۰٫۱۵) است. با تکرار این مسیر، فیلتر تغییر رابطۀ اغتشاش و مرجع را دنبال می‌کند."
        ]
      ]
    },
    {
      "title": [
        "Separate the reference from the useful signal",
        "مرجع اغتشاش را از سیگنال مفید جدا کن"
      ],
      "body": [
        [
          "In the lecture's noise-cancellation example a primary channel measures useful signal plus disturbance, while the reference is correlated with the disturbance. A linear adaptive filter predicts the correlated part and subtracts it from the primary channel. If t=s+0.8v, reference x=v, and s is zero-mean and uncorrelated with v, then the best coefficient is about 0.8. The optimum residual is s, so zero error is neither expected nor the goal. Echo cancellation similarly uses the far-end signal to predict its echo in a local microphone. In both applications choose a reference that is informative about the disturbance and as independent of the desired signal as possible."
        ],
        [
          "در مثال حذف نویز، کانال اصلی سیگنال مفید به‌علاوه اغتشاش را می‌سنجد و کانال مرجع با اغتشاش هم‌بسته است. فیلتر خطی تطبیقی بخش قابل پیش‌بینی را از کانال اصلی کم می‌کند. اگر t=s+0.8v و مرجع x=v و سیگنال s با v ناهم‌بسته و با میانگین صفر باشد، ضریب بهینه حدود ۰٫۸ است. باقی‌ماندهٔ مطلوب s است، پس هدف صفر کردن باقیمانده نیست. در حذف پژواک هم سیگنال سمت دور برای حدس پژواک آن در میکروفون محلی استفاده می‌شود. مرجعی انتخاب کن که دربارهٔ اغتشاش اطلاعات بدهد و تا حد امکان از سیگنال مطلوب مستقل باشد."
        ]
      ],
      "q": [
        "What can happen if the reference contains the desired signal itself?",
        "اگر خود سیگنال مطلوب در مرجع وجود داشته باشد چه اتفاقی می‌افتد؟"
      ],
      "a": [
        "The filter can remove some desired signal along with the noise.",
        "فیلتر ممکن است بخشی از سیگنال مطلوب را هم با نویز حذف کند."
      ]
    }
  ]
]);

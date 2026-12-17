'use strict';
// One entry per lesson, matching the IDs in lessons.js. Language order: English, Persian.
teaching.push(...[
  [
    {
      "title": [
        "Give each axis a meaning",
        "برای هر محور معنی تعیین کن"
      ],
      "body": [
        [
          "A scalar has shape (), a vector of five readings has shape (5,), and a table of 12 rows and 3 sensors has shape (12,3). Higher ranks add more axes. PyTorch commonly stores a batch of images as B,C,H,W: batch size, channels, height and width. A batch of 8 grayscale 4×6 images has shape (8,1,4,6), hence 192 numbers. RGB would have 3 channels and triple that count. These meanings depend on the format; many image libraries use H,W,C."
        ],
        [
          "اسکالر شکل خالی دارد، بردار پنج اندازه‌گیری شکل (۵،) و جدول ۱۲ ردیف و ۳ حسگر شکل (۱۲، ۳) دارد. رتبه‌های بالاتر محورهای بیشتری دارند. در PyTorch دستهٔ تصویر معمولاً به ترتیب محورهای تعداد تصویر، کانال، ارتفاع و عرض است. دستهٔ ۸ تصویر خاکستری ۴ در ۶ شکل (۸، ۱، ۴، ۶) و ۱۹۲ عدد دارد. RGB سه کانال دارد و تعداد عددها سه برابر می‌شود. در ابزارهای تصویری دیگر ممکن است ترتیب ارتفاع، عرض، کانال باشد."
        ]
      ]
    },
    {
      "title": [
        "Inspect indexing and reductions",
        "اندیس‌گذاری و کاهش محور را بررسی کن"
      ],
      "body": [
        [
          "The tensor notebook uses rows (1,4,7) and (2,3,6). Indexing X[0,1] returns 4. X[:,1] returns the vector (4,3). Taking X.max(dim=0).values compares rows within each column and produces (2,4,7); taking dim=1 produces (7,6). A reduction can keep its axis with size one by using keepdim=True, which helps broadcasting later."
        ],
        [
          "نوت‌بوک تنسور سطرهای (۱، ۴، ۷) و (۲، ۳، ۶) را دارد. اندیس X[0,1] عدد ۴ و X[:,1] ستون (۴، ۳) را می‌دهد. X.max(dim=0).values روی محور سطر بیشینه می‌گیرد و (۲، ۴، ۷) می‌دهد. در dim=1 خروجی (۷، ۶) است. با keepdim=True می‌توان محور کاهش‌یافته را با اندازهٔ یک حفظ کرد تا پخش ابعاد در گام بعد روشن‌تر باشد."
        ]
      ]
    },
    {
      "title": [
        "Reshape without mixing examples",
        "شکل را بدون مخلوط کردن نمونه‌ها عوض کن"
      ],
      "body": [
        [
          "A reshape preserves the total number of entries. Flattening to (B,C×H×W) retains one row per image. Flattening to a single vector merges examples. A permutation changes axis order rather than just reshaping. To convert a batch from B,H,W,C to B,C,H,W, use permute(0,3,1,2). Reshape can require a copy when the tensor layout is no longer contiguous. Axis meaning matters more than simply getting a matching element count."
        ],
        [
          "تغییر شکل تعداد کل درایه‌ها را حفظ می‌کند. تخت کردن به شکل (B,C×H×W) یک سطر برای هر تصویر نگه می‌دارد. تخت کردن به یک بردار، نمونه‌ها را ادغام می‌کند. جایگشت ترتیب محورها را عوض می‌کند و با تغییر شکل ساده فرق دارد. برای تبدیل دسته از B,H,W,C به B,C,H,W از permute(0,3,1,2) استفاده کن. پس از تغییر چینش حافظه، reshape ممکن است به کپی نیاز داشته باشد. معنی محورها از تنها برابری تعداد درایه‌ها مهم‌تر است."
        ]
      ],
      "q": [
        "How would you flatten a (16,3,20,10) batch without merging examples?",
        "دسته با شکل (۱۶، ۳، ۲۰، ۱۰) را چطور تخت می‌کنی که نمونه‌ها ادغام نشوند؟"
      ],
      "a": [
        "Use shape (16,600). Each image has 3×20×10 features.",
        "شکل (۱۶، ۶۰۰)؛ هر تصویر ۶۰۰ ویژگی دارد."
      ]
    }
  ],
  [
    {
      "title": [
        "Run all examples through the same layer",
        "همهٔ نمونه‌ها را از یک لایه عبور بده"
      ],
      "body": [
        [
          "Store inputs in rows of X with shape (B,F). The weight matrix W has K rows, one per output unit, each of length F. Multiplying X by Wᵀ produces (B,K). A bias with shape (K,) adds to each row. For two inputs (1,2) and (3,4), weights (2,−1) and (1,1) and biases (1,−2), the output rows are (1,1) and (3,5). A vectorized expression performs the same per-sample operations in one matrix calculation."
        ],
        [
          "ورودی‌ها را در سطرهای X با شکل (B,F) قرار بده. W دارای K سطر به تعداد نورون‌های خروجی است و هر سطر F وزن دارد. ضرب X در ترانهادهٔ W شکل (B,K) می‌دهد. بایاس با شکل (K,) به هر سطر اضافه می‌شود. برای ورودی‌های (۱، ۲) و (۳، ۴)، وزن‌های (۲، منفی ۱) و (۱، ۱)، و بایاس (۱، منفی ۲)، سطرهای خروجی (۱، ۱) و (۳، ۵) هستند. عبارت بردارسازی‌شده همان محاسبهٔ نمونه‌به‌نمونه را با یک ضرب ماتریسی انجام می‌دهد."
        ]
      ],
      "math": [
        "Y = XWᵀ + b · (B,F) @ (F,K) = (B,K)"
      ]
    },
    {
      "title": [
        "Learn how broadcasting aligns axes",
        "سازوکار پخش ابعاد را یاد بگیر"
      ],
      "body": [
        [
          "Broadcasting compares dimensions from the right. Sizes must match or one of them must be 1; absent leading dimensions behave like 1. Adding (K,) to (B,K) works because the rightmost axes agree. To add a different scalar per row, use (B,1). A rank-one (B,) array lines up with columns, which can produce a silent bug when B happens to equal K. Compare predicted and actual shapes on a deliberately nonsquare batch."
        ],
        [
          "پخش ابعاد اندازه‌ها را از سمت راست مقایسه می‌کند. اندازه‌ها باید برابر باشند یا یکی ۱ باشد؛ محورهای غایب سمت چپ هم مثل ۱ رفتار می‌کنند. جمع (K,) با (B,K) به‌دلیل یکسان بودن آخرین محور ممکن است. برای اضافه کردن یک مقدار متفاوت به هر سطر از شکل (B,1) استفاده کن. آرایهٔ (B,) با ستون‌ها هم‌راستا می‌شود و اگر تصادفاً B و K برابر باشند ممکن است خطا بی‌صدا بماند. روی دستهٔ غیرمربعی، شکل مورد انتظار و واقعی را مقایسه کن."
        ]
      ]
    },
    {
      "title": [
        "Inspect a NumPy to PyTorch round trip",
        "تبدیل رفت و برگشت NumPy و PyTorch را بررسی کن"
      ],
      "body": [
        [
          "Elementwise operations such as X*X multiply entries independently, whereas X@X.T forms pairwise dot products. In PyTorch, tensor.numpy() can share CPU memory for a suitable tensor without gradient tracking. detach().cpu().numpy() is useful for analysis, and copy() gives an independent array if you plan to modify it. A named in-place operation like relu_() modifies values in the existing tensor and can surprise code sharing the same storage."
        ],
        [
          "عمل مؤلفه‌ای مثل X*X درایه‌ها را جدا ضرب می‌کند، ولی X@X.T ضرب داخلی جفت سطرها را می‌دهد. در PyTorch، فراخوانی numpy() برای تنسور CPU مناسب و بدون ردیابی گرادیان می‌تواند از همان حافظه استفاده کند. برای تحلیل می‌توان detach().cpu().numpy() زد و اگر قصد تغییر داری، copy() آرایهٔ مستقل می‌دهد. عمل درجای relu_() خود تنسور را تغییر می‌دهد و اگر بخش دیگری از کد همان حافظه را داشته باشد، دادهٔ آن هم عوض می‌شود."
        ]
      ],
      "code": [
        "import torch",
        "X = torch.tensor([[1., 2.], [3., 4.]])",
        "W = torch.tensor([[2., -1.], [1., 1.]])",
        "b = torch.tensor([1., -2.])",
        "print(X @ W.T + b)"
      ],
      "q": [
        "With 7 rows, 3 features and 5 outputs, what shape and parameter count do you expect?",
        "با ۷ سطر، ۳ ویژگی و ۵ خروجی، شکل خروجی و تعداد پارامتر چقدر است؟"
      ],
      "a": [
        "Output shape (7,5). There are 5×3 weights and 5 biases, for 20 parameters.",
        "شکل (۷، ۵) و ۱۵ وزن و ۵ بایاس، یعنی ۲۰ پارامتر."
      ]
    }
  ],
  [
    {
      "title": [
        "Scan a local pattern",
        "الگوی محلی را اسکن کن"
      ],
      "body": [
        [
          "A dense layer connects every input pixel to each output. A convolutional layer applies a small filter to a local patch and reuses the same weights across the image. Visual cortex experiments inspired hierarchies of local feature detectors. Think of one layer finding contrast edges and later layers combining them into corners or textures. In a one-dimensional scan, kernel [1,0,−1] on [5,2,1,4,6] produces 4, −2 and −5. The first result is 5−1 and the second is 2−4. Standard deep-learning layers actually use cross-correlation, meaning the kernel is kept in its given order."
        ],
        [
          "لایهٔ تمام‌متصل هر پیکسل ورودی را به هر خروجی وصل می‌کند. کانولوشن فیلتر کوچکی را روی یک وصلهٔ محلی می‌گذارد و همان وزن‌ها را در سراسر تصویر استفاده می‌کند. آزمایش‌های قشر بینایی الهام‌بخش سلسله‌مراتب آشکارسازهای محلی شد. تصور کن یک لایه لبه‌ها را پیدا کند و لایه‌های بعد گوشه و بافت بسازند. در اسکن یک‌بعدی، هستهٔ [۱، صفر، منفی ۱] روی [۵، ۲، ۱، ۴، ۶] خروجی ۴، منفی ۲ و منفی ۵ می‌دهد. اولی ۵ منهای ۱ و دومی ۲ منهای ۴ است. لایه‌های رایج یادگیری عمیق از هم‌بستگی متقابل استفاده می‌کنند و ترتیب هسته را برعکس نمی‌کنند."
        ]
      ]
    },
    {
      "title": [
        "Predict spatial dimensions",
        "اندازهٔ مکانی خروجی را حساب کن"
      ],
      "body": [
        [
          "Stride S sets the move size and padding P adds a border on both sides. For input width 7, kernel width 3, padding 1 and stride 2, the effective width is 9. Valid starting positions are 0, 2, 4 and 6, giving four outputs. The height is computed independently. With dilation D the kernel's effective width is D(K−1)+1. Stacking stride-one 3×3 filters makes the second layer see a 5×5 receptive field in the input."
        ],
        [
          "گام S اندازهٔ جابه‌جایی فیلتر و حاشیه‌گذاری P تعداد خانه‌های اضافه در هر طرف است. برای عرض ۷، هسته ۳، حاشیه ۱ و گام ۲، عرض مؤثر ۹ است. مکان‌های شروع مجاز صفر، ۲، ۴ و ۶ و تعداد خروجی چهار است. ارتفاع مستقل محاسبه می‌شود. با فاصله‌گذاری D، عرض مؤثر هسته D(K−1)+1 است. روی‌هم گذاشتن دو فیلتر ۳ در ۳ با گام ۱ باعث می‌شود نورون لایهٔ دوم میدان پذیرشی ۵ در ۵ از ورودی داشته باشد."
        ]
      ],
      "math": [
        "W_out = ⌊(W + 2P − D(K−1) − 1)/S⌋ + 1"
      ]
    },
    {
      "title": [
        "Handle channels and feature maps",
        "کانال و نقشهٔ ویژگی را مدیریت کن"
      ],
      "body": [
        [
          "The lecturer's Conv_Layer notebook takes sample pictures in H,W,C layout, moves the channel axis before height and width, crops and applies Conv2d. Every output filter has a slice for each input channel, summed at each location plus a bias. For RGB with 16 filters of 3×3, weight shape is (16,3,3,3), and there are 16×(27+1)=448 parameters. Filtering a larger image changes the feature-map dimensions and cost, while the parameter count is fixed."
        ],
        [
          "نوت‌بوک Conv_Layer تصاویر نمونه را با چینش H,W,C می‌گیرد، محور کانال را پیش از ارتفاع و عرض می‌گذارد، برش می‌زند و Conv2d اعمال می‌کند. هر فیلتر خروجی برای هر کانال ورودی یک برش وزن دارد که حاصلشان در هر مکان با هم جمع و بایاس اضافه می‌شود. برای RGB و ۱۶ فیلتر ۳ در ۳، شکل وزن (۱۶، ۳، ۳، ۳) و شمار پارامترها ۴۴۸ است. تصویر بزرگ‌تر اندازه و هزینهٔ نقشهٔ ویژگی را عوض می‌کند و تعداد وزن‌ها ثابت است."
        ]
      ],
      "q": [
        "How wide is the output for input width 8, kernel width 3, stride 2 and zero padding, with dilation 1?",
        "عرض خروجی برای عرض ورودی ۸، هسته ۳، گام ۲، حاشیه صفر و فاصله‌گذاری ۱ چند است؟"
      ],
      "a": [
        "Three, with starting positions 0, 2 and 4.",
        "سه، با مکان‌های شروع صفر، ۲ و ۴."
      ]
    }
  ],
  [
    {
      "title": [
        "Build a classifier in stages",
        "طبقه‌بند تصویر را مرحله‌به‌مرحله بساز"
      ],
      "body": [
        [
          "Convolution extracts local features, activation adds nonlinearity and pooling reduces spatial resolution. For the patch with rows (1,5) and (2,4), 2×2 max pooling gives 5 and average pooling gives 3. Pooling introduces some tolerance to small shifts and loses location detail. Global average pooling leaves one number per feature map. For a grayscale batch of 8 images of size 28×28, a padded 3×3 layer with 16 filters gives (8,16,28,28); pooling by two gives (8,16,14,14); global average pooling gives (8,16); the last linear layer makes (8,10) class scores."
        ],
        [
          "کانولوشن ویژگی محلی را استخراج می‌کند، فعال‌سازی غیرخطی‌بودن می‌دهد و تجمیع اندازهٔ مکانی را کم می‌کند. برای وصله با سطرهای (۱، ۵) و (۲، ۴)، بیشینه‌گیری ۲ در ۲ عدد ۵ و میانگین‌گیری عدد ۳ می‌دهد. تجمیع نسبت به جابه‌جایی‌های کوچک تحمل ایجاد می‌کند و جزئیات مکان را کم می‌کند. میانگین‌گیری سراسری یک عدد به ازای هر نقشهٔ ویژگی می‌دهد. برای دستهٔ ۸ تصویر خاکستری ۲۸ در ۲۸، کانولوشن ۱۶ فیلتر ۳ در ۳ با حاشیه، شکل (۸، ۱۶، ۲۸، ۲۸) می‌دهد؛ تجمیع دوتایی شکل (۸، ۱۶، ۱۴، ۱۴)، میانگین سراسری (۸، ۱۶) و لایهٔ خطی آخر (۸، ۱۰) امتیاز کلاس می‌دهد."
        ]
      ]
    },
    {
      "title": [
        "Train and evaluate like the CNN notebook",
        "مثل نوت‌بوک CNN آموزش و ارزیابی کن"
      ],
      "body": [
        [
          "Convert images to floating-point tensors with channel first and apply the same evaluation normalization. Random training augmentation can improve coverage; leave the validation and test images deterministic. For CrossEntropyLoss give raw logits and integer class indices. The loss handles log-softmax internally. For class prediction take argmax on the class dimension. Batch accuracy is the number of matches divided by the number seen. For a whole epoch accumulate counts and divide by the total, so a small final batch is weighted correctly."
        ],
        [
          "تصویرها را به تنسور اعشاری با محور کانال اول تبدیل کن و نرمال‌سازی ارزیابی را هماهنگ نگه دار. افزایش دادهٔ تصادفی روی آموزش می‌تواند پوشش را بهتر کند؛ دادهٔ اعتبارسنجی و آزمون را قطعی ارزیابی کن. به CrossEntropyLoss امتیاز خام و اندیس عدد صحیح کلاس بده. زیان خودش log-softmax را حساب می‌کند. برای پیش‌بینی کلاس، argmax روی محور کلاس بگیر. دقت یک دسته تعداد پاسخ‌های برابر هدف تقسیم بر اندازهٔ دسته است. برای کل دور، شمار پاسخ‌های درست را جمع و بر کل نمونه‌ها تقسیم کن تا دستهٔ پایانی کوچک وزن درست بگیرد."
        ]
      ],
      "code": [
        "import torch",
        "from torch import nn",
        "model = nn.Sequential(",
        "    nn.Conv2d(1, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),",
        "    nn.AdaptiveAvgPool2d(1), nn.Flatten(), nn.Linear(16, 10))",
        "images = torch.randn(8, 1, 28, 28)",
        "target = torch.tensor([0, 1, 2, 3, 4, 5, 6, 7])",
        "logits = model(images)",
        "print(logits.shape)",
        "nn.functional.cross_entropy(logits, target).backward()"
      ]
    },
    {
      "title": [
        "Trace the lecturer’s MNIST model",
        "شکل لایه‌های مدل MNIST استاد را دنبال کن"
      ],
      "body": [
        [
          "The CNN_1 notebook uses grayscale MNIST digits and batches of up to 64. Same-padding convolutions keep the spatial sizes. The first 7×7 block outputs 64 maps; successive convolutional blocks use 128 then 256 maps. Three 2×2 pooling layers shrink each spatial dimension from 28 to 14 to 7 to 3. Flattening therefore gives 256×3×3=2304 features. The dense head maps 2304→128→64→10, with ReLU and Dropout on the hidden layers. During evaluation, call eval() so Dropout is disabled. Compare this layout to the smaller model in the previous example and explain why its parameter count is higher."
        ],
        [
          "نوت‌بوک CNN_1 رقم‌های خاکستری MNIST و دسته‌های حداکثر ۶۴تایی را به کار می‌گیرد. کانولوشن با حاشیهٔ same اندازهٔ مکانی را ثابت می‌گذارد. بلوک اول با هستهٔ ۷ در ۷ دارای ۶۴ نقشه و بلوک‌های بعد ۱۲۸ و سپس ۲۵۶ نقشه دارند. سه تجمیع ۲ در ۲ هر بُعد مکانی را از ۲۸ به ۱۴، ۷ و سپس ۳ می‌رسانند. پس تخت‌سازی ۲۵۶ ضربدر ۳ ضربدر ۳ یعنی ۲۳۰۴ ویژگی می‌دهد. سر تمام‌متصل به‌ترتیب عرض ۲۳۰۴، ۱۲۸، ۶۴ و ۱۰ دارد و در لایه‌های پنهان از ReLU و Dropout استفاده می‌کند. برای ارزیابی، eval() را فراخوانی کن تا Dropout غیرفعال شود. مدل را با مدل کوچک‌تر مثال قبل مقایسه کن و دلیل تعداد پارامتر بیشتر را توضیح بده."
        ]
      ],
      "math": [
        "(B,1,28,28) → (B,64,14,14) → (B,128,7,7) → (B,256,3,3) → (B,2304) → (B,10)"
      ],
      "q": [
        "Why does a 2×2 pool with stride 2 reduce 7 to 3?",
        "چرا تجمیع ۲ در ۲ با گام دو، عدد ۷ را به ۳ می‌رساند؟"
      ],
      "a": [
        "The three full windows start at 0, 2 and 4. The last row or column has no full window.",
        "سه پنجرهٔ کامل در صفر، ۲ و ۴ شروع می‌شوند؛ در آخرین سطر یا ستون جا برای پنجرهٔ کامل نیست."
      ]
    },
    {
      "title": [
        "Compare architecture choices",
        "انتخاب معماری‌ها را مقایسه کن"
      ],
      "body": [
        [
          "LeNet-5 illustrates convolution and subsampling for digit recognition. AlexNet scales up depth, model size and training on images. VGG shows the effect of stacking many small filters. GoogLeNet's Inception modules apply different receptive-field sizes in parallel, often with 1×1 projections to limit cost. A ResNet block computes x+F(x), giving gradients a shortcut path; when shapes differ it can project the skip path. Xception replaces many standard convolutions with depthwise spatial filters and pointwise channel mixing. EfficientNet studies coordinated scaling of depth, width and resolution. Compare accuracy with parameter count, operations, memory and measured latency on your actual device."
        ],
        [
          "LeNet-5 کانولوشن و زیربرداری را برای تشخیص رقم نشان می‌دهد. AlexNet عمق، اندازهٔ مدل و مقیاس آموزش روی تصویر را بالاتر می‌برد. VGG از انباشتن فیلترهای کوچک استفاده می‌کند. ماژول Inception در GoogLeNet میدان‌های پذیرش مختلف را موازی به کار می‌گیرد و اغلب برای کاهش هزینه از تصویر ۱ در ۱ بهره می‌برد. بلوک ResNet مقدار x+F(x) را حساب می‌کند تا گرادیان مسیر میان‌بر داشته باشد؛ با شکل متفاوت، می‌توان مسیر میان‌بر را تصویر کرد. Xception بسیاری کانولوشن‌ها را با فیلتر مکانی جداگانه برای هر کانال و ترکیب نقطه‌ای کانال‌ها جایگزین می‌کند. EfficientNet مقیاس‌دهی هماهنگ عمق، عرض و تفکیک تصویر را بررسی می‌کند. دقت، تعداد پارامتر، عملیات، حافظه و تأخیر اندازه‌گیری‌شده روی دستگاه واقعی را با هم بسنج."
        ]
      ]
    },
    {
      "title": [
        "Reuse a model and locate objects",
        "مدل را دوباره به کار ببر و مکان شیء را پیدا کن"
      ],
      "body": [
        [
          "For transfer learning, start with a pretrained backbone, use its input preprocessing and replace the classifier head. Train the new head, then consider unfreezing later stages with a smaller rate. Compare with a baseline if the images are far from the original domain. Classification returns class scores. Localization additionally predicts bounding-box coordinates such as centre x, centre y, width and height. Detection predicts multiple class-and-box pairs and can include objectness. Overlapping duplicate detections can be filtered with non-maximum suppression using intersection over union: keep the strongest box and suppress same-class boxes whose overlap is too high."
        ],
        [
          "برای یادگیری انتقالی از بدنهٔ ازپیش‌آموزش‌دیده و آماده‌سازی ورودی آن شروع کن و سر طبقه‌بندی را عوض کن. سر جدید را آموزش بده و سپس می‌توانی لایه‌های آخر بدنه را با نرخ کوچک‌تر باز کنی. اگر تصویرها با دامنهٔ اولیه فرق زیادی دارند با یک مدل پایه مقایسه کن. دسته‌بندی امتیاز کلاس می‌دهد. مکان‌یابی چهار عدد جعبهٔ پیرامونی، مثلاً مختصات مرکز، عرض و ارتفاع، هم پیش‌بینی می‌کند. آشکارسازی می‌تواند چند جفت کلاس و جعبه و امتیاز وجود شیء بدهد. برای حذف جعبه‌های تکراری، در سرکوب ناماکسیمم ابتدا جعبه با امتیاز بیشتر را نگه دار و جعبه‌های هم‌کلاس با نسبت اشتراک به اجتماع بالا را حذف کن."
        ]
      ],
      "q": [
        "Why would global average pooling make it harder to predict the exact location of a tiny object?",
        "چرا میانگین‌گیری سراسری مکان‌یابی دقیق یک شیء ریز را سخت‌تر می‌کند؟"
      ],
      "a": [
        "It collapses the spatial axes, so a strong response in different positions can produce the same average.",
        "محورهای مکانی را حذف می‌کند و پاسخ یکسان در جایگاه‌های متفاوت ممکن است میانگین یکسان بدهد."
      ]
    }
  ]
]);

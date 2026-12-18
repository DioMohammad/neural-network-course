'use strict';

const photo = (file,en,fa) => ({file, caption:[en,fa]});
const diagram = (en,fa,nodes) => ({nodes,caption:[en,fa]});
const chart = (en,fa,x,y,series) => ({series,axes:[x,y],caption:[en,fa]});
const palette = ['#5944c6','#c6552c','#008a81'];
const curve = (start,end,f,n=60) => Array.from({length:n+1},(_,i)=>{
 const x=start+(end-start)*i/n;
 return [x,f(x)];
});
const sessionVisuals = {
 0:chart('The line predicts 11 minutes at 4 km. The actual trip takes 17 minutes, leaving a gap of 6.',
   'خط در مسافت ۴ کیلومتر زمان ۱۱ دقیقه را پیش‌بینی می‌کند. سفر واقعی ۱۷ دقیقه است. فاصلهٔ ۶ دقیقه را روی محور عمودی ببین.',
   ['Distance (km)','مسافت (km)'],['Time (min)','زمان (min)'],[
   [['Prediction','پیش‌بینی'],[[0,3],[6,15]]],
   [['Actual ride','سفر واقعی'],[[4,17]]],
   [['Residual','باقیمانده'],[[4,11],[4,17]],'dashed']
 ]),
 1:diagram('Split by what will be new at deployment, then keep the test set for the final estimate.',
   'تقسیم را بر اساس شرایط کاربرد انجام بده و آزمون را برای سنجش نهایی نگه دار.',
   [['Train · 70%','آموزش · ۷۰٪','Fit weights','تنظیم وزن'],
    ['Validate · 15%','اعتبارسنجی · ۱۵٪','Choose settings','انتخاب تنظیمات'],
    ['Test · 15%','آزمون · ۱۵٪','Estimate performance','سنجش عملکرد']]),
 28:diagram('A neural network is a model family inside machine learning. AI also includes explicit rules.',
   'شبکهٔ عصبی یک خانواده در یادگیری ماشین است. هوش مصنوعی روش‌های قاعده‌محور را هم دربر می‌گیرد.',
   [['AI','هوش مصنوعی','Intelligent decisions','تصمیم‌گیری هوشمند'],
    ['Machine learning','یادگیری ماشین','Fit a rule from data','برازش قاعده با داده'],
    ['Neural networks','شبکهٔ عصبی','Weighted units','واحدهای وزن‌دار']]),
 2:diagram('Read the feedback before naming the learning paradigm.',
   'برای تشخیص نوع یادگیری، ببین چه بازخوردی در اختیار مدل است.',
   [['Supervised','نظارت‌شده','Target with each example','هدف همراه هر نمونه'],
    ['Unsupervised','بدون نظارت','No target labels','بدون برچسب هدف'],
    ['Reinforcement','تقویتی','Reward after actions','پاداش پس از عمل']]),
 3:{matrix:[['','Fault','Healthy'],['Alarm','8','4'],['Silent','2','86']],
    matrixFa:[['','خراب','سالم'],['هشدار','۸','۴'],['بدون هشدار','۲','۸۶']],
    caption:['Precision reads across the alarm row; recall reads down the fault column.','برای Precision سطر هشدار و برای Recall ستون خرابی را بخوان.']},
 29:diagram('Follow the measurement from the sensor to the weighted sum and then to the activation.',
   'اندازه‌گیری را از حسگر تا مجموع وزن‌دار و بعد تا فعال‌سازی دنبال کن.',
   [['Input p','ورودی p','3','۳'],['Net input n','ورودی خالص n','(−2) × 3 + 4 = −2','ضرب و جمع: منفی ۲'],['ReLU a','خروجی ReLU','max(0, −2) = 0','بیشینه با صفر: صفر']]),
 4:photo('activations.png','Activation families. Pick the same horizontal input and compare the vertical values.','خانواده‌های فعال‌سازی. یک ورودی افقی مشترک بگیر و مقدار عمودی منحنی‌ها را مقایسه کن.'),
 5:photo('network.png','Follow one connection at a time. Every destination neuron has a row of weights.','اتصال‌ها را یکی‌یکی دنبال کن. هر نورون مقصد در ماتریس وزن یک سطر دارد.'),
 30:chart('The state approaches 0.8. Each step halves its distance to the fixed point.',
   'وضعیت به ۰٫۸ نزدیک می‌شود و فاصله تا نقطهٔ ثابت در هر گام نصف می‌شود.',
   ['Step k','گام k'],['State','وضعیت'],[[['State a','وضعیت a'],[[0,1],[1,.9],[2,.85],[3,.825],[4,.8125],[5,.80625]]],
   [['Fixed point','نقطهٔ ثابت'],[[0,.8],[5,.8]],'dashed']]),
 31:photo('fruit-inspection.webp','Compare the elongated, rough orange with the round, smooth apple. In the lecture example texture alone gives the separating score.',
   'پرتقال کشیده و زبر را با سیب گرد و صاف مقایسه کن. در مثال جزوه، بافت به‌تنهایی امتیاز جداسازی را می‌سازد.'),
 6:chart('The lecturer’s competition uses inhibition 0.5. Orange remains active at 3 and apple reaches 0.',
   'در رقابت اسلاید استاد با ضریب مهار ۰٫۵، فعالیت پرتقال روی ۳ می‌ماند و سیب به صفر می‌رسد.',
   ['Iteration','گام رقابت'],['Activity','فعالیت'],[[['Orange','پرتقال'],[[0,4],[1,3],[2,3]]],[['Apple','سیب'],[[0,2],[1,0],[2,0]]]]),
 7:chart('The three features step toward the stored orange vector. Shape flips; texture and weight are already at −1.',
   'ویژگی‌ها به الگوی پرتقال می‌رسند. شکل تغییر می‌کند و بافت و وزن از ابتدا روی منفی ۱ هستند.',
   ['Iteration','گام بازیابی'],['Feature value','مقدار ویژگی'],[[['Shape','شکل'],[[0,-1],[1,.7],[2,1],[3,1]]],
   [['Texture and weight','بافت و وزن'],[[0,-1],[3,-1]],'dashed']]),
 8:diagram('A false positive gives a negative error. The correction moves this example below the threshold.',
   'مثبت کاذب خطای منفی می‌دهد و گام اصلاح نمونه را زیر آستانه می‌برد.',
   [['Before','پیش از اصلاح','n = 1','امتیاز ۱'],
    ['Error','خطا','t − a = −1','هدف منهای خروجی: منفی ۱'],
    ['After','پس از اصلاح','n′ = −2','امتیاز منفی ۲']]),
 32:{matrix:[['Row','Error','Δw₁','Δw₂','Δb'],['1','−1','2','−3','−1'],['2','0','0','0','0']],
    matrixFa:[['سطر','خطا','Δw₁','Δw₂','Δb'],['۱','−۱','۲','−۳','−۱'],['۲','۰','۰','۰','۰']],
    caption:['Read each row independently. The second neuron does not change on this sample.','هر سطر را مستقل بخوان. نورون دوم روی این ورودی تغییری ندارد.']},
 9:photo('boundary.png','Compare a separating line with XOR, where the diagonals intersect at the shared midpoint.','مرز خطی را با XOR مقایسه کن. در XOR قطرهای دو کلاس از یک نقطهٔ میانی مشترک عبور می‌کنند.'),
 33:chart('The bound drops with the square of the margin. Doubling a 0.5 margin to 1 divides the bound by four.',
   'کران با مربع حاشیه نسبت معکوس دارد. دو برابر شدن حاشیه از ۰٫۵ به ۱ کران را به یک‌چهارم می‌رساند.',
   ['Margin γ','حاشیه γ'],['Mistake bound','کران تعداد اشتباه'],[[['(5/γ)²','مربع نسبت ۵ به γ'],curve(.5,2,g=>25/g**2)]]),
 34:chart('The blue line contains the origin and is a subspace. The shifted line fails closure under scaling by zero.',
   'خط آبی مبدأ را دارد و زیرفضاست. خط جابه‌جاشده با ضرب در صفر بسته نمی‌ماند.',
   ['x','x'],['y','y'],[[['y = 2x','y = 2x'],[[-1,-2],[1,2]]],[['y = 2x + 1','y = 2x + 1'],[[-1,-1],[1,3]],'dashed']]),
 10:photo('projection.png','The projection lies on the target direction. The residual is perpendicular to it.','تصویر بردار روی راستای هدف می‌افتد. باقیمانده بر آن عمود است.'),
 35:diagram('Read right to left algebraically: change the input coordinates, apply the map, then express its output in the new basis.',
   'رابطهٔ جبری را از راست به چپ بخوان: مختصات ورودی را عوض کن، تبدیل را اعمال کن و خروجی را در پایهٔ جدید بنویس.',
   [['Input basis S','پایهٔ ورودی S','New → standard','جدید به استاندارد'],
    ['Linear map A','تبدیل A','Apply to the actual vector','اعمال به بردار'],
    ['Inverse output basis','وارون پایهٔ خروجی','Standard → new','استاندارد به جدید']]),
 11:chart('After repeated applications, the component for λ=3 grows faster than that for λ=2.',
   'با تکرار تبدیل، مؤلفهٔ مقدار ویژهٔ ۳ سریع‌تر از مؤلفهٔ مقدار ویژهٔ ۲ رشد می‌کند.',
   ['Repeated applications','تعداد اعمال تبدیل'],['Component scale','مقیاس مؤلفه'],[[['λ = 3','λ = 3'],[[0,1],[1,3],[2,9],[3,27]]],[['λ = 2','λ = 2'],[[0,1],[1,2],[2,4],[3,8]]]]),
 12:photo('hebb.png','A cue overlaps with stored keys. The dot products tell you how much each target contributes to recall.','نشانه با کلیدهای ذخیره‌شده هم‌پوشانی دارد. ضرب داخلی سهم هر هدف در بازیابی را تعیین می‌کند.'),
 36:diagram('The missing entry supplies no evidence. The projection reconstructs it from the stored direction.',
   'درایهٔ پنهان شواهدی نمی‌دهد. تصویر روی جهت ذخیره‌شده آن را بازسازی می‌کند.',
   [['Clean direction','جهت سالم','(1,1,0)/√2','بردار واحد'],
    ['Masked cue','نشانهٔ پوشیده','(1,0,0)','صفر یعنی بی‌اطلاعی'],
    ['Recovered','بازیابی','(0.5,0.5,0)','درایهٔ دوم برگشت']]),
 13:diagram('Build one linear system using both input–target pairs, then check both recalled values.',
   'با هر دو جفت ورودی و هدف دستگاه بساز، بعد هر دو خروجی را کنترل کن.',
   [['Cue 1','نشانهٔ اول','(1,0) → 2','وزن اول ۲'],
    ['Cue 2','نشانهٔ دوم','(1,1) → 3','جمع وزن‌ها ۳'],
    ['Weight row','سطر وزن','(2,1)','وزن دوم ۱']]),
 37:chart('The same repeated contribution grows without bound in raw Hebb. The decay version approaches weight 4.',
   'با تکرار همان سهم، هب خام پیوسته رشد می‌کند. نسخهٔ فراموشی به وزن ۴ نزدیک می‌شود.',
   ['Repeat','دفعهٔ تکرار'],['Weight','وزن'],[[['Raw Hebb','هب خام'],[[0,0],[1,2],[2,4],[3,6],[4,8]]],[['With decay','با فراموشی'],[[0,0],[1,2],[2,3],[3,3.5],[4,3.75]]]]),
 38:chart('The tangent and true cost touch at w=2. The curvature term explains their widening gap away from that point.',
   'خط مماس و هزینهٔ واقعی در w=2 به هم می‌رسند. جملهٔ انحنا فاصلهٔ رو‌به‌رشد آن‌ها را دور از آن نقطه توضیح می‌دهد.',
   ['w','w'],['Cost','هزینه'],[[['True quadratic','تابع درجه‌دو'],curve(.5,3.5,w=>w*w)],[['First-order estimate','تقریب خطی'],[[.5,-2],[3.5,10]],'dashed']]),
 14:photo('surfaces.png','A bowl, a hill and a saddle can all have zero slope at a point. The curvatures tell them apart.','کاسه، تپه و زین می‌توانند در یک نقطه شیب صفر داشته باشند. انحنا تفاوتشان را مشخص می‌کند.'),
 39:photo('optimizers.png','Follow the descent steps on the contours. A larger step can cross the narrow valley.','گام‌های نزول را روی ترازها دنبال کن. گام بزرگ‌تر ممکن است از عرض دره عبور کند.'),
 15:chart('For a true quadratic, Newton’s local quadratic matches the cost exactly, giving a direct step to the minimum.',
   'در تابع درجه‌دوی واقعی، مدل محلی نیوتن همان هزینه است و گام مستقیم به کمینه می‌رسد.',
   ['w','w'],['Cost','هزینه'],[[['Quadratic','سطح درجه‌دو'],curve(-.5,4.5,w=>(w-2)**2)],[['Start to minimum','از شروع تا کمینه'],[[4,4],[2,0]],'dashed']]),
 40:diagram('A line search minimizes along its direction, and a conjugate direction preserves that earlier minimum.',
   'خط‌جست‌وجو در یک جهت کمینه پیدا می‌کند و جهت مزدوج دستاورد آن گام را حفظ می‌کند.',
   [['Initial gradient','گرادیان اولیه','d₀ = −g₀','جهت خلاف شیب'],
    ['Line search','خط‌جست‌وجو','Find α along d₀','انتخاب گام در همان جهت'],
    ['Next direction','جهت بعدی','d₁ = −g₁ + βd₀','ترکیب با جهت قبلی']]),
 16:photo('adaline.png','The output is a linear value during learning. Squared error measures its numerical residual.','هنگام آموزش خروجی خطی است و مربع خطا باقیماندهٔ عددی آن را اندازه می‌گیرد.'),
 54:diagram('Average input outer products for R and input times target for h. Solve the two equations together.',
   'ضرب خارجی ورودی‌ها را برای R و حاصل‌ضرب ورودی در هدف را برای h میانگین بگیر و دستگاه را حل کن.',
   [['Augmented samples','نمونه‌های توسعه‌یافته','(1,1), (3,1)','ورودی‌ها با مؤلفهٔ ثابت'],
    ['Correlations','هم‌بستگی‌ها','R and h','R و h'],
    ['Analytical fit','جواب تحلیلی','w = 2, b = 2','وزن ۲، بایاس ۲']]),
 17:diagram('The sample provides the residual right now. Use it to update both weight and bias before the next sample.',
   'باقیمانده از نمونهٔ جاری می‌آید. وزن و بایاس را قبل از نمونهٔ بعد به‌روز کن.',
   [['Predict','پیش‌بینی','a = 1','خروجی ۱'],
    ['Measure residual','حساب خطا','e = 3 − 1 = 2','باقیمانده ۲'],
    ['Update','اصلاح','W: (1,−1) → (1.8,−0.6)','به‌روزرسانی دو وزن']]),
 55:chart('For λ=2 under the full-square convention, 0.2 contracts this error; 0.6 grows it with a sign flip.',
   'برای مقدار ویژهٔ ۲ در قرارداد مربع کامل، نرخ ۰٫۲ خطا را جمع می‌کند. نرخ ۰٫۶ خطا را با تغییر علامت بزرگ‌تر می‌کند.',
   ['Update','گام'],['Signed error component','مؤلفهٔ علامت‌دار خطا'],[[['α = 0.2','α = 0.2'],[[0,1],[1,.2],[2,.04],[3,.008],[4,.0016]]],
   [['α = 0.6','α = 0.6'],[[0,1],[1,-1.4],[2,1.96],[3,-2.744],[4,3.8416]]]]),
 41:photo('noise.png','Compare the clean, contaminated and recovered traces. After the transient, recovery should resemble the clean trace.',
   'سه سیگنال تمیز، آلوده و بازیابی‌شده را مقایسه کن. پس از گذرا، خروجی باید شبیه سیگنال تمیز باشد.'),
 56:diagram('The reference predicts the echo. Subtract that estimate from the primary microphone reading.',
   'با مرجع پژواک را تخمین بزن و تخمین را از خوانش اصلی میکروفون کم کن.',
   [['Far-end samples','نمونه‌های طرف دور','Current and delayed','جاری و تأخیردار'],
    ['Adaptive filter','فیلتر تطبیقی','Estimated echo 1.4','تخمین پژواک ۱٫۴'],
    ['Subtract from 6.5','تفریق از ۶٫۵','Recovered 5.1','بازیابی ۵٫۱']]),
 18:diagram('Read the top numbers forward and the local derivatives backward.',
   'عددهای گذر جلو را از چپ به راست و مشتق‌های محلی را در جهت برگشت دنبال کن.',
   [['Weight w','وزن w','1','۱'],['Hidden h','وضعیت h','4 · local slope 4','۴ · شیب محلی ۴'],
    ['Prediction y','پیش‌بینی y','8 · local slope 2','۸ · شیب محلی ۲'],['Loss L','زیان L','2 · local slope 2','۲ · شیب محلی ۲']]),
 42:diagram('Both hidden sigmoid activations feed the same linear output in the lecturer’s 1–2–1 network.',
   'در شبکهٔ ۱–۲–۱ استاد، هر دو خروجی سیگموید پنهان به یک خروجی خطی وارد می‌شوند.',
   [['One input','یک ورودی','p = 1','p = 1'],
    ['Two sigmoids','دو نورون سیگموید','a₁ ≈ 0.321, a₂ ≈ 0.368','فعال‌سازی‌های ۰٫۳۲۱ و ۰٫۳۶۸'],
    ['One linear unit','یک نورون خطی','a ≈ 0.446','خروجی حدود ۰٫۴۴۶']]),
 43:diagram('Transpose to collect downstream effects. Apply the local slope before forming the weight gradient.',
   'اثرهای لایهٔ بعد را با ترانهاده جمع کن. قبل از گرادیان وزن، شیب محلی را لحاظ کن.',
   [['Next layer','لایهٔ بعد','Sensitivities','حساسیت‌های بعدی'],
    ['Collect','جمع اثرها','Wᵀs','ترانهادهٔ وزن ضربدر حساسیت'],
    ['Local slope','شیب محلی','Elementwise product','ضرب مؤلفه‌ای'],
    ['Weight gradient','گرادیان وزن','Outer product','ضرب خارجی']]),
 19:chart('ReLU blocks gradients below zero and passes them above zero. Sigmoid slopes vary smoothly and shrink at saturation.',
   'ReLU زیر صفر مسیر گرادیان را می‌بندد و بالای صفر آن را عبور می‌دهد. مشتق سیگموید نرم است و در اشباع کوچک می‌شود.',
   ['Net input z','ورودی خالص z'],['Slope','شیب'],[[['ReLU slope','شیب ReLU'],[[-5,0],[0,0],[0,1],[5,1]]],
   [['Sigmoid slope','شیب سیگموید'],curve(-5,5,x=>{const a=1/(1+Math.exp(-x));return a*(1-a);})]]),
 44:diagram('For 23 samples, a batch size of five creates four full batches and one remainder.',
   'برای ۲۳ نمونه با دستهٔ پنج‌تایی، چهار دستهٔ کامل و یک دستهٔ ناقص داریم.',
   [['Batch 1','دستهٔ ۱','5','۵'],['Batch 2','دستهٔ ۲','5','۵'],['Batch 3','دستهٔ ۳','5','۵'],
    ['Batch 4','دستهٔ ۴','5','۵'],['Batch 5','دستهٔ ۵','3','۳']]),
 45:diagram('Momentum combines a fraction of the old update with a fresh downhill step.',
   'تکانه بخشی از به‌روزرسانی قبلی را با گام سرازیری جدید جمع می‌کند.',
   [['Previous update','گام قبلی','−0.2','منفی ۰٫۲'],
    ['Carried + fresh','سهم قبلی و تازه','0.9(−0.2) − 0.05','منفی ۰٫۱۸ و منفی ۰٫۰۵'],
    ['New update','به‌روزرسانی جدید','−0.23','منفی ۰٫۲۳']]),
 46:chart('Both candidate curves pass through the training points. They differ on unseen inputs between them and outside the sampled range.',
   'هر دو منحنی از نقاط آموزش می‌گذرند. بین نقاط و بیرون دامنهٔ نمونه‌برداری، پیش‌بینی‌شان متفاوت است.',
   ['Input','ورودی'],['Prediction','پیش‌بینی'],[[['Smooth fit','برازش هموار'],curve(-.3,4.3,x=>.42*x+1)],
   [['Flexible fit','برازش پرنوسان'],curve(-.3,4.3,x=>.42*x+1+.65*Math.sin(Math.PI*x)),'dashed'],
   [['Training points','نقاط آموزش'],[[0,1],[1,1.42],[2,1.84],[3,2.26],[4,2.68]],'points']]),
 20:chart('Training keeps improving while validation bottoms out at epoch three. Restore the weights from that epoch.',
   'زیان آموزش همچنان کم می‌شود ولی اعتبارسنجی در دور ۳ کمینه است. وزن‌های همان دور را برگردان.',
   ['Epoch','دور آموزش'],['Loss','زیان'],[[['Training','آموزش'],[[1,.56],[2,.37],[3,.26],[4,.19],[5,.14]]],
   [['Validation','اعتبارسنجی'],[[1,.62],[2,.43],[3,.36],[4,.39],[5,.42]]]]),
 21:chart('Adding a weight penalty shifts this minimum from w=6 toward zero, at w=3.',
   'جریمهٔ وزن کمینه را از w=6 به سمت صفر، یعنی w=3، جابه‌جا می‌کند.',
   ['Weight w','وزن w'],['Objective','تابع هدف'],[[['Data loss','زیان داده'],curve(0,7,w=>(w-6)**2/2)],
   [['Data plus L2','داده با L2'],curve(0,7,w=>((w-6)**2+w*w)/2)]]),
 47:diagram('A likelihood and a prior combine into a posterior. MAP selects its peak.',
   'درست‌نمایی و پیشین پسین را می‌سازند. MAP قلهٔ پسین را انتخاب می‌کند.',
   [['Prior','پیشین','Weights before data','وزن‌های محتمل پیش از داده'],
    ['Likelihood','درست‌نمایی','Fit to observations','سازگاری با مشاهده‌ها'],
    ['Posterior','پسین','Combine both pieces','ترکیب هر دو اطلاعات']]),
 48:diagram('Inspect all three properties when debugging a tensor or budgeting its memory.',
   'برای رفع اشکال تنسور یا تخمین حافظه هر سه ویژگی را بررسی کن.',
   [['Shape','شکل','1000 × 1000','یک میلیون درایه'],
    ['Dtype','نوع عدد','float32','چهار بایت در هر درایه'],
    ['Device','دستگاه','CPU or GPU','محل حافظه']]),
 22:diagram('The graph computes a derivative, and the leaf stores the accumulated gradient.',
   'گراف مشتق را محاسبه می‌کند و برگ مقدار گرادیان انباشته را نگه می‌دارد.',
   [['Forward','گذر جلو','x = 5, L = 25','عدد ۵ و زیان ۲۵'],
    ['Backward','گذر عقب','x.grad = 10','گرادیان ۱۰'],
    ['Update and clear','گام و پاک‌کردن','x = 4, grad = None','عدد تازه ۴ و گرادیان خالی']]),
 23:diagram('Clear the old gradients, then compute a prediction and update with one gradient step.',
   'گرادیان‌های قبلی را پاک کن، پیش‌بینی و مشتق را حساب کن و یک گام بزن.',
   [['zero_grad','پاک کردن گرادیان','Clear old values','حذف مقدار قبلی'],
    ['Forward + loss','گذر جلو و زیان','Predict, then compare','پیش‌بینی و مقایسه'],
    ['backward','گذر عقب','Find the gradient','محاسبه مشتق'],
    ['step','گام بهینه‌ساز','Change parameters','اصلاح وزن‌ها']]),
 49:diagram('The housing notebook maps eight features through two hidden widths to a scalar prediction.',
   'نوت‌بوک مسکن هشت ویژگی را از دو لایهٔ پنهان به یک قیمت پیش‌بینی‌شده می‌رساند.',
   [['Input','ورودی','8 features','۸ ویژگی'],['Hidden 1','پنهان ۱','50 ReLUs','۵۰ نورون'],
    ['Hidden 2','پنهان ۲','40 ReLUs','۴۰ نورون'],['Output','خروجی','1 price','یک قیمت']]),
 24:diagram('Read the batch, channel, height and width axes separately before flattening.',
   'قبل از تخت‌سازی محور دسته، کانال، ارتفاع و عرض را جداگانه بخوان.',
   [['B','B','8 images','۸ تصویر'],['C','C','3 colours','۳ رنگ'],
    ['H','H','4 pixel rows','۴ ردیف پیکسل'],['W','W','6 pixel columns','۶ ستون پیکسل']]),
 25:{matrix:[['Object','Rows','Columns'],['X','B','F'],['Wᵀ','F','K'],['Y','B','K']],
    matrixFa:[['آرایه','سطرها','ستون‌ها'],['X','B','F'],['Wᵀ','F','K'],['Y','B','K']],
    caption:['The feature dimension F contracts in matrix multiplication and the batch dimension B remains.','در ضرب ماتریسی محور ویژگی F در جمع داخلی حذف و محور دسته B حفظ می‌شود.']},
 26:chart('A three-tap stencil detects the change from 2 to 8. The constant section yields zero response.',
   'هستهٔ سه‌خانه‌ای تغییر از ۲ به ۸ را پیدا می‌کند. در بخش ثابت پاسخ صفر است.',
   ['Input position','موقعیت ورودی'],['Value','مقدار'],[[['Signal','سیگنال'],[[0,2],[1,2],[2,8],[3,8],[4,8]]],
   [['Window response at centre','پاسخ در مرکز پنجره'],[[1,-6],[2,-6],[3,0]],'dashed']]),
 50:diagram('Slide a width-three window over the padded width-nine signal with step two. Each start gives one horizontal output.',
   'پنجرهٔ سه‌خانه‌ای را روی عرض حاشیه‌دار ۹ با گام دو حرکت بده. هر شروع یک خروجی افقی می‌دهد.',
   [['Start 0','شروع ۰','[0,1,2]','خانه‌های ۰ تا ۲'],['Start 2','شروع ۲','[2,3,4]','خانه‌های ۲ تا ۴'],
    ['Start 4','شروع ۴','[4,5,6]','خانه‌های ۴ تا ۶'],['Start 6','شروع ۶','[6,7,8]','خانه‌های ۶ تا ۸']]),
 27:{matrix:[['Patch','Column 1','Column 2'],['Row 1','1','5'],['Row 2','2','4'],['Summary','max = 5','mean = 3']],
    matrixFa:[['وصله','ستون ۱','ستون ۲'],['ردیف ۱','۱','۵'],['ردیف ۲','۲','۴'],['خلاصه','بیشینه ۵','میانگین ۳']],
    caption:['Take one statistic for this full 2×2 patch. Pooling loses the position of the maximum within it.','برای کل وصلهٔ دو در دو یک خلاصه حساب کن. تجمیع جای دقیق مقدار بیشینه در داخل پنجره را از دست می‌دهد.']},
 51:diagram('Three pools reduce 28 × 28 to 3 × 3 while feature channels increase. The head outputs ten logits.',
   'سه تجمیع، اندازهٔ ۲۸ در ۲۸ را به ۳ در ۳ می‌رسانند و تعداد نقشه‌ها بیشتر می‌شود. سر مدل ده امتیاز خام می‌دهد.',
   [['Input','ورودی','1 × 28 × 28','یک کانال'],['Pool 1','تجمیع ۱','64 × 14 × 14','۶۴ نقشه'],
    ['Pool 2','تجمیع ۲','128 × 7 × 7','۱۲۸ نقشه'],['Pool 3','تجمیع ۳','256 × 3 × 3','۲۵۶ نقشه'],
    ['Head','سر مدل','2304 → 10','از ویژگی به امتیاز کلاس']]),
 52:diagram('The shortcut skips the learned transformation and is added to it at the output.',
   'مسیر میان‌بر از تبدیل یادگرفته‌شده عبور نمی‌کند و در خروجی با شاخهٔ اصلی جمع می‌شود.',
   [['Input','ورودی','x','x'],['Learned branch','شاخهٔ یادگیرنده','F(x)','تبدیل F(x)'],
    ['Shortcut + branch','جمع میان‌بر و شاخه','x + F(x)','جمع ورودی و تبدیل']]),
 53:{boxes:true, caption:['Two overlapping boxes can describe the same object. NMS keeps the stronger one when the intersection over union is high.','دو جعبهٔ روی‌هم ممکن است یک شیء را نشان دهند. NMS با اشتراک به اجتماع بالا جعبهٔ مطمئن‌تر را نگه می‌دارد.']}
};

function renderSessionVisual(id) {
 const data=sessionVisuals[id];
 const lang=Number(fa);
 const caption=escapeText(data.caption[lang]);
 let visual;
 if(data.file){
  visual='<img src="assets/figures/'+data.file+'" alt="'+escapeText(data.caption[lang])+'" decoding="async" loading="lazy">';
 } else if(data.nodes){
  visual='<ol class="session-flow">'+data.nodes.map(n=>'<li><strong>'+escapeText(n[lang])+
   '</strong><span>'+escapeText(n[lang+2])+'</span></li>').join('')+'</ol>';
 } else if(data.matrix){
  const [head,...rows]=(fa?data.matrixFa:data.matrix);
  visual='<table class="session-matrix"><thead><tr>'+head.map(c=>'<th scope="col">'+escapeText(c)+'</th>').join('')+
    '</tr></thead><tbody>'+rows.map(r=>'<tr><th scope="row">'+escapeText(r[0])+'</th>'+
    r.slice(1).map(c=>'<td>'+escapeText(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 } else {
  visual='<canvas width="720" height="320" id="session-plot" role="img" aria-label="'+caption+'"></canvas>';
  if(id===26){
   const imageText=tr(
    'Left: grayscale input. Right: the signed horizontal filter response. Purple and teal show changes in opposite directions.',
    'چپ: ورودی خاکستری. راست: پاسخ علامت‌دار فیلتر افقی. بنفش و سبزآبی تغییر روشنایی در دو جهت مخالف‌اند.');
   visual='<img src="assets/figures/fruit-edge-response.webp" loading="lazy" decoding="async" alt="'+escapeText(imageText)+'">'+
    '<p class="edge-caption">'+escapeText(imageText)+'</p>'+visual;
  }
  if(data.series)visual+='<ul class="session-legend">'+data.series.map(([label],i)=>
   '<li><span style="--series:'+palette[i]+'"></span>'+escapeText(label[lang])+'</li>').join('')+'</ul>';
 }
 return '<figure id="part-figure" class="session-visual" tabindex="-1">'+visual+'<figcaption>'+caption+'</figcaption></figure>';
}

function drawSessionVisual(id) {
 const canvas=document.getElementById('session-plot');
 if(!canvas)return;
 const data=sessionVisuals[id];
 const lang=Number(fa);
 const width=Math.max(270,Math.round(canvas.clientWidth||720));
 const height=width<480?250:320;
 const scale=Math.min(2,window.devicePixelRatio||1);
 canvas.width=width*scale;
 canvas.height=height*scale;
 canvas.style.height=height+'px';
 const ctx=canvas.getContext('2d');
 ctx.scale(scale,scale);
 ctx.fillStyle='#fffeff';
 ctx.fillRect(0,0,width,height);
 ctx.font='13px Vazirmatn, Inter, sans-serif';
 ctx.fillStyle='#3c405d';
 if(data.boxes){
  const x=width*.25,y=36,w=width*.43,h=146;
  ctx.fillStyle='#e2f5ee';ctx.fillRect(x+12,y+10,w-20,h-14);
  ctx.strokeStyle=palette[0];ctx.lineWidth=3;ctx.strokeRect(x,y,w,h);
  ctx.strokeStyle=palette[1];ctx.setLineDash([6,4]);ctx.strokeRect(x+width*.11,y+20,w,h);ctx.setLineDash([]);
  ctx.fillStyle='#323555';ctx.textAlign='center';ctx.fillText('IoU = 0.6',width/2,height-30);return;
 }
 const points=data.series.flatMap(s=>s[1]);
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
 const xmin=Math.min(...xs),xmax=Math.max(...xs);
 const ylo=Math.min(...ys),yhi=Math.max(...ys);
 const dy=(yhi-ylo)*.08||1, ymin=ylo-dy,ymax=yhi+dy;
 const left=width<390?48:58,right=15,top=18,bottom=47;
 const plotWidth=width-left-right,plotHeight=height-top-bottom;
 const x=v=>left+(v-xmin)/(xmax-xmin||1)*plotWidth;
 const y=v=>top+plotHeight-(v-ymin)/(ymax-ymin)*plotHeight;
 const num=v=>String(Math.abs(v)<1e-8?0:Number(v.toFixed(2)));
 ctx.lineWidth=1;
 ctx.textBaseline='middle';
 for(let i=0;i<=4;i++){
  const px=left+i*plotWidth/4,py=top+i*plotHeight/4;
  ctx.strokeStyle='#e5e6f4';ctx.beginPath();ctx.moveTo(px,top);ctx.lineTo(px,top+plotHeight);ctx.stroke();
  ctx.beginPath();ctx.moveTo(left,py);ctx.lineTo(width-right,py);ctx.stroke();
  ctx.textAlign='right';ctx.fillText(num(ymax-i*(ymax-ymin)/4),left-5,py);
  ctx.textAlign='center';ctx.fillText(num(xmin+i*(xmax-xmin)/4),px,top+plotHeight+15);
 }
 ctx.textAlign='center';ctx.fillText(data.axes[0][lang],left+plotWidth/2,height-9);
 ctx.save();ctx.translate(10,top+plotHeight/2);ctx.rotate(-Math.PI/2);
 ctx.fillText(data.axes[1][lang],0,0);ctx.restore();
 ctx.strokeStyle='#989ab0';ctx.strokeRect(left,top,plotWidth,plotHeight);
 data.series.forEach(([,items,mode],i)=>{
  ctx.strokeStyle=ctx.fillStyle=palette[i];ctx.lineWidth=2.5;
  if(mode==='dashed')ctx.setLineDash([7,5]);
  if(items.length>1&&mode!=='points'){
   ctx.beginPath();items.forEach(([a,b],j)=>j?ctx.lineTo(x(a),y(b)):ctx.moveTo(x(a),y(b)));ctx.stroke();
  }
  ctx.setLineDash([]);
  if(items.length<=10)for(const [a,b] of items){
   ctx.beginPath();ctx.arc(x(a),y(b),3.7,0,2*Math.PI);ctx.fill();
  }
 });
}

'use strict';

const experimentLessons = {4:'neuron', 6:'hamming', 9:'boundary', 13:'memory', 15:'descent', 17:'lms'};
const paperTopics = [
 [0,0,0,1,1], [0,0,0,0,0,0,1], [0,0,0,1,1,1], [0,0,0,0,1,1],
 [0,0,0,0,1,1], [0,0,0,0,0,0,1,1,1,1], [0,0,0,0,1,0,1],
 [0,0,0,0,0,1,1,1,1,1], [0,0,0,0,0,1,1,1]
];
function legacyCourseRoute(hash) {
 const match = /^ch(0[0-9]|1[0-3])(?:-topic-(\d+))?$/.exec(hash);
 if(match) {
  const chapter = Number(match[1]);
  return 'lesson' + (chapter * 2 + (paperTopics[chapter]?.[Number(match[2])] ?? 0));
 }
 return /^reference(?:-topic-\d+)?$/.test(hash) ? 'formulas' : hash;
}

const notebookSources = {
 22:'tensors · accelerators · autodiff',
 23:'Lin_Reg_L · Lin_Reg_H · MLP_Reg',
 24:'tensors',25:'tensors',26:'Conv_Layer',27:'Conv_Layer · CNN_1'
};

const chapterProjects = {
 3: ['Fruit sorting','Construct two bipolar prototypes from shape, texture and weight. Add one noisy example per class. Compare a linear boundary, nearest Hamming prototype and recurrent recovery. Record which transitions depend on how the state is initialized.','مرتب‌سازی میوه','از شکل، بافت و وزن دو الگوی دوقطبی بساز. برای هر کلاس یک نمونهٔ نویزی اضافه کن. مرز خطی، نزدیک‌ترین الگو به فاصلهٔ همینگ و بازیابی بازگشتی را مقایسه کن. ثبت کن کدام نتیجه به وضعیت اولیه وابسته است.'],
 4: ['Logic-gate classifier','Train an AND perceptron by hand for two epochs and log weights, bias and predictions. Repeat with XOR, apply a finite epoch limit and explain the persistent errors using intersecting convex hulls.','طبقه‌بندی دروازهٔ منطقی','پرسپترون AND را برای دو دور دستی آموزش بده و وزن، بایاس و پیش‌بینی را ثبت کن. XOR را تا سقف چند دور امتحان کن و با تقاطع پوش‌های محدب دلیل خطاهای باقی‌مانده را توضیح بده.'],
 6: ['Restore a masked digit','Draw three digits on a 6×5 grid. Encode visible pixels as ±1 and mask some as 0. Compute recall with the Hebb matrix and the pseudoinverse. Measure bit errors by mask size and note where the two rules disagree.','بازیابی رقم پوشیده','سه رقم روی شبکهٔ ۶ در ۵ بکش. پیکسل‌های دیده‌شده را مثبت یا منفی یک و بخش پوشیده را صفر بگذار. بازیابی را با ماتریس هب و شبه‌وارون انجام بده. خطای بیت را به ازای اندازه‌های پوشش بسنج و اختلاف دو روش را بررسی کن.'],
 7: ['Compare optimization paths','Use F=(x²+8y²)/2 from (3,2). Run gradient descent at two step sizes below 0.25 and one above it. Compare with Newton and conjugate gradient. Plot loss versus step and explain the role of the largest eigenvalue.','مقایسهٔ مسیرهای بهینه‌سازی','روی تابع درجه‌دوی بخش آزمایش از (۳، ۲) شروع کن. نزول گرادیانی را با دو گام زیر ۰٫۲۵ و یک گام بالاتر اجرا کن. با نیوتن و گرادیان مزدوج مقایسه کن. زیان هر مرحله را رسم و نقش بزرگ‌ترین مقدار ویژه را توضیح بده.'],
 9: ['Check a backward pass','Replicate the 1–2–1 example. Perturb its first output weight by +0.0001 and −0.0001. Divide the resulting loss difference by 0.0002 and compare with the manual gradient. Then fit the 21-point training set using two learning rates.','کنترل گذر عقب','مثال شبکهٔ ۱–۲–۱ را بازسازی کن. وزن اول خروجی را یک بار ۰٫۰۰۰۱ زیاد و یک بار همین قدر کم کن. اختلاف زیان‌ها را بر ۰٫۰۰۰۲ تقسیم و با گرادیان دستی مقایسه کن. سپس ۲۱ نقطهٔ آموزش را با دو نرخ یادگیری برازش کن.'],
 10: ['Compare generalization','Sample 15 noisy points from sin(x) for training and keep separate validation and test samples. Compare a small and large network, with and without early stopping or L2. Plot predictions between and beyond sampled inputs. Discuss which results measure interpolation and which measure extrapolation.','مقایسهٔ تعمیم','۱۵ نقطهٔ نویزی از sin(x) برای آموزش و نمونه‌های جدا برای اعتبارسنجی و آزمون بردار. شبکهٔ کوچک و بزرگ را با و بدون توقف زودهنگام یا L2 مقایسه کن. پیش‌بینی‌ها را بین و بیرون ورودی‌های نمونه‌برداری‌شده رسم کن و درون‌یابی و برون‌یابی را جدا بسنج.'],
 11: ['Compare two regressors','Use the same split and feature scaling for nn.Linear and an MLP on a regression dataset. Report validation and test MSE, and plot target against predicted values. Try both a full batch and small batches while controlling the seed.','مقایسهٔ دو مدل رگرسیون','با تقسیم و مقیاس‌گذاری یکسان، nn.Linear و MLP را روی دادهٔ رگرسیون بسنج. MSE اعتبارسنجی و آزمون را گزارش کن و هدف را در برابر پیش‌بینی رسم کن. بذر تصادفی را کنترل کن و دستهٔ کامل و کوچک را هم امتحان کن.'],
 13: ['Evaluate an image classifier','Train a small CNN on an image dataset. Log every tensor shape, compare its parameter count with a dense baseline and measure per-class performance. Inspect misclassified images. Repeat after changing pooling or augmentation and explain the observed trade-off.','ارزیابی طبقه‌بند تصویر','یک CNN کوچک روی دادهٔ تصویری آموزش بده. شکل هر تنسور را ثبت کن، شمار پارامتر را با مدل تمام‌متصل مقایسه کن و عملکرد هر کلاس را بسنج. تصاویر اشتباه را ببین. نوع تجمیع یا افزایش داده را عوض کن و اثر مشاهده‌شده را توضیح بده.']
};

function lessonReading(i) {
 const language = Number(fa);
 const sections = teaching[i];
 const experiment = experimentLessons[i];
 const chapter = i >> 1;
 const project = i % 2 && chapterProjects[chapter];
 const sectionLabel = tr('In this lesson', 'در این درس');
 const projectLabel = tr('Apply what you learned', 'یادگیری‌ات را به کار ببر');
 const labLabel = tr('Interactive experiment', 'آزمایش تعاملی');
 const reference = chapter === 12
   ? tr('Supplementary chapter based on the tensors notebook.', 'فصل تکمیلی بر پایهٔ نوت‌بوک تنسورها.')
   : tr('Lecture source', 'منبع درس') + ' · <bdi dir="ltr">Ch' + chapter + '.pdf</bdi>';
 const jump = (target, title) => '<li><a href="#lesson'+i+'/'+target+'">'+escapeText(title)+'</a></li>';
 const article = sections.map((section, index) => {
  const title = escapeText(section.title[language]);
  const paragraphs = section.body[language].map(p=>'<p>'+escapeText(p)+'</p>').join('');
  const math = (section.math ?? []).map(m=>'<div class="formula" dir="ltr">'+escapeText(m)+'</div>').join('');
  const code = section.code ? '<pre dir="ltr"><code>'+escapeText(section.code.join('\n'))+'</code></pre>' : '';
  const check = section.q ? '<details class="extra understanding"><summary>'+tr('Check your understanding','خودسنجی')+'</summary><p><strong>'+
   escapeText(section.q[language])+'</strong></p><details class="show-answer"><summary>'+tr('Show answer','دیدن پاسخ')+'</summary><p>'+
   escapeText(section.a[language])+'</p></details></details>' : '';
  return '<section class="study-section copy" id="part-'+index+'" tabindex="-1"><h2>'+title+'</h2>'+paragraphs+math+code+check+'</section>';
 }).join('');
 const links = sections.map((section,index)=>jump(index,section.title[language])).join('')
  + (experiment ? jump('experiment',labLabel) : '')
  + jump('example',tr('Worked examples and practice','مثال‌های حل‌شده و تمرین'))
  + (project ? jump('project',projectLabel) : '');
 const source = '<p class="study-source muted">'+reference+(notebookSources[i]
  ? ' · '+tr('Notebooks','نوت‌بوک‌ها')+' <bdi dir="ltr">'+escapeText(notebookSources[i])+'</bdi>' : '')+'</p>';
 const projectBlock = project ? '<section class="panel study-project" id="part-project" tabindex="-1"><h2>'+projectLabel+
  '</h2><h3>'+escapeText(project[language*2])+'</h3><p>'+escapeText(project[language*2+1])+'</p></section>' : '';
 return {
  content: '<section class="study-outline" aria-label="'+sectionLabel+'"><h2>'+sectionLabel+'</h2><ol>'+links+'</ol></section>'+
   article+(experiment ? '<section id="part-experiment" tabindex="-1">'+experimentMarkup[experiment][language]+'</section>' : ''),
  footer: projectBlock+source
 };
}

'use strict';

teaching.push(
 [{
  title:['When LMS converges','LMS چه زمانی همگرا می‌شود؟'],
  body:[
   ['For full-square loss the population gradient has a factor of two. Along each eigenvector of R the error after a gradient update is multiplied by one minus two times the step size times that eigenvalue. Positive curvature directions contract if the multiplier has magnitude below one. Zero eigenvalues leave a direction untouched.',
    'For stochastic LMS the same bound describes convergence in the mean with standard independence assumptions. Mean-square stability and steady-state fluctuation need separate consideration.'],
   ['برای مربع کامل خطا، گرادیان امیدریاضی ضریب دو دارد. خطا در هر راستای ویژهٔ R بعد از یک گام با ضریب یک منهای دو برابر نرخ ضربدر مقدار ویژه عوض می‌شود. در جهت‌های با انحنای مثبت، قدرمطلق کمتر از یک یعنی خطا جمع می‌شود. مقدار ویژهٔ صفر یعنی آن راستا بدون تغییر است.',
    'برای LMS تصادفی همین کران با فرض‌های رایج استقلال، همگرایی در میانگین را توضیح می‌دهد. برای پایداری میانگین مربعی و نوسان ماندگار باید جداگانه بررسی کرد.']
  ],
  q:['If the largest eigenvalue doubles, what happens to the upper bound on the step?','اگر بزرگ‌ترین مقدار ویژه دو برابر شود، حد بالای گام چه تغییری می‌کند؟'],
  a:['It is halved in the same full-square convention.','در همان قرارداد مربع کامل، نصف می‌شود.']
 }],
 [{
  title:['Where the echo comes from','پژواک از کجا می‌آید؟'],
  body:[
   ['In the lecturer’s telephone example, echoes arise when part of an incoming signal returns through the transmission hybrid. A reference copy of that signal predicts the returning component. A short sequence of delayed reference samples lets the filter respond to different echo delays.',
    'In a speaker and microphone setup the echo travels through the room. When both people speak, the microphone contains near-end speech as well. Cancellation subtracts the estimated echo from the mixture.'],
   ['در مثال خط تلفن استاد، وقتی بخشی از سیگنال ورودی از مدار هیبرید خط برمی‌گردد پژواک می‌شنویم. یک نسخهٔ مرجع از همان ورودی برای پیش‌بینی بخش برگشتی به کار می‌رود. نمونه‌های تأخیردار مرجع کمک می‌کنند فیلتر تأخیرهای مختلف را جبران کند.',
    'در سامانهٔ بلندگو و میکروفون، پژواک از فضای اتاق می‌گذرد. وقتی هر دو نفر حرف می‌زنند، میکروفون گفتار نزدیک را هم می‌گیرد. حذف‌کننده تخمین پژواک را از همین مخلوط کم می‌کند.']
  ],
  q:['Why do we use the far-end signal as the reference?','چرا سیگنال طرف مقابل را برای مرجع می‌گیریم؟'],
  a:['The echo is a delayed, filtered copy of that signal. A local desired voice is a separate component.','پژواک نسخه‌ای تأخیردار و فیلترشده از آن سیگنال است و گفتار مطلوب محلی مؤلفه‌ای جداست.']
 }]
);

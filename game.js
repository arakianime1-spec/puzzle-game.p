// أسئلة تجريبية (ضيف لحد 100 بنفس الشكل)
const questions = [
  { question: "ما هو أسرع الكواكب دورانًا حول الشمس؟", options: ["عطارد","الزهرة","الأرض"], answer: "عطارد"},
{ question: "ما هي الدولة التي اخترعت البارود؟", options: ["الصين","الهند","اليابان"], answer: "الصين" },
{ question: "كم عدد أركان الإيمان؟", options: ["6","5","7"], answer: "6" },
{ question: "ما هو الحيوان الوحيد الذي لا يقفز؟", options: ["الفيل","الزرافة","الجمل"], answer: "الفيل" },
{ question: "أين يقع برج بيزا المائل؟", options: ["إيطاليا","فرنسا","إسبانيا"], answer: "إيطاليا" },
{ question: "ما هو الكوكب الذي يطلق عليه توأم الأرض؟", options: ["الزهرة","المريخ","عطارد"], answer: "الزهرة" },
{ question: "ما هي السورة التي تسمى قلب القرآن؟", options: ["يس","الفاتحة","الإخلاص"], answer: "يس" },
{ question: "كم عدد أيام الأسبوع في التقويم الهجري؟", options: ["7","6","8"], answer: "7" },
{ question: "ما اسم البحر الذي يفصل بين أوروبا وإفريقيا؟", options: ["المتوسط","الأحمر","الأسود"], answer: "المتوسط" },
  { question: "ما هي عاصمة مصر؟", options: ["الإسكندرية", "القاهرة", "أسوان"], answer: "القاهرة" },
  { question: "كم حاصل ضرب 7 × 8؟", options: ["56", "64", "48"], answer: "56" },
  { question: "من هو مخترع المصباح الكهربائي؟", options: ["نيوتن", "أديسون", "اينشتاين"], answer: "أديسون" },
  { question: "أطول نهر في العالم؟", options: ["الأمازون", "النيل", "الدانوب"], answer: "النيل" },
  { question: "عاصمة فرنسا؟", options: ["باريس", "روما", "مدريد"], answer: "باريس" },
  { question: "ما هو الكوكب الأحمر؟", options: ["المريخ", "عطارد", "زحل"], answer: "المريخ" },
  { question: "عدد الكواكب في المجموعة الشمسية؟", options: ["8", "9", "7"], answer: "8" },
  { question: "أكبر قارة في العالم؟", options: ["آسيا", "أفريقيا", "أوروبا"], answer: "آسيا" },
  { question: "لغة البرازيل الرسمية؟", options: ["الإسبانية", "البرتغالية", "الفرنسية"], answer: "البرتغالية" },
  { question: "عدد ألوان قوس قزح؟", options: ["7", "6", "8"], answer: "7" },
  { question: "أسرع حيوان بري؟", options: ["الفهد", "الأسد", "الحصان"], answer: "الفهد" },
  { question: "أكبر محيط في العالم؟", options: ["الأطلسي", "الهادي", "الهندي"], answer: "الهادي" },
  { question: "مخترع الهاتف؟", options: ["غراهام بيل", "أديسون", "ماركوني"], answer: "غراهام بيل" },
  { question: "ما الغاز الذي يتنفسه الإنسان؟", options: ["الأوكسجين", "ثاني أكسيد الكربون", "النيتروجين"], answer: "الأوكسجين" },
  { question: "كم عدد قلوب الأخطبوط؟", options: ["3", "2", "1"], answer: "3" },
  { question: "عاصمة اليابان؟", options: ["طوكيو", "كيوتو", "أوساكا"], answer: "طوكيو" },
  { question: "من هو رسول الإسلام؟", options: ["محمد", "موسى", "عيسى"], answer: "محمد" },
  { question: "أطول سورة في القرآن؟", options: ["البقرة", "آل عمران", "النساء"], answer: "البقرة" },
  { question: "كم عدد ركعات صلاة الفجر؟", options: ["2", "4", "3"], answer: "2" },
  { question: "صوت الأسد يسمى؟", options: ["زئير", "عواء", "مواء"], answer: "زئير" },
  { question: "صوت الحصان؟", options: ["صهيل", "نهيق", "خوار"], answer: "صهيل" },
  { question: "كم عدد سور القرآن؟", options: ["114", "112", "116"], answer: "114" },
  { question: "ما هو أسرع الطيور؟", options: ["الشاهين", "النسر", "النعامة"], answer: "الشاهين" },
  { question: "أكبر دولة عربية مساحة؟", options: ["السعودية", "الجزائر", "السودان"], answer: "الجزائر" },
  { question: "ما الحيوان الملقب بسفينة الصحراء؟", options: ["الحصان", "الجمل", "الماعز"], answer: "الجمل" },
  { question: "أكبر دولة في العالم؟", options: ["روسيا", "الصين", "كندا"], answer: "روسيا" },
  { question: "أصغر دولة في العالم؟", options: ["موناكو", "الفاتيكان", "سان مارينو"], answer: "الفاتيكان" },
  { question: "ما هو أسرع المخلوقات البحرية؟", options: ["سمكة التونة", "سمكة أبو سيف", "القرش"], answer: "سمكة أبو سيف" },
  { question: "كم عدد الكواكب التي ترى بالعين المجردة؟", options: ["5", "6", "7"], answer: "5" },
  { question: "من هو مؤلف رواية الحرب والسلام؟", options: ["تولستوي", "دوستويفسكي", "شكسبير"], answer: "تولستوي" },
  { question: "عاصمة تركيا؟", options: ["أنقرة", "إسطنبول", "إزمير"], answer: "أنقرة" },
  { question: "أعلى جبل في العالم؟", options: ["إيفرست", "كلمنجارو", "الهيمالايا"], answer: "إيفرست" },
  { question: "من هو أول إنسان صعد إلى الفضاء؟", options: ["يوري غاغارين", "نيل آرمسترونغ", "أرمسترونغ"], answer: "يوري غاغارين" },
  { question: "أول دولة استخدمت الورق؟", options: ["الصين", "مصر", "الهند"], answer: "الصين" },
  { question: "أكبر بحيرة في العالم؟", options: ["قزوين", "فيكتوريا", "تانجانيكا"], answer: "قزوين" },
  { question: "أول جامعة في العالم؟", options: ["القرويين", "الأزهر", "بغداد"], answer: "القرويين" },
  { question: "ما هو الكوكب الذي يلقب بكوكب الحلقات؟", options: ["زحل", "أورانوس", "نبتون"], answer: "زحل" },
  { question: "أكثر المعادن وفرة في القشرة الأرضية؟", options: ["الألومنيوم", "الحديد", "السيليكون"], answer: "السيليكون" },
  { question: "كم عدد العظام في جسم الإنسان البالغ؟", options: ["206", "210", "201"], answer: "206" },
  { question: "عاصمة كندا؟", options: ["تورونتو", "أوتاوا", "مونتريال"], answer: "أوتاوا" },
  { question: "من مكتشف أمريكا؟", options: ["كولومبوس", "ماجلان", "فاسكو دا غاما"], answer: "كولومبوس" },
  { question: "ما هي عملة اليابان؟", options: ["ين", "دولار", "يوان"], answer: "ين" },
  { question: "أكبر دولة في إفريقيا؟", options: ["الجزائر", "السودان", "مصر"], answer: "الجزائر" },
  { question: "كم عدد أحرف اللغة العربية؟", options: ["28", "29", "30"], answer: "28" },
  { question: "من هو الشاعر الملقب بأمير الشعراء؟", options: ["أحمد شوقي", "المتنبي", "حافظ إبراهيم"], answer: "أحمد شوقي" },
  { question: "عاصمة فلسطين؟", options: ["غزة", "القدس", "رام الله"], answer: "القدس" },
  { question: "ما هو الحيوان الذي يلقب بملك الغابة؟", options: ["النمر", "الأسد", "الفهد"], answer: "الأسد" },
  { question: "ما هو الغاز المسؤول عن الاحتباس الحراري؟", options: ["ثاني أكسيد الكربون", "الأوكسجين", "الهيدروجين"], answer: "ثاني أكسيد الكربون" },
  { question: "كم عدد أركان الإسلام؟", options: ["5", "6", "7"], answer: "5" },
  { question: "أول من خط بالقلم؟", options: ["إدريس", "نوح", "إبراهيم"], answer: "إدريس" },
  { question: "أكبر دولة منتجة للبترول؟", options: ["السعودية", "أمريكا", "روسيا"], answer: "السعودية" },
  { question: "ما هو الكوكب الأقرب للشمس؟", options: ["عطارد", "الزهرة", "الأرض"], answer: "عطارد" },
  { question: "كم عدد السجدات في القرآن الكريم؟", options: ["15", "14", "16"], answer: "15" },
  { question: "من هو أول الخلفاء الراشدين؟", options: ["أبو بكر", "عمر", "عثمان"], answer: "أبو بكر" },
  { question: "كم عدد أضلاع الإنسان؟", options: ["24", "26", "28"], answer: "24" },
  { question: "من هو صاحب كتاب صحيح البخاري؟", options: ["البخاري", "مسلم", "الترمذي"], answer: "البخاري" },
  { question: "أكبر صحراء في العالم؟", options: ["الصحراء الكبرى", "صحراء غوبي", "صحراء ألاسكا"], answer: "الصحراء الكبرى" },
  { question: "كم عدد أيام السنة الكبيسة؟", options: ["366", "365", "364"], answer: "366" },
  { question: "ما هي عاصمة العراق؟", options: ["بغداد", "الموصل", "البصرة"], answer: "بغداد" },
  { question: "أكبر جزيرة في العالم؟", options: ["غرينلاند", "مدغشقر", "بورنيو"], answer: "غرينلاند" },
  { question: "أقدم عاصمة مأهولة في العالم؟", options: ["دمشق", "القدس", "القاهرة"], answer: "دمشق" },
  { question: "من هو مكتشف قانون الجاذبية؟", options: ["نيوتن", "غاليلو", "أرسطو"], answer: "نيوتن" },
  { question: "أول مسجد بني في الإسلام؟", options: ["قباء", "الأقصى", "الحرام"], answer: "قباء" },
  { question: "ما هو الحيوان الذي يبيض ولا يلد؟", options: ["الأفعى", "الإنسان", "القرد"], answer: "الأفعى" },
  { question: "كم قارة في العالم؟", options: ["7", "6", "5"], answer: "7" },
  { question: "أكبر مدينة في تركيا؟", options: ["إسطنبول", "أنقرة", "إزمير"], answer: "إسطنبول" },
  { question: "من أول من أسلم من الرجال؟", options: ["أبو بكر", "علي", "عمر"], answer: "أبو بكر" },
  { question: "أول من جهر بالقرآن؟", options: ["عبد الله بن مسعود", "بلال", "أبو ذر"], answer: "عبد الله بن مسعود" },
  { question: "من هو أول من بنى الكعبة؟", options: ["إبراهيم", "محمد", "نوح"], answer: "إبراهيم" },
  { question: "أول من آمن من النساء؟", options: ["خديجة", "عائشة", "حفصة"], answer: "خديجة" },
  { question: "أول غزوة في الإسلام؟", options: ["بدر", "أحد", "الخندق"], answer: "بدر" },
  { question: "كم عدد سور جزء عمّ؟", options: ["37", "36", "35"], answer: "37" },
  { question: "أول من أسلم من الصبيان؟", options: ["علي بن أبي طالب", "الحسن", "الحسين"], answer: "علي بن أبي طالب" },
  { question: "من هو قاتل جالوت؟", options: ["داوود", "موسى", "سليمان"], answer: "داوود" },
  { question: "ما هو الطائر الذي كلم أحد الأنبياء؟", options: ["الهدهد", "الغراب", "الحمامة"], answer: "الهدهد" },
  { question: "كم عدد الخلفاء الراشدين؟", options: ["4", "5", "6"], answer: "4" },
  { question: "أول صلاة فرضت؟", options: ["الظهر", "العشاء", "الفجر"], answer: "الظهر" },
  { question: "أطول كلمة في القرآن؟", options: ["فأسقيناكموه", "الرحمن", "الكوثر"], answer: "فأسقيناكموه" },
  { question: "ما اسم والد النبي محمد ﷺ؟", options: ["عبد الله", "عبد المطلب", "أبو طالب"], answer: "عبد الله" },
  { question: "ما اسم والدة النبي محمد ﷺ؟", options: ["آمنة", "خديجة", "فاطمة"], answer: "آمنة" },
  { question: "كم عدد التكبيرات في صلاة الجنازة؟", options: ["4", "5", "3"], answer: "4" },
  { question: "من هو الصحابي الملقب بسيف الله؟", options: ["خالد بن الوليد", "عمر بن الخطاب", "علي بن أبي طالب"], answer: "خالد بن الوليد" },
  { question: "ما هي أول عملة إسلامية؟", options: ["الدينار", "الدرهم", "الجنيه"], answer: "الدينار" },
  { question: "من أول من جمع القرآن؟", options: ["أبو بكر", "عمر", "عثمان"], answer: "أبو بكر" },
  { question: "ما اسم غار هاجر إليه النبي ﷺ؟", options: ["غار ثور", "غار حراء", "غار أحد"], answer: "غار ثور" },
  { question: "من هو مؤذن الرسول ﷺ؟", options: ["بلال", "ابن مسعود", "أبو هريرة"], answer: "بلال" },
  { question: "ما هو يوم الفرقان؟", options: ["بدر", "أحد", "الخندق"], answer: "بدر" },
  { question: "كم مرة ورد اسم (محمد) في القرآن؟", options: ["4", "5", "3"], answer: "4" },
  { question: "كم عدد أبواب جهنم؟", options: ["7", "8", "9"], answer: "7" },
  { question: "كم عدد أبواب الجنة؟", options: ["8", "7", "9"], answer: "8" },
  { question: "أول من كتب التاريخ الهجري؟", options: ["عمر بن الخطاب", "عثمان بن عفان", "علي بن أبي طالب"], answer: "عمر بن الخطاب" }

];

// عناصر DOM
const counterEl = document.getElementById("counter");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const attemptsEl = document.getElementById("attempts");

const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");

const bgMusic = document.getElementById("bg-music");
const correctSound = document.getElementById("correct-sound");
const wrongSound = document.getElementById("wrong-sound");

let currentQuestion = 0;
let score = 0;
let totalAttempts = 3; // المحاولات الكلية
let musicStarted = false;

// --- تشغيل/إيقاف الموسيقى ---
playBtn.addEventListener("click", () => bgMusic.play().then(() => { musicStarted = true; }));
pauseBtn.addEventListener("click", () => bgMusic.pause());

function shuffle(arr) {
  let a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function playResultSound(sound) {
  bgMusic.pause();
  sound.currentTime = 0;
  sound.play();
  sound.onended = () => { if (musicStarted) bgMusic.play(); };
}

function showQuestion() {
  if (currentQuestion >= questions.length) {
    endGame();
    return;
  }

  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  counterEl.textContent = `سؤال ${currentQuestion + 1} من ${questions.length}`;
  feedbackEl.textContent = "";
  attemptsEl.textContent = `المحاولات المتبقية: ${totalAttempts}`;

  optionsEl.innerHTML = "";
  shuffle(q.options).forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => checkAnswer(opt));
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(answer) {
  const correct = questions[currentQuestion].answer;
  if (answer === correct) {
    feedbackEl.textContent = "✔ إجابة صحيحة!";
    feedbackEl.style.color = "lime";
    score++;
    playResultSound(correctSound);

    setTimeout(() => {
      currentQuestion++;
      showQuestion();
    }, 1200);

  } else {
    totalAttempts--;
    feedbackEl.textContent = `❌ خطأ! المحاولات المتبقية: ${totalAttempts}`;
    feedbackEl.style.color = "red";
    playResultSound(wrongSound);

    if (totalAttempts <= 0) {
      gameOver();
    }
  }
}

function gameOver() {
  questionEl.textContent = "💀 Game Over!";
  counterEl.textContent = "";
  optionsEl.innerHTML = "";
  feedbackEl.textContent = `خسرت! جبت ${score} من ${questions.length}`;
  attemptsEl.textContent = "";

  setTimeout(() => {
    // إعادة التشغيل
    currentQuestion = 0;
    score = 0;
    totalAttempts = 3;
    showQuestion();
  }, 2500);
}

function endGame() {
  questionEl.textContent = "🎉 مبروك خلصت!";
  counterEl.textContent = "";
  optionsEl.innerHTML = "";
  feedbackEl.textContent = `نقطتك: ${score} من ${questions.length}`;
  attemptsEl.textContent = "";
}

// أول سؤال
window.onload = () => {
  showQuestion();
  bgMusic.play().then(() => { musicStarted = true; }).catch(() => { });
};


import { db } from "./index";
import { tracks, lessons, exercises } from "./schema";

async function seed() {
  const trackData = [
    {
      title: "أساسيات البرمجة",
      slug: "programming-basics",
      description: "تعلم أساسيات البرمجة من الصفر: المتغيرات، الشروط، الحلقات، والدوال.",
      icon: "Code2",
      color: "#3b82f6",
      order: 1,
    },
    {
      title: "JavaScript",
      slug: "javascript",
      description: "تعلم لغة JavaScript الشهيرة لبناء مواقع وتطبيقات ويب تفاعلية.",
      icon: "FileCode",
      color: "#f59e0b",
      order: 2,
    },
    {
      title: "HTML & CSS",
      slug: "html-css",
      description: "تعلم بناء صفحات الويب وتصميمها باستخدام HTML و CSS.",
      icon: "Layout",
      color: "#ef4444",
      order: 3,
    },
    {
      title: "Python",
      slug: "python",
      description: "تعلم Python: لغة سهلة وقوية للذكاء الاصطناعي والبيانات والأتمتة.",
      icon: "Terminal",
      color: "#10b981",
      order: 4,
    },
  ];

  const insertedTracks = await db.insert(tracks).values(trackData).returning();

  const basicsTrack = insertedTracks.find(t => t.slug === "programming-basics")!;
  const jsTrack = insertedTracks.find(t => t.slug === "javascript")!;
  const htmlTrack = insertedTracks.find(t => t.slug === "html-css")!;
  const pyTrack = insertedTracks.find(t => t.slug === "python")!;

  const lessonsData = [
    // Basics
    {
      trackId: basicsTrack.id,
      title: "ما هي البرمجة؟",
      slug: "what-is-programming",
      description: "تعريف البرمجة وأهميتها في عالمنا اليوم.",
      content: `
# ما هي البرمجة؟

البرمجة هي عملية كتابة تعليمات للحاسوب لتنفيذ مهام محددة. هذه التعليمات تُكتب بلغات برمجة يفهمها الحاسوب.

## لماذا نتعلم البرمجة؟
- **حل المشكلات**: البرمجة تعلمك التفكير المنطقي.
- **الفرص الوظيفية**: مطلوبة في كل المجالات تقريباً.
- **الإبداع**: يمكنك بناء أي شيء تتخيله.

## أول كود لك
في JavaScript، يمكنك طباعة رسالة بهذا الشكل:
\`\`\`javascript
console.log("مرحباً بالعالم!");
\`\`\`
جرب الكود في المحرر!
      `,
      code: `console.log("مرحباً بالعالم!");`,
      language: "javascript",
      order: 1,
      difficulty: "beginner",
    },
    {
      trackId: basicsTrack.id,
      title: "المتغيرات والأنواع",
      slug: "variables-and-types",
      description: "تعلم كيفية تخزين البيانات في المتغيرات.",
      content: `
# المتغيرات والأنواع

المتغيرات هي صناديق نخزن فيها البيانات.

## أنواع البيانات الأساسية
- **string**: النصوص مثل "مرحباً"
- **number**: الأرقام مثل 42
- **boolean**: صحيح أو خطأ (true/false)

## أمثلة
\`\`\`javascript
let name = "أحمد";
let age = 25;
let isStudent = true;

console.log(name, age, isStudent);
\`\`\`
      `,
      code: `let name = "أحمد";
let age = 25;
let isStudent = true;

console.log(name, age, isStudent);`,
      language: "javascript",
      order: 2,
      difficulty: "beginner",
    },
    {
      trackId: basicsTrack.id,
      title: "الشروط if/else",
      slug: "conditions",
      description: "اتخاذ قرارات في البرنامج باستخدام الشروط.",
      content: `
# الشروط if/else

الشروط تسمح للبرنامج باتخاذ قرارات.

## البنية الأساسية
\`\`\`javascript
if (الشرط) {
  // تنفيذ إذا تحقق
} else {
  // تنفيذ إذا لم يتحقق
}
\`\`\`

## مثال
\`\`\`javascript
let age = 18;

if (age >= 18) {
  console.log("أنت بالغ");
} else {
  console.log("أنت قاصر");
}
\`\`\`
      `,
      code: `let age = 18;

if (age >= 18) {
  console.log("أنت بالغ");
} else {
  console.log("أنت قاصر");
}`,
      language: "javascript",
      order: 3,
      difficulty: "beginner",
    },
    {
      trackId: basicsTrack.id,
      title: "الحلقات Loops",
      slug: "loops",
      description: "تكرار العمليات باستخدام for و while.",
      content: `
# الحلقات Loops

الحلقات تكرر كوداً عدة مرات.

## for loop
\`\`\`javascript
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
\`\`\`

## while loop
\`\`\`javascript
let i = 1;
while (i <= 5) {
  console.log(i);
  i++;
}
\`\`\`
      `,
      code: `for (let i = 1; i <= 5; i++) {
  console.log(i);
}`,
      language: "javascript",
      order: 4,
      difficulty: "beginner",
    },
    {
      trackId: basicsTrack.id,
      title: "الدوال Functions",
      slug: "functions",
      description: "تعلم كيفية إنشاء دوال قابلة لإعادة الاستخدام.",
      content: `
# الدوال Functions

الدوال تجمع أكواداً لإعادة استخدامها.

## البنية
\`\`\`javascript
function اسم_الدالة(المعاملات) {
  // الكود
  return النتيجة;
}
\`\`\`

## مثال
\`\`\`javascript
function greet(name) {
  return "مرحباً " + name;
}

console.log(greet("أحمد"));
\`\`\`
      `,
      code: `function greet(name) {
  return "مرحباً " + name;
}

console.log(greet("أحمد"));
console.log(greet("سارة"));`,
      language: "javascript",
      order: 5,
      difficulty: "beginner",
    },
    // JavaScript
    {
      trackId: jsTrack.id,
      title: "مقدمة في JavaScript",
      slug: "js-intro",
      description: "أول خطوة في عالم JavaScript.",
      content: `
# مقدمة في JavaScript

JavaScript هي لغة برمجة تُستخدم لبناء مواقع ويب تفاعلية.

## أمثلة
\`\`\`javascript
// تعريف متغير
let message = "مرحباً من JavaScript!";
console.log(message);
\`\`\`
      `,
      code: `let message = "مرحباً من JavaScript!";
console.log(message);`,
      language: "javascript",
      order: 1,
      difficulty: "beginner",
    },
    {
      trackId: jsTrack.id,
      title: "الدوال السهمية",
      slug: "arrow-functions",
      description: "طريقة حديثة لكتابة الدوال في JavaScript.",
      content: `
# الدوال السهمية Arrow Functions

\`\`\`javascript
const add = (a, b) => a + b;
console.log(add(3, 4));
\`\`\`
      `,
      code: `const add = (a, b) => a + b;
console.log(add(3, 4));`,
      language: "javascript",
      order: 2,
      difficulty: "beginner",
    },
    {
      trackId: jsTrack.id,
      title: "المصفوفات Arrays",
      slug: "arrays",
      description: "تخزين مجموعة من القيم في مصفوفة.",
      content: `
# المصفوفات Arrays

\`\`\`javascript
let fruits = ["تفاح", "موز", "برتقال"];
console.log(fruits[0]);
fruits.push("عنب");
console.log(fruits);
\`\`\`
      `,
      code: `let fruits = ["تفاح", "موز", "برتقال"];
console.log(fruits[0]);
fruits.push("عنب");
console.log(fruits);`,
      language: "javascript",
      order: 3,
      difficulty: "beginner",
    },
    {
      trackId: jsTrack.id,
      title: "الكائنات Objects",
      slug: "objects",
      description: "تخزين بيانات منظمة في كائنات.",
      content: `
# الكائنات Objects

\`\`\`javascript
let person = {
  name: "أحمد",
  age: 25,
  city: "الرياض"
};

console.log(person.name);
\`\`\`
      `,
      code: `let person = {
  name: "أحمد",
  age: 25,
  city: "الرياض"
};

console.log(person.name);
console.log(person.age);`,
      language: "javascript",
      order: 4,
      difficulty: "beginner",
    },
    // HTML & CSS
    {
      trackId: htmlTrack.id,
      title: "مقدمة في HTML",
      slug: "html-intro",
      description: "تعلم بنية صفحات الويب.",
      content: `
# مقدمة في HTML

HTML هي لغة ترميز تبني هيكل صفحات الويب.

## العناصر الأساسية
\`\`\`html
<h1>عنوان رئيسي</h1>
<p>هذه فقرة نصية.</p>
<button>زر</button>
\`\`\`
      `,
      code: `<h1>مرحباً بالعالم!</h1>
<p>هذه أول صفحة ويب لي.</p>
<button>اضغط هنا</button>`,
      language: "html",
      order: 1,
      difficulty: "beginner",
    },
    {
      trackId: htmlTrack.id,
      title: "تنسيق النصوص",
      slug: "text-formatting",
      description: "تنسيق النصوص في HTML.",
      content: `
# تنسيق النصوص

\`\`\`html
<strong>نص عريض</strong>
<em>نص مائل</em>
<br>
<span style="color: red;">نص أحمر</span>
\`\`\`
      `,
      code: `<h1>تنسيق النصوص</h1>
<p><strong>هذا نص عريض</strong></p>
<p><em>هذا نص مائل</em></p>
<p style="color: blue;">هذا نص باللون الأزرق</p>`,
      language: "html",
      order: 2,
      difficulty: "beginner",
    },
    {
      trackId: htmlTrack.id,
      title: "مقدمة في CSS",
      slug: "css-intro",
      description: "تعلم تنسيق صفحات الويب باستخدام CSS.",
      content: `
# مقدمة في CSS

CSS تضيف الألوان والتنسيق لصفحات HTML.

## أمثلة
\`\`\`css
body {
  background: #f0f0f0;
  font-family: Arial;
}
h1 {
  color: blue;
}
\`\`\`
      `,
      code: `body {
  background: #f0f0f0;
  font-family: Arial, sans-serif;
}

h1 {
  color: #2563eb;
  text-align: center;
}

p {
  color: #374151;
  font-size: 18px;
}`,
      language: "css",
      order: 3,
      difficulty: "beginner",
    },
    // Python
    {
      trackId: pyTrack.id,
      title: "مقدمة في Python",
      slug: "python-intro",
      description: "أول خطوة في عالم Python.",
      content: `
# مقدمة في Python

Python لغة سهلة القراءة وقوية.

## أول كود
\`\`\`python
print("مرحباً بالعالم!")
\`\`\`
      `,
      code: `print("مرحباً بالعالم!")
name = "أحمد"
print("مرحباً", name)`,
      language: "python",
      order: 1,
      difficulty: "beginner",
    },
    {
      trackId: pyTrack.id,
      title: "المتغيرات في Python",
      slug: "python-variables",
      description: "تعلم المتغيرات وأنواع البيانات في Python.",
      content: `
# المتغيرات في Python

\`\`\`python
name = "أحمد"
age = 25
is_student = True

print(name, age, is_student)
\`\`\`
      `,
      code: `name = "أحمد"
age = 25
is_student = True

print("الاسم:", name)
print("العمر:", age)`,
      language: "python",
      order: 2,
      difficulty: "beginner",
    },
    {
      trackId: pyTrack.id,
      title: "الشروط في Python",
      slug: "python-conditions",
      description: "استخدام if/else في Python.",
      content: `
# الشروط في Python

\`\`\`python
age = 20

if age >= 18:
    print("أنت بالغ")
else:
    print("أنت قاصر")
\`\`\`
      `,
      code: `age = 20

if age >= 18:
    print("أنت بالغ")
else:
    print("أنت قاصر")`,
      language: "python",
      order: 3,
      difficulty: "beginner",
    },
    {
      trackId: pyTrack.id,
      title: "الحلقات في Python",
      slug: "python-loops",
      description: "تكرار العمليات باستخدام for.",
      content: `
# الحلقات في Python

\`\`\`python
for i in range(1, 6):
    print(i)
\`\`\`
      `,
      code: `for i in range(1, 6):
    print(i)

fruits = ["تفاح", "موز", "برتقال"]
for fruit in fruits:
    print(fruit)`,
      language: "python",
      order: 4,
      difficulty: "beginner",
    },
  ];

  const insertedLessons = await db.insert(lessons).values(lessonsData).returning();

  const exercisesData = [
    {
      lessonId: insertedLessons.find(l => l.slug === "what-is-programming")!.id,
      title: "اطبع رسالة ترحيب",
      instructions: "اكتب كود يطبع: مرحباً بك في عالم البرمجة!",
      starterCode: `// اكتب الكود هنا`,
      solution: `console.log("مرحباً بك في عالم البرمجة!");`,
      testCases: [{ type: "output", expected: "مرحباً بك في عالم البرمجة!" }],
      order: 1,
    },
    {
      lessonId: insertedLessons.find(l => l.slug === "variables-and-types")!.id,
      title: "تعريف متغيرات",
      instructions: "عرف متغير name بقيمة 'سارة' واطبعه.",
      starterCode: `// عرف المتغير هنا`,
      solution: `let name = "سارة";
console.log(name);`,
      testCases: [{ type: "output", expected: "سارة" }],
      order: 1,
    },
    {
      lessonId: insertedLessons.find(l => l.slug === "conditions")!.id,
      title: "فحص الدرجة",
      instructions: "إذا كانت الدرجة >= 60 اطبع 'ناجح' وإلا 'راسب'.",
      starterCode: `let score = 75;
// اكتب الشرط هنا`,
      solution: `let score = 75;
if (score >= 60) {
  console.log("ناجح");
} else {
  console.log("راسب");
}`,
      testCases: [{ type: "output", expected: "ناجح" }],
      order: 1,
    },
    {
      lessonId: insertedLessons.find(l => l.slug === "loops")!.id,
      title: "حلقة الأرقام الزوجية",
      instructions: "اطبع الأرقام الزوجية من 2 إلى 10.",
      starterCode: `// اكتب الحلقة هنا`,
      solution: `for (let i = 2; i <= 10; i += 2) {
  console.log(i);
}`,
      testCases: [{ type: "output", expected: "2\n4\n6\n8\n10" }],
      order: 1,
    },
    {
      lessonId: insertedLessons.find(l => l.slug === "functions")!.id,
      title: "دالة الجمع",
      instructions: "أنشئ دالة add تأخذ رقمين وتعيد مجموعهما.",
      starterCode: `// أنشئ الدالة هنا`,
      solution: `function add(a, b) {
  return a + b;
}
console.log(add(5, 3));`,
      testCases: [{ type: "output", expected: "8" }],
      order: 1,
    },
    {
      lessonId: insertedLessons.find(l => l.slug === "html-intro")!.id,
      title: "صفحة ترحيب",
      instructions: "أنشئ عنوان h1 يقول 'أهلاً وسهلاً' وفقرة p تقول 'هذه صفحتي الأولى'.",
      starterCode: `<!-- اكتب HTML هنا -->`,
      solution: `<h1>أهلاً وسهلاً</h1>
<p>هذه صفحتي الأولى</p>`,
      testCases: [{ type: "contains", expected: "<h1>" }],
      order: 1,
    },
    {
      lessonId: insertedLessons.find(l => l.slug === "python-intro")!.id,
      title: "طباعة الاسم",
      instructions: "اكتب كود يطبع: اسمي هو محمد",
      starterCode: `# اكتب الكود هنا`,
      solution: `print("اسمي هو محمد")`,
      testCases: [{ type: "output", expected: "اسمي هو محمد" }],
      order: 1,
    },
  ];

  await db.insert(exercises).values(exercisesData);

  console.log("✅ Seeded successfully!");
}

seed().catch(console.error);

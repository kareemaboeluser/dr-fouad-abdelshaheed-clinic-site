import './style.css';

const days = [
  { d: 'السبت', t: '6:00 – 9:00 مساءً', off: false },
  { d: 'الأحد', t: 'مغلق', off: true },
  { d: 'الاثنين', t: '6:00 – 9:00 مساءً', off: false },
  { d: 'الثلاثاء', t: '6:00 – 9:00 مساءً', off: false },
  { d: 'الأربعاء', t: '6:00 – 9:00 مساءً', off: false },
  { d: 'الخميس', t: '6:00 – 9:00 مساءً', off: false },
  { d: 'الجمعة', t: 'مغلق', off: true },
];

const services: [string, string][] = [
  ['جراحة أورام الثدي وإعادة الترميم', 'Breast cancer surgery and reconstruction'],
  ['جراحة أورام الجهاز الهضمي', 'G I T cancer surgery'],
  ['جراحة الكبد والمرارة', 'Hepatobiliary surgery'],
  ['جراحة البنكرياس', 'Pancreatic surgery'],
  ['جراحة أورام الرأس والرقبة', 'Head and neck surgery'],
  ['جراحة الغدد الصماء', 'Endocrinology surgery'],
  ['جراحة المسالك البولية', 'Genitourinary tract surgery'],
];

const profile = [
  'استشاري معتمد في جراحة الأورام وجراحة المناظير.',
  'ممارسة مستقلة في القاهرة منذ عام 1999.',
  'خلفية أكاديمية في الطب المبني على الدليل.',
];

const num = (n: number) => String(n).padStart(2, '0');

function item([ar, en]: [string, string], i: number) {
  return `<div class="item"><span class="n">${num(i + 1)}</span><div><h3>${ar}</h3><p>${en}</p></div></div>`;
}

const html = `
<div class="wrap">
  <header class="mast">
    <div class="letterhead">
      <p class="kicker"><b>عيادة جراحة الأورام والمناظير</b> · القاهرة</p>
      <h1 class="name">فؤاد عبد الشهيد</h1>
      <p class="role-ar">أستاذ جراحة الأورام — معهد الأورام القومي، جامعة القاهرة</p>
      <p class="role-en"><span class="lat">Fouad Abdelshaheed · Professor of Surgical Oncology · N.C.I., Cairo University</span></p>
    </div>
  </header>

  <section class="week-sec">
    <div class="sec-label"><h2>مواعيد العيادة</h2><span class="fill"></span><span class="en lat">Clinic hours</span></div>
    <div class="week">
      ${days.map((d) => `<div class="day${d.off ? ' off' : ''}"><span class="d">${d.d}</span><span class="t">${d.t}</span></div>`).join('')}
    </div>
  </section>

  <section class="svc-sec">
    <div class="sec-label"><h2>الخدمات</h2><span class="fill"></span><span class="en lat">Services</span></div>
    <div class="svc">
      <div class="svc-col">${services.slice(0, 4).map((s, i) => item(s, i)).join('')}</div>
      <div class="svc-col">${services.slice(4).map((s, i) => item(s, i + 4)).join('')}</div>
    </div>
  </section>

  <section class="prof-sec">
    <div class="sec-label"><h2>نبذة</h2><span class="fill"></span><span class="en lat">Profile</span></div>
    <div class="prof">
      <p class="prof-lead">جراحة الأورام والمناظير،<br>منذ عام 1999.</p>
      <ul>${profile.map((p) => `<li>${p}</li>`).join('')}</ul>
    </div>
  </section>

  <section class="contact">
    <div class="cgrid">
      <div class="addr">
        <span class="lbl lat">Address</span>
        <p>6 شارع محمود حافظ، ميدان سفير، مصر الجديدة، القاهرة.</p>
      </div>
      <div>
        <span class="lbl lat">Appointments</span>
        <p class="tel"><span class="lat">0122 365 7022</span></p>
        <p class="call-note">اتصل بالعيادة لحجز موعد.</p>
      </div>
    </div>
  </section>

  <footer class="foot">
    <p>هذه صفحة عرض غير رسمية أعدّها فريق <span class="lat">Instinct</span> لتقديم تصميم مقترح، وليست الموقع الرسمي للعيادة. الاسم والتخصص والعنوان والهاتف والمواعيد والخدمات منشورة على موقع العيادة.</p>
    <p><span class="lat">Demo build 28 · unofficial design proposal</span></p>
  </footer>
</div>
`;

document.getElementById('root')!.innerHTML = html;

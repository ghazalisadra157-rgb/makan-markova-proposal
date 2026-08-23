'use client';

import { useEffect, useState } from 'react';

const scenes = [
  { id: 'opening', label: 'آغاز' },
  { id: 'vision', label: 'چشم‌انداز' },
  { id: 'outcomes', label: 'دستاوردها' },
  { id: 'model', label: 'مدل همکاری' },
  { id: 'content', label: 'تولید محتوا' },
  { id: 'environment', label: 'تبلیغات محیطی' },
  { id: 'events', label: 'رویداد و ووچر' },
  { id: 'makan-role', label: 'نقش ماکان' },
  { id: 'framework', label: 'چارچوب اجرا' },
  { id: 'next', label: 'گام بعدی' },
];

const pagesBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const asset = (path: string) => `${pagesBasePath}${path}`;

function scrollToScene(index: number) {
  document.getElementById(scenes[index]?.id)?.scrollIntoView({ behavior: 'smooth' });
}

function Caption({ children }: { children: React.ReactNode }) {
  return <figcaption>{children}</figcaption>;
}

export default function Home() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('.scene')];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = sections.indexOf(entry.target as HTMLElement);
          setActive(index);
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.55 });
    sections.forEach((section) => observer.observe(section));

    const onKey = (event: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowLeft', 'PageDown', ' '].includes(event.key)) {
        event.preventDefault(); scrollToScene(Math.min(active + 1, scenes.length - 1));
      }
      if (['ArrowUp', 'ArrowRight', 'PageUp'].includes(event.key)) {
        event.preventDefault(); scrollToScene(Math.max(active - 1, 0));
      }
      if (event.key === 'Home') scrollToScene(0);
      if (event.key === 'End') scrollToScene(scenes.length - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => { observer.disconnect(); window.removeEventListener('keydown', onKey); };
  }, [active]);

  return (
    <main className="deck" dir="rtl">
      <nav className="scene-nav" aria-label="فهرست بخش‌های ارائه">
        <span className="counter">{String(active + 1).padStart(2, '0')} / {String(scenes.length).padStart(2, '0')}</span>
        <div className="nav-dots">
          {scenes.map((scene, index) => (
            <button key={scene.id} className={active === index ? 'active' : ''} onClick={() => scrollToScene(index)} aria-label={scene.label} title={scene.label} />
          ))}
        </div>
      </nav>

      <section className="scene scene-cover is-visible" id="opening">
        <img className="cover-image slow-zoom" src={asset('/club-aerial-clean.png')} alt="نمای هوایی باشگاه سوارکاری ماکان" />
        <div className="cover-wash" />
        <div className="cover-copy motion">
          <span className="kicker">پیشنهاد همکاری تجاری</span>
          <h1>ماکان <i>×</i> مارکووا</h1>
          <p>همکاری تهاتری، تولید محتوا و اسپانسرینگ محیطی</p>
        </div>
        <div className="cover-logos motion delay-2">
          <img src={asset('/makan-logo.png')} alt="لوگوی ماکان" /><span /><img src={asset('/markova-logo.jpg')} alt="لوگوی مارکووا" />
        </div>
        <button className="scroll-cue" onClick={() => scrollToScene(1)} aria-label="رفتن به بخش بعد">↓</button>
      </section>

      <section className="scene editorial cream" id="vision">
        <div className="editorial-copy motion">
          <span className="chapter">۰۱ / چشم‌انداز همکاری</span>
          <h2>ماکان، محور روایت.<br />مارکووا، شریک خلاق.</h2>
          <p>یک همکاری دوسویه برای ساخت تجربه‌ای باکیفیت و اثرگذار؛ با تمرکز بر هویت باشگاه و حضور هدفمند مارکووا در جایگاه اسپانسر پوشاک مردانه.</p>
          <small>پیشنهاد اولیه برای آغاز مذاکره</small>
        </div>
        <figure className="editorial-media cutout motion delay-1">
          <img src={asset('/entrance-mockup.png')} alt="ماکاپ حضور مشترک در ورودی باشگاه" />
          <Caption>ورودی باشگاه / تصویر پیشنهادی حضور مشترک</Caption>
        </figure>
      </section>

      <section className="scene split jade" id="outcomes">
        <figure className="full-media motion"><img src={asset('/club-aerial-wide-clean.png')} alt="نمای هوایی مجموعه ماکان" /></figure>
        <div className="split-copy motion delay-1">
          <span className="chapter light">۰۲ / دستاوردهای مورد انتظار</span>
          <h2>یک هویت منسجم،<br />در تمام نقاط تماس.</h2>
          <ol className="number-list">
            <li><b>تصویر حرفه‌ای</b><span>مجموعه‌ای قابل استفاده برای معرفی باشگاه و تجربه سوارکاری</span></li>
            <li><b>محیط یکپارچه</b><span>ارتقای کیفیت بصری باشگاه، مسابقات و رویدادها</span></li>
            <li><b>ارزش برای مخاطب</b><span>مزایای اختصاصی برای مهمانان، برندگان و مدیریت</span></li>
          </ol>
        </div>
      </section>

      <section className="scene editorial nude" id="model">
        <div className="editorial-copy motion">
          <span className="chapter">۰۳ / مدل همکاری</span>
          <h2>ارزش، به‌جای مبادله‌ی صرف.</h2>
          <p>مارکووا تولید محتوا، طراحی محیطی، پشتیبانی رویداد و مزایای خرید را فراهم می‌کند. ماکان نیز فضای تبلیغاتی، دسترسی تولید و امکان ارتباط رضایت‌محور با جامعه مشتریان را در اختیار همکاری قرار می‌دهد.</p>
          <div className="exchange"><span>توان خلاق مارکووا</span><i>⇄</i><span>ظرفیت محیطی ماکان</span></div>
        </div>
        <figure className="editorial-media collage motion delay-1">
          <img src={asset('/arena-lounge-clean.png')} alt="نمای واقعی مانژ و فضای باشگاه" />
          <img src={asset('/entrance-mockup.png')} alt="ماکاپ ورودی باشگاه" />
          <Caption>همکاری تهاتری / منفعت متقابل</Caption>
        </figure>
      </section>

      <section className="scene editorial cream reverse" id="content">
        <div className="editorial-copy motion">
          <span className="chapter">۰۴ / تولید محتوای تصویری</span>
          <h2>قصه‌ی ماکان،<br />با قاب حرفه‌ای.</h2>
          <ul className="clean-list">
            <li>عکاسی و فیلم‌برداری از لوکیشن، اسب‌ها و فعالیت‌های سوارکاری</li>
            <li>تولید ویدئو و تصاویر تبلیغاتی با محوریت باشگاه ماکان</li>
            <li>حضور کنترل‌شده مارکووا از طریق پوشاک، مدل و لوگو</li>
            <li>تدوین زبان بصری هر تولید با حفظ جایگاه اصلی ماکان</li>
          </ul>
        </div>
        <figure className="editorial-media portrait-stack motion delay-1">
          <img src={asset('/arena-rail-clean.png')} alt="نمای واقعی مانژ ماکان" />
          <img src={asset('/club-ground-clean.png')} alt="محوطه واقعی باشگاه ماکان" />
          <Caption>لوکیشن واقعی / پایه‌ی تولیدات آینده</Caption>
        </figure>
      </section>

      <section className="scene showcase" id="environment">
        <img className="showcase-bg slow-zoom" src={asset('/arena-banners.png')} alt="ماکاپ بنرهای محیطی پیرامون مانژ" />
        <div className="showcase-shade" />
        <div className="showcase-copy motion">
          <span className="chapter light">۰۵ / تبلیغات محیطی</span>
          <h2>حضور برند، بخشی از خودِ فضا.</h2>
          <p>طراحی بیلبورد ورودی، ردیف بنرهای پیرامون مانژ و اقلام رویدادی با تصاویر اختصاصی ماکان و حضور ثانویه مارکووا به‌عنوان اسپانسر.</p>
          <div className="tag-row"><span>ورودی</span><span>محوطه</span><span>مانژ</span><span>رویداد</span></div>
        </div>
      </section>

      <section className="scene editorial wine" id="events">
        <div className="editorial-copy light-copy motion">
          <span className="chapter gold">۰۶ / رویداد و مزایای مخاطبان</span>
          <h2>ارزش ملموس،<br />بعد از تجربه.</h2>
          <p>ووچرهای خرید برای مهمانان و شرکت‌کنندگان، امتیاز ویژه برای برندگان و شرایط VIP برای مدیریت؛ متناسب با هر مسابقه یا کمپین مشترک.</p>
          <div className="voucher-points"><b>مهمانان</b><b>شرکت‌کنندگان</b><b>برندگان</b><b>مدیریت VIP</b></div>
        </div>
        <figure className="editorial-media event-combo motion delay-1">
          <img src={asset('/event-branding.png')} alt="ماکاپ هویت محیطی رویداد و جایگاه برندگان" />
          <img src={asset('/voucher-concept.png')} alt="کانسپت ووچر مشترک ماکان و مارکووا" />
          <Caption>هویت رویداد + تجربه‌ی ووچر</Caption>
        </figure>
      </section>

      <section className="scene editorial cream reverse" id="makan-role">
        <div className="editorial-copy motion">
          <span className="chapter">۰۷ / نقش باشگاه ماکان</span>
          <h2>فضا، دسترسی<br />و همراهی اجرایی.</h2>
          <ul className="clean-list numbered">
            <li>امتیاز حضور محیطی و انحصار حوزه پوشاک مردانه</li>
            <li>دسترسی هماهنگ‌شده به لوکیشن، اسب‌ها و فضاهای سوارکاری</li>
            <li>همکاری برای حضور تیم تولید، مدل‌ها و پوشاک مارکووا</li>
            <li>انتشار مشترک محتوای نهاییِ تأییدشده</li>
            <li>ارتباط با مشتریانی که رضایت معتبر اعلام کرده‌اند</li>
          </ul>
        </div>
        <figure className="editorial-media cutout motion delay-1">
          <img src={asset('/club-ground-clean.png')} alt="محوطه باشگاه ماکان" />
          <Caption>زیرساخت واقعی ماکان / بستر اجرای همکاری</Caption>
        </figure>
      </section>

      <section className="scene framework jade" id="framework">
        <div className="framework-head motion">
          <span className="chapter light">۰۸ / چارچوب اجرا و تأیید</span>
          <h2>هر خروجی، با توافق روشن.</h2>
          <p>پیش از انتشار محتوا یا نصب هر تبلیغ، نمایندگان دو مجموعه طرح نهایی را تأیید می‌کنند.</p>
        </div>
        <div className="principles motion delay-1">
          <article><em>01</em><h3>ماکان، برند اصلی</h3><p>تمام سناریوها با محوریت هویت، فضا و تجربه باشگاه ساخته می‌شوند.</p></article>
          <article><em>02</em><h3>استفاده کنترل‌شده</h3><p>نام، لوگو، تصاویر و دارایی‌های هر طرف فقط در محدوده همکاری استفاده می‌شود.</p></article>
          <article><em>03</em><h3>پیوست اجرایی مستقل</h3><p>خروجی‌ها، زمان‌بندی، هزینه‌ها و مسئولیت‌های هر مرحله جداگانه ثبت می‌شوند.</p></article>
          <article><em>04</em><h3>موارد قابل مذاکره</h3><p>مدت، ابعاد تبلیغات، تعداد محتوا، ارزش ووچرها و حقوق استفاده نهایی می‌شوند.</p></article>
        </div>
      </section>

      <section className="scene closing" id="next">
        <img className="closing-bg slow-zoom" src={asset('/club-aerial-clean.png')} alt="نمای هوایی باشگاه ماکان" />
        <div className="closing-shade" />
        <div className="closing-copy motion">
          <span className="chapter light">۰۹ / گام‌های بعدی</span>
          <h2>از تصویر مشترک،<br />تا اجرای مشترک.</h2>
          <div className="next-steps">
            <span><b>۱</b>جلسه جمع‌بندی اهداف</span><span><b>۲</b>بازدید و تعیین جانمایی</span><span><b>۳</b>تأیید پیوست مرحله نخست</span><span><b>۴</b>امضای قرارداد نهایی</span>
          </div>
          <div className="closing-brand"><img src={asset('/makan-logo.png')} alt="ماکان" /><i>×</i><img src={asset('/markova-logo.jpg')} alt="مارکووا" /></div>
        </div>
      </section>
    </main>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Clock3, MapPin, MessageCircle } from "lucide-react";
import { StructuredData } from "../components/StructuredData";

type Lang = "en" | "ar" | "tr";
type Stop = { time: string; en: string; ar: string; tr: string };
type Tour = {
  title: Record<Lang,string>;
  intro: Record<Lang,string>;
  highlights: Record<Lang,string[]>;
  schedule: Stop[];
  note: Record<Lang,string>;
  duration: Record<Lang,string>;
  start: string;
  end: string;
};

const tours: Record<string,Tour> = {
  giza: {
    title: { en:"Giza Pyramids & Grand Egyptian Museum", ar:"أهرامات الجيزة والمتحف المصري الكبير", tr:"Gize Piramitleri ve Büyük Mısır Müzesi" },
    intro: {
      en:"A full-day introduction to the Giza Plateau and the story of ancient Egypt, followed by a guided visit to the Grand Egyptian Museum. The order and pace can be adjusted to site conditions and your interests.",
      ar:"يوم كامل لاكتشاف هضبة الجيزة وحكاية الحضارة المصرية القديمة، ثم زيارة المتحف المصري الكبير مع شرح لأهم مقتنياته. يمكن تعديل ترتيب الزيارة وسرعتها حسب ظروف الموقع واهتماماتك.",
      tr:"Gize Platosu’nu ve Antik Mısır’ın hikâyesini keşfedeceğiniz, ardından Büyük Mısır Müzesi’nde seçkin eserleri tanıyacağınız tam günlük bir gezi. Sıralama ve tempo, saha koşullarına ve ilgi alanlarınıza göre uyarlanabilir."
    },
    highlights: {
      en:["The Great Pyramid of Khufu and the Giza pyramid landscape","The panoramic viewpoint for memorable photos","The Great Sphinx and the Valley Temple","The Grand Egyptian Museum and its major highlights"],
      ar:["الهرم الأكبر للملك خوفو ومشهد أهرامات الجيزة","منطقة التصوير البانورامي","تمثال أبو الهول ومعبد الوادي","المتحف المصري الكبير وأبرز القطع الأثرية"],
      tr:["Khufu’nun Büyük Piramidi ve Gize piramitleri","Panoramik fotoğraf noktası","Büyük Sfenks ve Vadi Tapınağı","Büyük Mısır Müzesi’nin önemli eserleri"]
    },
    schedule:[
      {time:"09:00",en:"Pickup from your hotel in Cairo or Giza.",ar:"التحرك من الفندق في القاهرة أو الجيزة.",tr:"Kahire veya Gize’deki otelinizden hareket."},
      {time:"09:30",en:"Arrive at the Giza Plateau. Introduction to the three pyramids and the history of the Old Kingdom.",ar:"الوصول إلى هضبة الجيزة ومقدمة عن الأهرامات الثلاثة وتاريخ الدولة القديمة.",tr:"Gize Platosu’na varış; üç piramit ve Eski Krallık hakkında giriş."},
      {time:"10:00",en:"Explore the pyramid area and learn about the builders, construction theories and royal funerary beliefs.",ar:"استكشاف منطقة الأهرامات والتعرف على بنائها والملوك والمعتقدات الجنائزية.",tr:"Piramit alanını keşfedin; inşaat, yapım teorileri ve kraliyet cenaze inançlarını öğrenin."},
      {time:"11:15",en:"Panoramic viewpoint: time for photographs and an overview of the Giza landscape.",ar:"التوقف عند نقطة التصوير البانورامي لالتقاط الصور ومشاهدة الأهرامات من أعلى.",tr:"Panoramik fotoğraf noktası: fotoğraf ve Gize manzarasını izleme."},
      {time:"11:45",en:"Visit the Great Sphinx and the Valley Temple; discover their connection with King Khafre.",ar:"زيارة أبو الهول ومعبد الوادي والتعرف على ارتباطهما بالملك خفرع.",tr:"Büyük Sfenks ve Vadi Tapınağı’nı ziyaret ederek Kefren ile bağlantılarını öğrenin."},
      {time:"12:45",en:"Lunch break (meal not included unless agreed in advance).",ar:"استراحة للغداء (غير شامل إلا إذا تم الاتفاق مسبقاً).",tr:"Öğle yemeği molası (önceden anlaşılmadıkça yemek dahil değildir)."},
      {time:"13:45",en:"Transfer to the Grand Egyptian Museum.",ar:"الانتقال إلى المتحف المصري الكبير.",tr:"Büyük Mısır Müzesi’ne transfer."},
      {time:"14:00–16:30",en:"Guided museum visit, exploring selected masterpieces and the story of ancient Egyptian civilization.",ar:"جولة إرشادية داخل المتحف للتعرف على مجموعة مختارة من روائعه وتاريخ الحضارة المصرية.",tr:"Seçkin eserler ve Antik Mısır uygarlığının hikâyesi eşliğinde rehberli müze gezisi."},
      {time:"17:00",en:"End of the tour and drop-off.",ar:"نهاية الجولة والعودة إلى الفندق.",tr:"Turun bitişi ve otele bırakılış."}
    ],
    note:{en:"Times are approximate and may vary with traffic, opening hours and site conditions. Lunch is not included unless agreed in advance.",ar:"المواعيد تقريبية وقد تتغير حسب حركة المرور ومواعيد فتح المواقع وظروف الزيارة. الغداء غير شامل إلا إذا تم الاتفاق مسبقاً.",tr:"Saatler yaklaşık olup trafiğe, ziyaret saatlerine ve saha koşullarına göre değişebilir. Önceden anlaşılmadıkça öğle yemeği dahil değildir."},
    duration:{en:"Full day · Cairo / Giza",ar:"يوم كامل · القاهرة والجيزة",tr:"Tam gün · Kahire / Gize"},start:"09:00",end:"17:00"
  },
  "old-cairo": {
    title:{en:"Saladin Citadel & Old Cairo",ar:"قلعة صلاح الدين ومصر القديمة",tr:"Selahaddin Eyyubi Kalesi ve Eski Kahire"},
    intro:{
      en:"Discover the layers of Cairo’s religious and architectural heritage, from the early Islamic city of Fustat and the Coptic landmarks of Old Cairo to the medieval Citadel overlooking the city.",
      ar:"رحلة لاكتشاف طبقات التراث الديني والمعماري في القاهرة؛ من الفسطاط وبدايات التاريخ الإسلامي، إلى معالم القاهرة القبطية، ثم قلعة صلاح الدين المطلة على المدينة.",
      tr:"Kahire’nin dini ve mimari mirasını keşfedin: erken İslam dönemi Fustat’tan Eski Kahire’nin Kıpti yapılarına ve şehre hâkim Orta Çağ kalesine."
    },
    highlights:{
      en:["Mosque of Amr ibn al-As in Fustat","The Hanging Church","Ben Ezra Synagogue","Saladin Citadel and the Mosque of Muhammad Ali"],
      ar:["جامع عمرو بن العاص بالفسطاط","الكنيسة المعلقة","كنيس بن عزرا","قلعة صلاح الدين ومسجد محمد علي"],
      tr:["Fustat’taki Amr bin As Camii","Asma Kilise","Ben Ezra Sinagogu","Selahaddin Kalesi ve Kavalalı Mehmet Ali Paşa Camii"]
    },
    schedule:[
      {time:"09:00",en:"Pickup from your hotel.",ar:"التحرك من الفندق.",tr:"Otelinizden hareket."},
      {time:"09:30",en:"Visit the Mosque of Amr ibn al-As, one of the most important early Islamic landmarks in Egypt.",ar:"زيارة جامع عمرو بن العاص والتعرف على مكانته في بدايات التاريخ الإسلامي في مصر.",tr:"Mısır’daki erken İslam döneminin önemli yapılarından Amr bin As Camii’ni ziyaret."},
      {time:"10:30",en:"Explore the Coptic quarter and the Hanging Church, with an introduction to the history of Egypt’s Christian community.",ar:"زيارة منطقة مصر القديمة والكنيسة المعلقة، مع شرح تاريخ الوجود القبطي في مصر.",tr:"Kıpti Mahallesi ve Asma Kilise’yi keşfederek Mısır’daki Hristiyan topluluğunun tarihini öğrenin."},
      {time:"11:30",en:"Visit Ben Ezra Synagogue and learn about the Jewish heritage of Old Cairo.",ar:"زيارة كنيس بن عزرا والتعرف على جانب من التراث اليهودي في القاهرة القديمة.",tr:"Ben Ezra Sinagogu’nu ziyaret ederek Eski Kahire’nin Yahudi mirasını tanıyın."},
      {time:"12:30",en:"Lunch break (meal not included unless agreed in advance).",ar:"استراحة للغداء (غير شامل إلا إذا تم الاتفاق مسبقاً).",tr:"Öğle yemeği molası (önceden anlaşılmadıkça yemek dahil değildir)."},
      {time:"13:30",en:"Transfer to Saladin Citadel and explore its historic complex.",ar:"الانتقال إلى قلعة صلاح الدين واستكشاف مجمعها التاريخي.",tr:"Selahaddin Kalesi’ne transfer ve tarihi kompleksi keşfetme."},
      {time:"14:15",en:"Visit the Mosque of Muhammad Ali and enjoy the panoramic views over Cairo.",ar:"زيارة مسجد محمد علي والاستمتاع بالإطلالة البانورامية على القاهرة.",tr:"Kavalalı Mehmet Ali Paşa Camii’ni ziyaret edip Kahire manzarasının keyfini çıkarın."},
      {time:"16:30",en:"Begin the return transfer.",ar:"بدء رحلة العودة.",tr:"Dönüş yolculuğuna başlama."},
      {time:"17:00",en:"End of the tour and drop-off, subject to traffic.",ar:"نهاية الجولة والعودة إلى الفندق، وفقاً لحالة المرور.",tr:"Trafiğe bağlı olarak turun bitişi ve otele bırakılış."}
    ],
    note:{en:"Times are approximate and may vary with traffic, opening hours and site conditions. Lunch is not included unless agreed in advance.",ar:"المواعيد تقريبية وقد تتغير حسب حركة المرور ومواعيد فتح المواقع وظروف الزيارة. الغداء غير شامل إلا إذا تم الاتفاق مسبقاً.",tr:"Saatler yaklaşık olup trafiğe, ziyaret saatlerine ve saha koşullarına göre değişebilir. Önceden anlaşılmadıkça öğle yemeği dahil değildir."},
    duration:{en:"Full day · Cairo",ar:"يوم كامل · القاهرة",tr:"Tam gün · Kahire"},start:"09:00",end:"17:00"
  },
  alexandria:{
    title:{en:"Alexandria: Ancient City & Mediterranean",ar:"الإسكندرية: المدينة القديمة والبحر المتوسط",tr:"İskenderiye: Antik Kent ve Akdeniz"},
    intro:{
      en:"A full-day journey from Cairo to Alexandria, Egypt’s celebrated Mediterranean city. Explore its ancient underground tombs, modern library and historic sea-facing citadel.",
      ar:"رحلة يوم كامل من القاهرة إلى الإسكندرية، عروس البحر المتوسط. نكتشف سراديبها الأثرية، ومكتبتها الحديثة، وقلعتها التاريخية المطلة على البحر.",
      tr:"Mısır’ın Akdeniz kıyısındaki ünlü şehri İskenderiye’ye Kahire’den tam günlük bir yolculuk. Antik yeraltı mezarlarını, modern kütüphaneyi ve denize bakan tarihi kaleyi keşfedin."
    },
    highlights:{
      en:["Catacombs of Kom El Shoqafa","Bibliotheca Alexandrina","Qaitbay Citadel and the Mediterranean waterfront"],
      ar:["سراديب كوم الشقافة","مكتبة الإسكندرية","قلعة قايتباي والكورنيش"],
      tr:["Kom el-Şukafa Yeraltı Mezarları","İskenderiye Kütüphanesi","Kayıtbay Kalesi ve Akdeniz sahili"]
    },
    schedule:[
      {time:"07:00",en:"Depart from your hotel in Cairo for Alexandria.",ar:"التحرك من الفندق في القاهرة إلى الإسكندرية.",tr:"Kahire’deki otelinizden İskenderiye’ye hareket."},
      {time:"10:00",en:"Arrive in Alexandria and visit the Catacombs of Kom El Shoqafa, an extraordinary blend of Egyptian, Greek and Roman artistic traditions.",ar:"الوصول وزيارة سراديب كوم الشقافة، أحد أهم المواقع التي تجمع بين الفنون المصرية واليونانية والرومانية.",tr:"İskenderiye’ye varış ve Mısır, Yunan ve Roma sanat geleneklerini birleştiren Kom el-Şukafa Yeraltı Mezarları’nı ziyaret."},
      {time:"11:30",en:"Visit Bibliotheca Alexandrina and discover its role as a modern cultural landmark inspired by the ancient Library of Alexandria.",ar:"زيارة مكتبة الإسكندرية والتعرف على دورها الثقافي الحديث وصلتها برمز المكتبة القديمة.",tr:"Bibliotheca Alexandrina’yı ziyaret ederek antik İskenderiye Kütüphanesi’nden ilham alan modern kültür merkezini tanıyın."},
      {time:"13:00",en:"Lunch break (meal not included unless agreed in advance).",ar:"استراحة للغداء (غير شامل إلا إذا تم الاتفاق مسبقاً).",tr:"Öğle yemeği molası (önceden anlaşılmadıkça yemek dahil değildir)."},
      {time:"14:15",en:"Explore Qaitbay Citadel, built on the historic site associated with the ancient Lighthouse of Alexandria.",ar:"زيارة قلعة قايتباي، التي شُيدت في الموقع التاريخي المرتبط بمنارة الإسكندرية القديمة.",tr:"Antik İskenderiye Feneri ile ilişkilendirilen tarihi alanda inşa edilen Kayıtbay Kalesi’ni keşfedin."},
      {time:"16:00",en:"Enjoy time by the Mediterranean waterfront and begin moving towards the departure point.",ar:"وقت للاستمتاع بمنظر البحر المتوسط والتوجه إلى نقطة الانطلاق.",tr:"Akdeniz kıyısında vakit geçirin ve hareket noktasına doğru ilerleyin."},
      {time:"17:00",en:"Depart Alexandria for Cairo. Arrival in Cairo is expected around 20:00, depending on traffic and road conditions.",ar:"مغادرة الإسكندرية والعودة إلى القاهرة. الوصول المتوقع حوالي 20:00 حسب المرور وحالة الطريق.",tr:"İskenderiye’den Kahire’ye hareket. Trafik ve yol koşullarına bağlı olarak Kahire’ye varış yaklaşık 20:00’dir."}
    ],
    note:{en:"The return journey to Cairo starts around 17:00; arrival is expected around 20:00 depending on traffic and road conditions. Lunch is not included unless agreed in advance.",ar:"تبدأ رحلة العودة من الإسكندرية حوالي الخامسة مساءً، والوصول المتوقع للقاهرة حوالي الثامنة حسب المرور وحالة الطريق. الغداء غير شامل إلا إذا تم الاتفاق مسبقاً.",tr:"Kahire’ye dönüş yaklaşık 17:00’de başlar; trafik ve yol koşullarına göre varış yaklaşık 20:00’dir. Önceden anlaşılmadıkça öğle yemeği dahil değildir."},
    duration:{en:"Full day · Cairo to Alexandria",ar:"يوم كامل · من القاهرة إلى الإسكندرية",tr:"Tam gün · Kahire’den İskenderiye’ye"},start:"07:00",end:"17:00"
  }
};


const tourEditorial: Record<string, { title: string; paragraphs: string[] }> = {
  giza: {
    title: "A guided visit to the Giza Pyramids and Grand Egyptian Museum",
    paragraphs: [
      "The Giza Plateau is more than a photo stop. During the visit, we look at the landscape as a royal funerary complex, compare the three main pyramids and discuss the people, planning and beliefs behind their construction. The route also includes the Great Sphinx and the Valley Temple, where the monuments can be understood in their wider archaeological setting.",
      "At the Grand Egyptian Museum, the visit focuses on selected objects and the stories that make them meaningful, rather than rushing through every gallery. The exact museum route depends on access and opening arrangements on the day. Standard site admission, entry inside a pyramid and any special ticket are different items, so the quotation will state clearly what is included."
    ]
  },
  "old-cairo": {
    title: "Explore the layers of Old Cairo with a licensed guide",
    paragraphs: [
      "Old Cairo brings together places connected with different communities and periods of Egyptian history. At Fustat, the Mosque of Amr ibn al-As introduces the early Islamic city. In the Coptic area, the Hanging Church and nearby heritage sites offer a way to discuss the history of Egypt’s Christian communities. Ben Ezra Synagogue adds another important chapter to the story of the area.",
      "The visit continues to the Saladin Citadel, where the Mosque of Muhammad Ali and the elevated views help explain Cairo’s later history and changing skyline. Religious-site access can be affected by worship, conservation work or official opening arrangements, so the final order is confirmed around the conditions on your travel date."
    ]
  },
  alexandria: {
    title: "A private day trip from Cairo to Alexandria",
    paragraphs: [
      "Alexandria has a distinct character shaped by its Mediterranean setting and its Egyptian, Greek and Roman past. At the Catacombs of Kom El Shoqafa, visitors can see how artistic traditions met in the city. Bibliotheca Alexandrina provides a modern cultural perspective and an opportunity to connect the city’s present identity with its famous ancient library.",
      "The route also includes Qaitbay Citadel on the waterfront, a landmark associated with the historic site of the ancient Lighthouse. Because Alexandria is a full-day excursion from Cairo, departure time, traffic and the opening arrangements of each attraction matter. The itinerary is planned with realistic travel time, and the final schedule is confirmed for the selected date."
    ]
  }
};

export const Route = createFileRoute("/journeys/$slug")({
  head: ({ params }) => {
    const tour = tours[params.slug];
    const descriptions: Record<string, string> = {
      giza: "Explore the Giza Pyramids and Grand Egyptian Museum with licensed guide Khaled Abdalla in Turkish or English. Discover the Sphinx and ancient Egypt.",
      "old-cairo": "Explore Old Cairo and Saladin Citadel with licensed guide Khaled Abdalla. Visit the Hanging Church, Ben Ezra Synagogue and Amr ibn al-As Mosque.",
      alexandria: "Take a private Alexandria day trip from Cairo with licensed guide Khaled Abdalla. Visit Kom El Shoqafa, Bibliotheca Alexandrina and Qaitbay Citadel."
    };
    const description = descriptions[params.slug] ?? "Explore private guided journeys in Egypt with licensed tour guide Khaled Abdalla.";
    const title = tour ? tour.title.en + " | Khaled Abdalla" : "Journey | Khaled Abdalla";
    const canonical = "https://khaled-abdalla-portfolio.immortal4love4.workers.dev/journeys/" + params.slug;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" }
      ],
      links: [
        { rel: "canonical", href: canonical },
        { rel: "alternate", hrefLang: "en", href: canonical },
        { rel: "alternate", hrefLang: "tr", href: `https://khaled-abdalla-portfolio.immortal4love4.workers.dev/tr/turlar/${params.slug}` },
        { rel: "alternate", hrefLang: "x-default", href: canonical },
      ]
    };
  },
  component: JourneyPage,
});

function JourneyPage() {
  const { slug } = Route.useParams();
  const [lang,setLang] = useState<Lang>("en");
  const tour = tours[slug];
  if (!tour) return <main className="journey-detail-page"><div className="journey-detail-wrap"><a href="/" className="journey-back"><ArrowLeft size={16}/> Home</a><h1>Journey not found</h1><a href="/#journeys">Explore all journeys</a></div></main>;
  const rtl = lang === "ar";
  const whatsappText = encodeURIComponent("Hello Khaled, I’m interested in the " + tour.title.en + ". Please share availability and details.");
  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "name": tour.title.en,
        "description": tour.intro.en,
        "serviceType": "Private guided tour",
        "provider": { "@type": "Person", "name": "Khaled Abdalla", "jobTitle": "Licensed Tour Guide" },
        "areaServed": { "@type": "Country", "name": "Egypt" },
        "availableLanguage": ["English", "Turkish"]
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://khaled-abdalla-portfolio.immortal4love4.workers.dev/" },
          { "@type": "ListItem", "position": 2, "name": tour.title.en, "item": `https://khaled-abdalla-portfolio.immortal4love4.workers.dev/journeys/${slug}` }
        ]
      }
    ]
  });
  return <main className={`journey-detail-page ${rtl ? "is-rtl" : ""}`} dir={rtl ? "rtl" : "ltr"}><StructuredData json={structuredData}/>
    <header className="journey-detail-header">
      <a href="/" className="journey-detail-brand">KHALED ABDALLA <small>EGYPT TOUR GUIDE</small></a>
      <div className="journey-detail-languages" aria-label="Choose language">
        {(["en","tr","ar"] as Lang[]).map(l=><button key={l} onClick={()=>setLang(l)} aria-pressed={lang===l} className={lang===l?"active":""}>{l.toUpperCase()}</button>)}
      </div>
    </header>
    <div className="journey-detail-wrap">
      <a href="/#journeys" className="journey-back"><ArrowLeft size={16}/>{lang==="ar"?"كل الجولات":lang==="tr"?"Tüm turlar":"All journeys"}</a>
      <p className="journey-detail-eyebrow">{lang==="ar"?"رحلة خاصة في مصر":lang==="tr"?"MISIR’DA ÖZEL TUR":"PRIVATE JOURNEY IN EGYPT"}</p>
      <h1>{tour.title[lang]}</h1>
      <p className="journey-detail-intro">{tour.intro[lang]}</p>
      <div className="journey-detail-meta"><span><Clock3 size={16}/>{tour.duration[lang]}</span><span><MapPin size={16}/>{tour.start} — {tour.end}</span></div>
      <section className="journey-detail-panel">
        <h2>{lang==="ar"?"أبرز محطات الرحلة":lang==="tr"?"ÖNE ÇIKAN YERLER":"Journey highlights"}</h2>
        <ul className="journey-detail-highlights">{tour.highlights[lang].map(item=><li key={item}>{item}</li>)}</ul>
      </section>
      <section className="journey-detail-panel">
        <h2>{lang==="ar"?"خطة الزيارة المقترحة":lang==="tr"?"ÖNERİLEN GEZİ PROGRAMI":"Suggested itinerary"}</h2>
        <div className="journey-detail-timeline">{tour.schedule.map(stop=><article key={stop.time}><time>{stop.time}</time><p>{stop[lang]}</p></article>)}</div>
        <p className="journey-detail-note">{tour.note[lang]}</p>
      </section>

      <section className="journey-detail-panel">
        <h2>{tourEditorial[slug]?.title}</h2>
        {tourEditorial[slug]?.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </section>
      <section className="journey-detail-cta">
        <p>{lang==="ar"?"هل ترغب في حجز هذه الجولة؟ أرسل لي تاريخ زيارتك وعدد الأشخاص وسأرد عليك بالتفاصيل المتاحة.":lang==="tr"?"Bu turla ilgileniyor musunuz? Ziyaret tarihinizi ve kişi sayısını gönderin; uygunluk ve ayrıntılar için size dönüş yapayım.":"Interested in this journey? Send your travel date and group size, and I’ll get back to you with availability and details."}</p>
        <a href={`https://wa.me/201501835003?text=${whatsappText}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>{lang==="ar"?"استفسر عبر واتساب":lang==="tr"?"WhatsApp’tan bilgi alın":"Enquire on WhatsApp"}<ArrowUpRight size={17}/></a>
      </section>
      <section className="journey-detail-panel">
        <h2>Planning your private Egypt tour</h2>
        <h3>Are entrance tickets included?</h3>
        <p>Ticket arrangements depend on the exact itinerary and quotation. Before confirming, we will clarify which site tickets are included and whether any optional interior access requires a separate ticket.</p>
        <h3>Can the itinerary be adjusted?</h3>
        <p>Yes. The pace and order can be discussed around your interests, opening hours, access conditions and traffic on the day.</p>
        <h3>Can I book a Turkish-speaking guide?</h3>
        <p>Yes. Guiding is available in Turkish and English. Khaled is licensed by Egypt’s Ministry of Tourism and Antiquities and is a member of the Egyptian Tour Guides Syndicate.</p>
      </section>
      <section className="journey-detail-panel">
        <h2>Explore other private tours in Egypt</h2>
        <ul className="journey-detail-highlights">
          <li><a href="/journeys/giza">Giza Pyramids & Grand Egyptian Museum</a></li>
          <li><a href="/journeys/old-cairo">Saladin Citadel & Old Cairo</a></li>
          <li><a href="/journeys/alexandria">Alexandria day trip from Cairo</a></li>
        </ul>
      </section>
    </div>
  </main>;
}

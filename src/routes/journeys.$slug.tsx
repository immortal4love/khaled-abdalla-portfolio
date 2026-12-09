import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Clock3, MapPin, MessageCircle } from "lucide-react";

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

type JourneyPhoto = { category: "giza" | "alex" | "cairo"; en: string; ar: string; tr: string; src: string; source: string };
const commons = (file: string) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(file) + "?width=1200";
const journeyPhotos: Record<string, JourneyPhoto[]> = {
  giza: [
    { category:"giza", en:"The Pyramids of Giza", ar:"أهرامات الجيزة", tr:"Gize Piramitleri", src:commons("Gizeh Cheops Chephren Mykerinos BW 1.jpg"), source:"https://commons.wikimedia.org/wiki/Category:Quality_images_of_ancient_Egypt" },
    { category:"giza", en:"The Great Sphinx", ar:"أبو الهول", tr:"Büyük Sfenks", src:commons("Great Sphinx of Giza (أبو الهول).jpg"), source:"https://commons.wikimedia.org/wiki/Category:Quality_images_of_ancient_Egypt" },
    { category:"giza", en:"Grand Egyptian Museum", ar:"المتحف المصري الكبير", tr:"Büyük Mısır Müzesi", src:commons("View of Pyramids of Giza from Grand Egyptian Museum.jpg"), source:"https://commons.wikimedia.org/wiki/File:View_of_Pyramids_of_Giza_from_Grand_Egyptian_Museum.jpg" },
    { category:"giza", en:"Ramesses II at the GEM", ar:"تمثال رمسيس الثاني بالمتحف الكبير", tr:"Büyük Mısır Müzesi’nde II. Ramses", src:commons("Statue of Ramesses II at the Grand Egyptian Museum.jpg"), source:"https://commons.wikimedia.org/wiki/File:Statue_of_Ramesses_II_at_the_Grand_Egyptian_Museum.jpg" },
    { category:"giza", en:"The Hanging Obelisk", ar:"المسلة المعلقة", tr:"Asılı Dikilitaş", src:commons("Hanging Obelisk outside the Grand Egyptian Museum.jpg"), source:"https://commons.wikimedia.org/wiki/File:Hanging_Obelisk_outside_the_Grand_Egyptian_Museum.jpg" },
    { category:"giza", en:"Khafre Enthroned", ar:"تمثال خفرع الجالس", tr:"Tahta Oturan Kefren", src:commons("Khafre Enthroned, near-front view.JPG"), source:"https://commons.wikimedia.org/wiki/File:Khafre_Enthroned,_near-front_view.JPG" },
    { category:"giza", en:"Hatshepsut", ar:"تمثال حتشبسوت", tr:"Hatşepsut Heykeli", src:commons("Seated Statue of Hatshepsut MET DP116059.jpg"), source:"https://commons.wikimedia.org/wiki/File:Seated_Statue_of_Hatshepsut_MET_DP116059.jpg" },
    { category:"giza", en:"The Golden Mask of Tutankhamun", ar:"قناع توت عنخ آمون الذهبي", tr:"Tutankhamun’un Altın Maskesi", src:commons("The golden mask of Pharaoh Tutankhamun.jpg"), source:"https://commons.wikimedia.org/wiki/File:The_golden_mask_of_Pharaoh_Tutankhamun.jpg" },
    { category:"giza", en:"Tutankhamun’s Throne", ar:"كرسي عرش توت عنخ آمون", tr:"Tutankhamun’un Tahtı", src:commons("Tutankhamun - The King's Chair.jpg"), source:"https://commons.wikimedia.org/wiki/Category:Treasure_of_Tutankhamun" }
  ],
  alexandria: [
    { category:"alex", en:"Catacombs of Kom El Shoqafa", ar:"سراديب كوم الشقافة", tr:"Kom el-Şukafa Yeraltı Mezarları", src:commons("Catacombs of Kom el-Shoqafa.jpg"), source:"https://commons.wikimedia.org/wiki/File:Catacombs_of_Kom_el-Shoqafa.jpg" },
    { category:"alex", en:"Bibliotheca Alexandrina", ar:"مكتبة الإسكندرية", tr:"İskenderiye Kütüphanesi", src:commons("Egypt, Alexandria, Bibliotheca Alexandrina.jpg"), source:"https://commons.wikimedia.org/wiki/File:Egypt,_Alexandria,_Bibliotheca_Alexandrina.jpg" },
    { category:"alex", en:"Mediterranean Coast", ar:"شاطئ البحر المتوسط", tr:"Akdeniz Kıyısı", src:commons("Coast of Alexandria, A view From Bibliotheca Alexandrina, Egypt.jpg"), source:"https://commons.wikimedia.org/wiki/File:Coast_of_Alexandria,_A_view_From_Bibliotheca_Alexandrina,_Egypt.jpg" },
    { category:"alex", en:"Qaitbay Citadel", ar:"قلعة قايتباي", tr:"Kayıtbay Kalesi", src:commons("Citadel of Qaitbay in Alexandria, Egypt.png"), source:"https://commons.wikimedia.org/wiki/File:Citadel_of_Qaitbay_in_Alexandria,_Egypt.png" }
  ],
  "old-cairo": [
    { category:"cairo", en:"Saladin Citadel", ar:"قلعة صلاح الدين", tr:"Selahaddin Kalesi", src:commons("Citadel of Saladin & Mohamed Ali Mosque.jpg"), source:"https://commons.wikimedia.org/wiki/File:Citadel_of_Saladin_%26_Mohamed_Ali_Mosque.jpg" },
    { category:"cairo", en:"Mosque of Muhammad Ali — Exterior", ar:"جامع محمد علي من الخارج", tr:"Kavalalı Mehmet Ali Paşa Camii — Dış", src:commons("Mosque of Muhammad Ali, Cairo Citadel.jpg"), source:"https://commons.wikimedia.org/wiki/File:Mosque_of_Muhammad_Ali,_Cairo_Citadel.jpg" },
    { category:"cairo", en:"Mosque of Amr ibn al-As", ar:"جامع عمرو بن العاص", tr:"Amr bin As Camii", src:commons("Mosque of Amr Interior.jpg"), source:"https://commons.wikimedia.org/wiki/File:Mosque_of_Amr_Interior.jpg" },
    { category:"cairo", en:"The Hanging Church", ar:"الكنيسة المعلقة", tr:"Asma Kilise", src:commons("Hanging Church (Al-Muallaqa), Old Cairo, 2020.jpg"), source:"https://commons.wikimedia.org/wiki/Category:Egypt_photographs_taken_on_2020-03-04" },
    { category:"cairo", en:"Babylon Fortress", ar:"حصن بابليون", tr:"Babil Kalesi", src:commons("Walls of the Roman fortress of Babylon, Old Cairo, 2020.jpg"), source:"https://commons.wikimedia.org/wiki/Category:Egypt_photographs_taken_on_2020-03-04" },
    { category:"cairo", en:"Ben Ezra Synagogue", ar:"كنيس بن عزرا", tr:"Ben Ezra Sinagogu", src:commons("Interior of the Ben Ezra Synagogue, Old Cairo, 2020.jpg"), source:"https://commons.wikimedia.org/wiki/Category:Egypt_photographs_taken_on_2020-03-04" }
  ]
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

export const Route = createFileRoute("/journeys/$slug")({
  head: ({ params }) => {
    const tour = tours[params.slug];
    return { meta: [
      { title: tour ? tour.title.en + " | Khaled Abdalla" : "Journey | Khaled Abdalla" },
      { name: "description", content: tour ? tour.intro.en : "Explore private guided journeys in Egypt with Khaled Abdalla." },
      { property: "og:type", content: "website" }
    ]};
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
  return <main className={`journey-detail-page ${rtl ? "is-rtl" : ""}`} dir={rtl ? "rtl" : "ltr"}>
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

      <section className="journey-detail-panel journey-photo-panel">
        <h2>{lang==="ar"?"صور من محطات الرحلة":lang==="tr"?"YOLCULUKTAN FOTOĞRAFLAR":"Journey photo gallery"}</h2>
        <div className="journey-photo-grid">
          {(journeyPhotos[slug] || []).map(photo=><figure className="journey-photo" key={photo.en}>
            <a href={photo.source} target="_blank" rel="noopener noreferrer" aria-label={lang==="ar"?"فتح مصدر الصورة والترخيص":lang==="tr"?"Fotoğraf kaynağını ve lisansını aç":"Open image source and licence"}>
              <img src={photo.src} alt={photo[lang]} loading="lazy" decoding="async" />
            </a>
            <figcaption><strong>{photo[lang]}</strong><a href={photo.source} target="_blank" rel="noopener noreferrer">{lang==="ar"?"المصدر والترخيص":lang==="tr"?"Kaynak ve lisans":"Source & licence"} ↗</a></figcaption>
          </figure>)}
        </div>
        <p className="journey-photo-credit">{lang==="ar"?"الصور من معرض الموقع على ويكيميديا كومنز. افتح رابط المصدر لكل صورة لمراجعة بيانات المصور والترخيص قبل إعادة استخدامها.":lang==="tr"?"Fotoğraflar sitenin Wikimedia Commons galerisinden alınmıştır. Yeniden kullanmadan önce fotoğrafçı ve lisans bilgileri için kaynak bağlantısını açın.":"These images are drawn from the site gallery on Wikimedia Commons. Open each source link to check photographer and licence details before reusing an image."}</p>
      </section>
      <section className="journey-detail-cta">
        <p>{lang==="ar"?"هل ترغب في حجز هذه الجولة؟ أرسل لي تاريخ زيارتك وعدد الأشخاص وسأرد عليك بالتفاصيل المتاحة.":lang==="tr"?"Bu turla ilgileniyor musunuz? Ziyaret tarihinizi ve kişi sayısını gönderin; uygunluk ve ayrıntılar için size dönüş yapayım.":"Interested in this journey? Send your travel date and group size, and I’ll get back to you with availability and details."}</p>
        <a href={`https://wa.me/201501835003?text=${whatsappText}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>{lang==="ar"?"استفسر عبر واتساب":lang==="tr"?"WhatsApp’tan bilgi alın":"Enquire on WhatsApp"}<ArrowUpRight size={17}/></a>
      </section>
    </div>
  </main>;
}

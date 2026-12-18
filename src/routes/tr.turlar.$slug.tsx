import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Clock3, MapPin, MessageCircle } from "lucide-react";
import { StructuredData } from "../components/StructuredData";

type TourContent = {
  title: string;
  description: string;
  seoDescription: string;
  highlights: string[];
  itinerary: { time: string; detail: string }[];
  duration: string;
  note: string;
};

const tours: Record<string, TourContent> = {
  giza: {
    title: "Gize Piramitleri ve Büyük Mısır Müzesi",
    description: "Lisanslı Türkçe konuşan Mısır turist rehberi eşliğinde Gize Platosu’nu ve Büyük Mısır Müzesi’ni keşfedin. Khufu’nun Büyük Piramidi, Kefren Piramidi, Büyük Sfenks ve Eski Mısır uygarlığının önemli eserleri hakkında anlaşılır ve kapsamlı bilgiler alın.",
    seoDescription: "Lisanslı Türkçe rehber Khaled Abdalla ile Gize Piramitleri, Büyük Sfenks ve Büyük Mısır Müzesi’ni özel turla keşfedin.",
    highlights: ["Khufu’nun Büyük Piramidi ve Gize piramitlerinin tarihi", "Panoramik fotoğraf noktası ve Gize Platosu manzarası", "Büyük Sfenks ve Vadi Tapınağı", "Büyük Mısır Müzesi’nde seçkin eserler ve antik Mısır tarihi"],
    itinerary: [
      { time: "09:00", detail: "Kahire veya Gize’deki otelinizden özel araçla hareket." },
      { time: "09:30", detail: "Gize Platosu’na varış; üç piramidin tarihi ve Eski Krallık hakkında giriş." },
      { time: "10:00", detail: "Piramit alanını keşfetme; kraliyet mezarları, inşaat ve dönemin inançları hakkında anlatım." },
      { time: "11:15", detail: "Panoramik noktada fotoğraf molası ve Gize manzarasını izleme." },
      { time: "11:45", detail: "Büyük Sfenks ve Vadi Tapınağı ziyareti." },
      { time: "12:45", detail: "Öğle yemeği molası. Yemek, önceden anlaşılmadıkça fiyata dahil değildir." },
      { time: "13:45", detail: "Büyük Mısır Müzesi’ne transfer." },
      { time: "14:00–16:30", detail: "Müzede seçkin eserler ve Antik Mısır uygarlığı üzerine rehberli gezi." },
      { time: "17:00", detail: "Turun sona ermesi ve otele bırakılış." }
    ],
    duration: "Tam gün · Kahire / Gize",
    note: "Saatler yaklaşık olup trafik, müze ziyaret saatleri ve saha koşullarına göre değişebilir. Piramitlerin iç bölümlerine giriş biletleri ve müze biletleri ayrıca değerlendirilir; tur kapsamını ve biletleri rezervasyon öncesinde birlikte netleştirebiliriz."
  },
  "old-cairo": {
    title: "Selahaddin Kalesi ve Eski Kahire Özel Turu",
    description: "Kahire’nin İslam, Kıpti ve Yahudi mirasını lisanslı Türkçe konuşan rehber eşliğinde tanıyın. Fustat’taki Amr bin As Camii’nden Kıpti Mahallesi’ne, Asma Kilise ve Ben Ezra Sinagogu’ndan Selahaddin Kalesi’ne uzanan özel bir kültür gezisi.",
    seoDescription: "Lisanslı Türkçe rehber eşliğinde Selahaddin Kalesi, Asma Kilise, Ben Ezra Sinagogu ve Amr bin As Camii’ni keşfedin.",
    highlights: ["Fustat’taki Amr bin As Camii", "Kıpti Kahire ve Asma Kilise", "Ben Ezra Sinagogu ve Eski Kahire’nin çok katmanlı tarihi", "Selahaddin Kalesi ve Kavalalı Mehmet Ali Paşa Camii"],
    itinerary: [
      { time: "09:00", detail: "Kahire’deki otelinizden hareket." },
      { time: "09:30", detail: "Mısır’daki erken İslam döneminin önemli yapılarından Amr bin As Camii’ni ziyaret." },
      { time: "10:30", detail: "Kıpti Mahallesi ve Asma Kilise’yi keşfetme; Mısır’daki Hristiyan topluluğunun tarihini tanıma." },
      { time: "11:30", detail: "Ben Ezra Sinagogu’nu ziyaret ve Eski Kahire’nin Yahudi mirası hakkında bilgi." },
      { time: "12:30", detail: "Öğle yemeği molası. Yemek, önceden anlaşılmadıkça fiyata dahil değildir." },
      { time: "13:30", detail: "Selahaddin Kalesi’ne transfer ve tarihi kompleksi keşfetme." },
      { time: "14:15", detail: "Kavalalı Mehmet Ali Paşa Camii’ni ziyaret ve Kahire manzarasını izleme." },
      { time: "17:00", detail: "Trafik durumuna bağlı olarak turun sona ermesi ve otele dönüş." }
    ],
    duration: "Tam gün · Kahire",
    note: "Ziyaret sırası, ibadet saatleri, resmi açılış saatleri ve trafik koşullarına göre değişebilir. Öğle yemeği önceden anlaşılmadıkça dahil değildir."
  },
  alexandria: {
    title: "İskenderiye Özel Günübirlik Turu",
    description: "Kahire’den Akdeniz kıyısındaki İskenderiye’ye uzanan özel bir gezi. Kom el-Şukafa Yeraltı Mezarları, Bibliotheca Alexandrina ve Kayıtbay Kalesi’ni Türkçe anlatımla keşfedin; antik dönemden günümüze şehrin tarihini tanıyın.",
    seoDescription: "Kahire’den özel İskenderiye turu: Kom el-Şukafa, Bibliotheca Alexandrina ve Kayıtbay Kalesi’ni Türkçe rehberle keşfedin.",
    highlights: ["Kom el-Şukafa Yeraltı Mezarları", "Bibliotheca Alexandrina ve antik kütüphanenin mirası", "Akdeniz kıyısı ve Kayıtbay Kalesi", "İskenderiye’nin Yunan, Roma ve modern dönem tarihi"],
    itinerary: [
      { time: "07:00", detail: "Kahire’deki otelinizden İskenderiye’ye hareket." },
      { time: "Sabah", detail: "Kom el-Şukafa Yeraltı Mezarları’nı ziyaret; Mısır, Yunan ve Roma sanatlarının birleşimini keşfetme." },
      { time: "Öğle öncesi", detail: "Bibliotheca Alexandrina ziyareti. Kütüphanenin açılış saatleri ve ziyaret koşulları önceden kontrol edilir." },
      { time: "Öğle", detail: "Öğle yemeği molası. Yemek, önceden anlaşılmadıkça fiyata dahil değildir." },
      { time: "Öğleden sonra", detail: "Akdeniz kıyısında Kayıtbay Kalesi’ni ziyaret ve deniz manzarasının keyfini çıkarma." },
      { time: "Dönüş", detail: "Kahire’ye dönüş için hareket. Varış saati trafik ve ziyaret sürelerine bağlıdır." }
    ],
    duration: "Tam gün · Kahire’den İskenderiye’ye",
    note: "İskenderiye yolculuğu trafik ve ziyaret sürelerine bağlı olarak değişebilir. Kütüphane ve tarihi yapıların iç bölümlerini ziyaret etmek istiyorsanız, açılış saatlerini ve bilet koşullarını gezi tarihinden önce teyit etmek önemlidir."
  }
};


const tourEditorial: Record<string, { title: string; paragraphs: string[] }> = {
  giza: {
    title: "Gize Piramitleri ve Büyük Mısır Müzesi’ni rehberle keşfedin",
    paragraphs: [
      "Gize Platosu yalnızca fotoğraf çekilecek bir yer değildir. Gezi sırasında bölgeyi kraliyet mezarlık kompleksi olarak ele alıyor; üç büyük piramidi karşılaştırıyor ve yapımlarının arkasındaki insanları, planlamayı ve inançları konuşuyoruz. Büyük Sfenks ve Vadi Tapınağı ziyareti de anıtları daha geniş arkeolojik bağlamları içinde anlamanıza yardımcı olur.",
      "Büyük Mısır Müzesi’nde amaç bütün salonları aceleyle dolaşmak değil, seçilmiş eserleri ve onların hikâyelerini anlamaktır. Müze rotası, ziyaret günündeki erişim ve açılış koşullarına göre belirlenir. Genel alan giriş bileti, piramidin içine giriş ve özel ziyaret biletleri farklı olabilir; teklifimizde hangi biletlerin dahil olduğu açıkça belirtilir."
    ]
  },
  "old-cairo": {
    title: "Lisanslı rehber eşliğinde Eski Kahire’nin tarihini keşfedin",
    paragraphs: [
      "Eski Kahire, Mısır tarihinin farklı dönemleri ve topluluklarıyla bağlantılı önemli yapıları bir araya getirir. Fustat’taki Amr bin As Camii, erken İslam dönemi Kahire’sini tanıtır. Kıpti bölgesindeki Asma Kilise ve çevredeki tarihi yapılar, Mısır’daki Hristiyan topluluklarının tarihini anlamak için önemli duraklardır. Ben Ezra Sinagogu ise bölgenin Yahudi mirasına ışık tutar.",
      "Gezi, Selahaddin Kalesi’nde devam eder. Kavalalı Mehmet Ali Paşa Camii ve yüksek konumu, Kahire’nin sonraki dönemlerini ve değişen şehir siluetini anlatmak için iyi bir başlangıçtır. İbadet, restorasyon veya resmi ziyaret saatleri nedeniyle bazı dini yapıların erişim koşulları değişebilir; bu nedenle ziyaret sırası gezi tarihindeki koşullara göre netleştirilir."
    ]
  },
  alexandria: {
    title: "Kahire’den İskenderiye’ye özel günübirlik gezi",
    paragraphs: [
      "İskenderiye, Akdeniz kıyısındaki konumu ve Mısır, Yunan ve Roma geçmişiyle kendine özgü bir şehirdir. Kom el-Şukafa Yeraltı Mezarları’nda farklı sanat geleneklerinin nasıl birleştiğini görebilirsiniz. Bibliotheca Alexandrina ise modern kültür hayatını tanıtırken şehrin ünlü antik kütüphanesiyle de bağlantı kurmanızı sağlar.",
      "Programda, antik İskenderiye Feneri’nin tarihi alanıyla ilişkilendirilen sahildeki Kayıtbay Kalesi de bulunur. Kahire’den İskenderiye’ye günübirlik gezi uzun bir yolculuk içerdiği için hareket saati, trafik ve ziyaret noktalarının açılış koşulları önemlidir. Gerçekçi yol süreleri dikkate alınır ve kesin program seçilen tarihe göre teyit edilir."
    ]
  }
};

export const Route = createFileRoute("/tr/turlar/$slug")({
  head: ({ params }) => {
    const tour = tours[params.slug];
    const title = tour ? `${tour.title} | Khaled Abdalla` : "Mısır Özel Turları | Khaled Abdalla";
    const description = tour?.seoDescription ?? "Mısır’da Türkçe özel turlar. Lisanslı turist rehberi Khaled Abdalla ile Kahire, Gize ve İskenderiye’yi keşfedin.";
    const canonical = `https://khaled-abdalla-portfolio.immortal4love4.workers.dev/tr/turlar/${params.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" }
      ],
      links: [
        { rel: "canonical", href: canonical },
        { rel: "alternate", hrefLang: "tr", href: canonical },
        { rel: "alternate", hrefLang: "en", href: `https://khaled-abdalla-portfolio.immortal4love4.workers.dev/journeys/${params.slug}` },
        { rel: "alternate", hrefLang: "x-default", href: `https://khaled-abdalla-portfolio.immortal4love4.workers.dev/journeys/${params.slug}` }
      ]
    };
  },
  component: TurkishTourPage
});

function TurkishTourPage() {
  const { slug } = Route.useParams();
  const tour = tours[slug];
  if (!tour) {
    return <main className="journey-detail-page"><div className="journey-detail-wrap"><a href="/" className="journey-back"><ArrowLeft size={16}/> Ana sayfa</a><h1>Tur bulunamadı</h1><a href="/#journeys">Tüm turları inceleyin</a></div></main>;
  }
  const whatsappText = encodeURIComponent(`Merhaba Khaled, ${tour.title} ile ilgileniyorum. Gezi tarihim ve kişi sayısı hakkında bilgi paylaşmak istiyorum.`);
  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "name": tour.title,
        "description": tour.description,
        "serviceType": "Özel rehberli tur",
        "provider": { "@type": "Person", "name": "Khaled Abdalla", "jobTitle": "Lisanslı Turist Rehberi" },
        "areaServed": { "@type": "Country", "name": "Egypt" },
        "availableLanguage": ["Turkish", "English"]
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Ana sayfa", "item": "https://khaled-abdalla-portfolio.immortal4love4.workers.dev/tr" },
          { "@type": "ListItem", "position": 2, "name": tour.title, "item": `https://khaled-abdalla-portfolio.immortal4love4.workers.dev/tr/turlar/${slug}` }
        ]
      }
    ]
  });
  return <main className="journey-detail-page" lang="tr"><StructuredData json={structuredData}/>
    <header className="journey-detail-header">
      <a href="/tr" className="journey-detail-brand">KHALED ABDALLA <small>MISIR TURİST REHBERİ</small></a>
      <div className="journey-detail-languages" aria-label="Dil seçimi">
        <a className="active" href={`/tr/turlar/${slug}`}>TR</a>
        <a href={`/journeys/${slug}`}>EN</a>
        <a href="/tr">Ana sayfa</a>
      </div>
    </header>
    <div className="journey-detail-wrap">
      <a href="/#journeys" className="journey-back"><ArrowLeft size={16}/> Tüm turlar</a>
      <p className="journey-detail-eyebrow">MISIR’DA ÖZEL REHBERLİ TUR</p>
      <h1>{tour.title}</h1>
      <p className="journey-detail-intro">{tour.description}</p>
      <div className="journey-detail-meta"><span><Clock3 size={16}/>{tour.duration}</span><span><MapPin size={16}/>Özel program</span></div>
      <section className="journey-detail-panel">
        <h2>Öne Çıkan Yerler</h2>
        <ul className="journey-detail-highlights">{tour.highlights.map(item => <li key={item}>{item}</li>)}</ul>
      </section>
      <section className="journey-detail-panel">
        <h2>Önerilen Gezi Programı</h2>
        <div className="journey-detail-timeline">{tour.itinerary.map(stop => <article key={stop.time}><time>{stop.time}</time><p>{stop.detail}</p></article>)}</div>
        <p className="journey-detail-note">{tour.note}</p>
      </section>
      <section className="journey-detail-panel">
        <h2>{tourEditorial[slug]?.title}</h2>
        {tourEditorial[slug]?.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </section>
      <section className="journey-detail-cta">
        <p>Bu özel turla ilgileniyor musunuz? Ziyaret tarihinizi ve kişi sayısını WhatsApp üzerinden gönderin; uygunluk ve tur ayrıntıları için size dönüş yapayım.</p>
        <a href={`https://wa.me/201501835003?text=${whatsappText}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>WhatsApp’tan bilgi alın<ArrowUpRight size={17}/></a>
      </section>
      <section className="journey-detail-panel">
        <h2>Lisanslı Türkçe Konuşan Mısır Turist Rehberi</h2>
        <p>Khaled Abdalla, Mısır Turizm ve Eski Eserler Bakanlığı tarafından lisanslı turist rehberidir ve Mısır Turist Rehberleri Sendikası üyesidir. İstanbul’da 12 yıl yaşamış olması sayesinde Türk misafirlerle Türkçe iletişim kurar; gezileri ilgi alanlarınıza ve seyahat temponuza göre planlar.</p>
      </section>
      <section className="journey-detail-panel">
        <h2>Diğer Özel Mısır Turları</h2>
        <ul className="journey-detail-highlights">
          {Object.entries(tours).filter(([key]) => key !== slug).map(([key, otherTour]) => <li key={key}><a href={`/tr/turlar/${key}`}>{otherTour.title}</a></li>)}
        </ul>
      </section>
      <section className="journey-detail-panel">
        <h2>Özel Mısır Turu Hakkında Sık Sorulan Sorular</h2>
        <h3>Giriş biletleri fiyata dahil mi?</h3>
        <p>Biletlerin dahil olup olmadığı, seçilen programa ve size sunulan teklife göre netleştirilir. Rezervasyon öncesinde hangi girişlerin dahil olduğunu ve isteğe bağlı özel alanlar için ayrı bilet gerekip gerekmediğini açıkça konuşuruz.</p>
        <h3>Gezi programı değiştirilebilir mi?</h3>
        <p>Evet. İlgi alanlarınıza göre tempo ve ziyaret sırası; açılış saatleri, erişim koşulları ve günün trafik durumuna bağlı olarak birlikte planlanabilir.</p>
        <h3>Türkçe konuşan lisanslı rehber eşliğinde gezebilir miyim?</h3>
        <p>Evet. Khaled Abdalla, Mısır Turizm ve Eski Eserler Bakanlığı lisanslı turist rehberi ve Mısır Turist Rehberleri Sendikası üyesidir. Rehberlik hizmeti Türkçe ve İngilizce sunulur.</p>
      </section>
    </div>
  </main>;
}

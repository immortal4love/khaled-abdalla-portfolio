import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { StructuredData } from "../components/StructuredData";

const base = "https://khaled-abdalla-portfolio.immortal4love4.workers.dev";

export const Route = createFileRoute("/tr/")({
  head: () => ({
    meta: [
      { title: "Mısır Tur Rehberi | Lisanslı Türkçe Rehber Khaled Abdalla" },
      { name: "description", content: "Mısır tur rehberi Khaled Abdalla ile Kahire, Gize Piramitleri, Büyük Mısır Müzesi, Eski Kahire ve İskenderiye'yi Türkçe özel turlarla keşfedin." },
      { property: "og:title", content: "Mısır Tur Rehberi | Khaled Abdalla" },
      { property: "og:description", content: "Mısır'da lisanslı Türkçe konuşan rehber ile özel Kahire ve Gize turları." },
      { property: "og:type", content: "website" }
    ],
    links: [
      { rel: "canonical", href: base + "/tr" },
      { rel: "alternate", hrefLang: "tr", href: base + "/tr" },
      { rel: "alternate", hrefLang: "en", href: base + "/" },
      { rel: "alternate", hrefLang: "x-default", href: base + "/" }
    ]
  }),
  component: TurkishHome
});

function TurkishHome() {
  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Khaled Abdalla",
    "jobTitle": "Licensed Tour Guide",
    "description": "Egypt-based licensed tour guide offering private guided tours in Turkish and English.",
    "url": base + "/tr",
    "knowsLanguage": ["Turkish", "English", "Arabic"],
    "areaServed": { "@type": "Country", "name": "Egypt" }
  });

  return <main className="journey-detail-page" lang="tr">
    <StructuredData json={structuredData}/>
    <header className="journey-detail-header">
      <a href="/tr" className="journey-detail-brand">KHALED ABDALLA <small>MISIR TURİST REHBERİ</small></a>
      <nav className="journey-detail-languages" aria-label="Dil seçimi">
        <a className="active" href="/tr">TR</a><a href="/">EN / AR</a>
      </nav>
    </header>
    <div className="journey-detail-wrap">
      <p className="journey-detail-eyebrow">MISIR'DA LİSANSLI TÜRKÇE REHBER</p>
      <h1>Mısır Tur Rehberi: Kahire ve Gize'de Özel Turlar</h1>
      <p className="journey-detail-intro">Merhaba, ben Khaled Abdalla. Mısır Turizm ve Eski Eserler Bakanlığı tarafından lisanslı turist rehberiyim ve Mısır Turist Rehberleri Sendikası üyesiyim. İstanbul'da 12 yıl yaşadım; Türkçe rehberlik hizmetini, Mısır'ın tarihini ve kültürünü anlaşılır, akıcı ve kişisel bir anlatımla keşfetmeniz için sunuyorum.</p>
      <section className="journey-detail-panel">
        <h2>Neden benimle Mısır'ı keşfetmelisiniz?</h2>
        <ul className="journey-detail-highlights">
          <li>Mısır Turizm ve Eski Eserler Bakanlığı tarafından verilmiş turist rehberi lisansı.</li>
          <li>Mısır Turist Rehberleri Sendikası üyeliği.</li>
          <li>İstanbul'da 12 yıllık yaşam deneyimi ve Türkçe iletişim.</li>
          <li>Kahire, Gize, Büyük Mısır Müzesi, Eski Kahire ve İskenderiye için özel gezi planlaması.</li>
        </ul>
      </section>
      <section className="journey-detail-panel">
        <h2>Özel Mısır turları</h2>
        <p><a href="/tr/turlar/giza"><strong>Gize Piramitleri ve Büyük Mısır Müzesi:</strong></a> Büyük Piramit, Sfenks ve müzenin önemli eserlerini rehber eşliğinde keşfedin. <a href="/tr/turlar/giza">Gize özel tur ayrıntıları</a>.</p>
        <p><a href="/tr/turlar/old-cairo"><strong>Eski Kahire ve Selahaddin Kalesi:</strong></a> Amr bin As Camii, Asma Kilise, Ben Ezra Sinagogu ve tarihi kaleyi tanıyın.</p>
        <p><a href="/tr/turlar/alexandria"><strong>İskenderiye günübirlik turu:</strong></a> Kom el-Şukafa, İskenderiye Kütüphanesi ve Kayıtbay Kalesi'ni görün.</p>
      </section>
      <section className="journey-detail-panel">
        <h2>Kahire özel tur nasıl planlanır?</h2>
        <p>Gezi tarihinizi, kişi sayısını ve görmek istediğiniz yerleri paylaşın. Programı ziyaret saatlerine, ulaşım koşullarına ve ilgi alanlarınıza göre birlikte netleştirelim. Giriş biletleri, ulaşım ve diğer hizmetlerin fiyata dahil olup olmadığı rezervasyon öncesinde açıkça belirtilir.</p>
        <h3>Rehberlik hangi dillerde sunuluyor?</h3>
        <p>Türkçe ve İngilizce rehberlik hizmeti sunuyorum. İstanbul'da 12 yıl yaşamış olmam, Türk misafirlerin kültürel beklentilerini ve iletişim ihtiyaçlarını daha iyi anlamama yardımcı oluyor.</p>
        <h3>Tur rezervasyonu nasıl yapılır?</h3>
        <p>WhatsApp üzerinden tarih, kişi sayısı ve tur tercihinizi gönderin. Bu ilk mesaj bir rezervasyon onayı değildir; uygunluk ve tüm ayrıntılar birlikte teyit edilir.</p>
      </section>
      <section className="journey-detail-panel">
        <h2>Mısır'da hangi özel turları planlayabiliriz?</h2>
        <p><strong>Gize ve Büyük Mısır Müzesi:</strong> Piramitler, Büyük Sfenks ve müzenin koleksiyonunu tek günlük bir programda keşfedebilirsiniz. Ziyaret sırası ve müzede kalma süresi seyahat tarihinize göre düzenlenir.</p>
        <p><strong>Eski Kahire:</strong> Amr bin As Camii, Kıpti Kahire, Asma Kilise ve Ben Ezra Sinagogu gibi farklı dönemlere ait miras alanlarını bir araya getiren kültür rotası.</p>
        <p><strong>İskenderiye:</strong> Kom el-Şukafa Yeraltı Mezarları, İskenderiye Kütüphanesi ve Kayıtbay Kalesi'ni kapsayan, Kahire'den günübirlik planlanabilen gezi.</p>
        <p>Bu rotaların her biri için ziyaret süresi, ulaşım ve durak sırası önceden konuşulur. İsterseniz ilgi alanlarınıza göre birden fazla bölgeyi birleştiren özel bir program da hazırlayabiliriz.</p>
      </section>
      <section className="journey-detail-panel">
        <h2>Tur ücretine neler dahildir?</h2>
        <p>Her turun kapsamı ve fiyatı, seçilen programa göre ayrı ayrı belirlenir. Rehberlik, özel araç ve transferler, müze veya ören yeri giriş biletleri ve yemekler aynı şey değildir; teklif hazırlanırken hangilerinin dahil olduğu açıkça yazılır. Piramitlerin iç bölümleri gibi isteğe bağlı ziyaretler için ayrıca bilet gerekebilir.</p>
        <p>En doğru teklif için ziyaret tarihinizi, kişi sayısını ve görmek istediğiniz yerleri paylaşmanız yeterlidir. Böylece gereksiz masraf veya sonradan sürpriz yaşamadan programı netleştirebiliriz.</p>
      </section>
      <section className="journey-detail-cta">
        <p>Mısır seyahatiniz için özel tur planlamak ister misiniz? Bana tarih ve kişi sayısını gönderin.</p>
        <a href="https://wa.me/201501835003?text=Merhaba%20Khaled%2C%20M%C4%B1s%C4%B1r%20gezim%20i%C3%A7in%20%C3%B6zel%20tur%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum." target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>WhatsApp'tan iletişime geçin<ArrowUpRight size={17}/></a>
      </section>
    </div>
  </main>;
}

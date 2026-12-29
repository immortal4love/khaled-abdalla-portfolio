import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Compass, Globe2, Mail, Menu, MessageCircle, MoveUpRight, Phone, X } from "lucide-react";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Khaled Abdalla | Licensed Egypt Tour Guide" },
      { name: "description", content: "Book a licensed Egypt tour guide in Turkish or English for Giza, the Grand Egyptian Museum, Old Cairo and Alexandria." },
      { property: "og:title", content: "Khaled Abdalla | Egypt Tour Guide" },
      { property: "og:description", content: "Private guided journeys through Giza, the Grand Egyptian Museum, Old Cairo and Alexandria in Turkish and English." },
    ],
    links: [
      { rel: "canonical", href: "https://khaled-abdalla-portfolio.immortal4love4.workers.dev/" },
      { rel: "alternate", hrefLang: "en", href: "https://khaled-abdalla-portfolio.immortal4love4.workers.dev/" },
      { rel: "alternate", hrefLang: "tr", href: "https://khaled-abdalla-portfolio.immortal4love4.workers.dev/tr" },
      { rel: "alternate", hrefLang: "x-default", href: "https://khaled-abdalla-portfolio.immortal4love4.workers.dev/" }
    ],
  }),
  component: Index,
});

type Lang = "en" | "ar" | "tr";

const copy = {
  en: {
    navAbout: "About", navTours: "Journeys", navStories: "Field notes", navGallery: "Gallery", navReviews: "Guest Reviews", navContact: "Contact",
    eyebrow: "EGYPT · TURKISH & ENGLISH", heroLine1: "Egypt, told", heroLine2: "with a human touch.",
    heroBody: "Explore the stories, places and people behind Egypt’s remarkable history — with a guide who makes every stop feel personal.",
    explore: "Explore the journeys", scroll: "SCROLL TO BEGIN", introLabel: "YOUR GUIDE IN EGYPT",
    aboutTitle: "More than places. A connection to the story.",
    aboutText: "I’m Khaled Abdalla, an Egypt-based tour guide working in Turkish and English. Having lived in Istanbul for 12 years, I understand how to make visitors feel at ease while discovering a new culture. I’m licensed by Egypt’s Ministry of Tourism and Antiquities and a member of the Egyptian Tour Guides Syndicate. My approach is simple: clear stories, thoughtful pacing and a genuine human connection.",
    aboutText2: "My background in tourism, hospitality and operations helps me look after both the details and the bigger picture — so you can focus on enjoying Egypt.",
    years: "12 years in Istanbul", languages: "Turkish & English", education: "Tourism & Hotels · 2005",
    journeyLabel: "CHOOSE YOUR WAY THROUGH EGYPT", journeyTitle: "Journeys shaped around you.", journeyText: "From the first pyramids to the lively streets of Cairo, explore Egypt at a pace that leaves room for questions, discoveries and unexpected moments.",
    cairo: "Giza Pyramids & Grand Egyptian Museum", cairoDesc: "Stand before the Great Pyramids and the Sphinx, then explore the Grand Egyptian Museum’s remarkable collection and the story of ancient Egypt.",
    islamic: "Saladin Citadel & Old Cairo", islamicDesc: "Explore the Citadel of Saladin, Mosque of Amr ibn al-As, the Hanging Church and Ben Ezra Synagogue — a journey through Cairo’s Islamic and Coptic heritage.",
    luxor: "Alexandria: Ancient City & Mediterranean", luxorDesc: "Discover the Catacombs of Kom El Shoqafa, Bibliotheca Alexandrina and Qaitbay Citadel overlooking the Mediterranean.",
    tailored: "A journey made for you", tailoredDesc: "A flexible itinerary shaped around your interests, travel rhythm and the places you most want to understand.",
    fieldLabel: "NOTES FROM THE FIELD", fieldTitle: "Every place has a story worth hearing.",
    gemTitle: "Grand Egyptian Museum", gemDesc: "A new way to encounter thousands of years of Egyptian history — from monumental sculpture to the details of daily life.",
    cairoTitle: "Cairo, layer by layer", fieldCairoDesc: "A city where ancient, medieval and modern stories meet in the same street.",
    istTitle: "A Turkish perspective", istDesc: "Twelve years in Istanbul shaped my language, my outlook and the way I connect with Turkish-speaking travelers.",
    profileLabel: "A BACKGROUND BUILT AROUND PEOPLE", profileTitle: "Hospitality first. Stories always.",
    profileText: "My professional experience spans guest relations, tourism operations and guiding. Each role taught me something useful: how to listen, how to organise, and how to explain a place in a way that stays with you.",
    timeline1: "Guest Relations Officer", timeline2: "Operations Manager", timeline3: "Faculty of Tourism & Hotels",
    timelineDate1: "Klas Hotel Istanbul · 2021–2025", timelineDate2: "Olbia Travel & Tourism · 2018–2020", timelineDate3: "Graduate · 2005",
    contactLabel: "YOUR EGYPT STORY STARTS HERE", contactTitle: "Let’s plan a meaningful journey.",
    contactText: "Tell me what you’re curious about, when you’re visiting and what kind of experience you have in mind. We can shape the details together.",
    contactCta: "Chat on WhatsApp", bookingCta: "Plan a tour", emailCta: "Send an email", contactNote: "Choose the way you prefer to get in touch.",
    footerLine: "A thoughtful way to discover Egypt.", footerTop: "Back to top", menu: "Open menu", close: "Close menu",
    facts: "THE WAY I WORK", fact1: "Clear, natural explanations", fact2: "Flexible pace and thoughtful planning", fact3: "A personal connection to every place",
  },
  ar: {
    navAbout: "نبذة عني", navTours: "الجولات", navStories: "من الميدان", navGallery: "معرض الصور", navReviews: "آراء الضيوف", navContact: "تواصل",
    eyebrow: "مصر · التركية والإنجليزية", heroLine1: "اكتشف مصر", heroLine2: "بحكاية إنسانية.",
    heroBody: "تعرف على تاريخ مصر وأماكنها وناسها من خلال جولات تجمع بين المعلومة الواضحة والتجربة الشخصية.",
    explore: "اكتشف الجولات", scroll: "انزل لتبدأ الرحلة", introLabel: "مرشدك في مصر",
    aboutTitle: "مش مجرد أماكن... دي حكايات وروابط إنسانية.",
    aboutText: "أنا خالد عبد الله، مرشد سياحي في مصر، وبقدم الجولات باللغتين التركية والإنجليزية. عشت في إسطنبول 12 سنة، وده خلاني أفهم طبيعة الزائر التركي وأهمية إنه يحس بالراحة وهو بيكتشف ثقافة جديدة. أحمل ترخيص مزاولة الإرشاد السياحي من وزارة السياحة والآثار المصرية، وأنا عضو بنقابة المرشدين السياحيين. أسلوبي بسيط: شرح واضح، ووقت مناسب، وتواصل إنساني حقيقي.",
    aboutText2: "خلفيتي في السياحة والضيافة وإدارة العمليات بتساعدني أهتم بالتفاصيل وبالصورة الكبيرة في نفس الوقت، علشان تركز أنت على الاستمتاع بمصر.",
    years: "12 سنة في إسطنبول", languages: "التركية والإنجليزية", education: "كلية السياحة والفنادق · 2005",
    journeyLabel: "اختار طريقك لاكتشاف مصر", journeyTitle: "رحلات تتشكل على ذوقك.", journeyText: "من الأهرامات إلى شوارع القاهرة النابضة بالحياة، نكتشف مصر بإيقاع يسمح بالأسئلة والتفاصيل واللحظات غير المتوقعة.",
    cairo: "الأهرامات والمتحف المصري الكبير", cairoDesc: "اكتشف أهرامات الجيزة وأبو الهول، ثم تعرّف على كنوز المتحف المصري الكبير وحكايات الحضارة المصرية القديمة.",
    islamic: "قلعة صلاح الدين ومصر القديمة", islamicDesc: "زيارة قلعة صلاح الدين، وجامع عمرو بن العاص، والكنيسة المعلقة، وكنيس بن عزرا؛ رحلة بين معالم القاهرة الإسلامية والقبطية.",
    luxor: "الإسكندرية: المدينة القديمة والبحر المتوسط", luxorDesc: "اكتشف سراديب كوم الشقافة، ومكتبة الإسكندرية، وقلعة قايتباي المطلة على البحر المتوسط.",
    tailored: "رحلة مصممة لك", tailoredDesc: "برنامج مرن يتشكل حسب اهتماماتك ووقتك والأماكن التي تحب أن تفهمها بعمق.",
    fieldLabel: "حكايات من الميدان", fieldTitle: "كل مكان وراه حكاية تستحق تتسمع.",
    gemTitle: "المتحف المصري الكبير", gemDesc: "طريقة جديدة لاكتشاف آلاف السنين من تاريخ مصر؛ من التماثيل الضخمة إلى تفاصيل الحياة اليومية.",
    cairoTitle: "القاهرة طبقة بعد طبقة", fieldCairoDesc: "مدينة بتتقابل فيها الحكايات القديمة والإسلامية والحديثة في نفس الشارع.",
    istTitle: "منظور تركي", istDesc: "12 سنة في إسطنبول أثرت في لغتي وطريقة تفكيري وتواصلي مع الزائرين الناطقين بالتركية.",
    profileLabel: "خبرة أساسها التعامل مع الناس", profileTitle: "الضيافة أولاً... والحكايات دائماً.",
    profileText: "خبرتي المهنية تجمع بين علاقات النزلاء وتشغيل شركات السياحة والإرشاد. كل تجربة علمتني حاجة مهمة: أسمع كويس، أنظم التفاصيل، وأشرح المكان بطريقة تفضل في الذاكرة.",
    timeline1: "مسؤول علاقات النزلاء", timeline2: "مدير عمليات", timeline3: "كلية السياحة والفنادق",
    timelineDate1: "Klas Hotel Istanbul · 2021–2025", timelineDate2: "Olbia Travel & Tourism · 2018–2020", timelineDate3: "التخرج · 2005",
    contactLabel: "حكايتك مع مصر تبدأ هنا", contactTitle: "تعالى نخطط لرحلة لها معنى.",
    contactText: "احكي لي عن اهتماماتك وموعد زيارتك ونوع التجربة اللي بتدور عليها، ونرتب التفاصيل مع بعض.",
    contactCta: "تواصل معي على واتساب", bookingCta: "خطط جولتك", emailCta: "ابعت لي إيميل", contactNote: "اختار الطريقة الأنسب ليك للتواصل.",
    footerLine: "اكتشف مصر بحكاية مختلفة.", footerTop: "العودة للأعلى", menu: "افتح القائمة", close: "إغلاق القائمة",
    facts: "طريقتي في العمل", fact1: "شرح واضح وطبيعي", fact2: "إيقاع مرن وتنظيم باهتمام", fact3: "تواصل شخصي مع كل مكان",
  },
  tr: {
    navAbout: "Hakkımda", navTours: "Turlar", navStories: "Sahadan notlar", navGallery: "Galeri", navReviews: "Misafir Yorumları", navContact: "İletişim",
    eyebrow: "MISIR · TÜRKÇE & İNGİLİZCE", heroLine1: "Mısır’ı", heroLine2: "insan hikâyeleriyle keşfedin.",
    heroBody: "Mısır’ın tarihini, mekânlarını ve insanlarını; samimi anlatım ve kişisel bir deneyimle keşfedin.",
    explore: "Yolculukları keşfet", scroll: "BAŞLAMAK İÇİN KAYDIR", introLabel: "MISIR’DA REHBERİNİZ",
    aboutTitle: "Sadece yerler değil, hikâyeler ve bağlar.",
    aboutText: "Ben Khaled Abdalla. Mısır’da Türkçe ve İngilizce turlar düzenleyen bir tur rehberiyim. İstanbul’da 12 yıl yaşadım. Bu deneyim, Türk misafirlerin kendilerini rahat hissetmelerinin ve yeni bir kültürü kendi ritimlerinde keşfetmelerinin ne kadar önemli olduğunu öğretti. Mısır Turizm ve Eski Eserler Bakanlığı tarafından lisanslı bir turist rehberiyim ve Mısır Turist Rehberleri Sendikası üyesiyim. Anlatımım sade: anlaşılır bilgiler, doğru tempo ve samimi iletişim.",
    aboutText2: "Turizm, konaklama ve operasyon alanındaki geçmişim sayesinde hem ayrıntılarla hem de büyük resimle ilgileniyorum; böylece siz Mısır’ın keyfini çıkarabilirsiniz.",
    years: "İstanbul’da 12 yıl", languages: "Türkçe ve İngilizce", education: "Turizm ve Otelcilik · 2005",
    journeyLabel: "MISIR’DA KENDİ YOLUNUZU SEÇİN", journeyTitle: "Size göre şekillenen yolculuklar.", journeyText: "Piramitlerden Kahire’nin hareketli sokaklarına kadar Mısır’ı; sorulara, keşiflere ve beklenmedik anlara yer bırakan bir tempoyla keşfedin.",
    cairo: "Gize Piramitleri & Büyük Mısır Müzesi", cairoDesc: "Gize Piramitleri ve Sfenks’i keşfedin; ardından Büyük Mısır Müzesi’nde antik Mısır’ın hazineleriyle tanışın.",
    islamic: "Selahaddin Eyyubi Kalesi & Eski Kahire", islamicDesc: "Selahaddin Eyyubi Kalesi, Amr İbnü’l-Âs Camii, Asılı Kilise ve Ben Ezra Sinagogu’nu ziyaret ederek Kahire’nin İslamî ve Kıpti mirasını keşfedin.",
    luxor: "İskenderiye: Antik Kent & Akdeniz", luxorDesc: "Kom el-Şukafa Yeraltı Mezarları, İskenderiye Kütüphanesi ve Akdeniz’e bakan Kayıtbay Kalesi’ni keşfedin.",
    tailored: "Size özel bir rota", tailoredDesc: "İlgi alanlarınıza, seyahat temponuza ve daha yakından tanımak istediğiniz yerlere göre esnek bir program.",
    fieldLabel: "SAHADAN NOTLAR", fieldTitle: "Her yerin anlatılmaya değer bir hikâyesi var.",
    gemTitle: "Büyük Mısır Müzesi", gemDesc: "Anıtsal heykellerden günlük yaşamın ayrıntılarına kadar binlerce yıllık Mısır tarihine yeni bir bakış.",
    cairoTitle: "Katman katman Kahire", fieldCairoDesc: "Antik, Orta Çağ ve modern hikâyelerin aynı sokakta buluştuğu bir şehir.",
    istTitle: "Türkçe bir bakış", istDesc: "İstanbul’da geçen 12 yıl dilimi, bakış açımı ve Türkçe konuşan misafirlerle iletişimimi şekillendirdi.",
    profileLabel: "İNSANLARA ODAKLANAN BİR DENEYİM", profileTitle: "Önce misafirperverlik. Her zaman hikâyeler.",
    profileText: "Profesyonel geçmişim misafir ilişkileri, turizm operasyonları ve rehberliği kapsıyor. Her görev bana dinlemeyi, organize etmeyi ve bir yeri akılda kalacak şekilde anlatmayı öğretti.",
    timeline1: "Misafir İlişkileri Görevlisi", timeline2: "Operasyon Müdürü", timeline3: "Turizm ve Otelcilik Fakültesi",
    timelineDate1: "Klas Hotel Istanbul · 2021–2025", timelineDate2: "Olbia Travel & Tourism · 2018–2020", timelineDate3: "Mezuniyet · 2005",
    contactLabel: "MISIR HİKÂYENİZ BURADA BAŞLIYOR", contactTitle: "Anlamlı bir yolculuk planlayalım.",
    contactText: "İlgi alanlarınızı, ziyaret tarihinizi ve nasıl bir deneyim istediğinizi anlatın. Ayrıntıları birlikte şekillendirelim.",
    contactCta: "WhatsApp’tan yazın", bookingCta: "Tur planlayın", emailCta: "E-posta gönderin", contactNote: "Size uygun iletişim yöntemini seçin.",
    footerLine: "Mısır’ı özenle keşfedin.", footerTop: "Başa dön", menu: "Menüyü aç", close: "Menüyü kapat",
    facts: "ÇALIŞMA TARZIM", fact1: "Açık ve doğal anlatım", fact2: "Esnek tempo ve özenli planlama", fact3: "Her yerle kişisel bağ",
  },
};

type GalleryItem = {category:"giza"|"alex"|"cairo";en:string;ar:string;tr:string;src:string;source:string};
const commons = (file:string) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(file) + "?width=1200";
const galleryItems:GalleryItem[] = [
 {category:"giza",en:"The Pyramids of Giza",ar:"أهرامات الجيزة",tr:"Gize Piramitleri",src:commons("Gizeh Cheops Chephren Mykerinos BW 1.jpg"),source:"https://commons.wikimedia.org/wiki/Category:Quality_images_of_ancient_Egypt"},
 {category:"giza",en:"The Great Sphinx",ar:"أبو الهول",tr:"Büyük Sfenks",src:commons("Great Sphinx of Giza (أبو الهول).jpg"),source:"https://commons.wikimedia.org/wiki/Category:Quality_images_of_ancient_Egypt"},
 {category:"giza",en:"Grand Egyptian Museum",ar:"المتحف المصري الكبير",tr:"Büyük Mısır Müzesi",src:commons("View of Pyramids of Giza from Grand Egyptian Museum.jpg"),source:"https://commons.wikimedia.org/wiki/File:View_of_Pyramids_of_Giza_from_Grand_Egyptian_Museum.jpg"},
 {category:"giza",en:"Ramesses II at the GEM",ar:"تمثال رمسيس الثاني بالمتحف الكبير",tr:"Büyük Mısır Müzesi’nde II. Ramses",src:commons("Statue of Ramesses II at the Grand Egyptian Museum.jpg"),source:"https://commons.wikimedia.org/wiki/File:Statue_of_Ramesses_II_at_the_Grand_Egyptian_Museum.jpg"},
 {category:"giza",en:"The Hanging Obelisk",ar:"المسلة المعلقة",tr:"Asılı Dikilitaş",src:commons("Hanging Obelisk outside the Grand Egyptian Museum.jpg"),source:"https://commons.wikimedia.org/wiki/File:Hanging_Obelisk_outside_the_Grand_Egyptian_Museum.jpg"},
 {category:"giza",en:"Khafre Enthroned",ar:"تمثال خفرع الجالس",tr:"Tahta Oturan Kefren",src:commons("Khafre Enthroned, near-front view.JPG"),source:"https://commons.wikimedia.org/wiki/File:Khafre_Enthroned,_near-front_view.JPG"},
 {category:"giza",en:"Hatshepsut kneeling and offering nu jars",ar:"حتشبسوت راكعة وتقدم أواني القرابين",tr:"Diz çökmüş ve sunu kapları sunan Hatşepsut",src:commons("Hatshepsut Kneeling JE 53115.jpg"),source:"https://commons.wikimedia.org/wiki/File:Hatshepsut_Kneeling_JE_53115.jpg"},
 {category:"giza",en:"The Golden Mask of Tutankhamun",ar:"قناع توت عنخ آمون الذهبي",tr:"Tutankhamun’un Altın Maskesi",src:commons("The golden mask of Pharaoh Tutankhamun.jpg"),source:"https://commons.wikimedia.org/wiki/File:The_golden_mask_of_Pharaoh_Tutankhamun.jpg"},
 {category:"giza",en:"Tutankhamun’s gilded wooden throne",ar:"عرش توت عنخ آمون الخشبي المذهب",tr:"Tutankhamun’un yaldızlı ahşap tahtı",src:commons("Ägyptisches Museum Kairo 2019-11-09 Tutanchamun Grabschatz 01.jpg"),source:"https://commons.wikimedia.org/wiki/File:Ägyptisches_Museum_Kairo_2019-11-09_Tutanchamun_Grabschatz_01.jpg"},
 {category:"alex",en:"Catacombs of Kom El Shoqafa",ar:"سراديب كوم الشقافة",tr:"Kom el-Şukafa Yeraltı Mezarları",src:commons("Catacombs of Kom El Shoqafa, Alexandria, Egypt.jpg"),source:"https://commons.wikimedia.org/wiki/File:Catacombs_of_Kom_El_Shoqafa,_Alexandria,_Egypt.jpg"},
 {category:"alex",en:"Bibliotheca Alexandrina",ar:"مكتبة الإسكندرية",tr:"İskenderiye Kütüphanesi",src:commons("Egypt, Alexandria, Bibliotheca Alexandrina.jpg"),source:"https://commons.wikimedia.org/wiki/File:Egypt,_Alexandria,_Bibliotheca_Alexandrina.jpg"},
 {category:"alex",en:"Mediterranean Coast",ar:"شاطئ البحر المتوسط",tr:"Akdeniz Kıyısı",src:commons("Coast of Alexandria, A view From Bibliotheca Alexandrina, Egypt.jpg"),source:"https://commons.wikimedia.org/wiki/File:Coast_of_Alexandria,_A_view_From_Bibliotheca_Alexandrina,_Egypt.jpg"},
 {category:"alex",en:"Qaitbay Citadel",ar:"قلعة قايتباي",tr:"Kayıtbay Kalesi",src:commons("Citadel of Qaitbay in Alexandria, Egypt.png"),source:"https://commons.wikimedia.org/wiki/File:Citadel_of_Qaitbay_in_Alexandria,_Egypt.png"},
 {category:"cairo",en:"Saladin Citadel",ar:"قلعة صلاح الدين",tr:"Selahaddin Kalesi",src:commons("Citadel of Saladin & Mohamed Ali Mosque.jpg"),source:"https://commons.wikimedia.org/wiki/File:Citadel_of_Saladin_%26_Mohamed_Ali_Mosque.jpg"},
 {category:"cairo",en:"Mosque of Muhammad Ali — Exterior",ar:"جامع محمد علي من الخارج",tr:"Kavalalı Mehmet Ali Paşa Camii — Dış",src:commons("Mosque of Muhammad Ali, Cairo Citadel.jpg"),source:"https://commons.wikimedia.org/wiki/File:Mosque_of_Muhammad_Ali,_Cairo_Citadel.jpg"},
 {category:"cairo",en:"Mosque of Amr ibn al-As",ar:"جامع عمرو بن العاص",tr:"Amr bin As Camii",src:commons("Mosque of Amr Interior.jpg"),source:"https://commons.wikimedia.org/wiki/File:Mosque_of_Amr_Interior.jpg"},
 {category:"cairo",en:"The Hanging Church",ar:"الكنيسة المعلقة",tr:"Asma Kilise",src:commons("Hanging Church (Al-Muallaqa), Old Cairo, 2020.jpg"),source:"https://commons.wikimedia.org/wiki/Category:Egypt_photographs_taken_on_2020-03-04"},
 {category:"cairo",en:"Babylon Fortress",ar:"حصن بابليون",tr:"Babil Kalesi",src:commons("Walls of the Roman fortress of Babylon, Old Cairo, 2020.jpg"),source:"https://commons.wikimedia.org/wiki/Category:Egypt_photographs_taken_on_2020-03-04"},
 {category:"cairo",en:"Ben Ezra Synagogue",ar:"كنيس بن عزرا",tr:"Ben Ezra Sinagogu",src:commons("Interior of the Ben Ezra Synagogue, Old Cairo, 2020.jpg"),source:"https://commons.wikimedia.org/wiki/Category:Egypt_photographs_taken_on_2020-03-04"}
];

const tourDetails = {
  en: [
    {
      overview: "A full-day introduction to the Giza Plateau and the story of ancient Egypt, followed by a guided visit to the Grand Egyptian Museum. The order and pace can be adjusted to site conditions and your interests.",
      highlights: ["The Great Pyramid of Khufu and the Giza pyramid landscape", "The panoramic viewpoint for memorable photos", "The Great Sphinx and the Valley Temple", "The Grand Egyptian Museum and its major highlights"],
      schedule: [["09:00", "Pickup from your hotel in Cairo or Giza."], ["09:30", "Arrive at the Giza Plateau. Introduction to the three pyramids and the history of the Old Kingdom."], ["10:00", "Explore the pyramid area and learn about the builders, construction theories and royal funerary beliefs."], ["11:15", "Panoramic viewpoint: time for photographs and an overview of the Giza landscape."], ["11:45", "Visit the Great Sphinx and the Valley Temple; discover their connection with King Khafre."], ["12:45", "Lunch break (meal not included unless agreed in advance)."], ["13:45", "Transfer to the Grand Egyptian Museum."], ["14:00–16:30", "Guided museum visit, exploring selected masterpieces and the story of ancient Egyptian civilization."], ["17:00", "End of the tour and drop-off."]],
    },
    {
      overview: "Discover the layers of Cairo’s religious and architectural heritage, from the early Islamic city of Fustat and the Coptic landmarks of Old Cairo to the medieval Citadel overlooking the city.",
      highlights: ["Mosque of Amr ibn al-As in Fustat", "The Hanging Church", "Ben Ezra Synagogue", "Saladin Citadel and the Mosque of Muhammad Ali"],
      schedule: [["09:00", "Pickup from your hotel."], ["09:30", "Visit the Mosque of Amr ibn al-As, one of the most important early Islamic landmarks in Egypt."], ["10:30", "Explore the Coptic quarter and the Hanging Church, with an introduction to the history of Egypt’s Christian community."], ["11:30", "Visit Ben Ezra Synagogue and learn about the Jewish heritage of Old Cairo."], ["12:30", "Lunch break (meal not included unless agreed in advance)."], ["13:30", "Transfer to Saladin Citadel and explore its historic complex."], ["14:15", "Visit the Mosque of Muhammad Ali and enjoy the panoramic views over Cairo."], ["16:30", "Begin the return transfer."], ["17:00", "End of the tour and drop-off, subject to traffic."]],
    },
    {
      overview: "A full-day journey from Cairo to Alexandria, Egypt’s celebrated Mediterranean city. Explore its ancient underground tombs, modern library and historic sea-facing citadel.",
      highlights: ["Catacombs of Kom El Shoqafa", "Bibliotheca Alexandrina", "Qaitbay Citadel and the Mediterranean waterfront"],
      schedule: [["07:00", "Depart from your hotel in Cairo for Alexandria."], ["10:00", "Arrive in Alexandria and visit the Catacombs of Kom El Shoqafa, an extraordinary blend of Egyptian, Greek and Roman artistic traditions."], ["11:30", "Visit Bibliotheca Alexandrina and discover its role as a modern cultural landmark inspired by the ancient Library of Alexandria."], ["13:00", "Lunch break (meal not included unless agreed in advance)."], ["14:15", "Explore Qaitbay Citadel, built on the historic site associated with the ancient Lighthouse of Alexandria."], ["16:00", "Enjoy time by the Mediterranean waterfront and begin moving towards the departure point."], ["17:00", "Depart Alexandria for Cairo. Arrival in Cairo is expected around 20:00, depending on traffic and road conditions."]],
    },
  ],
  ar: [
    {
      overview: "يوم كامل لاكتشاف هضبة الجيزة وحكاية الحضارة المصرية القديمة، ثم زيارة المتحف المصري الكبير مع شرح لأهم مقتنياته. يمكن تعديل ترتيب الزيارة وسرعتها حسب ظروف الموقع واهتماماتك.",
      highlights: ["الهرم الأكبر للملك خوفو ومشهد أهرامات الجيزة", "منطقة التصوير البانورامي", "تمثال أبو الهول ومعبد الوادي", "المتحف المصري الكبير وأبرز القطع الأثرية"],
      schedule: [["09:00", "التحرك من الفندق في القاهرة أو الجيزة."], ["09:30", "الوصول إلى هضبة الجيزة ومقدمة عن الأهرامات الثلاثة وتاريخ الدولة القديمة."], ["10:00", "استكشاف منطقة الأهرامات والتعرف على بنائها والملوك والمعتقدات الجنائزية."], ["11:15", "التوقف عند نقطة التصوير البانورامي لالتقاط الصور ومشاهدة الأهرامات من أعلى."], ["11:45", "زيارة أبو الهول ومعبد الوادي والتعرف على ارتباطهما بالملك خفرع."], ["12:45", "استراحة للغداء (غير شامل إلا إذا تم الاتفاق مسبقاً)."], ["13:45", "الانتقال إلى المتحف المصري الكبير."], ["14:00–16:30", "جولة إرشادية داخل المتحف للتعرف على مجموعة مختارة من روائعه وتاريخ الحضارة المصرية."], ["17:00", "نهاية الجولة والعودة إلى الفندق."]],
    },
    {
      overview: "رحلة لاكتشاف طبقات التراث الديني والمعماري في القاهرة؛ من الفسطاط وبدايات التاريخ الإسلامي، إلى معالم القاهرة القبطية، ثم قلعة صلاح الدين المطلة على المدينة.",
      highlights: ["جامع عمرو بن العاص بالفسطاط", "الكنيسة المعلقة", "كنيس بن عزرا", "قلعة صلاح الدين ومسجد محمد علي"],
      schedule: [["09:00", "التحرك من الفندق."], ["09:30", "زيارة جامع عمرو بن العاص والتعرف على مكانته في بدايات التاريخ الإسلامي في مصر."], ["10:30", "زيارة منطقة مصر القديمة والكنيسة المعلقة، مع شرح تاريخ الوجود القبطي في مصر."], ["11:30", "زيارة كنيس بن عزرا والتعرف على جانب من التراث اليهودي في القاهرة القديمة."], ["12:30", "استراحة للغداء (غير شامل إلا إذا تم الاتفاق مسبقاً)."], ["13:30", "الانتقال إلى قلعة صلاح الدين واستكشاف مجمعها التاريخي."], ["14:15", "زيارة مسجد محمد علي والاستمتاع بالإطلالة البانورامية على القاهرة."], ["16:30", "بدء رحلة العودة."], ["17:00", "نهاية الجولة والعودة إلى الفندق، وفقاً لحالة المرور."]],
    },
    {
      overview: "رحلة يوم كامل من القاهرة إلى الإسكندرية، عروس البحر المتوسط. نكتشف سراديبها الأثرية، ومكتبتها الحديثة، وقلعتها التاريخية المطلة على البحر.",
      highlights: ["سراديب كوم الشقافة", "مكتبة الإسكندرية", "قلعة قايتباي والكورنيش"],
      schedule: [["07:00", "التحرك من الفندق في القاهرة إلى الإسكندرية."], ["10:00", "الوصول وزيارة سراديب كوم الشقافة، أحد أهم المواقع التي تجمع بين الفنون المصرية واليونانية والرومانية."], ["11:30", "زيارة مكتبة الإسكندرية والتعرف على دورها الثقافي الحديث وصلتها برمز المكتبة القديمة."], ["13:00", "استراحة للغداء (غير شامل إلا إذا تم الاتفاق مسبقاً)."], ["14:15", "زيارة قلعة قايتباي، التي شُيدت في الموقع التاريخي المرتبط بمنارة الإسكندرية القديمة."], ["16:00", "وقت للاستمتاع بمنظر البحر المتوسط والتوجه إلى نقطة الانطلاق."], ["17:00", "مغادرة الإسكندرية والعودة إلى القاهرة. الوصول المتوقع حوالي 20:00 حسب المرور وحالة الطريق."]],
    },
  ],
  tr: [
    {
      overview: "Gize Platosu’nu ve Antik Mısır’ın hikâyesini keşfedeceğiniz, ardından Büyük Mısır Müzesi’nde seçkin eserleri tanıyacağınız tam günlük bir gezi. Sıralama ve tempo, saha koşullarına ve ilgi alanlarınıza göre uyarlanabilir.",
      highlights: ["Khufu’nun Büyük Piramidi ve Gize piramitleri", "Panoramik fotoğraf noktası", "Büyük Sfenks ve Vadi Tapınağı", "Büyük Mısır Müzesi’nin önemli eserleri"],
      schedule: [["09:00", "Kahire veya Gize’deki otelinizden hareket."], ["09:30", "Gize Platosu’na varış; üç piramit ve Eski Krallık dönemi hakkında giriş."], ["10:00", "Piramitler bölgesini keşif; inşa yöntemleri, krallar ve cenaze inançları hakkında anlatım."], ["11:15", "Panoramik seyir noktasında fotoğraf molası."], ["11:45", "Büyük Sfenks ve Vadi Tapınağı ziyareti; Kral Kefren ile bağlantıları."], ["12:45", "Öğle yemeği molası (önceden anlaşılmadıkça fiyata dahil değildir)."], ["13:45", "Büyük Mısır Müzesi’ne transfer."], ["14:00–16:30", "Müzede rehberli gezi; seçilmiş başyapıtlar ve Antik Mısır uygarlığının öyküsü."], ["17:00", "Turun sona ermesi ve otele dönüş."]],
    },
    {
      overview: "Kahire’nin dini ve mimari mirasını katman katman keşfedin: Fustat’taki erken dönem İslam mirasından Eski Kahire’nin Kıpti eserlerine ve şehre hâkim Selahaddin Eyyubi Kalesi’ne.",
      highlights: ["Fustat’taki Amr İbnü’l-Âs Camii", "Asılı Kilise", "Ben Ezra Sinagogu", "Selahaddin Eyyubi Kalesi ve Muhammed Ali Camii"],
      schedule: [["09:00", "Otelinizden hareket."], ["09:30", "Amr İbnü’l-Âs Camii ziyareti; Mısır’daki erken İslam tarihindeki önemi."], ["10:30", "Eski Kahire’de Asılı Kilise ziyareti ve Mısır’daki Kıpti mirasına giriş."], ["11:30", "Ben Ezra Sinagogu ziyareti ve Eski Kahire’nin Yahudi mirası hakkında bilgi."], ["12:30", "Öğle yemeği molası (önceden anlaşılmadıkça fiyata dahil değildir)."], ["13:30", "Selahaddin Eyyubi Kalesi’ne transfer ve tarihi kompleksin keşfi."], ["14:15", "Muhammed Ali Camii ziyareti ve Kahire manzarasının keyfi."], ["16:30", "Dönüş yolculuğuna başlama."], ["17:00", "Trafik durumuna bağlı olarak turun sona ermesi ve otele dönüş."]],
    },
    {
      overview: "Kahire’den Akdeniz kıyısındaki İskenderiye’ye tam günlük gezi. Antik yeraltı mezarlarını, modern kütüphaneyi ve denize bakan tarihi kaleyi keşfedin.",
      highlights: ["Kom el-Şukafa Yeraltı Mezarları", "İskenderiye Kütüphanesi", "Kayıtbay Kalesi ve Akdeniz sahili"],
      schedule: [["07:00", "Kahire’deki otelinizden İskenderiye’ye hareket."], ["10:00", "İskenderiye’ye varış ve Mısır, Yunan ve Roma sanatını bir araya getiren Kom el-Şukafa Yeraltı Mezarları ziyareti."], ["11:30", "İskenderiye Kütüphanesi ziyareti; modern kültürel rolü ve antik kütüphaneyle sembolik bağı."], ["13:00", "Öğle yemeği molası (önceden anlaşılmadıkça fiyata dahil değildir)."], ["14:15", "Antik İskenderiye Feneri’nin bulunduğu tarihi alanla ilişkilendirilen Kayıtbay Kalesi ziyareti."], ["16:00", "Akdeniz kıyısında kısa serbest zaman ve dönüş noktasına geçiş."], ["17:00", "İskenderiye’den Kahire’ye dönüş. Trafik ve yol koşullarına bağlı olarak Kahire’ye varış yaklaşık 20:00."]],
    },
  ],
};

function Mark() {
  return (
    <svg viewBox="0 0 52 52" aria-hidden="true" className="brand-mark">
      <path d="M26 3 43 13v26L26 49 9 39V13L26 3Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M26 10 36 16v20L26 42 16 36V16l10-6Z" fill="none" stroke="currentColor" strokeWidth="1" opacity=".55" />
      <path d="M26 14v24M14 26h24M18 18l16 16M34 18 18 34" stroke="currentColor" strokeWidth="1.1" opacity=".8" />
      <circle cx="26" cy="26" r="3" fill="currentColor" />
    </svg>
  );
}

function Index() {
  const [lang, setLang] = useState<Lang>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [expandedTour, setExpandedTour] = useState<number | null>(null);
  const [galleryFilter, setGalleryFilter] = useState<"all"|"giza"|"alex"|"cairo">("all");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const [videoStarted, setVideoStarted] = useState(false);
  const [bookingTour, setBookingTour] = useState("Giza Pyramids & Grand Egyptian Museum");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingGuests, setBookingGuests] = useState("2");
  const [bookingNote, setBookingNote] = useState("");
  const t = copy[lang];
  const rtl = lang === "ar";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          reveal.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => { reveal.disconnect(); window.removeEventListener("scroll", update); };
  }, [lang, rtl]);

  useEffect(() => {
    const video = document.querySelector<HTMLVideoElement>(".hero-video");
    const source = video?.querySelector<HTMLSourceElement>("source[data-src]");
    if (!video || !source) return;
    const src = source.dataset.src;
    if (!src) return;

    // Load the current intro on both desktop and mobile. Muted, inline playback
    // is eligible for autoplay on modern mobile browsers; keep the play button
    // available as a fallback when a browser blocks autoplay.
    video.muted = true;
    video.playsInline = true;
    video.preload = "metadata";
    source.src = src;
    source.removeAttribute("data-src");
    const showControls = () => {
      video.controls = true;
      setVideoStarted(false);
    };
    video.addEventListener("error", showControls);
    video.load();
    void video.play()
      .then(() => setVideoStarted(true))
      .catch(() => {
        video.controls = true;
        setVideoStarted(false);
      });
    return () => video.removeEventListener("error", showControls);
  }, []);

  const playHeroVideo = () => {
    const video = document.querySelector<HTMLVideoElement>(".hero-video");
    const source = video?.querySelector<HTMLSourceElement>("source[data-src]");
    if (!video) return;
    video.muted = true;
    video.playsInline = true;
    video.controls = true;
    video.preload = "metadata";
    if (source?.dataset.src) {
      source.src = source.dataset.src;
      source.removeAttribute("data-src");
      video.load();
    }
    void video.play()
      .then(() => setVideoStarted(true))
      .catch(() => { video.controls = true; });
  };

  useEffect(() => { if (!lightbox) return; const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setLightbox(null); }; window.addEventListener("keydown", onKeyDown); return () => window.removeEventListener("keydown", onKeyDown); }, [lightbox]);

  const closeMenu = () => setMenuOpen(false);
  const links: [string, string][] = [ ["#about", t.navAbout], ["#journeys", t.navTours], ["#field-notes", t.navStories], ["#gallery", t.navGallery], ["#reviews", t.navReviews], ["#contact", t.navContact] ];

  return (
    <main className={`portfolio ${rtl ? "is-rtl" : ""}`}>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
      <header className="site-header">
        <a href="#top" className="brand"><Mark/><span><strong>KHALED ABDALLA</strong><small>EGYPT TOUR GUIDE</small></span></a>
        <nav className="desktop-nav" aria-label="Main navigation">{links.map(([href, label]) => <a href={href} key={href}>{label}</a>)}</nav>
        <div className="header-actions">
          <div className="language-switch" aria-label="Choose language">
            {(["en", "tr", "ar"] as Lang[]).map((l) => <button key={l} onClick={() => setLang(l)} className={lang === l ? "active" : ""} aria-label={l === "tr" ? "Türkçe" : l === "ar" ? "العربية" : "English"} aria-pressed={lang === l}>{l.toUpperCase()}</button>)}
          </div>
          <a href="#booking" className="header-cta">{t.bookingCta}<ArrowUpRight size={15}/></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? t.close : t.menu} aria-expanded={menuOpen} aria-controls="mobile-navigation">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>
      {menuOpen && <div className="mobile-menu" id="mobile-navigation">{links.map(([href,label]) => <a href={href} key={href} onClick={closeMenu}>{label}<ArrowUpRight size={17}/></a>)}</div>}

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot"/>{t.eyebrow}</p>
          <h1>{t.heroLine1}<br/><em>{t.heroLine2}</em></h1>
          <p className="hero-description">{t.heroBody}</p>
          <a className="primary-link" href="#journeys">{t.explore}<span><ArrowUpRight size={18}/></span></a>
        </div>
        <div className="hero-visual"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><video className="hero-photo hero-video" autoPlay muted loop playsInline preload="metadata" aria-label="Khaled Abdalla guiding visitors through Egypt"><source data-src="https://d2ol7oe51mr4n9.cloudfront.net/user_3JdxSMywJqOgDmz8I2fI3w5YD5G/cac5e79c-a8a2-4110-83b7-397a0bb23857.mp4" type="video/mp4" /></video>{!videoStarted && <button type="button" className="hero-video-play" onClick={playHeroVideo}>{lang === "ar" ? "تشغيل الفيديو" : lang === "tr" ? "Videoyu oynat" : "Play intro video"}</button>}<div className="hero-index"><span>01 / 04</span><i/></div><div className="hero-caption">AN OPEN DOOR TO EGYPT</div></div>
        <a href="#about" className="scroll-cue"><span>{t.scroll}</span><ArrowDown size={16}/></a>
        <div className="hero-side-note">30° 02′ N&nbsp;&nbsp; 31° 14′ E</div>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="section-rail reveal"><span>01</span><i/>{t.introLabel}</div>
        <div className="about-grid about-grid-profile">
          <div className="about-heading reveal"><p className="eyebrow">{t.navAbout.toUpperCase()}</p><h2>{t.aboutTitle}</h2><div className="about-stamp"><Compass size={24}/><span>GUIDED BY<br/>CURIOSITY</span></div></div>
          <div className="about-copy reveal"><p>{t.aboutText}</p><p>{t.aboutText2}</p><div className="about-facts"><div><strong>12</strong><span>{t.years}</span></div><div><strong>02</strong><span>{t.languages}</span></div><div><strong>’05</strong><span>{t.education}</span></div></div></div>
          <figure className="guide-portrait reveal"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3JdxSMywJqOgDmz8I2fI3w5YD5G/69b1ee1a-4df1-4c26-b1e0-730e20aadacb.webp" alt="Khaled Abdalla, Egypt tour guide" loading="lazy" decoding="async"/><figcaption><span>KHALED ABDALLA</span><small>YOUR GUIDE IN EGYPT · TURKISH & ENGLISH</small></figcaption></figure>
        </div>
        <div className="fact-strip reveal"><span>{t.facts}</span><p><i/> {t.fact1}</p><p><i/> {t.fact2}</p><p><i/> {t.fact3}</p></div>
        <div className="credentials-strip reveal">
          <div><span className="credential-mark">✓</span><p><strong>{lang === "ar" ? "مرشد سياحي مرخص" : lang === "tr" ? "Lisanslı turist rehberi" : "Licensed Tour Guide"}</strong><small>{lang === "ar" ? "وزارة السياحة والآثار المصرية" : lang === "tr" ? "Mısır Turizm ve Eski Eserler Bakanlığı" : "Egyptian Ministry of Tourism and Antiquities"}</small></p></div>
          <div><span className="credential-mark">✓</span><p><strong>{lang === "ar" ? "عضو نقابة المرشدين السياحيين" : lang === "tr" ? "Turist Rehberleri Sendikası Üyesi" : "Member of the Egyptian Tourist Guides Syndicate"}</strong><small>{lang === "ar" ? "اعتماد مهني وعضوية نقابية" : lang === "tr" ? "Mesleki üyelik ve temsil" : "Professional membership"}</small></p></div>
        </div>
      </section>

      <section className="journeys-section section-pad" id="journeys">
        <div className="section-heading reveal"><div><p className="eyebrow">02 / {t.journeyLabel}</p><h2>{t.journeyTitle}</h2></div><p>{t.journeyText}</p></div>
        <div className="journey-grid">
          {[
            { title: t.cairo, desc: t.cairoDesc, image: "https://images.pexels.com/photos/30207881/pexels-photo-30207881.jpeg?cs=srgb&dl=pexels-noor-din-36749271-30207881.jpg&fm=jpg", alt: "Wide view of the Giza Pyramids and the Great Sphinx together" },
            { title: t.islamic, desc: t.islamicDesc, image: "/images/old-cairo-street.jpg", alt: "Historic Cairo and its heritage sites" },
            { title: t.luxor, desc: t.luxorDesc, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Citadel_of_Qaitbay%2C_Alexandria%2C_Egypt.jpg/1280px-Citadel_of_Qaitbay%2C_Alexandria%2C_Egypt.jpg", alt: "Qaitbay Citadel in Alexandria, Egypt" },
          ].map((tour, index) => {
            const details = tourDetails[lang][index];
            const expanded = expandedTour === index;
            return <article className="journey-card reveal" key={tour.title}>
              <div className="journey-art"><img className="journey-photo" loading="lazy" decoding="async" src={tour.image} alt={tour.alt} /><span className="card-number">0{index + 1}</span></div>
              <div className="journey-info"><div><h3>{tour.title}</h3><p>{tour.desc}</p></div><a href={lang === "tr" ? `/tr/turlar/${["giza","old-cairo","alexandria"][index]}` : `/journeys/${["giza","old-cairo","alexandria"][index]}`} aria-label={tour.title}><ArrowUpRight/></a></div>
              <button className="tour-toggle" type="button" aria-expanded={expanded} onClick={() => setExpandedTour(expanded ? null : index)}>{expanded ? (lang === "ar" ? "إخفاء تفاصيل الرحلة" : lang === "tr" ? "Programı gizle" : "Hide itinerary") : (lang === "ar" ? "اكتشف البرنامج وخطة الزيارة" : lang === "tr" ? "Programı ve gezi planını inceleyin" : "Explore tour & itinerary")}<span>{expanded ? "−" : "+"}</span></button>
              {expanded && <div className="journey-details">
                <p className="tour-overview">{details.overview}</p>
                <h4>{lang === "ar" ? "أهم المعالم" : lang === "tr" ? "Öne Çıkan Yerler" : "Highlights"}</h4>
                <ul>{details.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
                <h4>{lang === "ar" ? "خطة الزيارة" : lang === "tr" ? "Gezi Programı" : "Suggested Itinerary"}</h4>
                <div className="tour-schedule">{details.schedule.map(([time, activity]) => <div className="tour-stop" key={time}><time>{time}</time><p>{activity}</p></div>)}</div><p className="tour-note">{lang === "ar" ? "المواعيد تقريبية وقد تتغير حسب حركة المرور ومواعيد فتح المواقع وظروف الزيارة." : lang === "tr" ? "Saatler yaklaşık olup trafiğe, ziyaret saatlerine ve saha koşullarına göre değişebilir." : "Times are approximate and may vary with traffic, opening hours and site conditions."}</p>
              </div>}
            </article>;
          })}
        </div>
        <nav className="turkish-tour-links" aria-label="Turkish private tour pages">
          <span>Türkçe özel turlar:</span>
          <a href="/tr/turlar/giza">Gize Piramitleri ve Büyük Mısır Müzesi</a>
          <a href="/tr/turlar/old-cairo">Eski Kahire ve Selahaddin Kalesi</a>
          <a href="/tr/turlar/alexandria">İskenderiye özel turu</a>
        </nav>
      </section>

      <section className="field-section section-pad" id="field-notes">
        <div className="section-heading field-heading reveal"><div><p className="eyebrow">03 / {t.fieldLabel}</p><h2>{t.fieldTitle}</h2></div><span className="field-aside">A CLOSER LOOK<br/>AT THE DETAILS</span></div>
        <div className="field-grid">
          <article className="field-card field-main reveal"><div className="field-image"><img className="field-photo" loading="lazy" decoding="async" src="/images/gem-facade.jpg" alt="The facade of the Grand Egyptian Museum" /><span className="field-chip">CAIRO · GIZA PLATEAU</span></div><div className="field-copy"><span>01 — MUSEUMS & MEMORY</span><h3>{t.gemTitle}</h3><p>{t.gemDesc}</p></div></article>
          <article className="field-card reveal"><div className="field-image"><img className="field-photo" loading="lazy" decoding="async" src="/images/old-cairo-street.jpg" alt="A lively market street in historic Cairo" /><span className="field-chip">THE CITY</span></div><div className="field-copy"><span>02 — STREETS & STORIES</span><h3>{t.cairoTitle}</h3><p>{t.fieldCairoDesc}</p></div></article>
          <article className="field-card reveal"><div className="field-image"><img className="field-photo" loading="lazy" decoding="async" src="/images/istanbul-bosphorus.jpg" alt="A mosque and the Bosphorus in Istanbul" /><span className="field-chip">ISTANBUL · TÜRKİYE</span></div><div className="field-copy"><span>03 — LANGUAGE & CULTURE</span><h3>{t.istTitle}</h3><p>{t.istDesc}</p></div></article>
        </div>
        <p className="photo-credits">PHOTO CREDITS · <a href="https://www.pexels.com/photo/sphinx-and-pyramid-in-giza-14085756/" target="_blank" rel="noreferrer">Alexander Popovkin</a> · <a href="https://www.pexels.com/photo/facade-of-the-grand-egyptian-museum-in-giza-egypt-26964135/" target="_blank" rel="noreferrer">Omar Elsharawy</a> · <a href="https://www.pexels.com/photo/people-walking-on-street-3727261/" target="_blank" rel="noreferrer">Alex Azabache</a> · <a href="https://www.pexels.com/photo/al-hakim-mosque-in-cairo-25490172/" target="_blank" rel="noreferrer">Sameh Solow</a> · <a href="https://www.pexels.com/photo/ancient-columns-and-statues-at-karnak-temple-in-luxor-37559108/" target="_blank" rel="noreferrer">Muhammed Fatih Beki</a> · <a href="https://www.pexels.com/photo/bosphorus-view-of-istanbul-with-iconic-mosque-36168567/" target="_blank" rel="noreferrer">Mehmet Raşit Özarslan</a> · <a href="https://commons.wikimedia.org/wiki/File:The_Great_Pyramid_%26_The_Pyramid_of_Khafre_with_the_Great_Sphinx_in_the_foreground.jpg" target="_blank" rel="noreferrer">Giza: Slyronit (CC BY-SA 4.0)</a> · <a href="https://commons.wikimedia.org/wiki/File:Cairo_at_night_2025.jpg" target="_blank" rel="noreferrer">Cairo at night: Suha El-Qadi (CC0)</a> · <a href="https://commons.wikimedia.org/wiki/File:Citadel_of_Qaitbay,_Alexandria,_Egypt.jpg" target="_blank" rel="noreferrer">Qaitbay Citadel: Vyacheslav Argenberg (CC BY 2.0)</a></p>
      </section>

      <section className="gallery-section section-pad" id="gallery">
        <div className="section-heading reveal"><div><p className="eyebrow">04 / {lang === "ar" ? "معرض مصر" : lang === "tr" ? "MISIR GALERİSİ" : "EGYPT IN PICTURES"}</p><h2>{lang === "ar" ? "مصر... من آثارها إلى تفاصيلها." : lang === "tr" ? "Mısır’ın hikâyeleri, kare kare." : "A country of stories, captured."}</h2></div><p>{lang === "ar" ? "مجموعة مختارة من أبرز محطات رحلاتنا: الجيزة والمتحف المصري الكبير والقاهرة التاريخية والإسكندرية." : lang === "tr" ? "Gize’den Büyük Mısır Müzesi’ne, Eski Kahire’den İskenderiye’ye uzanan seçilmiş kareler." : "A curated look at the places we explore together — from Giza and the Grand Egyptian Museum to Old Cairo and Alexandria."}</p></div>
        <div className="gallery-filters" role="group" aria-label={lang === "ar" ? "تصفية الصور" : lang === "tr" ? "Galeriyi filtrele" : "Filter gallery"}>
          {([{id:"all",en:"All places",ar:"كل الصور",tr:"Tümü"},{id:"giza",en:"Giza & GEM",ar:"الجيزة والمتحف",tr:"Gize & Müze"},{id:"alex",en:"Alexandria",ar:"الإسكندرية",tr:"İskenderiye"},{id:"cairo",en:"Old Cairo",ar:"القاهرة التاريخية",tr:"Eski Kahire"}] as const).map((filter) => <button key={filter.id} className={galleryFilter===filter.id?"active":""} aria-pressed={galleryFilter===filter.id} onClick={()=>setGalleryFilter(filter.id)}>{filter[lang]}</button>)}
        </div>
        <div className="gallery-grid">
          {galleryItems.filter((item)=>galleryFilter==="all"||item.category===galleryFilter).map((item,index)=><button className="gallery-item reveal" key={item.en} onClick={()=>setLightbox(item)} aria-label={lang==="ar"?"عرض صورة "+item.ar:lang==="tr"?item.tr+" fotoğrafını aç":"Open "+item.en+" photo"}>
            <img loading="lazy" decoding="async" src={item.src} alt={item[lang]} />
            <span className="gallery-overlay"><small>{item.category==="giza"?"GIZA · GRAND EGYPTIAN MUSEUM":item.category==="alex"?"ALEXANDRIA · MEDITERRANEAN":"CAIRO · OLD CITY"}</small><strong>{item[lang]}</strong><i>↗</i></span>
          </button>)}
        </div>
        <p className="gallery-note">{lang==="ar"?"مصدر الصورتين: حتشبسوت — تصوير محمد عاشور؛ عرش توت عنخ آمون — تصوير Djehouty. الصورتان بترخيص CC BY-SA 4.0، والتفاصيل في صفحات المصدر.":"Photo credits: Hatshepsut — Muhammed Ashour; Tutankhamun’s throne — Djehouty. Both images are licensed CC BY-SA 4.0; see each source page for details."} <a href="https://commons.wikimedia.org/wiki/File:Hatshepsut_Kneeling_JE_53115.jpg" target="_blank" rel="noreferrer">Hatshepsut photo ↗</a> · <a href="https://commons.wikimedia.org/wiki/File:Ägyptisches_Museum_Kairo_2019-11-09_Tutanchamun_Grabschatz_01.jpg" target="_blank" rel="noreferrer">Tutankhamun throne photo ↗</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a></p>
      </section>
      {lightbox && <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={lightbox[lang]} onClick={()=>setLightbox(null)}><button className="lightbox-close" onClick={()=>setLightbox(null)} aria-label="Close">×</button><img src={lightbox.src} alt={lightbox[lang]} onClick={(event)=>event.stopPropagation()}/><div className="lightbox-caption"><strong>{lightbox[lang]}</strong><a href={lightbox.source} target="_blank" rel="noreferrer" onClick={(event)=>event.stopPropagation()}>{lang==="ar"?"المصدر والترخيص":lang==="tr"?"Kaynak ve lisans":"Source & licence"} ↗</a></div></div>}

      <section className="reviews-section section-pad" id="reviews">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">05 / {lang === "ar" ? "آراء الضيوف" : lang === "tr" ? "MİSAFİR YORUMLARI" : "GUEST REVIEWS"}</p>
            <h2>{lang === "ar" ? "تجارب حقيقية من ضيوفنا." : lang === "tr" ? "Misafirlerimizin deneyimleri." : "Kind words from our guests."}</h2>
          </div>
          <span className="review-source-label">VERIFIED GUEST FEEDBACK</span>
        </div>
        <article className="review-card reveal">
          <div className="review-card-top">
            <div className="review-rating">
              <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <span className="review-rating-caption">FIVE-STAR GUEST REVIEW</span>
            </div>
            <span className="review-platform"><span className="review-platform-dot"/> SHARED ON OFFICIAL GUIDES</span>
          </div>
          <div className="review-quote-mark" aria-hidden="true">“</div>
          <h3>Excellent Guide – Highly Recommended!</h3>
          <div className="review-quote">
            <p>We spent three wonderful days exploring Cairo and its surroundings with our guide, and we couldn't have asked for a better experience!</p>
            <p>He was always punctual, extremely knowledgeable, and shared fascinating insights into Egyptian history and culture. Everything was perfectly organized and ran smoothly throughout our trip.</p>
            <p>What we appreciated most was his flexibility and willingness to adapt the itinerary to our interests and pace. We never felt rushed and could really enjoy every place we visited.</p>
            <p>On top of that, he was friendly, professional, and genuinely passionate about his work.</p>
            <p>A fantastic experience from start to finish. We would absolutely recommend him to anyone visiting Cairo!</p>
          </div>
          <div className="review-card-footer">
            <span className="review-avatar" aria-hidden="true">C</span>
            <div><strong>Christian Ludwig</strong><small>Guest · Official Guides</small></div>
            <span className="review-original-note">ORIGINAL GUEST WORDS</span>
          </div>
        </article>
        <article className="review-card reveal">
          <div className="review-card-top">
            <div className="review-rating">
              <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <span className="review-rating-caption">FIVE-STAR GUEST REVIEW</span>
            </div>
            <span className="review-platform"><span className="review-platform-dot"/> SHARED ON BELOCAL.TRAVEL</span>
          </div>
          <div className="review-quote-mark" aria-hidden="true">“</div>
          <h3>Verified Review</h3>
          <div className="review-quote">
            <p>I highly recommend Khaled as a professional tour guide. He is knowledgeable &amp; passionate about history. He always makes sure visitors have an enjoyable and memorable experience. A great guide and a wonderful person to explore Egypt with!</p>
          </div>
          <div className="review-card-footer">
            <span className="review-avatar" aria-hidden="true">A</span>
            <div><strong>Abdelrahman</strong><small>Guest · BeLocal.travel</small></div>
            <span className="review-original-note">ORIGINAL GUEST WORDS</span>
          </div>
        </article>
        <article className="review-card reveal">
          <div className="review-card-top">
            <div className="review-rating">
              <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <span className="review-rating-caption">FIVE-STAR GUEST REVIEW</span>
            </div>
            <span className="review-platform"><span className="review-platform-dot"/> GUEST REVIEW</span>
          </div>
          <div className="review-quote-mark" aria-hidden="true">“</div>
          <div className="review-quote">
            <p>His Turkish was excellent, and he was extremely helpful, kind and friendly throughout the tour. He was very knowledgeable, honest and trustworthy. He also helped us with many things beyond the tour, which we truly appreciated. He made us feel comfortable and made our experience in Cairo even more enjoyable. We highly recommend him!</p>
          </div>
          <div className="review-card-footer">
            <span className="review-avatar" aria-hidden="true">Z</span>
            <div><strong>Zehra</strong><small>Guest · 06 Dec 2026</small></div>
            <span className="review-original-note">ORIGINAL GUEST WORDS</span>
          </div>
        </article>
        <article className="review-card reveal">
          <div className="review-card-top">
            <div className="review-rating">
              <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <span className="review-rating-caption">FIVE-STAR GUEST REVIEW</span>
            </div>
            <span className="review-platform"><span className="review-platform-dot"/> VERIFIED BOOKING</span>
          </div>
          <div className="review-quote-mark" aria-hidden="true">“</div>
          <div className="review-quote">
            <p>Khaled Taha is an outstanding tour guide! His friendly, warm, and professional attitude, combined with his extensive knowledge and excellent organization, made our trip truly unforgettable. He was always helpful, attentive, and reliable. We highly recommend him to anyone visiting Egypt. Thank you, Khaled, for an amazing experience!</p>
          </div>
          <div className="review-card-footer">
            <span className="review-avatar" aria-hidden="true">D</span>
            <div><strong>Devrim Acar</strong><small>Verified Booking · 29 Dec 2026</small></div>
            <span className="review-original-note">ORIGINAL GUEST WORDS</span>
          </div>
        </article>
        <article className="review-card reveal">
          <div className="review-card-top">
            <div className="review-rating">
              <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <span className="review-rating-caption">FIVE-STAR GUEST REVIEW</span>
            </div>
            <span className="review-platform"><span className="review-platform-dot"/> VERIFIED BOOKING</span>
          </div>
          <div className="review-quote-mark" aria-hidden="true">“</div>
          <div className="review-quote">
            <p>We have travelled and do travel all over the world. We think Khaled was the best and most informed guide we have ever had. We had 3 days together and are now good friends. I would highly recommend Khaled. His driver Besit is such a nice person and in the madness of Cairo traffic a very good and safe driver. Also he knows the best local restaurants. Andy</p>
          </div>
          <div className="review-card-footer">
            <span className="review-avatar" aria-hidden="true">A</span>
            <div><strong>Andrew Cox</strong><small>Verified Booking · 23 Dec 2026</small></div>
            <span className="review-original-note">ORIGINAL GUEST WORDS</span>
          </div>
        </article>
      </section>

      <section className="profile-section section-pad">
        <div className="profile-top reveal"><div><p className="eyebrow">06 / {t.profileLabel}</p><h2>{t.profileTitle}</h2></div><p>{t.profileText}</p></div>
        <div className="timeline">
          <div className="timeline-line"/>
          <article className="timeline-item reveal"><span className="timeline-dot"/><span className="timeline-date">2021 — 2025</span><h3>{t.timeline1}</h3><p>{t.timelineDate1}</p></article>
          <article className="timeline-item reveal"><span className="timeline-dot"/><span className="timeline-date">2018 — 2020</span><h3>{t.timeline2}</h3><p>{t.timelineDate2}</p></article>
          <article className="timeline-item reveal"><span className="timeline-dot"/><span className="timeline-date">2005</span><h3>{t.timeline3}</h3><p>{t.timelineDate3}</p></article>
        </div>
        <div className="language-band reveal"><Globe2/><span>ARABIC</span><i/><strong>ENGLISH</strong><i/><strong>TÜRKÇE</strong><small>LANGUAGES OF CONNECTION</small></div>
      </section>

      <section className="booking-section section-pad" id="booking">
        <div className="booking-intro">
          <p className="eyebrow">07 / {lang === "ar" ? "خطط لرحلتك" : lang === "tr" ? "YOLCULUĞUNUZU PLANLAYIN" : "PLAN YOUR VISIT"}</p>
          <h2>{lang === "ar" ? "خلينا نرتب جولتك في مصر." : lang === "tr" ? "Mısır gezinizi birlikte planlayalım." : "Let’s shape your Egypt journey."}</h2>
          <p>{lang === "ar" ? "اختار تفاصيل مبدئية، وهتتبعت لي رسالة واتساب جاهزة نكمل من خلالها التخطيط." : lang === "tr" ? "İlk ayrıntıları seçin; planlamaya WhatsApp üzerinden devam edelim." : "Choose a few starting details and send them to me on WhatsApp. We’ll work out the rest together."}</p>
        </div>
        <form className="booking-form" onSubmit={(event) => {
          event.preventDefault();
          const labels = lang === "ar"
            ? ["طلب جولة خاصة في مصر", "الرحلة", "التاريخ المقترح", "عدد الأشخاص", "تفاصيل إضافية"]
            : lang === "tr"
              ? ["Mısır'da özel tur talebi", "Tur", "Tercih edilen tarih", "Kişi sayısı", "Ek notlar"]
              : ["Private tour enquiry for Egypt", "Tour", "Preferred date", "Number of guests", "Additional details"];
          const message = [labels[0], labels[1] + ": " + bookingTour, labels[2] + ": " + (bookingDate || (lang === "ar" ? "مرن" : lang === "tr" ? "Esnek" : "Flexible")), labels[3] + ": " + bookingGuests, bookingNote ? labels[4] + ": " + bookingNote : ""].filter(Boolean).join("\n");
          window.open("https://wa.me/201501835003?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
        }}>
          <label>{lang === "ar" ? "الجولة المهتم بيها" : lang === "tr" ? "İlgilendiğiniz tur" : "Tour of interest"}
            <select value={bookingTour} onChange={(event) => setBookingTour(event.target.value)}>
              <option value="Giza Pyramids & Grand Egyptian Museum">{lang === "ar" ? "أهرامات الجيزة والمتحف المصري الكبير" : lang === "tr" ? "Gize Piramitleri ve Büyük Mısır Müzesi" : "Giza Pyramids & Grand Egyptian Museum"}</option>
              <option value="Old Cairo & Saladin Citadel">{lang === "ar" ? "القاهرة القديمة وقلعة صلاح الدين" : lang === "tr" ? "Eski Kahire ve Selahaddin Kalesi" : "Old Cairo & Saladin Citadel"}</option>
              <option value="Alexandria">{lang === "ar" ? "الإسكندرية" : lang === "tr" ? "İskenderiye" : "Alexandria"}</option>
              <option value="Custom itinerary">{lang === "ar" ? "برنامج خاص حسب اهتماماتي" : lang === "tr" ? "Size özel program" : "Custom itinerary"}</option>
            </select>
          </label>
          <div className="booking-row">
            <label>{lang === "ar" ? "موعد الزيارة (اختياري)" : lang === "tr" ? "Ziyaret tarihi (isteğe bağlı)" : "Visit date (optional)"}
              <input type="date" value={bookingDate} onChange={(event) => setBookingDate(event.target.value)} />
            </label>
            <label>{lang === "ar" ? "عدد الأشخاص" : lang === "tr" ? "Kişi sayısı" : "Guests"}
              <select value={bookingGuests} onChange={(event) => setBookingGuests(event.target.value)}>
                {["1","2","3","4","5","6","7","8","9","10+"].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </label>
          </div>
          <label>{lang === "ar" ? "ملاحظات أو أماكن حابب تزورها (اختياري)" : lang === "tr" ? "Notlar veya görmek istediğiniz yerler (isteğe bağlı)" : "Notes or places you’d like to visit (optional)"}
            <textarea rows={3} value={bookingNote} onChange={(event) => setBookingNote(event.target.value)} placeholder={lang === "ar" ? "مثلاً: عائلة معها أطفال، أو زيارة المتحف والأهرامات..." : lang === "tr" ? "Örn. çocuklu aile, müze ve piramit ziyareti..." : "For example: family with children, museum and pyramids..."}/>
          </label>
          <button type="submit" className="booking-submit">{lang === "ar" ? "إرسال الطلب عبر واتساب" : lang === "tr" ? "WhatsApp ile gönder" : "Send enquiry on WhatsApp"} <ArrowUpRight size={17}/></button>
          <small>{lang === "ar" ? "الطلب لا يُعد حجزًا مؤكدًا؛ هنراجع التفاصيل والتوافر مع بعض." : lang === "tr" ? "Bu bir rezervasyon onayı değildir; ayrıntıları ve uygunluğu birlikte netleştiririz." : "This is an enquiry, not a confirmed booking. We’ll confirm details and availability together."}</small>
        </form>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="contact-ornament"><img src="/images/gem-facade.jpg" loading="lazy" decoding="async" alt="" /></div>
        <div className="contact-methods">
  <a href="tel:+201501835003" className="contact-link contact-phone">
    <Phone size={18} />
    <span className="contact-detail">+20 150 183 5003</span>
  </a>

  <a href="https://wa.me/201501835003" target="_blank" rel="noopener noreferrer" className="contact-link" aria-label="WhatsApp">
    WhatsApp <span><MessageCircle size={18} /></span>
  </a>

  <a href="mailto:immortal4love4@gmail.com" className="contact-link" aria-label="Email Khaled Abdalla">
    <Mail size={17} /> Email <span><MoveUpRight /></span>
  </a>
</div>

<div className="social-links" aria-label="Social media profiles">
  <a href="https://www.linkedin.com/in/khaled-abdalla-667b86218" target="_blank" rel="noopener noreferrer">
<span className="social-mark">in</span> LinkedIn
  </a>
  <a href="https://www.facebook.com/share/18TmHnc4zu/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer">
   <span className="social-mark">f</span> Facebook
  </a>
  <a href="https://www.instagram.com/immortal4love?obrf=bnNhOTFldDJ3NWF3&utm_source=qr" target="_blank" rel="noopener noreferrer">
    <span className="social-mark">◎</span> Instagram
  </a>
</div>
        <div className="contact-coordinates">EGYPT · 2026</div>
      </section>

      <a
        className="floating-whatsapp"
        href={`https://wa.me/201501835003?text=${encodeURIComponent(lang === "ar" ? "مرحباً خالد، أرغب في الاستفسار عن جولة خاصة في مصر." : lang === "tr" ? "Merhaba Khaled, Mısır'da özel bir tur hakkında bilgi almak istiyorum." : "Hello Khaled, I’d like to ask about a private tour in Egypt.")}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={21} />
        <span>{lang === "ar" ? "راسلني على واتساب" : lang === "tr" ? "WhatsApp'tan yazın" : "Chat on WhatsApp"}</span>
      </a>

      <footer className="site-footer"><a href="#top" className="footer-brand"><Mark/><span>KHALED ABDALLA</span></a><p>{t.footerLine}</p><a href="#top" className="back-top">{t.footerTop}<ArrowUpRight size={15}/></a><small>© {new Date().getFullYear()} KHALED ABDALLA</small></footer>
    </main>
  );
}

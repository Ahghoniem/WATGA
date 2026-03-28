function normalizeGerman(word) {
  return word
    .toLowerCase()
    .replace(/^(der|die|das)\s+/i, '') 
    .trim();
}

function normalizeArabic(word) {
  return word
    .replace(/^ال/, '') 
    .trim();
}
const germanToArabic = {
  "der mann": "الرجل",
  "die frau": "المرأة",
  "das kind": "الطفل",
  "der freund": "الصديق",
  "die freundin": "الصديقة",
  "die familie": "العائلة",
  "der name": "الاسم",
  "das alter": "العمر",
  "die stadt": "المدينة",
  "das land": "البلد",

  "sein": "يكون",
  "haben": "يملك",
  "gehen": "يذهب",
  "kommen": "يأتي",
  "sehen": "يرى",
  "hören": "يسمع",
  "sprechen": "يتكلم",
  "lernen": "يتعلم / يذاكر",
  "arbeiten": "يعمل",
  "wohnen": "يسكن",
  "essen": "يأكل",
  "trinken": "يشرب",
  "schlafen": "ينام",
  "kaufen": "يشتري",
  "bezahlen": "يدفع",
  "öffnen": "يفتح",
  "schließen": "يغلق",
  "fahren": "يقود / يركب",
  "laufen": "يجري",
  "spielen": "يلعب",

  "das haus": "المنزل",
  "die wohnung": "الشقة",
  "das zimmer": "الغرفة",
  "die tür": "الباب",
  "das fenster": "الشباك",
  "der tisch": "الترابيزة",
  "der stuhl": "الكرسي",
  "das bett": "السرير",
  "die küche": "المطبخ",
  "das bad": "الحمام",

  "groß": "كبير",
  "klein": "صغير",
  "alt": "قديم / كبير في السن",
  "jung": "صغير في السن",
  "schön": "جميل",
  "hässlich": "قبيح",
  "gut": "جيد",
  "schlecht": "سيئ",
  "schnell": "سريع",
  "langsam": "بطيء",

  "rot": "أحمر",
  "blau": "أزرق",
  "grün": "أخضر",
  "gelb": "أصفر",
  "schwarz": "أسود",
  "weiß": "أبيض",
  "grau": "رمادي",
  "braun": "بني",
  "rosa": "وردي",
  "orange": "برتقالي",

  "der tag": "اليوم",
  "die nacht": "الليل",
  "die woche": "الأسبوع",
  "der monat": "الشهر",
  "das jahr": "السنة",

  "heute": "اليوم",
  "morgen": "غدًا",
  "gestern": "أمس",
  "jetzt": "الآن",
  "später": "لاحقًا",

  "die schule": "المدرسة",
  "die universität": "الجامعة",
  "der lehrer": "المدرس",
  "der student": "الطالب",
  "das buch": "الكتاب",
  "der stift": "القلم",
  "die aufgabe": "الواجب",
  "die prüfung": "الامتحان",
  "verstehen": "يفهم",

  "glücklich": "سعيد",
  "traurig": "حزين",
  "wütend": "غاضب",
  "müde": "متعب",
  "nervös": "متوتر",
  "ruhig": "هادئ",
  "freundlich": "لطيف",
  "unfreundlich": "غير لطيف",
  "lieben": "يحب",
  "hassen": "يكره",

  "die straße": "الشارع",
  "das auto": "السيارة",
  "der bus": "الأتوبيس",
  "der zug": "القطار",
  "das fahrrad": "العجلة",
  "die ampel": "إشارة المرور",
  "der weg": "الطريق",

  "rechts": "يمين",
  "links": "شمال",
  "geradeaus": "على طول",

  "das brot": "العيش",
  "das wasser": "الماء",
  "der kaffee": "القهوة",
  "der tee": "الشاي",
  "der saft": "العصير",
  "das fleisch": "اللحمة",
  "das huhn": "الفراخ",
  "der fisch": "السمك",
  "das gemüse": "الخضار",
  "das obst": "الفاكهة",

  "ja": "نعم",
  "nein": "لا",
  "vielleicht": "ربما",
  "bitte": "من فضلك",
  "danke": "شكراً",
  "entschuldigung": "آسف",

  "warum": "لماذا",
  "weil": "لأن",
  "was": "ماذا",
  "wer": "من",

  "geben": "يعطي",
  "nehmen": "يأخذ",
  "finden": "يجد",
  "bleiben": "يبقى",
  "bringen": "يحضر",
  "denken": "يفكر",
  "fragen": "يسأل",
  "antworten": "يرد",
  "helfen": "يساعد",
  "warten": "ينتظر",

  "viel": "كثير",
  "wenig": "قليل",
  "immer": "دائمًا",
  "oft": "غالبًا",
  "selten": "نادرًا",
  "hier": "هنا",
  "dort": "هناك",
  "alles": "كل شيء",
  "nichts": "لا شيء",
  "zusammen": "معًا",

  "anfangen": "يبدأ",
  "aufhören": "ينتهي",
  "leben": "يعيش",
  "sterben": "يموت",
  "gewinnen": "يفوز",
  "verlieren": "يخسر",
  "reisen": "يسافر"
};

// 🔥 Arabic → German (WITH articles)
const arabicToGerman = {
  // People
  "الرجل": "der Mann",
  "المرأة": "die Frau",
  "الطفل": "das Kind",
  "الصديق": "der Freund",
  "الصديقة": "die Freundin",
  "العائلة": "die Familie",
  "الاسم": "der Name",
  "العمر": "das Alter",
  "المدينة": "die Stadt",
  "البلد": "das Land",

  // Verbs
  "يكون": "sein",
  "يملك": "haben",
  "يذهب": "gehen",
  "يأتي": "kommen",
  "يرى": "sehen",
  "يسمع": "hören",
  "يتكلم": "sprechen",
  "يتعلم": "lernen",
  "يذاكر": "lernen",
  "يعمل": "arbeiten",
  "يسكن": "wohnen",
  "يأكل": "essen",
  "يشرب": "trinken",
  "ينام": "schlafen",
  "يشتري": "kaufen",
  "يدفع": "bezahlen",
  "يفتح": "öffnen",
  "يغلق": "schließen",
  "يقود": "fahren",
  "يركب": "fahren",
  "يجري": "laufen",
  "يلعب": "spielen",

  // House
  "المنزل": "das Haus",
  "الشقة": "die Wohnung",
  "الغرفة": "das Zimmer",
  "الباب": "die Tür",
  "الشباك": "das Fenster",
  "الترابيزة": "der Tisch",
  "الكرسي": "der Stuhl",
  "السرير": "das Bett",
  "المطبخ": "die Küche",
  "الحمام": "das Bad",

  // Adjectives
  "كبير": "groß",
  "صغير": "klein",
  "قديم": "alt",
  "كبير في السن": "alt",
  "صغير في السن": "jung",
  "جميل": "schön",
  "قبيح": "hässlich",
  "جيد": "gut",
  "سيئ": "schlecht",
  "سريع": "schnell",
  "بطيء": "langsam",

  // Colors
  "أحمر": "rot",
  "أزرق": "blau",
  "أخضر": "grün",
  "أصفر": "gelb",
  "أسود": "schwarz",
  "أبيض": "weiß",
  "رمادي": "grau",
  "بني": "braun",
  "وردي": "rosa",
  "برتقالي": "orange",

  // Time
  "اليوم": "der Tag",
  "الليل": "die Nacht",
  "الأسبوع": "die Woche",
  "الشهر": "der Monat",
  "السنة": "das Jahr",
  "الآن": "jetzt",
  "لاحقًا": "später",

  "اليوم الحالي": "heute",
  "غدًا": "morgen",
  "أمس": "gestern",

  // Study
  "المدرسة": "die Schule",
  "الجامعة": "die Universität",
  "المدرس": "der Lehrer",
  "الطالب": "der Student",
  "الكتاب": "das Buch",
  "القلم": "der Stift",
  "الواجب": "die Aufgabe",
  "الامتحان": "die Prüfung",
  "يفهم": "verstehen",

  // Feelings
  "سعيد": "glücklich",
  "حزين": "traurig",
  "غاضب": "wütend",
  "متعب": "müde",
  "متوتر": "nervös",
  "هادئ": "ruhig",
  "لطيف": "freundlich",
  "غير لطيف": "unfreundlich",
  "يحب": "lieben",
  "يكره": "hassen",

  // Street
  "الشارع": "die Straße",
  "السيارة": "das Auto",
  "الأتوبيس": "der Bus",
  "القطار": "der Zug",
  "العجلة": "das Fahrrad",
  "إشارة المرور": "die Ampel",
  "الطريق": "der Weg",
  "يمين": "rechts",
  "شمال": "links",
  "على طول": "geradeaus",

  // Food
  "العيش": "das Brot",
  "الماء": "das Wasser",
  "القهوة": "der Kaffee",
  "الشاي": "der Tee",
  "العصير": "der Saft",
  "اللحمة": "das Fleisch",
  "الفراخ": "das Huhn",
  "السمك": "der Fisch",
  "الخضار": "das Gemüse",
  "الفاكهة": "das Obst",

  // Basics
  "نعم": "ja",
  "لا": "nein",
  "ربما": "vielleicht",
  "من فضلك": "bitte",
  "شكراً": "danke",
  "آسف": "entschuldigung",
  "لماذا": "warum",
  "لأن": "weil",
  "ماذا": "was",
  "من": "wer",

  // Verbs extra
  "يعطي": "geben",
  "يأخذ": "nehmen",
  "يجد": "finden",
  "يبقى": "bleiben",
  "يحضر": "bringen",
  "يفكر": "denken",
  "يسأل": "fragen",
  "يرد": "antworten",
  "يساعد": "helfen",
  "ينتظر": "warten",

  // Quantities
  "كثير": "viel",
  "قليل": "wenig",
  "دائمًا": "immer",
  "غالبًا": "oft",
  "نادرًا": "selten",
  "هنا": "hier",
  "هناك": "dort",
  "كل شيء": "alles",
  "لا شيء": "nichts",
  "معًا": "zusammen",

  // More verbs
  "يبدأ": "anfangen",
  "ينتهي": "aufhören",
  "يعيش": "leben",
  "يموت": "sterben",
  "يفوز": "gewinnen",
  "يخسر": "verlieren",
  "يسافر": "reisen"
};

document.getElementById('translateButton').addEventListener('click', () => {
  const sourceText = document.getElementById('sourceText').value.trim().toLowerCase();
  let translation = "";

  const normalizedGerman = normalizeGerman(sourceText);
  const normalizedArabic = normalizeArabic(sourceText);

  if (arabicToGerman[sourceText]) {
    translation = arabicToGerman[sourceText];
  }

  else {
    const foundArabic = Object.keys(arabicToGerman).find(key =>
      normalizeArabic(key) === normalizedArabic
    );

    if (foundArabic) {
      translation = arabicToGerman[foundArabic];
    }

    else if (germanToArabic[sourceText]) {
      translation = germanToArabic[sourceText];
    }

    else {
      const foundGerman = Object.keys(germanToArabic).find(key =>
        normalizeGerman(key) === normalizedGerman
      );

      if (foundGerman) {
        translation = germanToArabic[foundGerman];
      } else {
        translation = "ترجمة غير متوفرة / Übersetzung nicht verfügbar";
      }
    }
  }

  document.getElementById('translatedText').value = translation;
});
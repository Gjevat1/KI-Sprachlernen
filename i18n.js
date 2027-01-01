// Menütexte: Deutsch | Gegisch | Standard (bei nur zwei Einträgen gilt Albanisch für beide)
const T = `Welche Sprache möchtest du lernen?|Cilën gjuhë don me mësu?|Cilën gjuhë dëshiron të mësosh?
Tippe auf eine Sprache.|Prek një gjuhë.
Sprache auswählen|Zgjedh gjuhën|Zgjidh gjuhën
Starte deine Übung!|Fillo ushtrimin!
Wähle einen Bereich – schlicht, klar und in deinem Tempo.|Zgjedh ni fushë, me ritmin tand.|Zgjidh një fushë, me ritmin tënd.
Grammatik|Gramatika
Regeln einfach verstehen & Sätze prüfen|Kupto rregullat dhe kontrollo fjalitë
Sätze schreiben|Shkruj fjali|Shkruaj fjali
Eigene Texte tippen, diktieren & verbessern|Shkruj, dikto dhe përmirëso tekste|Shkruaj, dikto dhe përmirëso tekste
KI-Hilfe|Ndihma AI
Umformulieren, Beispiele & Erklärungen|Riformulime, shembuj dhe shpjegime
✦ Unterstützt durch KI|✦ Me ndihmën e AI
Übersetzer|Përkthyesi
Schnell zwischen 20 Sprachen übersetzen|Përkthe shpejt mes 20 gjuhëve
Lektüre|Lexim
Kurzer Text zum Lesen|Tekst i shkurtë për lexim|Tekst i shkurtër për lexim
Hören|Ndëgjim|Dëgjim
Sätze vorlesen lassen|Ndëgjo fjalitë|Dëgjo fjalitë
Wortschatz|Fjalori
Karteikarten|Kartela
Spiele|Lojna|Lojëra
Welches Wort passt?|Cila fjalë përshtatet?
← Zurück|← Mbrapa|← Kthehu
Einstellungen|Cilësimet
Zielsprache (Lernen / Übersetzen)|Gjuha që po mëson
Ändern ▸|Ndrysho ▸
Niveau|Niveli
Tonfall|Toni
Einstellungen speichern|Ruj cilësimet|Ruaj cilësimet
🃏 Wortschatz|🃏 Fjalori
🏠 Startseite|🏠 Ballina
⚙️ Einstellungen|⚙️ Cilësimet
📋 Verben Deutsch – Albanisch|📋 Foljet gjermanisht – shqip
✏️ Grammatik üben (Albanisch)|✏️ Ushtro gramatikën
Verben: Deutsch – Albanisch|Foljet: gjermanisht – shqip
◂ Alle Verben|◂ Krejt foljet|◂ Të gjitha foljet
Grammatik üben|Ushtro gramatikën
Prüfen|Kontrollo
Weiter ▸|Vazhdo ▸
Nächste Karte ▸|Kartela tjetër ▸
◂ Alle Kategorien|◂ Krejt kategoritë|◂ Të gjitha kategoritë`;
const UI = localStorage.getItem("ui_lang") || "de";
const DICT = new Map(T.split("\n").map(l => { const [d, g, s] = l.split("|"); return [d, UI === "gheg" ? g : s || g]; }));
function translate(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    const k = n.nodeValue.trim(), t = DICT.get(k);
    if (t && t !== k) n.nodeValue = n.nodeValue.replace(k, t);
  }
}
const sel = document.getElementById("uiLang");
if (sel) { sel.value = UI; sel.onchange = () => { localStorage.setItem("ui_lang", sel.value); location.reload(); }; }
if (UI !== "de") {
  translate(document.body);
  new MutationObserver(() => translate(document.body)).observe(document.body, { childList: true, subtree: true, characterData: true });
}

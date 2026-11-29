# Beispiele 1.8.0 (Entwürfe, bestätigt)

Status: Die elf Entwürfe sind am 29.11.2026 vom Nutzer bestätigt. Aufbau wie bei den vorhandenen Schriften (`src/36-examples-a.js`, `src/39n-hungarian-texts.js`): Zeile 1 nennt die Sprache, Zeile 2 sind Orte aus dem Sprachraum, Zeile 3 ist das Alphabet in der Eingabeschreibung. Die Zeilen sind gegen die beschlossenen Regeln geprüft, nicht gegen eine Ausgabe; beim Bauen entstehen daraus 5 bis 10 feste Testfälle je Schrift. Alle Zeilengruppen: nicht von Muttersprachlern geprüft. Sprachnamen und Ortsnamen bei Kaschmiri, Newa, Lepcha und Berber sind eigene Zuordnungen nach den Regeln, nicht an muttersprachlichen Quellen belegt. Die Xiao'erjing-Silbenzeile wird an der Silbentabelle (Wikipedia, Sobieroj 2019) geprüft.

| Kürzel | Zeile 1 | Zeile 2 | Zeile 3 |
|---|---|---|---|
| `sw` | `kiswahili` | `Mombasa, Zanzibar, Lamu, Kilwa, Tanga, Pemba` | `a e i o u b p t th j ch kh d dh r z s sh gh f v k g l m n ng' ny w h y` |
| `shi` | `tashlHit` | `Agadir, Tiznit, Tarudant, Tafrawt, Warzazat` | `` a i u b t j H x d r z Z s sh S D T gh ` f q k g l m n h w y `` |
| `ugar` | `uyghur tili` | `Ürümchi, Qeshqer, Turpan, Xoten, Aqsu, Ghulja, Qumul` | `a b p t j ch x d r z zh s sh gh f q k g ng l m n h o u ö ü w é e i y` |
| `kkar` | `qazaq tili` | `Ile, Altay, Tarbaghatay, Qaramay, Kuytun` | `a ae b v g gh d e zh z iy k q l m n ng o oe p r s t w u ue f x h H ch sh y i iyw iya` |
| `ks` | `kaaeshur` | `srinagar, anantnag, baramula, sopor, pahalgam, gulmarg` | `a aa i ii y yy u uu e ee o oo ae aae oe ooe, p b t d tt dd k g ph th tth kh ts tsh ch chh j s z sh h m n w r rr l q x f gh S T D Z H` |
| `xej` | `Zhongguo, Huizu, Xiao'erjing` | `Lanzhou, Linxia, Xi'an, Yinchuan, Xining, Wuzhong, Guyuan` | `ba pa ma fa da ta na la ga ka ha ji qi xi zhi chi shi ri zi ci si` |
| `otk` | `türük bitig` | `Oetueken, Kuel Tegin, Bilge Qaghan, Tonyuquq, Tengri` | `a ae ı i e o oe u ue b d g gh l n r s t y k q ch sh z m p ng ny, ich ıq nch lt nt ash ot bash oq oek` |
| `new` | `nepaal bhaay` | `kaaThamaaNDau, lalitapur, bhak^tapur, kiir^tipur, thimi` | `ka kha ga gha ~N ch chh j jh ~n T Th D Dh N t th d dh n p ph b bh m y r l w sh Sh s h nh mh rh lh` |
| `lep` | `rong ring` | `Sikkim, Darjiling, Gangtok, Kalimpong` | `ka kla kha ga gla nga ca cha ja nya ta tha da na pa pla pha fa ba bla ma mla tsa tsha dza ya ra la ha hla va sa sha wa, ka kaa ki ko koo ku kuu ke` |
| `bbc` | `hata batak` | `Médan, Balige, Parapat, Samosir, Tarutung` | `a ha ba pa na wa ga ja da ra ma ta sa ya nga la nya ca nda mba i u, bi bu bé be bo, bang, bah, bat` |
| `todr` | `gjuha shqipe` | `Elbasan, Tiranë, Shkodër, Berat, Gjirokastër, Durrës, Vlorë, Korçë` | `a b c ç d dh e ë f g gj h i j k l ll m n nj o p q r rr s sh t th u v x xh y z zh, mb nd ng ngj nx nxh sht st sk ps, γ ϛ ξ χ ψ ω` |

## Was die Zeilen vorführen

- Alttürkisch: Zeile 3 enthält die automatischen Ligaturen (`nt`, `lt`, `ich`, `bash`), Zeile 2 `Tonyuquq` mit `ny`.
- Lepcha: Die Alphabetzeile steht mit `a` an jedem Konsonanten, weil ein einzelner Konsonant am Wortende sonst automatisch zum Endzeichen würde.
- Batak und Todhri: `Médan` nutzt `é`, `Gjirokastër` löst den Cluster `st` aus.
- Kasachisch: `Ile` zeigt die automatische Wortmarke bei vorderen Vokalen.
- Newa: `bhak^tapur` nutzt `^` für das Virama wie in den vorhandenen Hindi-Beispielen.

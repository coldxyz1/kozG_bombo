const baseQuestions = [
  {
    topic: "Nemzeti számlák",
    text: "Válaszd ki a helyes összefüggést!",
    options: [
      "GDP = GO + amortizáció",
      "GDP = GO – folyó termelő felhasználás",
      "GDP = GO – amortizáció",
      "GDP = GO + folyó termelő felhasználás"
    ],
    answer: 1,
    explanation: "A bruttó hazai termék a bruttó kibocsátás és a folyó termelő felhasználás különbsége."
  },
  {
    topic: "Nemzeti vagyon",
    text: "A nemzeti vagyon az ország történelmi fejlődése során felhalmozott anyagi javak összessége, amelyek egy adott időpontban a társadalom rendelkezésére állnak.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A nemzeti vagyon egy adott időpontra vonatkozó állomány, nem egy időszak termelését méri."
  },
  {
    topic: "Infláció",
    text: "A termelési tényezők árának növekedése miatt kialakuló kínálati inflációt költséginflációnak is nevezzük.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A dráguló termelési tényezők növelik a vállalatok költségeit, ez költséginflációhoz vezethet."
  },
  {
    topic: "Árindexek",
    text: "A CPI és a GDP-deflátor azonos termékkört vizsgál.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A CPI a fogyasztói kosár árait követi, a GDP-deflátor pedig a belföldön előállított végső termékek és szolgáltatások körét."
  },
  {
    topic: "Beruházás",
    text: "A beruházási keresletet leíró függvény meredeksége a beruházások kamatérzékenységét fejezi ki.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A függvény meredeksége azt mutatja meg, mennyire reagál a beruházási kereslet a kamatláb változására."
  },
  {
    topic: "Multiplikátor",
    text: "A kereslet multiplikátorának értéke jellemzően nagyobb, mint 1.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A kezdeti keresletváltozás tovagyűrűző jövedelem- és fogyasztásváltozásokat indíthat el."
  },
  {
    topic: "Jólét",
    text: "A HDI alkalmas a jólét mérésére.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A HDI többek között a várható élettartamot, az oktatást és az egy főre jutó jövedelmet veszi figyelembe."
  },
  {
    topic: "Kibocsátás",
    text: "Hogyan nevezzük a rendelkezésre álló erőforrások teljes és hatékony kihasználásával elérhető maximális termelési szintet?",
    options: [
      "GDP-nek",
      "Maximális jövedelemnek",
      "Potenciális kibocsátásnak",
      "Egyik sem"
    ],
    answer: 2,
    explanation: "A potenciális kibocsátás a gazdaság teljes és hatékony erőforrás-kihasználás mellett elérhető termelése."
  },
  {
    topic: "Gazdasági növekedés",
    text: "A GDP mérsékelt csökkenését válságnak nevezzük.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A mérsékelt GDP-csökkenést recessziónak nevezzük."
  },
  {
    topic: "Nemzeti számlák",
    text: "Melyik összefüggés adja meg a nettó nemzeti terméket (NNP)?",
    options: [
      "NNP = GDP – amortizáció",
      "NNP = GNP – amortizáció",
      "NNP = GO – amortizáció",
      "NNP = GNP + amortizáció"
    ],
    answer: 1,
    explanation: "Az NNP a bruttó nemzeti termékből (GNP) az amortizáció levonásával számítható."
  },
  {
    topic: "Fogyasztás és megtakarítás",
    text: "A fogyasztási és a megtakarítási hányad összege:",
    options: [
      "Mindig 0",
      "Mindig 1",
      "A jövedelem nagyságától függ",
      "A fogyasztási határhajlandóságtól függően változik"
    ],
    answer: 1,
    explanation: "A jövedelem fogyasztásra és megtakarításra fordított hányada együtt a teljes jövedelmet, vagyis 1-et adja."
  },
  {
    topic: "Árindexek",
    text: "A CPI rögzített fogyasztói kosarat használ, a GDP-deflátor kosara pedig a termelés összetételével változik.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A CPI egy rögzített fogyasztói kosár árváltozását követi; a GDP-deflátor súlyai az aktuális termelést tükrözik."
  },
  {
    topic: "Infláció",
    text: "Az infláció a hitelezőknek kedvez az adósokkal szemben.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "Váratlan infláció esetén a visszafizetett pénz vásárlóereje csökken, ami általában az adósnak kedvez."
  },
  {
    topic: "Infláció",
    text: "Hogyan nevezzük az inflációt, ha az éves áremelkedés 90%-os?",
    options: ["Kúszó", "Vágtató", "Hiper", "Egyik sem"],
    answer: 1,
    explanation: "A forrás tananyaga a 90%-os éves áremelkedést vágtató inflációnak nevezi."
  },
  {
    topic: "A pénz funkciói",
    text: "A pénz alkalmas az árak és a tartozások mérésére.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "Ez a pénz értékmérő funkciója."
  },
  {
    topic: "Beruházás",
    text: "A kamatemelés növeli a beruházási keresletet.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A magasabb kamat drágítja a hitelfelvételt, ezért általában csökkenti a beruházási keresletet."
  },
  {
    topic: "Externáliák",
    text: "Mit jelent a pozitív externália?",
    options: [
      "A környezet károsodik.",
      "A tevékenység hasznából részben mások is részesülnek.",
      "A jövedelemtulajdonos kárpótolja az államot.",
      "A vállalat veszteséget termel."
    ],
    answer: 1,
    explanation: "Pozitív externália esetén egy tevékenység mások számára is járulékos előnyt teremt."
  },
  {
    topic: "Munkanélküliség és infláció",
    text: "Mit fejez ki a Phillips-görbe?",
    options: [
      "A jövedelem és az infláció kapcsolatát.",
      "A munkanélküliség és a gazdasági növekedés kapcsolatát.",
      "Az infláció és a munkanélküliségi ráta közötti fordított kapcsolatot.",
      "Az infláció és a munkanélküliségi ráta közötti egyenes kapcsolatot."
    ],
    answer: 2,
    explanation: "A tananyag a Phillips-görbét az infláció és a munkanélküliségi ráta közötti fordított kapcsolatként mutatja be."
  }
];

const additionalQuestions = [
  {
    topic: "Nemzeti számlák",
    text: "Melyik összefüggés igaz a nettó nemzeti rendelkezésre álló jövedelemre (NNDI)?",
    options: ["NNDI = GNDI + amortizáció", "NNDI = GNDI – amortizáció", "NNDI = GO – amortizáció", "NNDI = GNDP – amortizáció"],
    answer: 1,
    explanation: "A nettó nemzeti rendelkezésre álló jövedelem (NNDI) a GNDI-ből az amortizáció levonásával adódik."
  },
  {
    topic: "Nemzeti számlák",
    text: "A készletre termelés csökkenti a bruttó hazai terméket.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A készletre termelés is része a beruházásnak, ezért növeli, nem csökkenti a GDP-t."
  },
  {
    topic: "Nemzeti számlák",
    text: "Melyik mutatóhoz jutunk, ha a GDP-t korrigáljuk a külföldről kapott és a külföldre fizetett elsődleges jövedelmekkel?",
    options: ["NNI", "GNI", "NNDI", "NDP"],
    answer: 1,
    explanation: "A GNI a GDP-t a külfölddel kapcsolatos elsődleges jövedelemáramlásokkal korrigálja."
  },
  {
    topic: "Nemzeti számlák",
    text: "A GDP kiadási oldalról a fogyasztás, a beruházás, az állami kiadások és a nettó export összege (C + I + G + NX).",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A kiadási oldali azonosság a fogyasztást, a beruházást, az állami vásárlásokat és a nettó exportot foglalja össze."
  },
  {
    topic: "Nemzeti vagyon",
    text: "A termelő és nem termelő állóeszközök – például épületek, gépek és utak – a nemzeti vagyon összetevői.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "Az állóeszközök a nemzeti vagyon fontos elemei."
  },
  {
    topic: "Nemzeti vagyon",
    text: "A háztartások tartós fogyasztási cikkei, például a lakás és a gépkocsi, a nemzeti vagyon részei.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A tartós fogyasztási cikkek a nemzeti vagyon állományába tartoznak."
  },
  {
    topic: "Nemzeti számlák",
    text: "A GNP az ország állampolgárai által belföldön és külföldön előállított jövedelmek összértéke.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A GNP a rezidensekhez, illetve állampolgárokhoz kötődő termelési jövedelmeket veszi számba."
  },
  {
    topic: "Nemzeti számlák",
    text: "A GDP-be nem csak a végső felhasználásra kerülő termékek és szolgáltatások számítanak bele.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A GDP számításakor a kettős elszámolás elkerülése érdekében a végső termékeket és szolgáltatásokat vesszük figyelembe."
  },
  {
    topic: "Nemzeti számlák",
    text: "A reál GDP változatlan áron, vagyis a bázisév árain számított bruttó hazai termék.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A változatlan árak kiszűrik az árszínvonal-változás hatását."
  },
  {
    topic: "Árindexek",
    text: "A GDP-deflátort úgy kapjuk meg, hogy a reál GDP-t elosztjuk a nominális GDP-vel.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A GDP-deflátor a nominális GDP és a reál GDP hányadosa."
  },
  {
    topic: "Nemzeti számlák",
    text: "A GDP kivont érték típusú mutató.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A GDP hozzáadott érték típusú mutató."
  },
  {
    topic: "Nemzeti számlák",
    text: "A GDP függ a felhasznált termelési tényezők mennyiségétől és a termelési folyamattól.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A kibocsátás a termelési tényezők és azok felhasználásának eredménye."
  },
  {
    topic: "Nemzeti számlák",
    text: "A reál GDP az árszínvonallal korrigálva méri a gazdasági szereplők összes jövedelmét.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A reálmutató az árszínvonal változásának kiszűrésével teszi összehasonlíthatóvá a jövedelmet."
  },
  {
    topic: "Aggregált kínálat",
    text: "A gazdaság összes kibocsátását aggregált kínálatnak nevezzük.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "Az aggregált kínálat a gazdaság egészének kibocsátását jelenti."
  },
  {
    topic: "Aggregált kínálat",
    text: "Az aggregált kínálatot volumenben mérjük.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A tananyag az aggregált kínálatot értékben, nem volumenben méri."
  },
  {
    topic: "Aggregált kereslet",
    text: "Az aggregált keresletet volumenben mérjük.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A tananyag az aggregált keresletet értékben, nem volumenben méri."
  },
  {
    topic: "Aggregált kereslet",
    text: "Az aggregált kereslet független az árszínvonaltól.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "Az árszínvonal változása befolyásolja az aggregált keresletet."
  },
  {
    topic: "Aggregált kínálat",
    text: "Az aggregált kínálati függvény pozitív meredekségű a csökkenő hozadék és a bérek rögzítettsége miatt.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A tananyag rövid távú modelljében a csökkenő hozadék és a rögzített bérek pozitív meredekségű aggregált kínálatot eredményeznek."
  },
  {
    topic: "Fogyasztás és megtakarítás",
    text: "A fogyasztási hányad a jövedelem növekedésével csökken.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A tananyag fogyasztási függvénye mellett a jövedelem növekedésével az átlagos fogyasztási hányad csökken."
  },
  {
    topic: "Fogyasztás és megtakarítás",
    text: "A megtakarítás a jövedelem és a fogyasztás összege.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A megtakarítás a jövedelem és a fogyasztás különbsége."
  },
  {
    topic: "Fogyasztás és megtakarítás",
    text: "Az autonóm fogyasztás a fogyasztási kereslet jövedelemtől független része.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "Az autonóm fogyasztás a jövedelemtől független fogyasztási komponens."
  },
  {
    topic: "Fogyasztás és megtakarítás",
    text: "A fogyasztási határhajlandóság a fogyasztási kereslet jövedelemérzékenységét mutatja.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A fogyasztási határhajlandóság megmutatja, mennyivel változik a fogyasztás egységnyi jövedelemváltozásra."
  },
  {
    topic: "Fogyasztás és megtakarítás",
    text: "A megtakarítási határhajlandóság a fogyasztási határhajlandóság reciproka.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A két határhajlandóság összege 1; nem egymás reciprokai."
  },
  {
    topic: "Multiplikátor",
    text: "Mit nevezünk multiplikátorhatásnak?",
    options: [
      "A gazdasági esemény vagy beavatkozás a saját mértékénél nagyobb, többszöröződő hatást vált ki.",
      "Az árak és a bérek azonos arányban változnak.",
      "A termelési tényezők közötti helyettesítést.",
      "A jövedelem és a fogyasztás azonosságát."
    ],
    answer: 0,
    explanation: "A multiplikátorhatás során egy kezdeti változás további jövedelem- és keresletváltozásokat indít el."
  },
  {
    topic: "Termelési tényezők",
    text: "Az egyensúlyi tényezőár a tényezők kínálatának és keresletének metszéspontjában alakul ki.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A kínálat és a kereslet metszéspontja határozza meg az egyensúlyi árat."
  },
  {
    topic: "Makrogazdasági modellek",
    text: "A neoklasszikus zárt makrogazdasági modellben a GDP összetevői a fogyasztás, a beruházás és a kormányzati vásárlások.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A zárt gazdaság kiadási azonosságában a fogyasztás, a beruházás és az állami vásárlások szerepelnek."
  },
  {
    topic: "Kamat",
    text: "A nominális kamatláb az inflációval korrigált reálkamatláb.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "Az inflációval korrigált kamatláb a reálkamatláb; a nominális kamatláb nincs így korrigálva."
  },
  {
    topic: "Kamat",
    text: "A kamat a kölcsönvett pénz ára.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A kamat a hitel igénybevételének ára."
  },
  {
    topic: "Beruházás",
    text: "A beruházási kereslet a kamatláb csökkenő függvénye.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A magasabb kamat jellemzően visszafogja a beruházási keresletet."
  },
  {
    topic: "Infláció",
    text: "Az infláció növeli a pénz vásárlóértékét.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "Az infláció csökkenti a pénz vásárlóerejét."
  },
  {
    topic: "Pénzmennyiség",
    text: "Az M1 pénzmennyiség részei a befektetési jegyek is.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A befektetési jegyek nem tartoznak az M1-be."
  },
  {
    topic: "Pénzmennyiség",
    text: "Az M2-ben a látra szóló betétek is benne vannak.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "Az M2 magában foglalja az M1-et, így a látra szóló betéteket is."
  },
  {
    topic: "Pénzmennyiség",
    text: "Az L pénzmennyiségi mutató az M1, M2 és M3 állományát is tartalmazza.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "Az L a tágabb pénzmennyiségi mutató, amely a szűkebb kategóriákat is magában foglalja."
  },
  {
    topic: "A pénz",
    text: "A mai pénz nagy része készpénz.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A pénzállomány jelentős része bankszámlapénz, nem készpénz."
  },
  {
    topic: "A pénz",
    text: "A mai pénznek nincs belső értéke.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A modern pénz értékét nem az anyagának belső értéke, hanem a gazdasági és intézményi bizalom adja."
  },
  {
    topic: "A pénz",
    text: "A mai pénz hitelpénz, amely a bankrendszerben teremtődik.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A banki hitelezés a modern pénzteremtés egyik fő folyamata."
  },
  {
    topic: "Jegybank",
    text: "A központi bank szerepe megegyezik a kereskedelmi bankokéval.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A jegybank feladatai – például a monetáris politika és a pénzügyi rendszer felügyelete – eltérnek a kereskedelmi bankokétól."
  },
  {
    topic: "Jegybank",
    text: "Hogyan képes pénzt teremteni a jegybank és a kereskedelmi bankrendszer?",
    options: ["Kamatemeléssel", "Betétnöveléssel", "Hitelezéssel", "Kizárólag pénznyomtatással"],
    answer: 2,
    explanation: "A hitelezés a bankrendszeri pénzteremtés fontos módja."
  },
  {
    topic: "Jegybank",
    text: "Mi a jegybank (Európában) legfontosabb feladata a tananyag szerint?",
    options: ["A gazdasági növekedés biztosítása", "A valuta értékállóságának biztosítása", "A költségvetési stabilitás biztosítása", "A munkanélküliség megszüntetése"],
    answer: 1,
    explanation: "A tananyag a valuta értékállóságának megőrzését jelöli meg legfontosabb feladatként."
  },
  {
    topic: "Jegybank",
    text: "Melyik a jegybanki szabályozás eszköze?",
    options: ["Az adórendszer", "A kötelező tartalékráta előírása", "A munkahelyteremtés", "A közkiadások meghatározása"],
    answer: 1,
    explanation: "A kötelező tartalékráta a monetáris politika egyik eszköze."
  },
  {
    topic: "Jegybank",
    text: "A jegybank csak nagyon óvatos, negyed- vagy fél százalékpontos kamatváltoztatásokkal operál.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A tananyag szerint a jegybank jellemzően kis lépésekben módosítja a kamatot."
  },
  {
    topic: "Infláció",
    text: "Az ár-bér spirál az infláció letörésének egyik fő akadálya.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "Az árak és bérek egymást erősítő emelkedése tartóssá teheti az inflációt."
  },
  {
    topic: "Infláció",
    text: "Mi az ár-bér spirál kialakulásának egyik oka?",
    options: [
      "A munkavállalók és a vállalatok is érvényesíteni akarják inflációs várakozásaikat.",
      "A GDP-deflátor rögzített fogyasztói kosarat használ.",
      "A munkanélküliségi ráta az árszínvonalat méri.",
      "A pénz értékmérő funkciója megszűnik."
    ],
    answer: 0,
    explanation: "A bérek és árak emelésére irányuló várakozások kölcsönösen erősíthetik egymást."
  },
  {
    topic: "Infláció",
    text: "Az aggregált kereslet növekedése következtében kialakult inflációt árinflációnak is nevezzük.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A kereslet növekedése által kiváltott infláció keresleti, illetve árinfláció."
  },
  {
    topic: "Jegybank",
    text: "Az inflációs cél elérése érdekében a jegybank akkor emel kamatot, ha az inflációs előrejelzés meghaladja a célértéket.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A kamatemelés a kereslet mérséklésén keresztül segíthet az inflációs cél elérésében."
  },
  {
    topic: "Árfolyam",
    text: "Ha a HUF/EUR árfolyam a forint erősítését indokolja, mit tesz a jegybank a tananyag példája szerint?",
    options: [
      "A kereskedelmi árfolyam felett vásárol eurót.",
      "Forintot ad el.",
      "A kereskedelmi árfolyam alatt ad el eurót.",
      "Minden esetben csökkenti az alapkamatot."
    ],
    answer: 2,
    explanation: "A tananyag példája szerint a jegybank a kereskedelmi árfolyam alatt ad el eurót."
  },
  {
    topic: "Munkaerőpiac",
    text: "A munka kereslete azt jelenti, hogy adott körülmények között hányan keresnek munkát.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A munka kereslete a vállalatok által igényelt munka mennyisége; a munkát keresők a kínálati oldalon vannak."
  },
  {
    topic: "Munkaerőpiac",
    text: "A munkakínálati függvény negatív meredekségű, tehát magasabb reálbérhez nagyobb munkakínálat tartozik.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "Az állítás első fele és a belőle levont következtetés nem illik össze; a tananyag kulcsa szerint az állítás hamis."
  },
  {
    topic: "Munkanélküliség",
    text: "A munkanélküliségi ráta a munkaerő-állomány nem dolgozó hányadát mutatja.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A munkanélküliségi ráta a munkanélküliek arányát fejezi ki a munkaerő-állományon belül."
  },
  {
    topic: "Munkanélküliség",
    text: "A munkakínálat elégtelensége miatti munkanélküliség kényszerű munkanélküliség.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A tananyag ezt a helyzetet kényszerű munkanélküliségként sorolja be."
  },
  {
    topic: "Munkanélküliség",
    text: "A gazdasági visszaesés miatt az építőiparban tömeges elbocsátások várhatók. Milyen típusú munkanélküliségről van szó?",
    options: ["Strukturális", "Súrlódásos", "Konjunkturális (ciklikus)", "Önkéntes"],
    answer: 2,
    explanation: "A gazdasági ciklus visszaeső szakasza miatt kialakuló munkanélküliség konjunkturális."
  },
  {
    topic: "Munkanélküliség",
    text: "Túl sok közgazdász végzett, miközben asztalosoknak lenne munkalehetőség. Milyen típusú munkanélküliségről van szó?",
    options: ["Konjunkturális", "Strukturális", "Súrlódásos", "Önkéntes"],
    answer: 1,
    explanation: "A képzettségek és a rendelkezésre álló állások eltérése strukturális munkanélküliséget okoz."
  },
  {
    topic: "Munkanélküliség",
    text: "Egy vízvezeték-szerelő új településre költözik, és néhány hét telik el, mire megtalálja a neki megfelelő állást. Milyen munkanélküliségről van szó?",
    options: ["Konjunkturális", "Strukturális", "Súrlódásos", "Egyik sem"],
    answer: 2,
    explanation: "Az álláskeresés és a munkavállaló–munkaadó egymásra találása közötti átmeneti idő súrlódásos munkanélküliség."
  },
  {
    topic: "Munkaerőpiac",
    text: "A rövidebb oldal elve szerint a foglalkoztatottság a munkakereslet és a munkakínálat közül a kisebbel egyenlő.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A foglalkoztatást az a piacoldal korlátozza, amelyikből kevesebb áll rendelkezésre."
  },
  {
    topic: "Munkanélküliség",
    text: "Önkéntes munkanélküli az, aki az adott reálbér mellett nem kíván munkát vállalni.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "Az önkéntes munkanélküli a kialakult reálbérszint mellett nem vállal munkát."
  },
  {
    topic: "Munkaerőpiac",
    text: "A vállalatok a kínálati oldalt képviselik a munkaerőpiacon.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A vállalatok a munka keresleti oldalán állnak; a munkavállalók adják a munkakínálatot."
  },
  {
    topic: "Gazdasági modellek",
    text: "A fogyasztási cikkek piaca a kétszereplős modellben is értelmezhető.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A kétszereplős modell a háztartások és a vállalatok közötti fogyasztási cikkek piacát is tartalmazza."
  },
  {
    topic: "Gazdasági modellek",
    text: "A kétszereplős modellben az állam gazdasági tevékenysége aktív.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A kétszereplős modell a háztartásokat és a vállalatokat tartalmazza, az államot nem."
  },
  {
    topic: "Közjavak",
    text: "A közjavak előállításában a háztartások aktív szerepet vállalnak.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A közjavak előállítása elsősorban az állam feladata."
  },
  {
    topic: "Állam és piac",
    text: "A pénz- és tőkepiacon az állam a keresleti és a kínálati oldalon is megjelenik.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "Az állam hitelfelvevőként és pénzügyi eszközök kibocsátójaként is részt vehet ezeken a piacokon."
  },
  {
    topic: "Állam és piac",
    text: "Az állam a beruházások egy részét transzferek formájában visszajuttatja a magánszektornak.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A beruházás és a transzfer két különböző gazdasági kategória."
  },
  {
    topic: "Állam és piac",
    text: "A háztartások transzfereket fizetnek az államnak.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A háztartások jellemzően adót fizetnek az államnak; a transzfer egyoldalú jövedelemátadás."
  },
  {
    topic: "Állam és piac",
    text: "Az állam feladata lehet a társadalmi és az egyéni értékítélet különbségéből adódó problémák kezelése.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A tananyag az állam feladatai közé sorolja a társadalmi és egyéni érdekek eltéréseinek kezelését."
  },
  {
    topic: "Nemzetgazdaság",
    text: "Egy ország gazdasági szereplőinek és a köztük lévő kapcsolatoknak az összességét nemzetgazdaságnak nevezzük.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A nemzetgazdaság az ország gazdasági szereplőit és kapcsolataikat foglalja magában."
  },
  {
    topic: "Gazdasági kapcsolatok",
    text: "Az árucsere javak külső kényszer nélküli átadása valamilyen ellenértékért.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "Az árucsere ellenérték fejében történő, önkéntes csere."
  },
  {
    topic: "Gazdasági kapcsolatok",
    text: "A reciprocitás javak ellenszolgáltatás nélküli átadása.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A reciprocitás kölcsönösségen alapuló, közvetlen piaci ellenérték nélküli átadás."
  },
  {
    topic: "Gazdasági kapcsolatok",
    text: "A koordináció a kapcsolatok szabályozása.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A koordináció a gazdasági szereplők közötti kapcsolatok összehangolása és szabályozása."
  },
  {
    topic: "Gazdasági kapcsolatok",
    text: "Az integráció gazdasági egységek összekapcsolása.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "Az integráció egységek vagy tevékenységek összekapcsolását jelenti."
  },
  {
    topic: "Makroökonómia",
    text: "A makroökonómia a gazdasági szereplők egyéni döntési törvényszerűségeit elemzi.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "Az egyéni döntésekkel a mikroökonómia foglalkozik; a makroökonómia a gazdaság egészét vizsgálja."
  },
  {
    topic: "Koordináció",
    text: "Az etikai koordinációt alá-fölérendeltség és önkényes, el nem ismert kényszerek jellemzik.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "Az állítás a bürokratikus vagy agresszív koordináció jellemzőivel keveri össze az etikai koordinációt."
  },
  {
    topic: "Koordináció",
    text: "A piaci koordinációt alá-fölérendeltség, utasítások és tiltások jellemzik.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A piaci koordinációt mellérendeltség és az árakon keresztüli ösztönzés jellemzi."
  },
  {
    topic: "Koordináció",
    text: "A bürokratikus koordinációt egyenjogúság és a haszonszerzés motivációja jellemzi.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "Az egyenjogúság és a haszonszerzés a piaci koordináció jellemzői; a bürokratikus koordináció utasításokra épül."
  },
  {
    topic: "Koordináció",
    text: "Az agresszív koordinációt mellérendeltség és bevett vallási vagy erkölcsi szabályok jellemzik.",
    options: ["Igaz", "Hamis"],
    answer: 1,
    explanation: "A tananyag szerint ezek nem az agresszív koordináció jellemzői."
  },
  {
    topic: "Makrogazdasági modellek",
    text: "A neoklasszikus makromodellben hosszú távon a bérek és az árak is rugalmasak.",
    options: ["Igaz", "Hamis"],
    answer: 0,
    explanation: "A neoklasszikus modell hosszú távon rugalmas bérekkel és árakkal számol."
  }
];

window.quizQuestions = [...baseQuestions, ...additionalQuestions];

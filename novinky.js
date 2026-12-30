'use strict'
// Adresa článku zůstává stejná i po změně nadpisu nebo pořadí v archivu.
const articles = [
 {
  slug:'plynulejsi-uvod', title:'Plynulejší úvod a popisky nad kurzorem', section:'Verze 15.3.12 · RC1',
  scene:'I-10c9', alt:'Samuel ve Williamově pracovně. Nad červeným kurzorem je vidět název truhly.',
  lead:'Ve Windows hra hned při spuštění požádá o přepnutí do exkluzivního režimu celé obrazovky. Úvodní filmy na Macu i ve Windows teď mohou běžet až v 60 FPS.',
  body:[
   ['Jak se změní úvodní filmy','Pokud to grafická karta podporuje, hra mezi původní snímky filmu dopočítá mezisnímky. Pohyb je díky tomu plynulejší. Délka filmu i rychlost zvuku zůstávají stejné. Na kartách bez potřebné podpory se film přehraje bez dopočtu.'],
   ['Co je pod kurzorem?','Když ve Williamově pracovně ukážete na truhlu, její název se objeví nad kurzorem. Na stejném místě teď při průzkumu najdete i další popisky.'],
   ['Samuel na ploše i v nabídce Start','Instalátor pro Windows má předem zaškrtnuté obě volby pro vytvoření zástupce „Posel smrti 1 remaster“ s ikonou Samuela. Pokud některého zástupce nechcete, zrušte příslušné zaškrtnutí při výběru složky. Při aktualizaci z menu se stávající zástupci zachovají. Chybějícího zástupce na plochu přidáte novým instalátorem. Na Macu už hra Samuelovu ikonu má.']
  ],
  links:[['lokace?detail=I-10c9','Prohlédnout Williamovu pracovnu']]
 },
 {
  slug:'aktualizace-primo-ve-hre', title:'Aktualizace přímo ve hře', section:'Verze 15.3.11 · RC1',
  scene:'I-10ad', alt:'Pohled na zámek Black Mirror',
  lead:'Příští opravu hra nabídne v hlavním menu. Na Macu a ve Windows při instalaci „Jen pro mě“ ji odtud můžete rovnou nainstalovat. Ještě před stažením uvidíte, co se ve hře změnilo.',
  body:[
   ['Jak přejít na nové vydání','Pokud máte verzi 15.3.10 nebo starší, stáhněte si ještě jednou celý instalátor pro svůj systém. Nainstalujte nejnovější vydání do nové složky a spusťte hru odtud. Pod stejným uživatelským účtem najdete své uložené pozice i nastavení.'],
   ['Co se stane příště','Ve Windows při instalaci pro všechny uživatele použijte pro další vydání nový instalátor a potvrďte oprávnění správce. V ostatních případech zvolte v hlavní nabídce „Aktualizovat nyní“. Pokud je pro vaši verzi a systém připravená dílčí oprava, hra stáhne jen změněné soubory. Před instalací si zálohuje pozice a nastavení.'],
   ['Chcete rovnou hrát?','Zvolte „Později“. K nabídce se můžete vrátit při příštím spuštění. I bez připojení k internetu můžete pokračovat v rozehrané hře.']
  ]
 },
 {
  slug:'henry-ve-skleniku', title:'Henry ve skleníku', section:'I. kapitola · Animace',
  scene:'I-10a8', revision:'15310a', alt:'Henry u pracovního stolu ve skleníku',
  lead:'Když Samuel vejde do skleníku, Henry má plné ruce hlíny. Od květináče se otočí, až když ho Samuel osloví.',
  body:[
   ['Zády ke dveřím','V původní scéně je na první pohled jasné, že Henry má práci. Proto jsme se vrátili k jeho postavení u levého stolu. Stojí zády ke dveřím a oběma rukama pracuje s hlínou v květináči.'],
   ['Na konci rozhovoru','V ukázce sledujte hlavně chvíli, kdy Henry přeruší práci. Nejdřív se narovná a pak se obrátí k Samuelovi. Po rozloučení se vrací ke stejnému květináči.']
  ],
  links:[['lokace?detail=I-10a8&prehrat=movie','Pustit ukázku ze skleníku','Play']]
 },
 {
  slug:'cely-pribeh-od-zacatku', title:'Celý příběh od začátku', section:'Hlavní nabídka',
  scene:'I-10a1', alt:'Hlavní síň zámku s velkým glóbem',
  lead:'Od úvodního filmu až po závěr šesté kapitoly můžete projít celý příběh v jednom tahu. Při spuštění už nemusíte vybírat kapitolu.',
  body:[
   ['První návštěva panství','V hlavní nabídce otevřete „Nová hra“ a zvolte „Hrát od začátku“. Po úvodním filmu se dostanete do první kapitoly. Na další kapitoly pak hra naváže sama.'],
   ['Když chcete ověřit konkrétní scénu','Pod volbou „Výběr kapitoly pro testování“ najdete všech šest kapitol. Hodí se třeba tehdy, když chcete vyzkoušet opravu ve skleníku nebo v sanatoriu a nechcete kvůli ní procházet celý příběh znovu.']
  ]
 },
 {
  slug:'mensi-instalace', title:'Menší instalace', section:'macOS a Windows',
  scene:'I-10a3', alt:'Hlavní brána panství Black Mirror',
  lead:'Všech šest kapitol včetně českého dabingu zabere po instalaci 11,77 GB na Macu a 11,39 GB ve Windows. Rozměry pozadí zůstaly zachované i u 8K lokací.',
  body:[
   ['Co se vlastně stahuje','Samotný instalátor má na Macu 8,3 MB a ve Windows 11,8 MB. Po spuštění stáhne ještě 14 balíčků s herními daty. Dohromady jde o dalších 11,59 GB na Macu a 11,22 GB ve Windows. Na cílovém disku doporučujeme nechat 16 GB volného místa.'],
   ['Kde se ušetřilo místo','Změnili jsme způsob komprese. Na rozměrech snímků se to neprojevilo, v tmavých pasážích filmů ale můžete při zvětšení vidět o něco méně zrna.'],
   ['Když se stahování přeruší','Spusťte instalátor znovu, zvolte stejný typ instalace i stejnou složku. Každý balíček instalátor před použitím zkontroluje.']
  ]
 },
 {
  slug:'viko-kamenne-hrobky', title:'Víko kamenné hrobky', section:'II. kapitola · Animace',
  image:'novinky/hrobka.webp', alt:'Samuel u kamenné hrobky v kryptě',
  lead:'Než se těžké víko pohne, musí si Samuel najít místo, odkud do něj dokáže zabrat. Teď k hrobce přistoupí z boku.',
  body:[
   ['Nejdřív pevný postoj','Při pohledu zepředu vypadal pohyb nepřirozeně. Samuel stál před hrobkou, a přesto posouval kámen do strany. V upravené scéně nejprve dojde k bočnímu schodu a vystoupá na něj.'],
   ['Obě ruce na kameni','Teprve ze schodu se Samuel opře do víka oběma rukama. Při přehrávání si všimněte okamžiku, kdy přenese váhu dopředu a kámen se začne posouvat.']
  ],
  links:[['postavy?detail=samuel&prehrat=clip8','Pustit odsunutí víka','Play']]
 },
 {
  slug:'bates-v-kuchyni', title:'Bates v kuchyni', section:'I. kapitola · Animace',
  image:'novinky/kuchyne.webp', alt:'Bates při přípravě jídla u kuchyňské linky',
  lead:'Bates se při přípravě oběda soustředí na práci. Od dveří ho teď vidíte z profilu, čelem k pracovní desce.',
  body:[
   ['Jak stojí u linky','V dřívější ukázce se Bates při krájení vytáčel do místnosti. Upravili jsme jeho postoj podle původní scény tak, aby měl pracovní plochu přímo před sebou.'],
   ['Když přijde Samuel','Samotný příchod do kuchyně Batese od přípravy jídla nevyruší. K Samuelovi se otočí, když ho oslovíte. V ukázce je dobře vidět, jak má při práci srovnaná ramena vůči hraně linky.']
  ],
  links:[['postavy?detail=bates&prehrat=clip4','Pustit práci u linky','Play']]
 },
 {
  slug:'hlasy-z-black-mirror', title:'Hlasy z Black Mirror', section:'Kronika · Český dabing',
  image:'novinky/rozhovor.webp', alt:'Záběr z rozhovoru na panství Black Mirror',
  lead:'V 75 ukázkách pohybu postav v Kronice uslyšíte původní český dabing. Hlasy jsme ve hře ponechali beze změny.',
  body:[
   ['Odkud pocházejí repliky','Některé záběry zachycují jen samostatné gesto. K těm jsme vybrali větu z rozhovoru dané postavy, abyste si mohli udělat představu o jejím projevu. Taková ukázka nemusí odpovídat pořadí vět v příběhu.'],
   ['Kde začít poslouchat','Otevřete si například Batesův profil a vyberte některou z ukázek pohybu. Podle popisu zvuku u přehrávače poznáte, jestli v záznamu uslyšíte i dabing.']
  ],
  links:[['postavy?detail=bates','Vybrat Batesovu ukázku'],['animace?typ=Postavy+%C2%B7+remaster','Prohlédnout animace postav']]
 },
 {
  slug:'navrat-k-brane', title:'Návrat k bráně', section:'I. kapitola · Animace',
  image:'novinky/brana.webp', alt:'Setkání s Markem u hlavní brány',
  lead:'Mark během rozhovoru u brány spustí ruku a dál drží cigaretu. Právě při tomhle drobném pohybu dřív animace zadrhávala.',
  body:[
   ['Cigareta v ruce','Když Mark domluví, jeho ruka se plynule vrátí dolů. V záznamu od brány můžete sledovat, jak se zároveň s rukou pohybuje i cigareta.'],
   ['Další záběry z panství','Kromě brány jsme obnovili také ukázky ze zámeckého schodiště a hlavní síně. Všechny tři zachycují pohyb postav ve hře při 60 snímcích za sekundu.']
  ],
  links:[['animace?detail=s-I-10a3','Pustit záběr u brány','Play']]
 },
 {
  slug:'chuze-po-panstvi', title:'Chůze po panství', section:'Pohyb postav',
  image:'novinky/zahrada.webp', alt:'Samuel při chůzi po panství',
  lead:'Na krátké přesuny stačí jeden klik. Při delší cestě přes panství pošlete Samuela dvojklikem do lehkého klusu.',
  body:[
   ['Krátký krok','Pro rychlejší přesun jsme vybrali volnější klus s kratším krokem. V zahradě je na delším rovném úseku dobře vidět, jak se oproti chůzi mění rytmus pohybu nohou i paží.'],
   ['Porovnejte oba pohyby','Na Samuelově profilu můžete přepínat mezi záběrem ze zahrady a ukázkou klusu. Při porovnání sledujte hlavně došlap a pohyb kolena ve chvíli, kdy se noha zase zvedá.']
  ],
  links:[['postavy?detail=samuel&prehrat=clip1','Pustit chůzi','Play'],['postavy?detail=samuel&prehrat=clip0','Pustit klus','Play']]
 },
 {
  slug:'nacitani-pozic', title:'Načítání pozic', section:'Opravy · macOS',
  image:'novinky/knihovna.webp', alt:'Zámecká knihovna na panství Black Mirror',
  lead:'Na Macu má hra po otevření uložené pozice víc času na ověření dat. Při pomalejším načítání tak předčasně neohlásí chybu.',
  body:[
   ['Co se změnilo','Po výběru uložené pozice potřebuje hra dokončit kontrolu dat. Pokud odpověď trvala déle, mohlo se stát, že bylo nutné stejnou pozici otevřít znovu. Pro tento krok jsme prodloužili dobu čekání.'],
   ['Jak jsme opravu zkoušeli','Při testu jsme odpověď úmyslně zdrželi o deset sekund. Pozice se i s touto prodlevou otevřela na první pokus. Deset sekund byla délka zkušebního zdržení, při běžném hraní hra pokračuje hned po dokončení kontroly.']
  ]
 },
 {
  slug:'oprava-v-ashbury', title:'Oprava v Ashbury', section:'IV. kapitola · Opravy',
  scene:'IV-1222', alt:'Chodba sanatoria v Ashbury',
  lead:'Po zkratu u lékaře mohl Samuel při návratu do chodby zmizet. Teď zůstává na scéně a může pokračovat k Jamesově cele.',
  body:[
   ['Návrat do chodby','Potíž se projevovala až při přechodu mezi dvěma místnostmi. Samostatný pohled na chodbu ji proto neodhalil. Rozhodující byl návrat po události u lékaře.'],
   ['Cesta k Jamesovi','Pokud chcete opravu při hraní vyzkoušet, projděte tuto část příběhu od zkratu až k cele. Po návratu na chodbu má být Samuel vidět a musí být možné získat klíče a odemknout Jamesovi.']
  ],
  links:[['lokace?kap=4','Prohlédnout IV. kapitolu']]
 },
 {
  slug:'svetlo-v-podzemi', title:'Světlo v podzemí', section:'VI. kapitola · Prostředí',
  scene:'VI-11dd', alt:'Podzemní svatyně s oltářem a rudými symboly v podlaze',
  lead:'Pod okrajem jámy se pohybuje odlesk ohně. Na podlaze kolem oltáře vyniknou rudé symboly, které Samuel poznává z míst vražd.',
  body:[
   ['Světlo přichází zdola','V poslední místnosti zůstávají plameny v jámě schované pod hranou kamene. Jejich pohyb prozrazuje proměnlivá záře zespodu. Na okolní dlažbu dopadá také červené světlo jednotlivých znamení.'],
   ['Co se děje s vodou','V zatopené části se voda pohybuje jen mezi sloupy a nechává vyniknout průchod. Po vypuštění bazénu proud ustane. Zůstává mokré kamenné dno.']
  ],
  links:[['lokace?detail=VI-11dd&prehrat=movie','Pustit záběr ze svatyně','Play'],['lokace?kap=6','Prozkoumat podzemí']]
 },
 {
  slug:'zivejsi-prostredi', title:'Živější prostředí', section:'III. a IV. kapitola · Animace',
  scene:'III-111a', alt:'Alchymistická laboratoř s velkými skleněnými nádobami',
  lead:'V laboratoři se před výbuchem vaří kapalina. Po něm v tichu odkapávají poslední kapky. V Ashbury zase poznáte počasí podle světla v mlze.',
  body:[
   ['Za sklem','V levé nádobě stoupají bubliny k hladině a tam mizí. Po výbuchu odkapává kapalina v nepravidelných rozestupech. Z řetězů se lehce houpou jen ty, které visí volně.'],
   ['Za okny sanatoria','Venku se pohybuje mlha a do světla lamp padá déšť. V budově je změna počasí patrná i v místech, kam dopadá světlo z oken. Obě prostředí si můžete prohlédnout v pohybu.']
  ],
  links:[['lokace?detail=III-111a&prehrat=movie','Navštívit laboratoř','Play'],['animace?kap=4','Ukázky ze IV. kapitoly']]
 },
 {
  slug:'postavy-a-jejich-pohyb', title:'Postavy a jejich pohyb', section:'Kronika · Postavy',
  actor:'samuel', alt:'Samuel Gordon v remasteru',
  lead:'Jak vypadá Samuel v rozhovoru a jak při běhu? Na profilu každé postavy najdete její podobu ze hry a dostupné ukázky pohybu.',
  body:[
   ['Od portrétu k celé postavě','V detailu si můžete vedle sebe prohlédnout původní a současnou podobu postavy. U postav s dialogovým portrétem najdete i malý obrázek, který znáte z rozhovorů.'],
   ['Tři různé pohyby','Začněte Samuelovým klusem a zkuste se potom podívat na Louise se sekačkou nebo na Richarda v laboratoři. U obou je dobře vidět, jak se při práci musí pohyb rukou potkat s předmětem, který drží.']
  ],
  links:[['postavy?detail=samuel','Samuel Gordon'],['postavy','Všechny postavy']]
 },
 {
  slug:'inventar', title:'Inventář', section:'Kronika · Předměty',
  image:'key.png', alt:'Klíč duší s kamenem',
  lead:'V inventáři Kroniky si můžete prohlédnout původní i obnovené ikony předmětů. Jeden z těchto předmětů vás provází po celém webu.',
  body:[
   ['Drobnosti pod lupou','Vyberte v přehledu předmět a otevřete jeho detail. Posuvníkem si můžete porovnat obě podoby a přiblížit třeba rytinu v kovu nebo zasazení kamene.'],
   ['Klíč duší','Jako znak Kroniky jsme vybrali klíč duší. Při každém kliknutí se změní barva kamene v jeho hlavici. Pokud dojdete až na konec stránky, najdete stejnou barvu také na klíči v patičce.']
  ],
  links:[['predmety','Otevřít inventář']]
 }
]

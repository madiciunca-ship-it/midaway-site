// src/data/posts.js
// Structură: fiecare post are slug (unic), titlu, excerpt, date ISO, tags, cover, minutes, content (array de paragrafe)

const posts = [
  {
    slug: "cum-a-inceput-calatoria-mea",
    title: "Cum a început călătoria mea",
    excerpt:
      "Povestea startului: primele zile, primele decizii, primul pas în necunoscut.",
    date: "2025-10-15",
    tags: ["calatorii", "jurnal"],
    cover: "assets/blog/blog-1.jpg",
    lang: "ro",
    minutes: 5,
    content: [
      `Uneori, călătoriile nu încep cu un pas, ci cu o întrebare care nu te mai lasă să dormi. În cazul meu, întrebarea era: „Ce se întâmplă cu visul când ajungi să-l trăiești?”`,
      `Aveam tot ce „ar fi trebuit” să-mi aducă liniștea: un apartament frumos în București, o firmă care mergea bine, o mașină de lux, oameni care mă iubeau. Dar într-o zi m-am trezit simțindu-mă străină în propria viață. Nu mai aparțineam acelui univers familiar. Simțeam că ceea ce construisem nu mai avea greutate.`,
      {  type: "paragraph",  parts: [    { text: "A fost nevoie de o singură lună în Filipine – 30 de zile pe care le credeam o vacanță – ca să-mi dau seama că nu mă mai pot întoarce la vechiul „eu”. Dacă vrei să vezi locul exact, deschide " },    {      text: "Palawan pe Google Maps",      href: "https://www.google.com/maps?q=Palawan+Philippines",      kind: "external"    },    { text: "." }  ]},
      `Așa a început. Nu cu un plan, ci cu o ruptură. Cu o nevoie de a înțelege, de a simți, de a deveni.`,
      `De la decizie la desprindere nu a fost un salt spectaculos, ci o serie de alegeri dureroase: am renunțat la iubire. La stabilitate. La venituri sigure. La prieteni care nu mai rezonau cu mine. La viața pe care alții o visau și pe care eu nu o mai puteam purta.`,
      `Am înțeles că nu pierd – ci eliberez. Că tot ceea ce mă frământa era, de fapt, un portal către o formă mai autentică a mea.`,
      `Scrisul a devenit busola mea. Fiecare pagină scrisă era o oglindă. Uneori încețoșată, alteori limpezită de curaj.`,
      { type: "paragraph", parts: [{ text: "Așa s-a născut a doua mea carte. Yda a mers mai departe. Și, mult mai târziu, a apărut " }, { text: "Midaway", href: "/", kind: "internal" }, { text: "." }] },
      { type: "paragraph", parts: [{ text: "„Zile și nopți de Vietnam”", href: "/carti/vietnam-ro", kind: "internal" }, { text: " este prima oprire scrisă a acestui nou drum. O carte despre transformare, despre rătăcire și regăsire. Despre cum te poți pierde în lume pentru a te regăsi în tine." }] },
      `Yda nu e doar un personaj. E reflexia acelei femei care a ales necunoscutul în locul confortului. Care a trăit 626 de zile într-un haos frumos, în Asia, și a descoperit că libertatea nu înseamnă lipsa fricii, ci puterea de a merge mai departe în ciuda ei.`,
      `Și tu poți începe o astfel de călătorie. Poate nu pe un alt continent. Poate nu cu un bilet de avion. Dar sigur cu o întrebare sinceră: „Trăiesc ceea ce mi se potrivește... sau doar ceea ce mi s-a spus că trebuie?”`,
      `Dacă ai simțit vreodată că vrei mai mult – nu în sens de „a avea”, ci în sens de a deveni – atunci povestea mea s-ar putea să fie și despre tine.`,
      { type: "paragraph", parts: [{ text: "Midaway", href: "/", kind: "internal" }, { text: " este spațiul unde îți poți lăsa sufletul să respire. Unde te poți regăsi printre pagini, printre povești, printre pașii altora care au avut curajul să plece." }] },
      { type: "paragraph", parts: [{ text: "Cartea " }, { text: "„Zile și nopți de Vietnam: Bucăți dintr-un suflet nomad”", href: "/carti/vietnam-ro", kind: "internal" }, { text: " este acum disponibilă în România. Dacă simți să o citești, " }, { text: "scrie-mi", href: "/contact", kind: "internal" }, { text: ". S-ar putea să găsești în ea exact ceea ce aveai nevoie să auzi." }] },
    ]
  },
  {
    slug: "yda-intre-fictiune-si-realitate",
    title: "Yda – între ficțiune și realitate?",
    excerpt:
      "Despre felul în care un personaj poate deveni oglindă pentru cine ești tu.",
    date: "2025-10-22",
    tags: ["proiecte", "scris"],
    cover: "assets/blog/blog-2.jpg",
    lang: "ro",
    minutes: 6,
    content: [
      { type: "paragraph", parts: [{ text: "„Cine este Yda?” E o întrebare pe care o primesc des, mai ales de când am lansat " }, { text: "„Zile și nopți de Vietnam”", href: "/carti/vietnam-ro", kind: "internal" }, { text: ". E întrebarea din spatele multor priviri curioase, zâmbete în colțul gurii sau mesaje în care cititorii caută... o confirmare. E ea reală? E doar un personaj? Sau e o parte din mine?" }] },
      `Răspunsul sincer? Da. La toate. Yda s-a născut din realitate, dar trăiește și dincolo de ea. A apărut într-o perioadă în care viața mea nu mai încăpea în formele vechi. Eram între lumi: între o identitate pe care o lăsam în urmă și un drum care nu era încă vizibil. În acea ruptură, am început să scriu. Nu pentru a crea un personaj, ci pentru a mă ține de ceva.`,
      `Yda a fost acea parte din mine care a avut curajul să meargă mai departe când eu ezitam. A spus adevărul când eu îl sugrumam. A privit înainte când eu mă agățam de trecut. Scrisul a fost oglinda. Iar în acea oglindă, Yda a început să prindă contur.`,
      { type: "paragraph", parts: [{ text: "Ficțiune? Doar atât cât e nevoie ca să spun adevărul mai bine. Sunt detalii din carte care s-au întâmplat exact așa. Oamenii " }, { text: "(o parte dintre ei îi găsești aici)", href: "/calatori", kind: "internal" }, { text: " pe care i-am întâlnit. Deciziile luate. Fricile și revelațiile. Dar sunt și scene în care realitatea se topește în metaforă, pentru că uneori doar o poveste poate cuprinde întregul sens." }] },
      `Yda este, în esență, o voce sinceră. Un alter ego, da, dar și un canal prin care am învățat să mă ascult. Nu este idealizată. Nu e salvatoare. E imperfectă, vulnerabilă, uneori contradictorie. Exact ca mine. Exact ca tine.`,
      `De ce am scris-o așa? Pentru că aveam nevoie să înțeleg. Pentru că aveam nevoie să iert. Pentru că aveam nevoie să transform ceea ce mă apăsa într-o formă care să poată merge mai departe. Și pentru că știam, cumva, că încercările mele nu sunt doar ale mele.`,
      `Yda e un nume. Dar și o cale. Poate că Yda este partea aceea din noi care vrea să plece și nu îndrăznește. Poate e femeia care a fost învățată să se conformeze, dar alege să se asculte. Poate este pur și simplu o versiune posibilă a ceea ce putem deveni atunci când spunem: „Nu știu ce mă așteaptă, dar aleg să merg.”`,
      `Așadar, este Yda reală? Poate nu în sensul clasic. Dar este vie. Și continuă să respire în fiecare pagină, în fiecare pas făcut în necunoscut, în fiecare alegere curajoasă. Și dacă citind ai simțit că o înțelegi, că te regăsești, că parcă ești și tu acolo – atunci poate că și tu porți o Yda în tine.`,
      { type: "paragraph", parts: [{ text: "Yda trăiește în " }, { text: "„Zile și nopți de Vietnam: Bucăți dintr-un suflet nomad”", href: "/carti/vietnam-ro", kind: "internal" }, { text: " – o carte scrisă cu toată sinceritatea de care am fost capabilă. Dacă vrei să o citești, " }, { text: "scrie-mi", href: "/contact", kind: "internal" }, { text: ". Povestea e deschisă." }] },
    ]
  },
  {
    slug: "de-ce-alegem-drumuri-nestiute",
    title: "De ce alegem drumuri neștiute?",
    excerpt:
      "Nu alegem drumuri neștiute pentru că sunt comode. Le alegem tocmai pentru că nu știm…",
    date: "2025-10-29",
    tags: ["proiecte", "scris"],
    cover: "assets/blog/blog-3.jpg",
    lang: "ro",
    minutes: 6,
    content: [
      `Nu alegem drumuri neștiute pentru că sunt comode. Nici pentru că știm unde duc. Le alegem tocmai pentru că nu știm. Pentru că, dincolo de teama de necunoscut, există o altă frică – mai subtilă, dar mai profundă: frica de a rămâne pe loc în propria viață.`,
      `Ce se ascunde în spatele unui „nu mai pot”? Uneori, o viață întreagă se poate construi în jurul siguranței: stabilitate, previzibil, totul la locul lui. Dar vine un moment în care te trezești și în interiorul tău e un gol pe care niciun confort nu-l poate umple.`,
      `Eu am simțit acel gol în liniștea aparent perfectă a unui apartament frumos, cu un business stabil și tot ce „trebuie”. Și atunci am știut. Nu pentru că aveam un plan. Ci pentru că nu mai puteam sta.`,
      `Drumul neștiut începe când îți dai voie să întrebi: „Ce-ar fi dacă?” „Ce-ar fi dacă aș pleca?” „Ce-ar fi dacă n-aș mai urma tiparele impuse?” „Ce-ar fi dacă aș face ceva nebunesc, doar pentru mine?”`,
      `Nu toate drumurile au hartă. Dar toate lasă urme. Drumul meu neștiut a durat 626 de zile și a traversat Asia. Dar cel mai important drum nu a fost cel dintre țări, ci cel dintre versiuni de sine.`,
      `Am plecat cu un rucsac. M-am întors cu o carte nouă. Și cu o întrebare rămasă deschisă: Cine sunt eu, cu adevărat, atunci când mă dau jos de pe pilot automat?`,
      `Alegem drumuri neștiute pentru că vrem să ne reamintim că suntem vii. Că suntem mai mult decât funcții, roluri și așteptări.`,
      { type: "paragraph", parts: [{ text: "Dacă simți că acest text ți-a atins o coardă sensibilă, " }, { text: "„Zile și nopți de Vietnam: Bucăți dintr-un suflet nomad”", href: "/carti/vietnam-ro", kind: "internal" }, { text: " e prima carte de nomad pe care am scris-o din acea călătorie. Și poate e exact ce aveai nevoie să citești acum. " }, { text: "Scrie-mi", href: "/contact", kind: "internal" }, { text: ". Hai să vorbim. Călătoria ta s-ar putea să înceapă chiar acum." }] },
    ]
  },

  {
    slug: "povestea-din-culise-cum-am-construit-site-ul",
    title: "Povestea din culise: cum mi-am împins „piatra” până a devenit un website, o editură și un drum nou",
    excerpt:
      "Uneori, un simplu „nu știu” devine piatra pe care o împingi spre vârf. Așa a început drumul meu...",
    date: "2025-11-18",
    tags: ["scris", "proces creativ", "culise", "editura", "proiecte"],
    cover: "assets/blog/blog-4.jpg",
    lang: "ro",
    minutes: 8,
    content: [
      { type: "paragraph", parts: [{ text: "Există momente în viață în care nu cauți nimic anume – și totuși găsești exact ce-ți trebuia. Așa a început " }, { text: "povestea site-ului meu", href: "/", kind: "internal" }, { text: ". Nu cu un plan, nici cu o strategie bine definită, ci cu un „nu știu” care mi-a scăpat spontan, sincer, și care a deschis, paradoxal, niște uși pe care până atunci nici nu le vedeam." }] },
      
      `În secunda aceea, am simțit cum ceva se mișcă în mine – o voce mică, aproape timidă, care îmi șoptea: „Poate tocmai pentru că nu știi… e momentul perfect să începi.” Acel „nu știu” avea să devină piatra mea: grea, alunecoasă, încăpățânată, dar exact piatra care trebuia împinsă.`,
  
      { type: "paragraph", parts: [{ text: "Mult timp n-am înțeles metafora cu piatra urcată spre vârf. Până când am început să construiesc " }, { text: "site-ul", href: "/", kind: "internal" }, { text: ". Atunci piatra a prins contur: o simțeam cum alunecă, cum îmi rănește degetele, cum mă face să mă opresc și să mă întreb: „De ce te chinui? Pentru ce? Nu e mai simplu să renunți?”" }] },
  
      `Dar exista și cealaltă voce, caldă și încăpățânată, care nu ridica tonul niciodată: „Mai încearcă o dată. Hai. Încă o dată.” Între două căderi, am înțeles că nu vârful te schimbă, ci urcarea. Respirația grea, răbdarea, revenirea. Faptul că, de zece ori căzută, ridici piatra a unsprezecea oară.`,
  
      { type: "paragraph", parts: [{ text: "Tot ce descopeream era necunoscut. Linii de cod într-o limbă străină, setări bizare, un labirint tehnic pe care încercam să-l înțeleg în timp ce îl parcurgeam. Eu voiam doar un loc unde să-mi vând " }, { text: "cărțile", href: "/carti", kind: "internal" }, { text: ". Atât. Dar piatra avea alt plan." }] },
  
      `Apoi a venit momentul declanșator. Într-un webinar, un tip a spus cu o simplitate aproape sfidătoare: „Mi-am făcut singur automatizările. Mi-am construit singur site-ul.” În mine s-a făcut liniște, o liniște densă, ca aerul care se strânge înaintea furtunii. „Dacă el poate… de ce eu nu?” A fost pentru prima dată când piatra mea chiar s-a urnit.`,
  
      `N-am știut ce fac – deloc. Fiecare buton, fiecare setare, fiecare eroare roșie era un mister. Dar era un mister pe care simțeam nevoia să-l descifrez. Puțin câte puțin. Când nu-mi plăcea ce ieșea, o luam de la capăt. Când apărea un gând nou – „Dar dacă îl fac așa?” – testam. Când ceva se bloca, mă enervam, respiram și reveneam.`,
  
      `De multe ori îmi spuneam în gând: „Nu înțeleg nimic.” Dar câteva secunde mai târziu auzeam: „Dar dacă mai încerc?” Și asta era, de fapt, lupta. Nu cu platforma, nu cu tehnicul. Cu mine însămi: cu nerăbdarea, cu frica de greșeală, cu impulsul de a renunța. Și totuși… reveneam. Pentru că undeva, dincolo de frustrare, era o forță care mă trăgea înainte: „Nu vei ști niciodată ce poți dacă nu rămâi aici. Încă puțin. Încă un pas.”`,
  
      `Într-o zi, după multe ore de muncă, am observat că nu eu îmi construiam site-ul. El mă construia pe mine. Îmi rupea orgoliul, îmi cerea răbdare, mă obliga să mă întreb: „Ce vrei, de fapt? Îți e frică sau doar cauți scuze? Ai nevoie de perfecțiune sau ai nevoie de un început?”`,
  
      { type: "paragraph", parts: [{ text: "Atunci am înțeles că nu mă temeam de muncă și nici măcar de necunoscut. De fapt, necunoscutul începea să mă atragă. Și am realizat că trecutul nu e o povară, ci o busolă. Fiecare alegere, oricât de mică, te împinge undeva. Iar toate drumurile mele m-au adus aici: la propriul meu " }, { text: "website", href: "/", kind: "internal" }, { text: ", la propria mea " }, { text: "editură", href: "/servicii", kind: "internal" }, { text: ", la propria mea  " }, { text: "poveste", href: "/autori/mida-malena", kind: "internal" }, { text: " spusă în felul meu." }] },
  
      `Există un moment înainte de lansarea unui proiect în care timpul se dilată. Totul în jur tace, dar în tine ceva bate altfel – nu de teamă, ci de presimțire. Așa a fost în ziua în care am apăsat „publică”. În inima mea ceva a spus: „Respiră. Uite, exact acum începe.” A fost ca lumina rece de dinaintea zorilor: inevitabilă și limpede.`,
  
      { type: "paragraph", parts: [{ text: "Da, am construit un " }, { text: "site", href: "/", kind: "internal" }, { text: ". Da, am fondat o " }, { text: "editură", href: "/servicii", kind: "internal" }, { text: ". Da, am un loc în care îmi pot vinde " }, { text: "cărțile", href: "/carti", kind: "internal" }, { text: " așa cum vreau. Dar, în realitate, am construit un spațiu viu, care respiră odată cu mine. Un drum care nu va fi niciodată complet. Un loc pe care îl voi modela, rescrie și îmbogăți, exact ca piatra pe care am împins-o până aici." }] },
  
      `Poate că asta e frumusețea: nu e niciodată gata. Pentru că nici eu nu sunt. Și poate că nici nu contează cât de greu a fost. Poate că totul – absolut totul – m-a adus exact aici. Și simt, cu o liniște interioară ciudat de limpede, că e doar începutul.`,
  
      { type: "paragraph", parts: [{ text: "Poate ai ajuns aici întâmplător. Poate ești pentru prima dată pe pagina mea. Dar dacă citești asta… deja faci parte din poveste. O poți simți. O poți trăi. O poți lua cu tine. Eu mi-am împins „piatra” până aici. De azi înainte, o iau cu mine mai departe – cu altă energie, altă claritate, altă bucurie. Cu un " }, { text: "site", href: "/", kind: "internal" }, { text: ", cu o " }, { text: "editură", href: "/servicii", kind: "internal" }, { text: ", cu un drum care m-a ales, de fapt, pe mine. Dacă simți că povestea asta te-a atins, " }, { text: "hai să vorbim", href: "/contact", kind: "internal" }, { text: "." }] },
  
      `Mida Malena, 18 noiembrie 2025`
    ]
  },

  {
    slug: "no-connection-jurnale-de-drum-din-china",
    title: "No Connection – Jurnale de drum din China",
    excerpt: "Despre frig, hosteluri, tuse, mâncare picantă și liniștea pe care nu o poți descărca din niciun app",
    date: "2025-12-23",
    author: "Mida Malena",
    tags: ["China", "jurnal", "calatorii", "scris", "mindset"],
    excerpt:
      "Unele vise încep când nu te mai gândești la ele. China m-a scos din priză cu un «NO CONNECTION» repetat… și mi-a pus sufletul la loc.",
    cover: "/assets/blog/no-connection-china.jpg",
    lang: "ro",
    minutes: 11,
    content: [
      `Unele vise încep fix atunci când nu te mai gândești la ele. Când nu mai stai cu ochii pe destinație, cu dorul încordat, cu liste și planuri. Pur și simplu… se întâmplă.`,
      { type: "paragraph", parts: [{ text: "China", href: "https://www.google.com/maps/place/China/", kind: "external" }, { text: " a fost mereu undeva în spatele minții mele. Ca o imagine neclară: zgârie-nori, metrou, tehnologie de ultimă generație, ecrane uriașe, caractere pe care nu le înțelegeam și o limbă care suna ca o ploaie de sunete fără logică pentru mine." }] },
      `Fascinația necunoscutului era „acolo”. Dar, undeva, foarte bine ascunsă, era și o emoție mică: „Și dacă nu mă descurc?”`,
      `Auzisem de: aplicații noi, fără de care „nu exiști” acolo; restricții; faptul că mulți oameni nu vorbesc engleză… Nu că engleza mea ar fi perfectă, dar măcar aveam iluzia că mă pot descurca cu ea.`,
      `Și totuși…`,
  
      `*Bilet „out of nowhere*”`,
      `Într-o zi, fără mari pregătiri, fără vision board, fără plan pe un an înainte… mi-am luat bilet. Atât.`,
      { type: "paragraph", parts: [{ text: "În 9 zile urma să zbor spre China. " }, { text: "Beijing", href: "https://www.google.com/maps/place/Beijing/", kind: "external" }, { text: "." }] },
      `Nu mă întreba de ce Beijing. N-am un răspuns logic.`,
      `Cochetasem ultimele două luni cu o cu totul altă destinație – ceva cu soare, mare, nisip cald, tot pachetul de „lifestyle de prințesă”.`,
      `Doar că planurile și destinația finală nu sunt întotdeauna același lucru. De multe ori, sunt diametral opuse.`,
      `Și, cumva, știam deja: zarurile fuseseră aruncate.`,
      `Ce a urmat a fost mai mult decât aș fi putut să: plănuiesc, controlez sau măcar să-mi imaginez în liniște, într-o seară de iarnă, în România, când lucram de zor să-mi termin site-ul ca să pot „zbura”.`,
  
      { type: "paragraph", parts: [{ text: "*" }, { text: "Beijing", href: "https://www.google.com/maps/place/Beijing/", kind: "external" }, { text: ", frigul care mușcă*" }] },
      `Știam că va fi iarnă acolo. Ce nu știam era că iarna aceea avea să mă muște, la propriu.`,
      `„În Beijing sunt minus patru grade,” ne-a anunțat, oarecum nepăsător, căpitanul aeronavei Turkish Airlines.`,
      `Când „îl auzi”, pare un număr ușor de suportat. În realitate, frigul din Beijing mușca din mine ca un animal flămând, hotărât să-și apere teritoriul.`,
      `Pe lângă frig, corpul meu a decis să își facă și el numărul. Am tușit aproape constant, ca și cum plămânii mei încercau să țină ritmul cu orașul.`,
      `Iar cazările din hosteluri mi-au mâncat și restul de nervi pe care îi mai aveam. Paturi suprapuse care scârțâiau la fiecare întoarcere, pereți subțiri, lumini aprinse la două noaptea – micile taxe pe care le plătești când alegi să vezi lumea la preț de hostel, nu de hotel.`,
      { type: "paragraph", parts: [{ text: "Într-una dintre nopți, într-un hostel din " }, { text: "Chengdu", href: "https://www.google.com/maps/place/Chengdu/", kind: "external" }, { text: ", am dormit cu geamul deschis, la minus un grad afară. Eu îl închideam, o chinezoaică înfocată îl deschidea la loc." }] },
      `Un tango absurd între frigul ei și frigul meu, între „mie mi-e prea cald” și „mie mi-au înghețat deja gândurile”.`,
      `Mă uitam la geam, la termometru și la respirația mea în aerul rece și mă întrebam, cu un râs amar: „Chiar asta ți-ai dorit, Mida?”`,
      `Fiecare pas afară era un mic război cu aerul. Mă strângeam în geacă, îmi băgam mâinile mai adânc în buzunare și îmi spuneam în gând: „Ai vrut China, Mida. Acum ai China. Asta e China!”`,
      `Dar dacă doar frigul ar fi fost problema…`,
  
      `*Lecția la care nu mă așteptam: când tehnologia îți întoarce spatele*`,
      `China avea altă lecție pregătită pentru mine. Mai dură decât îmi imaginam.`,
      `Și totuși, înainte să ajung la lecția aceea mare, China m-a luat pe ocolite.`,
      `M-a trecut prin frig, tuse și prin focul mic al wok-urilor lor. Mâncarea lor picantă mi-a dat destule „senzații interioare” cât să nu le uit prea curând.`,
      `Genul acela de iuțeală care nu îți arde doar gura, ci îți reaprinde tot corpul din interior.`,
      `Mi-era foame, o foame de ceva ce nici măcar nu puteam defini. Farfurii aproape neatinse. Pentru ei, era „puțin picant”. Pentru mine? Infernul pe pământ.`,
      `Au fost seri în care stomacul meu protesta serios, în timp ce corpul încerca să adoarmă, doar ca să uite.`,
      `Râdeam singură, într-un efort de a „face haz de necaz”: „Dacă nu mă termină frigul și hostelurile, sigur o face chili-ul chinezesc.”`,
      `Dar nu era despre mâncare, nici despre temple sau mulțimea de oameni de pretutindeni. Era despre… conexiune.`,
  
      `Știam de restricțiile lor. Îmi instalasem VPN, eram liniștită. „Ce poate să fie atât de complicat?” mi-am zis, din confortul casei mamei mele, din România.`,
      `Răspuns scurt: TOTUL!`,
      `M-am trezit în cea mai dură perioadă tehnologică a vieții mele. Și nu exagerez.`,
      `Fiecare: mesaj, mail, postare, încercare de conectare… era un mic maraton spre nicăieri.`,
      `Laptopul? Inutilizabil. Nu a vrut nici mort să se conecteze la vreo rețea existentă.`,
      `Fiecare nouă zi, fiecare oraș nou îmi aducea exact același lucru: „Resend.”, „Retry.”, „No connection.”`,
      `De zeci de ori. Poate chiar mii…`,
      `Conexiunea ținea uneori trei minute, sau trei secunde… apoi se rupea. Fix când aveam senzația că „gata, merge”, apărea din nou micul mesaj care părea să-mi râdă în față.`,
      `Am vrut să renunț.`,
      `Mi-am imaginat biletul de retur, spre orice loc în care nu trebuie să te rogi la Wi-Fi ca la un zeu capricios.`,
      `Ajunsesem într-un punct foarte clar: ori rezist, ori cedez.`,
      `Dar știam. Nu era doar despre internet. Era despre: control, nevoia de a fi „la curent”, dependența de „a fi online” și frica de a nu „dispărea” dacă nu postez, nu răspund, nu apar.`,
  
      "*Când universul îți scoate din priză telefonul ca să-ți bagi sufletul înapoi*",
      "Am rezistat. Dar nu în felul în care eram obișnuită să o fac.",
      "China mi-a adus pace. Dar nu pacea aceea zen, instagramabilă, cu cafele fierbinți și bambus în spate. Alt tip de pace.",
      "Mi-a adus înapoi ceva ce nu știam că pierdusem demult, în tumultul notificărilor și al scroll-ului: timp de reconectare cu mine, cu sufletul meu.",
      "Aveam timp și înainte, dar nu îl vedeam așa. Îl acopeream cu: scris, gândit, creație, inbox-uri, feed-uri și uneori cu mesaje la care „trebuie să răspund acum”.",
      "Când multe dintre lucrurile pe care le consideri „normale” dispar – acces constant la internet, aplicații familiare, ritmul tău obișnuit – ce rămâne?",
      "Rămâi tu, cu tine. Cu gândurile tale. Cu corpul tău, care simte frigul, oboseala, curiozitatea.",
      "Cu cerul de deasupra unui oraș pe care nu-l înțelegi, dar pe care îl simți.",
      "Pentru prima dată după mult timp: am mers mai mult pe jos fără să caut mereu semnal; m-am uitat mai mult la oameni, nu la ecran; am simțit mai clar ce îmi doresc, ce mă doare, ce mă bucură.",
      "China m-a forțat să desacelerez agresiv. Nu cu blândețe, nu cu un retreat de mindfulness, ci cu un „NO CONNECTION” rece, repetat, enervant.",
  
      "*În mijlocul deconectării, am decis să nu renunț*",
      "Printre zecile de minute de „connect / reconnect”, am reușit totuși să am acces. Parțial. Limitat. Încet.",
      "Îmi lua și jumătate de oră să postez ceva pe social media. Un story. O poză. Câteva rânduri.",
      "Orice „normal” ar fi renunțat la un moment dat. Dar ceva în mine s-a încăpățânat.",
      "Nu era vorba despre algoritmi. Era vorba despre promisiunea pe care mi-o făcusem mie: „Vreau să duc cu mine poveștile astea, să le las undeva în lume.”",
      "Așa că am continuat. Frustrată. Înghețată. Enervată. Dar prezentă.",
      "Uneori, nici chef să scriu nu aveam. Nici măcar să deschid laptopul. Dar știam că… trebuie.",
      "Și, undeva între un resend și altul, am realizat că „ăsta e testul meu!”",
      "Nu să fiu „cea mai conectată”. Ci să văd cine sunt atunci când conexiunea externă se rupe.",
  
      "*Ce mi-a dat, de fapt, China*",
      "China mi-a dat: frig care m-a trezit din inerție; limitări care m-au obligat să-mi văd dependențele; „no connection”-uri care m-au deconectat de la lume, ca să mă conectez cu mine.",
      "Și, peste toate, mi-a dat un alt fel de liniște.",
      "Liniștea de a ști că mă pot descurca și acolo unde nimic nu merge „ca acasă”.",
      "Că pot sta cu mine, fără să mă ascund după ecrane.",
      "Că pot alege să rămân, chiar și atunci când primul impuls e să fug.",
      "Uneori, cele mai mari visuri nu încep când le planifici. Încep într-un ecran care îți spune „NO CONNECTION”, într-un oraș înghețat, pe un continent care vorbește o altă limbă și într-o versiune de tine pe care încă n-ai cunoscut-o.",
      "China a fost, pentru mine, exact asta: țara în care s-au blocat aplicațiile și s-a deblocat ceva în mine.",
  
      "La un moment dat, nici eu nu știu exact când, am decis să nu scriu o carte întreagă despre China.",
      "Ar însemna probabil să mă plâng pe sute de pagini. Sute de pagini în care aș povesti mai mult despre cât am tușit, cât am înghețat și câte „No connection” am primit.",
      "Am decis altceva: să las China să trăiască aici, în mici jurnale de drum.",
      { type: "paragraph", parts: [{ text: "În următoarele articole, o să te plimb prin " }, { text: "Beijing", href: "https://www.google.com/maps/place/Beijing/", kind: "external" }, { text: ", " }, { text: "Xi’an", href: "https://www.google.com/maps/place/Xi'an/", kind: "external" }, { text: ", " }, { text: "Chengdu", href: "https://www.google.com/maps/place/Chengdu/", kind: "external" }, { text: ", " }, { text: "Chongqing", href: "https://www.google.com/maps/place/Chongqing/", kind: "external" }, { text: ", " }, { text: "Zhangjiajie", href: "https://www.google.com/maps/place/Zhangjiajie/", kind: "external" }, { text: ", " }, { text: "Yangshuo", href: "https://www.google.com/maps/place/Yangshuo/", kind: "external" }, { text: " și " }, { text: "Hong Kong", href: "https://www.google.com/maps/place/Hong+Kong/", kind: "external" }, { text: " – așa cum au fost ele: imperfecte, reci, aglomerate și, cumva, absolut necesare pentru mine." }] },
      "Dacă ai ajuns până aici, spune-mi: tu unde ai trăit propriul tău „No Connection” – și ce ți-a deblocat în tine?"
    ]
  },

  {
    slug: "beijing-orasul-in-care-frigul-iti-taie-respiratia",
    title: "Beijing – orașul în care frigul îți taie respirația",
    excerpt:
      "22 de ore de drum, tuse, hosteluri înghețate și un Beijing care nu negociază. Primul prag din seria «NO CONNECTION» – unde telefonul moare și eu aleg să merg mai departe.",
    date: "2025-12-26",
    author: "Mida Malena",
    tags: ["China", "Beijing", "jurnal", "calatorii", "mindset", "No Connection"],
    cover: "/assets/blog/beijing-no-connection-china.jpg",
    lang: "ro",
    minutes: 12,
    content: [
      `22 de ore de drum.`,
      `N-am închis un ochi. N-am putut.`,
      `Frigul a fost primul care m-a găsit. Apoi tusea. Aerul condiționat din avion îmi zgâria gâtul ca o lamă, iar tusea a început să-și facă loc în mine ca un oaspete nepoftit, dar sigur pe el.`,
      `În paralel, gândurile alergau în cercuri strânse, ca niște câini fără lesă: site-ul, corecturi, mici greșeli pe care nu le observasem la timp, cărțile de la tipografie, biblioteca și codurile ISBN, proceduri, mailuri, comenzi, bagaje făcute în grabă. Mama rămăsese acasă, pe post de secretară improvizată, cu sarcini precise.`,
      `Eram obosită, dar încă nu eram liniștită.`,
      `Și totuși… știam că sunt așteptată.`,
      `Asia avea o nouă lecție pentru mine.`,
  
      { type: "paragraph", parts: [{ text: "*" }, { text: "Beijing", href: "https://www.google.com/maps/place/Beijing/", kind: "external" }, { text: ": aerul rece și cerul pe care nu-l puteam citi*" }] },
      `Beijing m-a întâmpinat cu un aer tăios, uscat, care nu te „răcește” treptat, ci îți taie respirația direct. Era genul de frig care nu intră doar în oase, ci și în gânduri.`,
      `Nu aveam o strategie. Aveam doar o adresă și un traseu salvat pe Google Maps. Atât. Dar undeva exista și convingerea aia încăpățânată că mă voi descurca.`,
      `În stația de tren, oamenii păreau încremeniți. Totul era înghețat: mișcările, fețele, vocile. Aproape de hostel, m-am agățat de singurul lucru familiar, ca de o bucată de normalitate: Starbucks. Brand cunoscut. Cafea bună. Promisiunea unei călduri.`,
      `Dar și acolo era frig.`,
      `Și m-am trezit întrebându-mă, serios, fără dramă:`,
      `„Ce au oamenii ăștia cu frigul?”`,
  
      `*Hostelul: Himalaya la baie, Himalaya pe hol*`,
      `Am crezut că hostelul va fi „măcar un refugiu”. Nu. Hostelul a fost… un capitol separat.`,
      `Frig pe hol, de zici că erai în Himalaya. Frig la baie. Frig în cameră. Și, la un moment dat, frig și în suflet.`,
      `Acolo m-am prăbușit. La propriu.`,
      `Tusea lua amploare, iar energia mea se scurgea în reprize scurte. Una dintre fete mi-a întins Strepsils. Nu știu dacă era grijă sau doar era sătulă de tusea mea „măgărească”, dar am acceptat cu recunoștință.`,
      `În seara aia mi-a trecut pentru prima oară prin cap, foarte clar:`,
      { type: "paragraph", parts: [{ text: "„Ce caut eu aici, când aș putea fi pe o plajă în " }, { text: "Bali", href: "https://www.google.com/maps/place/Bali/", kind: "external" }, { text: "?”" }] },
  
      `*Prima ieșire: vântul biciuie, Beijingul nu negociază*`,
      `Am ieșit afară. Vântul bătea ca o pedeapsă. Un frig uscat, care încrețește pielea din jurul ochilor și te face să clipești des, ca și cum ai încerca să-ți protejezi privirea de realitate.`,
      `Am trecut un pod peste vreo douăsprezece rânduri de drum. Pe partea cealaltă era un canal amenajat, cu un ponton de-a lungul lui. Și pe ponton… un nebun alerga. Apoi am văzut încă o tipă alergând pe stradă.`,
      `Eu nici să gândesc nu pot pe frigul ăsta, darămite să alerg.`,
      `Am râs, mi-am strâns geaca și m-am întors la hostel.`,
      `Vedem ce va fi mâine.`,
  
      `*Prima dimineață în China: frigul ca un pumn în plex*`,
      `Dimineața, când am ieșit spre baie, aerul rece de pe hol a fost ca un pumn în plex. M-am întrebat, pentru a zecea oară:`,
      `„Cum pot trăi oamenii ăștia așa?”`,
      `Parcă eram un sac de box și frigul lovea din orice direcție, cu o consecvență impresionantă.`,
      { type: "paragraph", parts: [{ text: "În ziua aceea am ajuns la " }, { text: "Orașul Interzis", href: " https://maps.app.goo.gl/owyq5UZnAc1gXP3Y8?g_st=iw", kind: "external" }, { text: "." }] },
      `Mii de oameni. Un furnicar uman care se mișca printr-o istorie uriașă, în care eu eram doar o particulă cu gât inflamat și ochi curioși.`,
      `Orașul Interzis nu te întâmpină spectaculos. Te copleșește încet.`,
      `Curți care se succed la nesfârșit, porți masive, acoperișuri grele, culori care par că rezistă timpului din ambiție, nu din delicatețe.`,
      `Totul e vast, ordonat, aproape rigid – ca o putere care nu mai are nevoie să se demonstreze.`,
      `Mergeam printre ziduri și îmi dădeam seama că, oricât de mică m-aș fi simțit acolo, exact asta făcea locul: te așeza. Te punea la scară.`,
      `Nu te intimida. Te micșora cât să înțelegi că nu ești centrul, dar ești martor.`,
      `M-am întors pe jos spre hostel. Voiam să văd orașul, să-l simt și, poate, să mă încălzesc. Am mers repede, cu pași apăsați. La finalul zilei, când am contorizat pașii, am râs:`,
      `34.300 de pași.`,
      `Beijingul nu te plimbă. Beijingul te antrenează.`,
      { type: "paragraph", parts: [{ text: "Planul era simplu: " }, { text: "Marele Zid", href: "https://maps.app.goo.gl/53AfEGshxyUF1yEx7?g_st=iw", kind: "external" }, { text: "." }] },
      `Dar ziua următoare avea să mă ia pe nepregătite.`,
  
      `*Ziua în care telefonul a murit și hărțile au dispărut*`,
      `Dimineață, roamingul nu mai funcționa. Mi-am zis că poate e hostelul, poate o eroare, poate își revine. Așa că am plecat.`,
      `Am luat metroul trei stații. Acolo trebuia să fie stația de autobuz. Erau conectate. Trebuia să fie simplu.`,
      `N-a fost.`,
      `Telefonul o luase razna și nu mai răspundea la nimic. Nicio hartă. Nicio aplicație. Niciun semn că mai trăiește în lumea modernă. Era… mort. Fără semnal, fără direcție, fără „Plan B”.`,
      `Am decis să fac cale întoarsă. O fată își luase un SIM cu o zi înainte și îmi făcusem o poză cu locația magazinului. Nu era departe de hostel. Așa că, fără internet și fără hărți, am ajuns acolo.`,
      `Și acolo… altă zonă crepusculară. Nimeni nu știa engleză. Le-am explicat de câteva ori, am arătat poza, am repetat. Mi-au dat un SIM exact ca al tipei.`,
      `Doar că… nu funcționa.`,
      `Habar n-am nici azi de ce. Cert e că după cinci ore de încercări, semne, gesturi și frustrări – și după ce am cerut banii înapoi, fără succes – am ieșit de acolo cu o furie pe care rar o simt. Nu mergeau nici aplicațiile chinezești. Ce să mai zic de VPN-ul meu.`,
      `Probabil trebuia activat altfel, cu setări de APN – dar n-aveam cum să aflu.`,
      `În momentul ăla am zis:`,
      `„Gata. Plec.`,
      `Iau primul bilet către orice țară. Orice loc în care poți trimite un mail fără să negociezi cu universul.”`,
      `Roamingul murise complet, iar Wi-Fi-ul era capricios.`,
      `Aveam un mail important de trimis. Și habar n-aveam cum.`,
  
      `*Noaptea în care China mi-a dat voie să respir trei minute*`,
      `Înapoi la hostel, am deschis laptopul să-mi scriu frustrarea. Și, târziu, într-un moment de credință supremă (genul de credință pe care îl ai când nu mai ai altă opțiune), am încercat încă o dată Wi-Fi-ul.`,
      `Și s-a conectat.`,
      `Așa, din senin.`,
      `După două zile în care laptopul refuzase să se lege de orice rețea existentă.`,
      `Am trimis mailul. Trecuse de miezul nopții.`,
      `A fost singurul moment în care laptopul meu s-a conectat la internet în China. Atât. Atunci. Ca și cum China ar fi spus:`,
      `„Ok. Îți dăm voie să trimiți mailul. Doar atât. Ca să nu pleci mâine.”`,
      `Și fix atunci s-a întâmplat ceva ciudat: mi s-a topit impulsul de fugă.`,
      `Am stat în pat și am râs, cu fesul pe cap, în timp ce aerul condiționat făcea figuri: ba cald, ba rece. Și mi-am dat seama că, de fapt, testul nu era despre internet.`,
      `Era despre mine.`,
  
      `*Momentul în care am știut că trebuie să merg mai departe*`,
      `Nu știu când s-a produs click-ul. Dar s-a produs.`,
      `Am înțeles că trebuie să îmi termin traseul. Nu conta cum. Nu conta frigul, conexiunea, nervii, tusea. Trebuia să merg mai departe.`,
      `A doua zi am plecat spre Marele Zid cu screenshot-uri. Nu mă mai bazam pe nimic. Începuse lupta mea personală cu „No Connection”.`,
      `Nu am internet? Mă descurc.`,
      `E frig? Mă descurc.`,
      `E mâncarea roșie și suspicioasă? Refuz.`,
      `McDonald’s, KFC sau orice nu pare că mă arde din interior.`,
      `Și am ajuns.`,
  
      { type: "paragraph", parts: [{ text: "*" }, { text: "Marele Zid", href: "https://maps.app.goo.gl/53AfEGshxyUF1yEx7?g_st=iw", kind: "external" }, { text: ": victoria mea fără semnal*" }] },
      `M-am trezit pe la 5:20. Nu știu ce era cu mine – mă culcam la miezul nopții și pe la 5:00 dimineața eram trează, ca și cum corpul meu încerca să țină pasul cu haosul.`,
      `Pe la 7:00 eram deja la metrou. La recepție nu era nimeni să-mi iau cafea sau să plătesc noaptea în plus, așa că am lăsat mesaj că revin. Și gata: drum către Marele Zid.`,
      `Mi-a luat ore. Metrou, mers, căutat, așteptat. GPS-ul îmi arăta că stația e „aici”, dar „aici” era Beijing – adică un mic continent, nu un loc.`,
      `Și fix când începeam să mă întreb dacă o să ajung vreodată, universul mi-a trimis soluția în cel mai comic mod: niște angajați din stație au oprit un cuplu care știa engleză și, în două propoziții, am aflat că intrarea era… la subsol, la douăzeci de metri de mine, lângă un panou verde mare.`,
      `Bus 916 Express.`,
      `Uite-l. Era acolo. Doar că eu, fără internet, nu-l văzusem.`,
      `Am prins autobuzul aproape pe fugă. Mi-am zis: mai bine bus decât cafea.`,
      `La un schimb de autobuze, au apărut inevitabilii „afaceriști locali” cu maxi-taxiuri și povești cu „nu mai vine busul”. Dar eu eram deja în modul meu nou: încăpățânarea calmă. Nu m-am urcat. Am așteptat. Am băut o cafea la un McDonalds din apropiere. Am revenit. Am așteptat din nou.`,
      `Și am ajuns la destinație.`,
      `La intrare mi-am luat bilet: 160 yuani, cu telecabină. Nu pentru lux, ci pentru eficiență – știam că dacă urc muntele pe jos, nu mai rămâne nimic din mine pentru zid.`,
      `Sus, frigul nu mai conta. Pentru că zidul îți dă o energie ciudată: urci, cobori, gâfâi, te oprești, continui. Porțiuni abrupte în care scoți limba de-un cot, porțiuni în care urci în etape. Și, deși era iarnă, deși copacii erau fără viață și zarea părea în ceață, totul avea o frumusețe serioasă, ca o promisiune veche.`,
      `La coborâre a am luat toboganul (slide-ul). Nu am prins viteză, pentru că aveam o puștoaică în față, dar mi-am zis:`,
      `„Bine. Măcar am ajuns aici.”`,
      `Și, cel mai important: am ajuns fără internet.`,
      `Asta era victoria mea.`,
      `Mi-am dat seama că, fără semnal, mă bucur altfel. Fac poze, mă uit, respir. Nu stau cu ochii în ecran. Chinezii sunt nebuni cu telefoanele – aproape nimeni nu există fără ele – dar eu, pentru prima dată după mult timp, eram acolo.`,
      `Prezentă.`,
  
      `*Înapoi la hostel: oboseală, gambe și fete noi*`,
      `Am revenit seara, pe la 18:00. Am mâncat ceva noodles înainte (greșeală sau curaj, încă nu știu), apoi nu am mai ieșit.`,
      `În cameră aveam colege noi. Una dintre ele, Lea, din Sydney – povestitoare, caldă. Am vorbit o vreme. În China, solidaritatea se întâmplă în gesturi mici.`,
      `Nu am pornit laptopul în ziua aia. Mă dureau gambele de la atâtea scări. Mi-am spălat părul și am rămas în pat, cu fesul în cap, negociind cu aerul condiționat, aproape implorându-l să dea căldură.`,
      `La 22:30 am stins lumina. Fetele au venit mai târziu. Le-am auzit. Am dormit pe bucăți.`,
      `Dar am dormit.`,
      `Mâine plec spre Xi’an.`,
      `Și, pentru prima dată de când am ajuns aici, am simțit că nu mai vreau să fug.`,
      `Pentru că Beijingul, cu frigul lui care îți taie respirația, îmi arătase deja ceva: că pot să mă descurc chiar și atunci când nimic nu merge „ca acasă”.`,
      `Și că, uneori, cele mai importante drumuri nu încep cu un plan… ci cu o zi în care telefonul moare și tu alegi să mergi mai departe.`,
      `Beijing nu mi-a oferit confort.`,
      `Mi-a oferit un prag.`,
      `Un loc în care am învățat că nu trebuie să înțelegi tot ca să mergi mai departe.`,
      `Că uneori e suficient să reziști o zi în plus.`,
      `Și că, dincolo de frig, haos și lipsă de semnal, există o versiune de tine care știe exact ce face – chiar și atunci când tu nu știi încă.`,
      `Următoarea oprire: Xi’an.`,
      `Nu știam atunci că, în Xi’an, frigul avea să se amestece cu istoria și oboseala într-un fel pe care n-am cum să-l uit.`,
      `Dar povestea nu se oprește aici.`,
      ``,
      `Dacă ai fost vreodată într-un loc care te-a scos complet din ritmul tău, spune-mi:`,
      `„Ai fugit sau ai rămas?”`,
      ``,
      `Acest text face parte din seria „No Connection – Jurnale de drum din China”.`,
      { type: "paragraph", parts: [{ text: "În următoarele articole, iau orașele la rând, așa cum le-am trăit: " }, { text: "Xi’an", href: "https://www.google.com/maps/place/Xi'an/", kind: "external" }, { text: ", " }, { text: "Chengdu", href: "https://www.google.com/maps/place/Chengdu/", kind: "external" }, { text: ", " }, { text: "Chongqing", href: "https://www.google.com/maps/place/Chongqing/", kind: "external" }, { text: ", " }, { text: "Zhangjiajie", href: "https://www.google.com/maps/place/Zhangjiajie/", kind: "external" }, { text: ", " }, { text: "Yangshuo", href: "https://www.google.com/maps/place/Yangshuo/", kind: "external" }, { text: " și " }, { text: "Hong Kong", href: "https://www.google.com/maps/place/Hong+Kong/", kind: "external" }, { text: "." }] },
      `Stai aproape. Drumul continuă.`
    ]
  },

  {
    slug: "xian-orasul-contrastelor-in-care-am-respirat-din-nou",
    title: "Xi’an – orașul contrastelor în care am respirat din nou",
    excerpt:
      "Despre trenul-glonț, ziduri vechi, armuri inutile, ploaie, Cartierul Musulman și orașul care m-a învățat să accept – seria «NO CONNECTION» continuă.",
      date: "2026-01-04",
    author: "Mida Malena",
    tags: ["China", "Xi’an", "jurnal", "calatorii", "mindset", "No Connection"],
    minutes: 8,
    cover: "/assets/blog/xian-no-connection-china.jpg",
    lang: "ro",
    content: [
      { type: "paragraph", parts: [{ text: "Am ajuns la gară cu un adevăr simplu în minte: știam că sunt multe trenuri spre " }, { text: "Xi’an", href: "https://www.google.com/maps/place/Xi'an/", kind: "external" }, { text: "." }] },
      "Aplicația Trip.com confirma. Trenuri multe, rapide, impecabile.",
      "Problema era alta: timpul.",
      "Când lași lucrurile pe ultima sută de metri – sau, mai corect, pe ultimele minute – prețurile explodează. Nu pentru că „așa vor ei”, ci pentru că biletele ieftine se epuizează. Și ce rămâne disponibil e, de obicei, clasa 1.",
      "Nu asta îmi doream. Așa că am ales să aștept. Două ore și jumătate, mai exact.",
      "Am prins primul tren care părea mai ieftin. La final am plătit 335 lei. Față de ce văzusem anterior, părea chiar o victorie.",
      "Erau peste 1.200 de kilometri de drum pe șine. Cel mai rapid tren al lor. Glonțul chinezesc care urma să mă ducă mai departe.",
      "Pleca la amiază.",
      "Așa că mi-am găsit un Starbucks, am scos laptopul și am scris.",
      "Când nu mai ai internet, dar încă mai ai drumuri de făcut, scrisul devine o formă de a ține lucrurile laolaltă.",
      "Am urcat cu sentimentul că fug din Beijing.",
  
      "*Trenul-glonț*",
      "Trenul a fost… impecabil. Curat, liniștit, confortabil.",
      "Mă uitam fascinată la consola din capătul vagonului 6: temperatura, viteza, traseul. La un moment dat, a atins 308 km/h.",
      "Mă gândeam cât de ironic e totul: într-o țară în care internetul îți lipsește, trenurile merg cu o precizie care îți taie respirația.",
      "Cred că am moțăit puțin. Fără internet, muzică sau distracții infinite, fie dormi, fie te uiți în jur. Și, uneori, exact asta e suficient.",
  
      { type: "paragraph", parts: [{ text: "*" }, { text: "Xi’an", href: "https://www.google.com/maps/place/Xi'an/", kind: "external" }, { text: " – când armura devine inutilă*" }] },
      "Xi’an m-a întâmpinat cu… căldură.",
      { type: "paragraph", parts: [{ text: "Nu știu exact câte grade erau. Știu doar că erau incomparabil mai multe decât în " }, { text: "Beijing", href: "https://www.google.com/maps/place/Beijing/", kind: "external" }, { text: ". Geaca și bocancii mi se transformaseră în armuri inutile." }] },
      "Transpiram serios. Simțeam cum sudoarea îmi curge pe sub maiou, în timp ce orașul pulsa de viață.",
      "GPS-ul a luat-o razna. Probabil de la China. Sau de la mine.",
      "Am mers vreo trei kilometri cu rucsacul în spate, după o cazare-fantomă.",
      "Abia după un refresh încăpățânat în Amap am realizat adevărul: cazarea era… în cu totul altă direcție. Și, culmea, nu m-a deranjat.",
      "Luminile Xi’anului, muzica, viața de aici – nu se comparau cu nimic din ce văzusem până atunci.",
      "Era magic. Zâmbeam fără motiv. Nici nu-mi păsa că unii oameni se uitau lung la mine.",
      "Xi’an e orașul contrastelor.",
      "Și avea să rămână unul dintre preferatele mele din China.",
  
      { type: "paragraph", parts: [{ text: "*" }, { text: "Centrul vechi", href: "https://maps.app.goo.gl/bmM6ygpypBqYaV269?g_st=iw", kind: "external" }, { text: " și strada artizanilor*" }] },
      "Când am ajuns, tipa de la recepție nu vorbea deloc engleză.",
      "Dar aveam o cameră dublă doar pentru mine. Și eram fericită.",
      "Locația? Fix în centrul vechi, pe strada artizanilor. Un vibe viu, autentic, cald. Exact ce aveam nevoie după Beijing.",
      "Am ieșit să mănânc și am nimerit într-un local micuț. Am descoperit niște pâinici mici cu susan. O bunătate. Simplă. Perfectă.",
      "Aveam cazare pentru trei nopți. Am mai adăugat una. Pentru sufletul meu.",
  
      { type: "paragraph", parts: [{ text: "*" }, { text: "Zidul orașului", href: "https://maps.app.goo.gl/jXovNbVrLQLziPV1A?g_st=iw", kind: "external" }, { text: ": 14 kilometri de liniște*" }] },
      "În zilele următoare, Xi’an s-a desfășurat pe rând.",
      "Am ajuns pe zidul orașului – și acolo mi-am închiriat o bicicletă. Am pedalat aproape 14 kilometri, ocolind orașul de sus.",
      "Zidurile acelea… Nu știu cum să explic. Aș fi stat acolo sus zile întregi, dacă ar fi fost posibil. Orașul se vede altfel de acolo. Mai clar. Mai liniștit. Mai așezat.",
  
      { type: "paragraph", parts: [{ text: "*" }, { text: "Armata de teracotă", href: "https://maps.app.goo.gl/BDV4B2NHicpKExqC6?g_st=iw", kind: "external" }, { text: " și pașii prin oraș*" }] },
      "Am ajuns și la Armata de teracotă.",
      "Impresionantă, fără îndoială.",
      "Dar adevărul e că Xi’an nu se reduce la repere.",
      "Armata de teracotă nu e genul de loc care te emoționează instant. Te lovește treptat.",
      "La început vezi doar rânduri. Siluete. Mulțime. Apoi începi să observi detaliile: fețe diferite, expresii unice, poziții ușor schimbate, mâini, priviri.",
      "Nimic nu e perfect identic. Mii de soldați creați să păzească un împărat după moarte. Nu pentru glorie. Nu pentru spectacol. Ci pentru continuitate.",
      "Stăteam acolo și mă gândeam cât de disproporționat e totul:",
      "atâta muncă, atâta migală, atâta tăcere pentru ceva ce nu mai trebuia văzut de nimeni.",
      "Nu e despre trecut. E despre obsesia omului de a controla și ce urmează după el. Și, cumva, despre frica de a fi singur – chiar și dincolo de viață.",
  
      "Xi’an e, categoric, un oraș care se simte.",
      "În rest, m-am plimbat. Mult. Fără scop. Pentru că orașul e atât de viu încât nici nu simți nevoia să-l explici. Doar îl trăiești.",
  
      { type: "paragraph", parts: [{ text: "*Ziua a treia în " }, { text: "Xi’an", href: "https://www.google.com/maps/place/Xi'an/", kind: "external" }, { text: " – Cartierul musulman, " }, { text: "Marea Moschee din Xi’an", href: "https://maps.app.goo.gl/9Nw2vLkiioU7yqEk8?g_st=iw", kind: "external" }, { text: " și rochia albastră*" }] },
      "În ziua a treia, Xi’an m-a prins nepregătită din nou. De data asta, nu cu căldură sau haos, ci cu ploaie.",
      "O ploaie măruntă, calmă, care făcea luminile orașului să pară mai moi, mai blânde, aproape festive.",
      "Străzile luciau, umbrelele colorate se mișcau în valuri, iar orașul avea un aer de sărbătoare ciudată – de parcă ar fi fost Crăciun, dar fără brazi și colinde.",
      { type: "paragraph", parts: [{ text: "Am ajuns în " }, { text: "Cartierul Musulman", href: "https://maps.app.goo.gl/sF3onTWb2D5L32hF8?g_st=iw", kind: "external" }, { text: " (Muslim Quarter) – un loc în care Xi’anul explodează în culori, mirosuri și oameni." }] },
      "Tarabe peste tarabe, carne friptă, pâine caldă, condimente, dulciuri lipicioase, aburi care se ridică din wok-uri uriașe. O aglomerație vie, zgomotoasă, care nu te sufocă, ci te trage în ea.",
      "Mergeam încet, udă, cu telefonul în mână, făcând poze care păreau desprinse dintr-o poveste orientală. Ploaia le dădea tuturor un luciu aparte, aproape cinematografic.",
  
      "În mijlocul acestui haos viu, am ajuns în fața Marii Moschei din Xi’an.",
      "Nu am intrat.",
      "Poate din respect.",
      "Poate din oboseală.",
      "Poate pentru că, uneori, simți că e suficient să stai în prag.",
      "Moscheea nu arată cum te-ai aștepta. Nu are cupolele clasice, nu seamănă cu nimic din ce știam. E construită în stil chinezesc, ascunsă între ziduri, curți și porți care par mai degrabă parte dintr-un templu decât dintr-un lăcaș musulman.",
      "Am stat puțin acolo, sub ploaie, privind oamenii care intrau și ieșeau. Și mi s-a părut că locul nu cere să fie vizitat. Ci respectat.",
  
      "Ziua nu s-a încheiat decât atunci când am intrat într-un mic magazin, aproape ascuns între tarabe.",
      "Acolo am găsit-o.",
      "O rochie albastră, din catifea. Simplă. Greu de ignorat. Genul de rochie pe care nu o cauți, dar care te așteaptă.",
      "Am cumpărat-o fără să mă gândesc prea mult. Ca pe un suvenir care nu are legătură cu locul, ci cu mine.",
      "Într-un oraș al contrastelor, în care am respirat din nou, rochia aia a fost felul meu de a marca momentul:",
      "„Am fost aici. Și m-am simțit bine.”",
  
      "*Telefonul, din nou, și lecția acceptării*",
      "La micul dejun, în prima zi, am cunoscut o chinezoaică.",
      "Uimită de problemele mele cu telefonul, a vrut să-l testeze și ea. A rămas șocată când n-a reușit să se conecteze la WeChat.",
      "— Nu e posibil, mi-a spus.",
      "Mai târziu, am mers împreună la compania de telefonie.",
      "Acolo, culmea, totul a mers impecabil.",
      "Când am ieșit, ne-am despărțit. Ea mergea la universitate.",
      "Și ghici ce?",
      "După zece minute, telefonul meu era… exact ca înainte. Fără semnal. Fără aplicații. Fără soluții.",
      "De data asta n-am mai avut energie să mă enervez. Am ridicat din umeri.",
      "Asta e. Mergem înainte.",
  
      "*Ce mi-a dat, de fapt, Xi’an*",
      "Xi’an mi-a dat căldură.",
      "Mi-a dat contrast.",
      "Mi-a dat sentimentul că, chiar și atunci când lucrurile nu funcționează, viața merge mai departe.",
      "Mi-a arătat că nu toate problemele trebuie rezolvate. Unele trebuie acceptate. Și că, uneori, orașele nu te învață prin ce îți oferă, ci prin ce îți iau – și te obligă să vezi ce rămâne.",
  
      "Următoarea oprire: Chengdu.",
      "Un alt ritm. Altă lecție. Altă bucată din mine.",
      "Și povestea continuă.",
  
      "Dacă ai fost vreodată într-un loc care te-a uimit prin contraste, spune-mi:",
      "„Ce oraș ți-a schimbat starea din prima zi?”",
  
      "Acest text face parte din seria „No Connection – Jurnale de drum din China”.",
      { type: "paragraph", parts: [{ text: "În următoarele articole, iau orașele la rând, așa cum le-am trăit: " }, { text: "Chengdu", href: "https://www.google.com/maps/place/Chengdu/", kind: "external" }, { text: ", " }, { text: "Chongqing", href: "https://www.google.com/maps/place/Chongqing/", kind: "external" }, { text: ", " }, { text: "Zhangjiajie", href: "https://www.google.com/maps/place/Zhangjiajie/", kind: "external" }, { text: ", " }, { text: "Yangshuo", href: "https://www.google.com/maps/place/Yangshuo/", kind: "external" }, { text: " și " }, { text: "Hong Kong", href: "https://www.google.com/maps/place/Hong+Kong/", kind: "external" }, { text: "." }] },
      "Stai aproape. Drumul continuă."
    ]
  },

  {
    slug: "chengdu-orasul-ceaiului-al-timpului-care-nu-se-negociaza",
    title: "Chengdu – oraș al ceaiului, al statului pe loc, al timpului care nu se negociază",
    excerpt:
      "Panda, ceai, străzi care nu se grăbesc și un oraș care te așază. Chengdu este locul în care «NO CONNECTION» devine rutină și ritmul încetinește suficient cât să respiri.",
    date: "2026-01-09",
    author: "Mida Malena",
    tags: ["China", "Chengdu", "jurnal", "calatorii", "mindset", "No Connection"],
    cover: "/assets/blog/chengdu-no-connection-china.jpg",
    lang: "ro",
    minutes: 11,
    content: [
      { type: "paragraph", parts: [{ text: "Am plecat spre " }, { text: "Chengdu", href: "https://www.google.com/maps/place/Chengdu/", kind: "external" }, { text: " dimineața, după ultimul mic dejun delicios din " }, { text: "Xi’an", href: "https://www.google.com/maps/place/Xi'an/", kind: "external" }, { text: "." }] },
      `Îl făcea o doamnă chinezoaică care nu știa o boabă de engleză, dar era impecabilă, în fiecare dimineață, fără excepție. Mă hrănea fără să-mi pună întrebări. Eu îi zâmbeam, înclinam capul și mâncam – un fel de conversație mută, dar perfectă.`,
      `În ziua aia era mai frig decât în zilele trecute, de parcă și orașul știa că eu plec și nu mai e nevoie de căldură.`,
      `Rucsacul îmi atârna greu pe spate. Dar am ieșit din hotel cu un soi de încredere pe care nu o aveam la plecarea din Beijing.`,
  
      `Am ajuns la gară.`,
      `Ca de obicei… eram fără bilet.`,
      { type: "paragraph", parts: [{ text: "Nu pentru că trăiesc pe ultima sută de metri, ci pentru că în " }, { text: "China", href: "https://www.google.com/maps/place/China/", kind: "external" }, { text: ", fără internet, ultima sută devine stil de viață. Nu puteam cumpăra online. Nu aveam acces la nimic din ce înseamnă „normal” pentru un turist: aplicații, confirmări, bilete digitale, confort." }] },
      `Așa că îmi făcusem regula mea nouă de supraviețuire: screenshot-uri.`,
      `Screenshot-uri cu traseul, cu numele hostelului, cu orice informație importantă.`,
      `Telefonul meu devenise un carnețel digital, nu un smartphone.`,
  
      `La ghișeu am luat biletul rapid. Mai rapid decât speram.`,
      `De data asta, totul a mers din prima. Ca și cum, undeva acolo sus, universul ar fi zis: „Ok. Azi te lăsăm să mergi mai departe.”`,
  
      { type: "paragraph", parts: [{ text: "*" }, { text: "Chengdu", href: "https://www.google.com/maps/place/Chengdu/", kind: "external" }, { text: " și strada care nu se grăbea nicăieri*" }] },
      `Am ajuns în Chengdu cu screenshot-urile în telefon și cu senzația că începe o etapă nouă.`,
      `Hostelul era pe o stradă plină de terase: mese mici, scaune joase, restaurante locale lipite unele de altele.`,
      `Miros de mâncare, oameni care vorbeau tare, lumină caldă, viață.`,
      `O stradă care nu părea făcută pentru turiști, ci pentru chinezi care ies, stau, mănâncă și nu se grăbesc nicăieri.`,
  
      `La recepție, fata știa cât de cât engleză. Atât cât să simt, pentru prima dată, că nu trebuie să mimez totul.`,
      `Mi-a dat un pat într-o cameră cu alte trei fete.`,
  
      `*Prima noapte: minus 2 grade și geamul deschis*`,
      `În prima noapte, afară erau minus 2 grade. Și noi dormeam… cu geamul deschis.`,
      `Eu îl închideam. O chinezoaică înfocată îl deschidea.`,
      `A fost un război tăcut, dus în șoaptă, la 3:00 dimineața, cu mișcări lente și nervi înghețați.`,
      `Eu nu înțelegeam nimic. Ea probabil că nici atât. Doar că ea câștiga constant, pentru că se ridica din pat ca și cum frigul ar fi fost un concept occidental.`,
  
      `Dimineața m-am trezit cu o singură concluzie: „Nu pot să mor înghețată într-un oraș cu panda.”`,
      `Noaptea următoare am sesizat situația la recepție. Și am primit alt pat. În altă cameră. Victorie mică. Dar foarte importantă.`,
  
      { type: "paragraph", parts: [{ text: "*" }, { text: "Panda Base", href: "https://maps.app.goo.gl/pRrJjFaUnjozHBck9?g_st=iw", kind: "external" }, { text: " – locul în care și oamenii devin ursuleți*" }] },
      `Am stat trei nopți în Chengdu.`,
      `Și am făcut ce face toată lumea aici: am mers la Panda Base.`,
      `Pentru asta m-am trezit la 5:30. Ca să ajung la 8:00 la rezervație, înainte ca ursuleții să intre complet în modul lor preferat: somn.`,
  
      `Panda sunt exact cum îți imaginezi: leneși, pufoși, adorabili, ca niște jucării care au prins viață și au decis că viața e prea multă muncă.`,
      `Rezervația nu e genul de loc care te ia prin surprindere cu spectaculosul. Te cucerește lent. Cu alei largi, copaci umezi, aer curat și senzația că nimeni nu te presează să „vezi tot”.`,
  
      `Panda stau, mănâncă, se rostogolesc, se cațără, apoi adorm din nou. Fără grabă. Fără obiective. Fără performanță.`,
      `Și, fără să vrei, începi să-i imiți. Să stai mai mult. Să te uiți. Să nu faci nimic productiv.`,
  
      `Acolo am înțeles că Chengdu nu e despre atracții. E despre ritm. Despre a-ți da voie să fii lent, într-o lume care te împinge mereu să fii mai rapid.`,
  
      `Dar partea mea preferată n-a fost panda.`,
      `Au fost chinezii.`,
      `Stăteau la coadă la fiecare unghi bun, cu telefoanele ridicate, răbdători și concentrați. Aproape ca niște ursuleți disciplinați care vin să-și ia porția de „poză perfectă”. Nu se grăbea nimeni. Nu renunța nimeni. Toată lumea voia dovada.`,
  
      `Și m-am trezit râzând singură, pentru că, în țara în care eu nu aveam semnal, oamenii ăștia trăiau prin ecran mai intens decât oriunde.`,
  
      `De acolo mi-am luat un suvenir simplu: un tricou alb cu trei panda mici pe el.`,
      `N-am avut nevoie de altceva. Era suficient.`,
  
      { type: "paragraph", parts: [{ text: "*" }, { text: "People’s Park", href: "https://maps.app.goo.gl/o4gTuq779EATubFE8?g_st=iw", kind: "external" }, { text: ", " }, { text: "Kuan Alley & Zhai Alley", href: "https://maps.app.goo.gl/r2ytEeDs2Vxi8STu8?g_st=iw", kind: "external" }, { text: " – Chengdu la pas lent*" }] },
      `Am mers și în People’s Park.`,
      `Un alt fel de „China”. Una care respiră. Care stă. Care se plimbă fără scop. Care pare că are timp. Care cântă, dansează, citește.`,
  
      `Am ajuns de două ori în Kuan Alley și Zhai Alley.`,
      `Superbe. Mai ales seara. Când luminile se aprind și totul devine mai cald, mai filmic. Când aleile nu mai sunt doar frumoase, ci te trag în ele.`,
  
      `Dar Kuan Alley și Zhai Alley nu sunt doar niște alei frumoase.`,
      `Sunt genul de locuri care te fac să încetinești fără să-ți spună explicit. Case vechi restaurate, lumini calde, ceaiuri fierbinți, magazine mici, oameni care stau pur și simplu la mese și vorbesc.`,
  
      `Seara, totul devine mai domol. Pașii se aud mai clar. Râsetele sunt mai joase. Mirosul de mâncare plutește constant, fără să te agreseze.`,
  
      `Chengdu, aici, nu vrea să te impresioneze. Vrea doar să te țină puțin. Și reușește.`,
  
      `În Chengdu am mâncat multe lucruri pe care n-aș ști să le definesc nici dacă mi-ar da cineva un dicționar.`,
      `A fost o combinație de curaj, foame și rugăciuni tăcute să nu fie prea picant.`,
  
      `*Fără semnal, dar cu planuri*`,
      `Chengdu mi-a adus o altă înțelegere.`,
      `Cu fiecare oraș traversat, înaintam mai adânc în China, cu același curaj și cu aceeași lipsă de semnal. Nu mai era panică. Devenise rutină.`,
  
      `Și totuși… simțeam că vreau să ies. Nu din Chengdu. Din țară. Începusem să fac planuri. Dar nu știam încă încotro să mă îndrept și pe unde voi ieși din China.`,
  
      `Cele trei zile au trecut repede.`,
      `În ultima seară, la hostel, am întâlnit câțiva tineri. Veseli, de la o sticlă de alcool local, mi-au pus mii de întrebări.`,
      `Erau fascinați: de mine, de Europa, de țările în care fusesem, de cum e „afară”, de ce călătoresc singură.`,
  
      `Eu eram obosită. Dar am stat cu ei.`,
      `Pentru că, uneori, cele mai bune momente apar când nu ai nimic planificat. Și, oricum, în China, planificarea era un lux.`,
  
      `În Chengdu am învățat că nu toate orașele te provoacă. Unele te așază. Te fac să respiri mai adânc și să-ți dai seama că nu trebuie să demonstrezi nimic ca să fii „unde trebuie”.`,
  
      `Dar trebuia să plec.`,
      `Următoarea oprire: Chongqing.`,
      `Evident.`,
      `Un mic vis pe cale să devină real.`,
  
      `Și povestea continuă.`,
  
      `Dacă ai fost vreodată într-un loc în care te-ai adaptat din mers, spune-mi:`,
      `„Unde ai simțit ultima dată că nu trebuie să te grăbești?”`,
  
      `Acest text face parte din seria „No Connection – Jurnale de drum din China”.`,
      { type: "paragraph", parts: [{ text: "În următoarele articole, iau orașele la rând, așa cum le-am trăit: " }, { text: "Chongqing", href: "https://www.google.com/maps/place/Chongqing/", kind: "external" }, { text: ", " }, { text: "Zhangjiajie", href: "https://www.google.com/maps/place/Zhangjiajie/", kind: "external" }, { text: ", " }, { text: "Yangshuo", href: "https://www.google.com/maps/place/Yangshuo/", kind: "external" }, { text: " și " }, { text: "Hong Kong", href: "https://www.google.com/maps/place/Hong+Kong/", kind: "external" }, { text: "." }] },
      `Stai aproape. Drumul continuă.`
    ]
  },

  {
    slug: "chongqing-orasul-construit-pe-verticala-in-care-noaptea-nu-se-termina-niciodata",
    title: "Chongqing – orașul construit pe verticală, în care noaptea nu se termină niciodată",
    excerpt:
      "Poduri, metrou prin clădiri, lumini hipnotice și un oraș care nu doarme. Chongqing e locul unde «NO CONNECTION» devine haos controlat și curajul învață să meargă pe verticală.",
    date: "2026-01-12",
    author: "Mida Malena",
    tags: ["China", "Chongqing", "jurnal", "calatorii", "mindset", "No Connection"],
    cover: "/assets/blog/chongqing-no-connection-china.jpg",
    lang: "ro",
    minutes: 12,
    content: [
      { type: "paragraph", parts: [{ text: "Dimineața m-am trezit devreme. Nu pentru că așa îmi propusesem. Ci pentru că ultima mea noapte în " }, { text: "Chengdu", href: "https://www.google.com/maps/place/Chengdu/", kind: "external" }, { text: " n-a fost noapte." }] },
      `Mi se schimbaseră colegele de cameră. Și noile colege… n-aveau somn. Deloc. Am râs singură în întuneric, gândindu-mă că părăsisem camera aia în care dormeam cu geamul deschis la minus două grade, doar ca să ajung într-una în care păsările de noapte vorbesc toată noaptea.`,
      `Nu glumesc.`,
      `Au râs. Au împachetat și despachetat. Au trântit uși. Se plimbau ca la spectacol, cu o cortină trasă prost. Iar perdeaua mea subțire de la pat, oricât ar fi vrut, nu putea filtra zgomotele.`,
      `La un moment dat am încercat să le spun că e târziu, că aș vrea să dorm. Au râs și au zis ceva în limba lor, apoi au continuat, nestingherite, ca și cum eu eram doar un decor.`,
      `La 6:00 când am mers la baie… încă nu dormeau.`,
      `Mi-am strâns totul în tăcere mută. Ce rost avea să-mi consum energia cu ele?`,
      `La 7:30 eram deja afară din hostel.`,
      `După ce am așteptat la cafeneaua hostelului un cappuccino vreo 20 de minute, l-am luat la pachet. Nici chef să mai stau acolo o secundă în plus nu aveam…`,
      { type: "paragraph", parts: [{ text: "În dimineața aia mi-am promis ceva: cât timp sunt în " }, { text: "China", href: "https://www.google.com/maps/place/China/", kind: "external" }, { text: ", la alt hostel… nu mă mai cazez." }] },
      
      `*Gara: „care din ele?”*`,
      `Am ajuns la gară.`,
      { type: "paragraph", parts: [{ text: "Asta era mai departe decât cea în care venisem din " }, { text: "Xi’an", href: "https://www.google.com/maps/place/Xi'an/", kind: "external" }, { text: ". Și, sincer, chinezii ăștia au atâtea gări încât ajungi să te întrebi dacă nu cumva fiecare cartier are una." }] },
      `Mereu trebuie să fiu atentă unde mă duc. Să verific. Să mă uit de două ori. Și chiar și așa… nici acum nu sunt convinsă că am nimerit din prima la gara „bună”.`,
      { type: "paragraph", parts: [{ text: "Uitasem să verific trenurile către " }, { text: "Chongqing", href: "https://www.google.com/maps/place/Chongqing/", kind: "external" }, { text: " din timp, dar mi-am zis că nici nu are rost. Oricum Wi-Fi-ul din hostel fusese groaznic. Mă descurc eu cumva. Ca de obicei." }] },
      `Doar că surpriza a fost alta: deși era dimineață, pe la 9:00, nu mai erau locuri la tren… decât la clasa 1.`,
      `Și cele mai multe, fix la altă gară. Exact cum credeam. Pfff.`,
      `După o secundă de cugetare, mi-am luat bilet la clasa 1.`,
      `Așa, ca să văd și eu cum e glonțul chinezesc rafinat. O mică recompensă, după noaptea și dimineața terifiantă de la hostel…`,
      
      `*Trenul la clasa 1: luxul ca pauză psihică*`,
      `Clasa 1 a fost… o pauză.`,
      `Nu doar pentru spate, ci pentru cap.`,
      `Scaune late, liniște, spațiu. Totul părea gândit pentru oameni care nu vor să se simtă înghesuiți în propria viață. După nopți fără somn, camere împărțite și „No Connection”, clasa 1 a fost cel mai apropiat lucru de „îmi revine controlul”.`,
      `Am stat acolo și mi-am zis: „Ok. Dacă tot nu pot avea internet, măcar să am un scaun bun.”`,
      `Patru ore au trecut repede.`,
      `Și, cum am coborât… Chongqing mi-a dat imediat senzația că intru într-o altă lume.`,
      
      { type: "paragraph", parts: [{ text: "*" }, { text: "Chongqing", href: "https://www.google.com/maps/place/Chongqing/", kind: "external" }, { text: ": KFC și credința în screenshot-uri*" }] },
      `Ajunsă în oraș, am oprit direct la un KFC.`,
      `Mi-era foame. Foamea aia care nu e dramatică, dar e foarte reală, după un drum lung și o noapte albă. Și apoi mai e și foamea psihică: foamea de ceva familiar, care să nu te surprindă cu gust de „nu știu ce tocmai am mâncat”.`,
      `Între timp, în telefon aveam aceeași comoară: screenshot-uri.`,
      `China Survivor mode.`,
      `Rezervasem o cameră ieftină într-un bloc. După ce am dat „book”, mi-am dat seama de adevărul pe care îl știam deja: harta mea nu avea să mă ducă niciodată exact la adresă.`,
      `Dar, cu aceeași credință încăpățânată, am zis: „Asta e. O găsesc eu. Am jumătate de zi la dispoziție să fac asta.”`,
      `Cu greu am găsit clădirea. După ce un gardian m-a trimis după cai verzi pe pereți la etajul 27. Noroc că m-am prins la timp. Dar «etajul 10» era, de fapt, 11 – China și matematica ei.`,
      `Niște chinezoaice amabile mi-au indicat scările… să nu aștept, din nou, 10 minute la lift.`,
      `Și când am ajuns… am înțeles că merita.`,
      `Camera mea era o bijuterie la etajul 10, cu o priveliște de poveste.`,
      `(P.S. poza de pe cover-ul articolului e fix priveliștea asta. Puteam alege alta, dar asta mi s-a părut cea mai reprezentativă. Heh.)`,
      
      `*Orașul luminilor: smog, poduri și spectacol nocturn*`,
      `Chongqing avea să-mi aducă altceva decât celelalte orașe. Nu „calm”. Nu „istorie”. Nu „așezare”.`,
      `Ci spectacol. Lumini. Culori. Mii de oameni pretutindeni. Mirosuri de mâncare. Un oraș care pare că nu se oprește niciodată.`,
      `În prima zi am trecut peste unul dintre poduri. Era smog peste tot și pozele au ieșit ușor încețoșate, ca și cum cineva trăsese o perdea semi transparentă peste oraș. Dar și asta făcea parte din imagine: Chongqing nu e clar. Chongqing e intens.`,
      `Și mai e ceva: Chongqing te păcălește cu „josul”.`,
      `Eu voiam doar să ajung la apă. Atât.`,
      `Numai că, fără să-mi dau seama, mergeam spre un pod. Nu știam că e pod – credeam că merg „spre râu”.`,
      `Când am ajuns, mi-a venit să râd: eram prea sus. Apa era acolo, undeva jos, în ceață și lumini, dar nu exista un „cobor două străzi și ajung”. Existau scări, pasaje, nivele.`,
      `M-am oprit și mi-am zis, foarte sincer: „Eu nu aș vrea să locuiesc niciodată într-un loc nebun ca ăsta.”`,
      `Și, pentru câteva minute, m-am rătăcit. Nu dramatic. Doar suficient cât să-mi amintesc regula mea nouă: fără semnal, nu te grăbești. Te uiți, respiri și mergi mai departe ca și cum „așa era planul”.`,
      'Chongqing nu e orașul în care te pierzi. E orașul în care înțelegi că „direcția” e relativă.',
      `În Chongqing, când zici „mă duc la apă”, orașul îți răspunde: „sigur, dar mai întâi urcă puțin”.`,
      `Chongqing e prins între munți și ape, strâns, înghesuit, forțat să crească în sus. Nu se întinde. Se cațără.`,
      
      `În restul zilelor, m-am plimbat mult cu metroul. Doar ca să mă uit pe geam.`,
      `Pentru că aici metroul nu e doar transport – e atracție. E suspendat, e printre clădiri, e ca un șarpe luminos care taie orașul în bucăți.`,
      { type: "paragraph", parts: [{ text: "Și, evident, am ajuns și la locul iconic – " }, { text: "Liziba Station", href: "https://maps.app.goo.gl/dSpA9MmXfDQHaKvt9?g_st=iw", kind: "external" }, { text: ": blocul prin care intră metroul, pe la etajul nu-știu-cât. (Era etajul 6. Sună prea bine ca să nu fie adevărat.)" }] },
      `Am stat acolo și am privit, cu oamenii strânși grămadă, cu telefoanele ridicate, în poziția clasică de „trebuie să am dovada”.`,
      `Și când a intrat metroul în clădire… chiar e superb.`,
      `E genul de chestie care, dacă n-ai vedea-o cu ochii tăi, ai zice că e editată.`,
      
      { type: "paragraph", parts: [{ text: "*" }, { text: "Eling Park", href: "https://maps.app.goo.gl/s2VpLbkWnXqPSACC9?g_st=iw", kind: "external" }, { text: ": ca din avion*" }] },
      `Am mers și în Eling Park. Și acolo am făcut poze de zici că eram în avion.`,
      `Chongqing e un oraș vertical. Nu se întinde, se ridică. Te face să te simți mic, dar și entuziasmat, ca și cum ai fi într-un decor SF construit pentru oameni care nu obosesc.`,
      
      { type: "paragraph", parts: [{ text: "*" }, { text: "Ciqikou", href: "https://maps.app.goo.gl/khN1zYm47gvLvn86A?g_st=iw", kind: "external" }, { text: ": pauza care mi-a resetat Chongqingul*" }] },
      `În ultima zi, înainte să merg la Hongyadong, am făcut ceva ce n-aș fi crezut că o să-mi placă atât: am mers la Ciqikou.`,
      `E departe de centru. Aproape o oră cu metroul. Și, sincer, când am urcat în metrou, mi-am zis: „Dacă e o țeapă, măcar am văzut orașul pe drum.”`,
      `N-a fost țeapă. A meritat fiecare secundă petrecută în metrou.`,
      `Ciqikou e genul de loc care te scoate din Chongqingul vertical și te pune, brusc, pe alt ritm. Străduțe înguste, lemn, felinare, mirosuri de mâncare, tarabe, oameni care se plimbă încet. Nu mai e „sus și jos”. E „aici”. E „acum”.`,
      `M-a fascinat mai mult decât tot Chongqingul la un loc. Și m-am enervat pe mine, sincer, că era cât pe ce să nu mai merg până la el.`,
      `Am stat, m-am uitat, am rătăcit printre alei fără să vreau să ajung nicăieri. Și, pentru prima dată în zilele alea, am simțit că nu mai alerg după oraș. Orașul venea spre mine.`,
      `Și, culmea, aici am ajuns în sfârșit la apă. Incredibil.`,
      `Când am plecat de acolo, aveam deja sentimentul că seara o să fie bună. Și a fost.`,
      
      { type: "paragraph", parts: [{ text: "*" }, { text: "Hongyadong", href: "https://maps.app.goo.gl/JihZwyAGyx7yHMZR8?g_st=iw", kind: "external" }, { text: ": luminile care te hipnotizează*" }] },
      `Ultima seară am păstrat-o pentru Hongyadong. Iconicul cu luminile.`,
      `Și da: e o superbitate.`,
      `Noaptea acolo e ca o scenă. Totul e aprins, strălucește, forfotește. Oamenii sunt peste tot, ca într-un festival continuu. În aer e miros de mâncare dulce, prăjeli, condimente. Te lovește un val de sunete și culori și, cumva, nu vrei să pleci.`,
      `Hongyadong arată ca un decor de film care refuză să recunoască faptul că e real.`,
      `Am stat și m-am uitat. Fără grabă. Fără internet.`,
      `Și mi-am dat seama de încă ceva: în Chongqing nici nu-mi trebuia semnal. Aveai atât de multe de văzut încât telefonul devenea secundar.`,
      
      `*Trei zile. Prea puține.*`,
      `Am stat doar trei zile.`,
      `Aș fi putut prelungi.`,
      `Mi-au plăcut toate aici: mâncarea, prăjiturile, energia, cazarea cu priveliștea aia panoramică. Noaptea în Chongqing e demențială. E ca și cum orașul îți spune: „Ziua e pentru treabă. Noaptea e pentru viață.”`,
      `Și, în mod ciudat, în orașul ăsta plin de oameni și lumini, am simțit că eu mă mișc mai sigur. Mai hotărâtă. Cu aceleași screenshot-uri, cu aceeași lipsă de semnal, dar cu alt curaj.`,
      `Chongqing nu m-a liniștit. M-a antrenat. M-a învățat să mă mișc sigur într-un haos care nu se explică.`,
      `Dar trebuia să plec.`,
      `Următoarea oprire: Zhangjiajie.`,
      `Și aveam să descopăr că, după un oraș ca Chongqing, tăcerea arată cu totul altfel.`,
      
      ``,
      `Dacă ai fost vreodată într-un loc care prinde viață abia după apus, spune-mi:`,
      `„Ți-ai dorit să dormi… sau să mai ieși o dată?”`,
      ``,
      `Acest text face parte din seria „No Connection – Jurnale de drum din China”.`,
      { type: "paragraph", parts: [{ text: "În următoarele articole, iau orașele la rând, așa cum le-am trăit: " }, { text: "Zhangjiajie", href: "https://www.google.com/maps/place/Zhangjiajie/", kind: "external" }, { text: ", " }, { text: "Yangshuo", href: "https://www.google.com/maps/place/Yangshuo/", kind: "external" }, { text: " și " }, { text: "Hong Kong", href: "https://www.google.com/maps/place/Hong+Kong/", kind: "external" }, { text: "." }] },
      `Stai aproape. Drumul continuă.`
    ]
  },

  {
    slug: "zhangjiajie-muntii-avatar-si-semnalul-imposibil",
    title: "Zhangjiajie – munții Avatar, semnalul imposibil și locul în care China devine ireală",
    excerpt:
      "Munți care nu par reali, lifturi lipite de stânci, semnal în vârf de lume și un parc care nu e parc, ci univers. Zhangjiajie este locul în care China devine Avatar, iar «NO CONNECTION» capătă un sens neașteptat.",
    date: "2026-01-28",
    author: "Mida Malena",
    tags: ["China", "Zhangjiajie", "jurnal", "calatorii", "mindset", "No Connection"],
    cover: "/assets/blog/zhangjiajie-no-connection-china1.jpg",
    lang: "ro",
    minutes: 13,
    content: [
      { type: "paragraph", parts: [{ text: "Plecarea din " }, { text: "Chongqing", href: "https://www.google.com/maps/place/Chongqing/", kind: "external" }, { text: " trebuia să fie simplă. Și, pentru câteva minute, chiar a fost." }] },
      { type: "paragraph", parts: [{ text: "8:00. Cu o cafea în mână și o siguranță falsă în privire, eram convinsă că știu drumul spre gară. Doar că nu știam. În " }, { text: "China", href: "https://www.google.com/maps/place/China/", kind: "external" }, { text: ", „gara” nu e niciodată doar o gară, ci un univers paralel, cu reguli proprii și cu destinații care nu seamănă între ele nici măcar în nume." }] },
      `O tipă de la metrou m-a văzut rătăcită și m-a ajutat.`,
      `La 8:55 eram deja în gară, cu biletul luat în grabă și trenul programat la 9:52. Interiorul era imens, aproape gol, cu zeci de porți A și B și o liniște care părea regizată. China are darul de a te face să simți că ești într-un film în care oamenii apar exact când trebuie.`,
      { type: "paragraph", parts: [{ text: "Am urcat în tren fără cazare rezervată. După zile întregi de internet instabil, am prins cu greu un Wi-Fi și am scris unei pensiuni din " }, { text: "Zhangjiajie", href: "https://www.google.com/maps/place/Zhangjiajie/", kind: "external" }, { text: "." }] },
      `Tipa mi-a spus că nu există autobuz până la ea. După toate aventurile din China, am cedat.`,
      `„— Trimite-mi șofer.”`,
      `Nu mai aveam energie să negociez cu hărți care nu duc nicăieri. 120 yuani pentru transport și 45 de kilometri. Am acceptat fără ezitare.`,
      `Taxi impecabil. Șoferul – zero engleză. Eu – zero răbdare.`, 
      `Și, undeva în mintea mea, o imagine absurdă: eu coborând din tren, așteptată cu o plăcuță cu numele meu.`, 
      `Heh. China nu funcționează așa.`,
      `La 14:00 eram deja la cazare, într-un sat mic, prins între pădure și stânci verticale. Pensiunea era fix la intrarea în parc.`, 
      `Carol, proprietara, era genul de femeie care nu vorbește mult, dar face totul. Caldă, atentă, prezentă. Mi-a dat camera și am coborât să mănânc ceva. Mi-a gătit atât de bine și atât de nepicant, încât mi-a venit să o iau în brațe. În China, asta e o declarație de iubire.`,
      `M-a întrebat dacă vreau în parc.`, 
      `Sincer? Nu prea. Aveam chef să stau.`, 
      `De ce? Pentru că aveam Wi-Fi. Și nu orice Wi-Fi.`,
      `Aici, în inima munților, telefonul meu funcționa perfect. Nu fluctua. Nu dispărea. Nu cerea refresh la fiecare trei secunde. În China. În munți. Ironia supremă.`,
      `Am aflat că biletele pentru parc se vând doar pe patru zile, așa că am prelungit șederea.`, 
      `Carol s-a ocupat de tot. În fiecare dimineață îmi dădea o hartă cu traseul zilei. Trasee. Telecabine. Autobuze interne. Scări. Poduri. Conexiuni.`, 
      `Zhangjiajie nu era un parc, ci un labirint vertical.`,

      `*Doi australieni și o seară care n-ar fi trebuit să existe*`,

      `În seara aceea am ieșit în sat și i-am întâlnit pe doi australieni de 19 ani, pierduți și fără cazare.`, 
      `Până la urmă, i-am dus la Carol. Le-a găsit o cameră.`, 
      `Și brusc mi-am dat seama de ceva: dacă rămâneam în cameră, la Wi-Fi-ul meu perfect, n-aș fi trăit momentul ăsta.`, 
      `Universul m-a scos afară exact când trebuia.`,
      `Mi-am petrecut seara cu ei și nu puteam să nu mă gândesc cât de fragil e totul: o decizie mică – și o poveste mare.`,

      { type: "paragraph", parts: [{ text: "*Prima zi în " }, { text: "Zhangjiajie", href: "https://www.google.com/maps/place/Zhangjiajie/", kind: "external" }, { text: " – când „wow” devine stare permanentă*" }] },

      { type: "paragraph", parts: [{ text: "Zhangjiajie National Forest Park face parte din zona scenică " }, { text: "Wulingyuan", href: "https://maps.app.goo.gl/EvX2rZxzwgXxpyWW6?g_st=iw", kind: "external" }, { text: ", un teritoriu montan de peste 260 km², sculptat din coloane de gresie cuarțoasă care se ridică vertical până la peste 1.200 de metri." }] },
      `Nu sunt munți în sensul clasic.`, 
      `Stâlpi de piatră care se ridică din ceață, prăpăstii verticale, platforme suspendate, poteci care par desenate, nu construite.`,
      `Prima zi în parc a fost intensă.`, 
      { type: "paragraph", parts: [{ text: "Yuanjiajie", href: "https://maps.app.goo.gl/KUPvomQE2bEzQCPD9?g_st=iw", kind: "external" }, { text: ", zona faimoasă pentru peisajele care au inspirat munții plutitori din Avatar, părea un decor construit de o inteligență suprarealistă." }] },
      `Munții nu arătau ca munții. Arătau ca niște coloane desprinse din altă lume.`,
      
      { type: "paragraph", parts: [{ text: "Am urcat spre " }, { text: "Tianzi Mountain", href: "https://maps.app.goo.gl/zYqcahc4TtFQpugM6?g_st=iw", kind: "external" }, { text: " cu una dintre cele mai lungi telecabine din " }, { text: "China", href: "https://www.google.com/maps/place/China/", kind: "external" }, { text: "." }] },
      `Sus, panorama era atât de vastă încât munții păreau mai degrabă idei decât forme.`, 
      `Și atunci s-a întâmplat ceva absurd: aveam semnal perfect. După zile întregi în orașe fără internet, sus, între stânci și ceață, puteam vorbi la telefon, face video, posta.`,
      
      `Între două creste dramatice am găsit un McDonald’s. O înghețată în vârf de munte a fost mai mult decât binevenită.`, 
      `Globalizarea ajunsese înaintea mea. Bine, McDonald’s nu era singurul gigant de aici, am găsit și altele „cunoscute”.`,
      
      { type: "paragraph", parts: [{ text: "Apoi am ajuns la " }, { text: "liftul Bailong", href: "https://maps.app.goo.gl/sdEDTpwLTQY8VDej7?g_st=iw", kind: "external" }, { text: " – cel mai înalt lift exterior din lume." }] },
      `În mai puțin de două minute, m-a ridicat aproape 330 de metri pe fața unei stânci verticale.`, 
      `Să urci într-un lift lipit de o stâncă, cu prăpastia sub tine, nu seamănă cu nimic din ce știam despre munți.`,
      `Nici n-am apucat să filmez cum trebuie.`,
      `Eram prea impresionată.`,

      `*Cover-ul care n-a vrut să fie unul singur*`,

`Adevărul?`,
`N-am putut alege o singură imagine pentru cover.`,

`Zhangjiajie nu e un cadru. E o succesiune de secvențe.`,

`— Un maimuțel pe o stâncă.`,
`— Un munte Avatar suspendat în ceață.`,
{ type: "paragraph", parts: [{ text: "— Un indicator spre „" }, { text: "Fascinating Terrace", href: "https://maps.app.goo.gl/AgngBMN9itqcvZQw5?g_st=iw", kind: "external" }, { text: "”." }] },
`— O potecă prin pădure.`,
`— Doi australieni pierduți în sat.`,
`— Un tren absurd de drăguț.`,
`— Două figurine Avatar.`,
`— Cartea mea, pusă între cer și prăpastie.`,
`— Și eu, râzând într-un loc în care realitatea părea editată.`,

`Așa că am făcut un colaj.`,
`Nu pentru estetică. Ci pentru adevăr.`,

`Pentru că Zhangjiajie nu se povestește într-o singură fotografie.`,
`Se trăiește în fragmente.`,
    
    `*Hărți, trasee și realitatea: nu am făcut un parc, am traversat un univers*`,
    
    `Zhangjiajie nu e un parc în care te plimbi.`,
    `E un teritoriu.`,
    `În trei zile, am traversat nu doar zonele celebre, ci și pe cele pe care mulți turiști le sar:`,
`— Yuanjiajie, munții Avatar;`,
`— Tianzi Mountain, creasta poetică a parcului;`,
{ type: "paragraph", parts: [{ text: "— " }, { text: "Golden Whip Stream", href: "https://maps.app.goo.gl/vLhhYaFnfiWGdMcu5?g_st=iw", kind: "external" }, { text: ", valea lungă și umedă;" }] },
{ type: "paragraph", parts: [{ text: "— " }, { text: "Huangshizhai", href: "https://maps.app.goo.gl/1sPcDs2My23NXpTz9?g_st=iw", kind: "external" }, { text: ", traseele circulare de pe creastă;" }] },
{ type: "paragraph", parts: [{ text: "— " }, { text: "Yangjiajie", href: "https://maps.app.goo.gl/v6z4iaAi9vBCmnNS9?g_st=iw", kind: "external" }, { text: ", zona mai sălbatică, mai brutală." }] },
`Nu am urmat hărțile.`,
`Le-am rescris.`,
`La final, mi-am dat seama că am parcurs probabil între 40 și 60 de kilometri, pe verticală și orizontală, printre munți, scări, poteci și platforme.`,
`Nu ca performanță.`,
`Ci ca dovadă că limitele sunt adesea doar presupuneri.`,

`*Cartea și Avatarul*`,
`Tot în a doua zi, am urcat în munți cu cartea mea în rucsac.`,
`Am filmat, am fotografiat, am pus cartea între stânci și ceață, ca și cum ar fi aparținut acelui loc.`, 
{ type: "paragraph", parts: [{ text: "Pentru câteva ore, cartea mea " }, { text: "„Pași prin Indonezia - Când Bali îți atinge sufletul”", href: "/carti/indonezia-1-ro", kind: "internal" }, { text: " ajunsese pe Pandora." }] },
`Nu știu dacă o voi scoate vreodată la licitație, dar știu că, într-o zi, cineva va întreba: unde a fost fotografia asta făcută?`, 
`Și răspunsul va fi: într-un loc în care munții nu sunt munți, ci coloane de vis.`,

`*Când munții dispar*`,
`A treia zi, ploaia și ceața au înghițit totul.`,
`Munții au dispărut.`,
`Aceleași poteci.`,
`Aceleași platforme.`,
`Aceleași trasee.`,
`Dar fără peisaj.`,
`Și atunci am înțeles că unele locuri nu trebuie forțate.`,
`Dacă natura îți spune „azi nu”, China chiar nu negociază.`,
`Am decis acolo, sus, că pot pleca.`,
`Nu pentru că văzusem totul, ci pentru că înțelesesem suficient.`,

`*Zhangjiajie nu e despre munți*`,

`E despre perspectivă.`,
`În timp ce orașele Chinei îmi tăiau semnalul, munții mi l-au dat înapoi.`,
`Ca și cum cineva mi-ar fi spus:`, 
`„Nu trebuie să cobori ca să te conectezi.`,
`Uneori, trebuie să urci.”`,

`Dar trebuia să plec.`,
`Următoarea oprire: Yangshuo.`,
`Și aveam să descopăr că, după un loc ca Zhangjiajie, liniștea arată cu totul altfel.`,

`Dacă ai fost vreodată într-un loc care te-a făcut să urci mai mult decât credeai că poți, spune-mi:`,
`„Ai vrut să te întorci… sau să mergi mai departe?”`,

`Acest text face parte din seria „No Connection – Jurnale de drum din China”.`,
{ type: "paragraph", parts: [{ text: "În următoarele articole, iau orașele la rând, așa cum le-am trăit: " }, { text: "Zhangjiajie", href: "https://www.google.com/maps/place/Zhangjiajie/", kind: "external" }, { text: ", " }, { text: "Yangshuo", href: "https://www.google.com/maps/place/Yangshuo/", kind: "external" }, { text: " și " }, { text: "Hong Kong", href: "https://www.google.com/maps/place/Hong+Kong/", kind: "external" }, { text: "." }] },
    ]
  },

  {
    slug: "yangshuo-momentul-in-care-nu-mai-stiam-daca-plec-sau-raman",
    title: "Yangshuo – momentul în care nu mai știam dacă plec sau rămân",
    excerpt:
      "Între Zhangjiajie și Yangshuo, China mi-a arătat că uneori direcția nu se alege – se întâmplă. Fără hartă, fără semnal și cu același «NO CONNECTION», dar cu oameni care apar exact când ai nevoie de ei.",
    date: "2026-02-05",
    author: "Mida Malena",
    tags: ["China", "Yangshuo", "Guilin", "Xingping", "No Connection", "jurnal", "calatorii"],
    cover: "/assets/blog/yangshuo-no-connection-china.jpg",
    lang: "ro",
    minutes: 12,
    content: [
      { type: "paragraph", parts: [{ text: "Decizia de a pleca din " }, { text: "Zhangjiajie", href: "https://www.google.com/maps/place/Zhangjiajie/", kind: "external" }, { text: " n-a fost calculată; a venit pe moment." }] },
      `În ziua aceea cu ceață, când munții Avatar dispăruseră sub nori și parcul devenise tăcut, aproape străin, m-am întors la pensiune și, fără să analizez prea mult, i-am spus lui Carol că vreau să plec.`,
      `Carol m-a ajutat imediat cu biletul, iar ora trenului, 7:17, mi s-a lipit de minte ca un verdict.`,
      `Am schimbat gara de două ori în mintea mea înainte să mă hotărăsc. Voiam să merg mai departe. Dar voiam și să rămân în Guilin.`,
      `China are darul ăsta ciudat: te face să vrei simultan lucruri opuse.`,
      `Taxiul urma să mă preia la 5:30 dimineața, din fața pensiunii.`,
      `Îmi lăsasem blugii și geaca la spălat la Carol și eram puțin stresată: dacă nu se usucă până dimineață? Pe la 11:00 noaptea mi le-a adus ea însăși.`,
      `Am îmbrățișat-o. Mi-a fost mai mult decât gazdă. Mi-a fost, pentru câteva zile, un fel de soră.`,
      `La 4:45 eram deja în picioare, după două ore de somn fragmentate. Taximetristul – genul „Gică Vitezomanul” – m-a dus la gară mai repede decât venisem. La 6:15 eram deja acolo, cu biletul în mână.`,
      `Am oprit la o cafea, mi-am luat și ceva dulciuri pentru drum. Urma un traseu de aproape șapte ore.`,
      { type: "paragraph", parts: [{ text: "Încă nu eram decisă: rămân în " }, { text: "Guilin", href: "https://www.google.com/maps/place/Guilin/", kind: "external" }, { text: " sau merg direct spre " }, { text: "Yangshuo", href: "https://www.google.com/maps/place/Yangshuo/", kind: "external" }, { text: "?" }] },
      `Guilin era nodul; Yangshuo era tentația.`,
      { type: "paragraph", parts: [{ text: "Ca de obicei în " }, { text: "China", href: "https://www.google.com/maps/place/China/", kind: "external" }, { text: ", telefonul a devenit, din nou, un obiect decorativ." }] },
      `Imediat ce trenul a ieșit din gară, s-a stins tot.`,
      `Pfff. În munți avusesem internet. Când coboram în orașe, îl pierdeam. „Poate de asta iubesc munții,” mi-am zis.`,
      { type: "paragraph", parts: [{ text: "*" }, { text: "Guilin", href: "https://www.google.com/maps/place/Guilin/", kind: "external" }, { text: ": un ochi după baie, unul după Yangshuo*" }] },
      `Am ajuns în Guilin cu o singură obsesie: baia.`,
      `Cu un ochi căutam toaleta, cu celălalt încercam să-mi amintesc ce îmi spusese Carol: undeva lângă gară ar trebui să fie o stație de autobuze pentru Yangshuo.`,
      `„Mă duc doar să văd,” mi-am zis. Și atunci m-a oprit o tipă. Nu vorbea engleză, dar repeta obsesiv trei cuvinte: „Yangshuo. Bus. City.”`,
      `Știam deja că, odată ajunsă în Yangshuo, va trebui să mai iau un autobuz – gara era la vreo 25 de kilometri de oraș. Tocmai de asta tipa mi s-a părut interesantă. Nu știu nici acum de ce m-am oprit să o ascult.`,
      `A apărut și un domn. Și, fără să-mi dau seama, eram deja prinsă într-o mică negociere chineză.`,
      `De la 40 la 35 de yuani. O jumătate de oră în care eram convinsă că mă păcălesc. Sau poate nu. Nu era autobuz, era un fel de ride improvizat, ca un shuttle privat la comun.`,
      `La final, m-au urcat într-o mașină mică, neagră, cu un șofer tânăr care nu vorbea deloc engleză și încă doi pasageri care mergeau și ei spre Yangshuo.`,
      `Și atunci am realizat ceva: nu mai aveam nici hartă, nici semnal, nici plan. Aveam doar direcția.`,
      `După vreo douăzeci de minute haotice prin oraș, a mai urcat un domn, iar eu am coborât câteva secunde ca să rearanjeze locurile – totul rapid, fără explicații.`,
      `Și apoi, pe traseul care avea vreo 60 de kilometri, șoferul a început să o ia pe scurtături.`,
      { type: "paragraph", parts: [{ text: "La un moment dat, pe geam, am văzut ceva ce nu părea real. Munții iconici din " }, { text: "Yangshuo", href: "https://www.google.com/maps/place/Yangshuo/", kind: "external" }, { text: "." }] },
      `Nu în poze. Nu în broșuri. Ci în elementul lor.`,
      `Formațiuni carstice ridicându-se din pământ ca niște coloane organice, înconjurate de livezi de mandarine, case mici, drumuri înguste și râul care șerpuia calm printre ele.`,
      `Mi-a fost imposibil să-mi fac creierul să accepte ce vedeam.`,
      `Domnul care urcase ultimul m-a întrebat unde merg. Și, spre surprinderea mea, vorbea engleză.`,
      { type: "paragraph", parts: [{ text: "Trăise câțiva ani în " }, { text: "Singapore", href: "https://www.google.com/maps/place/Singapore/", kind: "external" }, { text: " și lucrase mult timp ca șofer de autobuz intern în Yangshuo. Și nu asta m-a impresionat cel mai mult – ci faptul că, într-o țară în care engleza e aproape o raritate, întâlneam exact omul care putea să mă înțeleagă." }] },
      `Îi rugasem să mă lase la West Street, iar hotelul părea – pe hartă – la câteva sute de metri, peste râu. În timp ce așteptam autobuzul fantomă, am prins pentru câteva secunde o brumă de semnal: cât să apăs „confirm” și să-mi apară, imediat, mesajul de la recepție.`,
      `Recepția îmi scrisese că „e complicat” și că ar fi mai bine cu transferul lor, dar ziua era deja un puzzle și eu eram deja înăuntru.`,
      `Când ne apropiam de Yangshuo, l-am întrebat pe domnul acela dacă hotelul meu e departe de West Street. I-am arătat locația din screenshot – pentru că internetul, evident, dispăruse din nou.`,
      `S-a uitat în telefonul lui. Apoi a început să vorbească cu șoferul. Nu să vorbească – să strige.`,
      `Și, brusc, mașina s-a oprit.`,
      `Mi s-a făcut semn să cobor.`,
      `Nu înțelegeam nimic.`,
      `Domnul a coborât și el. L-am întrebat:`,
      `— Ce se întâmplă? Unde suntem?`,
      `Mi-a zâmbit calm:`,
      `— Suntem la capătul West Street.`,
      `Și apoi a spus ceva ce nu aveam să uit:`,
      `— Stai liniștită. Te duc eu la cazare. Nu te las aici singură.`,
      `A chemat un taxi din aplicația lui. M-a dus până în fața hotelului. La final, mi-a spus doar atât:`,
      `— M-am născut în acest oraș, dar nu am vizitat niciodată partea de dincolo de râu. Era cazul. Nu te costă nimic. Taxiul e ieftin. Ai grijă de tine.`,
      `Și a plecat.`,
      `Stăteam pe trotuar și mă uitam cum taxiul se pierde printre munți.`,
      `Dimineață voiam să stau o noapte în Guilin. Abia a doua zi să ajung în Yangshuo.`,
      `Și totuși, eram aici. Cu cazare pe patru nopți. Cu un drum scos la minimum de bani. Cu un om care m-a ajutat fără să ceară nimic. Cu o temperatură de primăvară, prinsă între geaca mea groasă și spatele transpirat.`,
      `Uneori, nu tu alegi direcția. Direcția te alege pe tine.`,
      `Și am intrat.`,
      { type: "paragraph", parts: [{ text: "*Hotelul „închiriat de Univers” și barca spre " }, { text: "West Street", href: "https://maps.app.goo.gl/ty8jJYmMrNFWY6DV7?g_st=iw", kind: "external" }, { text: "*" }] },
      `Kate, recepționera, era în hol. Vizibil… mă aștepta pe mine.`,
      `Pentru 38 de euro pe patru nopți, am avut senzația că Universul îmi închiriase tot hotelul.`,
      `Și Kate?`,
      `O dulceață de fată, din aceea pe care o întâlnești rar.`,
      `Prima oprire, evident: baia. Mă mir că nu explodasem până aici.`,
      `După ce m-am mai liniștit, Kate mi-a explicat ceva important: între 8:00 și 18:00 există un mic vaporaș care traversează râul și, pentru câțiva yuani, te duce aproape de West Street (cel din poza de cover – nu e deloc întâmplătoare).`,
      `Aha. De asta îmi spusese că e „aproape”.`,
      `În teorie, da. În practică, erau 2,8 kilometri pe jos, peste pod, după ce barca nu mai era o opțiune.`,
      `Am înțeles. Uneori, reclama e și ea o formă de adevăr.`,
      `Dacă aș fi știut asta de la început, probabil că nu aș fi ajuns niciodată aici. Și nu aș fi cunoscut-o pe Kate.`,
      `„Near West Street” e relativ. Câteodată foarte relativ. Hahaha.`,
      `La 17:50 eram deja într-o barcă, cu gândul la mâncarea din Yangshuo.`,
      `Eram ruptă.`,
      `Mâncasem doar prostii pe drum, plecată la 5:30 dimineața din Zhangjiajie, cu un traseu de ore bune în spate.`,
      `Seara în Yangshuo e magică. Dar nu genul de magie de Instagram.`,
      `E magia aceea reală, caldă, cu lumini galbene, mirosuri de mâncare, voci amestecate și râul care curge liniștit, ca și cum ar ști că nu e nevoie să se grăbească.`,
      `Am nimerit într-un restaurant local.`,
      `Au ei un ritual ciudat: îți aduc boluri goale, farfurii mici, apă caldă… Nu am înțeles exact la ce folosesc toate. Eu nu le-am folosit. Am mâncat direct din farfuria mare.`,
      `Comandasem ceva ca o supă groasă cu perișoare de carne și un ceai. Lumea se uita la mine ca la o ciudățenie.`,
      `La un moment dat, am simțit clar că povesteau despre mine. Probabil despre „felul” în care mănânc.`,
      `Am ales să le zâmbesc. Și să-mi văd de viață. Ce rost ar fi avut altceva?`,
      `Mi-am dat seama că, pentru câteva minute, eu eram atracția locală.`,
      `Ciudați mai suntem noi, oamenii, uneori.`,
      `Am plecat de acolo cu sentimentul că și ciudățenia face parte din rasa umană. Și că, într-un fel, tocmai asta ne apropie.`,
      `Am hoinărit fără țintă prin Yangshuo. Străzi mici, magazine colorate, biciclete, turiști rari, localnici grăbiți, râul, munții conturați în întuneric.`,
      `După ora 22:00 am ajuns înapoi la hotel. Ruptă. Pentru că, da, am făcut și cei 2,8 kilometri pe jos, la întoarcere.`,
      `Yangshuo nu te întreabă dacă ești obosit. Te invită să mergi mai departe.`,
      `*Ziua în care corpul meu a spus „stop”*`,
      `A doua zi abia m-am dat jos din pat. Nu era oboseală. Era ceva mai ciudat, mai greu de explicat – ca și cum corpul meu decisese că are nevoie de o pauză completă de la lume.`,
      `Pe la 12:00, Kate a bătut ușor la ușă.`,
      `— Ești bine?`,
      `— Voi fi, i-am răspuns.`,
      `Nu a pus întrebări inutile. A plecat și s-a întors cu o perniță cu apă caldă, să mă încălzesc în pat. A mai adus dulciuri și ceaiuri.`,
      `Și, din când în când, în inbox-ul din Alipay, îmi apărea câte un mesaj de la ea: „Ești mai bine?”`,
      `Pfff…`,
      `În China, unde totul pare mecanic, grăbit și impersonal, grija asta simplă era aproape ireală.`,
      `Abia a treia zi am fost în stare să ies cu adevărat în oraș.`,
      `Yangshuo m-a primit încet, fără grabă, ca și cum ar fi știut că nu sunt pregătită pentru el din prima.`,
      { type: "paragraph", parts: [{ text: "*" }, { text: "Xingping", href: "https://maps.app.goo.gl/xy5VE2uyWtYofZrU8?g_st=iw", kind: "external" }, { text: ": în interiorul bancnotei*" }] },
      `Dar apogeul avea să vină în a patra zi.`,
      `Xingping.`,
      `Kate mi-a explicat de unde iau autobuzul local. Am făcut vreo 40 de minute până acolo, pe un drum care deja începea să semene cu un tablou.`,
      `Știam că trebuie să fac o plimbare pe râu. Nu exista altă opțiune.`,
      `170 de yuani. Nu era ieftin. Dar, în China, frumusețea nu negociază.`,
      `După vreo zece minute în care organizatorii încercau să găsească un grup cu care să mă „cupleze”, deja începusem să mă enervez. Mă simțeam ca un bagaj fără destinație.`,
      `Apoi m-au urcat pe o plută de bambus. Cu o familie: un cuplu și o fetiță de vreo șase ani.`,
      `Și, în secunda în care pluta s-a desprins de mal, ceva s-a schimbat. Am devenit altcineva.`,
      { type: "paragraph", parts: [{ text: " " }, { text: "Râul Li", href: "https://www.google.com/maps/place/Li+River/", kind: "external" }, { text: " curgea lent, ca o respirație veche. Munții aceia imposibili, ca niște coloane de cer, se ridicau de-o parte și de alta, reflectați în apă. Era exact peisajul de pe bancnota chinezească – aceea pe care o vezi de sute de ori fără să-i dai importanță." }] },
      `Doar că acum eram în interiorul ei.`,
      `Nu priveam un simbol. Trăiam simbolul.`,
      `Vântul, apa, munții, liniștea – totul părea construit special pentru un moment care nu poate fi fotografiat suficient.`,
      { type: "paragraph", parts: [{ text: "După plimbarea pe râu, am intrat în orașul vechi din " }, { text: "Xingping", href: "https://maps.app.goo.gl/sEBTfHBjcqKfSQQa7?g_st=iw", kind: "external" }, { text: "." }] },
      `Câteva ore m-am plimbat fără direcție. Am mâncat înghețată. Am probat rochii. Și, evident, mi-am cumpărat una. Nu puteam pleca fără ea.`,
      `Am făcut zeci, sute de fotografii. Dar niciuna nu reușea să prindă ce vedeam cu adevărat.`,
      `Xingping nu e un loc. E o stare.`,
      `Când m-am întors spre Yangshuo, eram obosită. Dar cu sufletul plin.`,
      `Știam că a doua zi voi pleca. Nu știam încă exact unde.`,
      `Dar știam ceva mai important: Unele locuri nu te cheamă, te pregătesc pentru următorul drum.`,
      { type: "paragraph", parts: [{ text: "*Dinspre Vietnam, înapoi spre " }, { text: "Hong Kong", href: "https://www.google.com/maps/place/Hong+Kong/", kind: "external" }, { text: "*" }] },
      `Teoretic, planul era altul.`,
      { type: "paragraph", parts: [{ text: "În plan era să merg spre Nanning și de acolo să iau trenul către " }, { text: "Vietnam", href: "https://www.google.com/maps/place/Vietnam/", kind: "external" }, { text: ". Așa fusese desenat traseul. Așa „avea sens”." }] },
      `Doar că, în ultimul ceas – dimineața, când am predat camera și am îmbrățișat-o pe Kate – ceva s-a schimbat.`,
      `M-am trezit gândindu-mă la Hong Kong.`,
      `Nu ca la o destinație. Ci ca la o chemare.`,
      `Și, deși China mă ținuse captivă, complicată, fragmentată, ceva din mine parcă nu voia să ajungă, din nou, în Vietnam.`,
      `Kate mi-a chemat un taxi. Ca de fiecare dată, fără întrebări inutile.`,
      `Am ajuns la autogară și am luat un autobuz – aproape o oră, poate puțin peste – până la gara Yangshuo. O gară absurd plasată: în câmp, la zeci de kilometri de oraș, ca și cum trenurile ar refuza apropierea de frumusețe.`,
      { type: "paragraph", parts: [{ text: "De acolo, am luat trenul spre " }, { text: "Shenzhen", href: "https://www.google.com/maps/place/Shenzhen/", kind: "external" }, { text: ". Nu direct. Niciodată direct." }] },
      `A trebuit să cobor într-o stație intermediară și să aștept aproape jumătate de oră un alt tren. Am reușit. Din nou.`,
      `Ce nu știam era că, în noul tren, ecranul de sus – cel care anunță stațiile – era dereglat.`,
      `Și, la un moment dat, am coborât. Am coborât convinsă că sunt în Shenzhen. Nu eram. Era o altă gară.`,
      `La aproape o oră distanță. Semi-goală. Cu oameni care nu vorbeau engleză. Cu o hartă care refuza să-mi spună unde sunt.`,
      `Pentru o oră bună, m-am simțit din nou în zona crepusculară a Chinei. Fără semnal. Fără orientare. Fără certitudini.`,
      `Am intrat și ieșit din gară de mai multe ori, ca într-un joc prost regizat. Până când am întâlnit-o pe ea.`,
      `O fată de la securitate. Care vorbea puțină engleză. Suficient.`,
      `— Stai liniștită, mi-a spus. Ai întâlnit fix pe cine trebuia.`,
      `În mai puțin de cinci minute, a rezolvat ce eu nu reușisem în treizeci. M-a dus la un alt punct de securitate, lângă intrarea oficială. A vorbit cu cineva. Mi-au schimbat biletul. M-au pus să aștept următorul tren.`,
      `Coborâsem prea devreme, eram prea departe și prea obosită ca să protestez.`,
      `Îmi venea să plâng de ciudă, dar nu mai avea sens. Faptul era deja consumat.`,
      `Și atunci am știut.`,
      `China îmi ajungea.`,
      `Nu ca țară. Ci ca stare permanentă de lipsă de internet, de control și de explicații.`,
      { type: "paragraph", parts: [{ text: "Din " }, { text: "Shenzhen", href: "https://www.google.com/maps/place/Shenzhen/", kind: "external" }, { text: ", am luat primul tren care m-a trecut granița." }] },
      `Seara, pe la 20:00, eram în Hong Kong.`,
      `Obosită. Terminată psihic.`,
      `Și, ironic, tot fără semnal.`,
      `Am râs singură. Nu pentru că era amuzant, ci pentru că era tipic: după atâta „no connection”, ajunsesem într-un loc unde totul avea sens – iar eu nu mai aveam cartelă.`,
      `China nu m-a alungat; m-a scos afară prin epuizare, prin confuzie și printr-un șir de „aproape” și „nu chiar”.`,
      `Ca și cum mi-ar fi spus:`,
      `„Ai văzut suficient.`,
      `Ai înțeles suficient.`,
      `Acum e timpul să pleci.”`,
      `Și, fără plan, fără hartă, fără semnal, am ajuns exact unde trebuia.`,
      `După acest traseu imposibil prin China, abia acolo am simțit, în sfârșit, că lucrurile au sens.`,
      `Spune-mi:`,
      `„Care e locul în care ai ajuns din întâmplare, dar care te-a schimbat?”`,
      `Acest text face parte din seria „No Connection – Jurnale de drum din China”.`,
      { type: "paragraph", parts: [{ text: "În următorul articol, mi-a mai rămas un singur oraș de trăit: " }, { text: "Hong Kong", href: "https://www.google.com/maps/place/Hong+Kong/", kind: "external" }, { text: "." }] },
      `Stai aproape. Drumul continuă.`,
    ]
  },

    {
      slug: "hong-kong-ultimul-episod-inainte-sa-ies-din-film",
      title: "Hong Kong – ultimul episod înainte să ies din film",
      excerpt:
        "După haosul Chinei continentale, Hong Kong a venit ca o ieșire din film: fără cartelă, fără cazare, cu un fișier dispărut și cu același «NO CONNECTION» transformat, în sfârșit, în sens.",
      date: "2026-03-20",
      author: "Mida Malena",
      tags: ["China", "Hong Kong", "No Connection", "jurnal", "calatorii", "mindset"],
      cover: "/assets/blog/hong-kong-no-connection-china.jpg",
      lang: "ro",
      minutes: 13,
      content: [
        { type: "paragraph", parts: [{ text: "După o zi care a mers împotriva oricărei logici, am înțeles ceva simplu: " }, { text: "China", href: "https://www.google.com/maps/place/China/", kind: "external" }, { text: " nu voia să mai stau." }] },
        `Planul era altul. Mă gândisem, cu entuziasm, să rămân în Shenzhen două nopți, să respir puțin, să mă adun după tot haosul zilei. Dar nimic nu mai curgea în direcția aia.`,
        `Coborâsem din tren prea devreme. Mă învârtisem fără sens printr-o gară în care nimeni nu mă înțelegea. Ajunsesem la limita în care îți vine să plângi, nu pentru că e grav, ci pentru că nu mai ai control asupra nimic.`,
        `Apoi, alt tren, alt drum, altă încercare. Am ajuns în Shenzhen ruptă.`,
        { type: "paragraph", parts: [{ text: "*" }, { text: "Shenzhen", href: "https://www.google.com/maps/place/Shenzhen/", kind: "external" }, { text: ": locul în care n-am mai vrut să rămân*" }] },
        { type: "paragraph", parts: [{ text: "Am ieșit din gară doar ca să trag aer în piept. Pe trotuar, între oameni care treceau grăbiți pe lângă mine, am știut: nu mai rămân aici. N-am stat nici cinci minute. M-am întors în gară, am ocolit-o aproape mecanic, am găsit un ghișeu, am cerut un bilet către " }, { text: "Hong Kong", href: "https://www.google.com/maps/place/Hong+Kong/", kind: "external" }, { text: " și m-am urcat în primul tren." }] },
        `N-am gândit. Doar am plecat. Nu știu cât a durat acel mers cu trenul. Știu doar că, la graniță, totul a decurs simplu. Prea simplu: lumină albă, oameni reci, niciun zâmbet. Formalități rapide, pași calculați, priviri care nu te ating. Și, dintr-odată, eram în Hong Kong.`,
        `Ar fi trebuit să fiu entuziasmată. Să simt ceva. Orice. Dar nu era nimic acolo. Doar o oboseală grea, care nu mai ținea de corp. Și un fel de neputință pe care nu o puteam explica.`,
        `În China pierdusem semnalul. Aici pierdusem tot: nu mai aveam cartelă, nu aveam cazare, nu aveam apă de ore bune și, pe deasupra, nu mâncasem toată ziua. Eram… goală.`,
        `Am urmat instinctul cel mai simplu: metroul. Am plătit cu cardul – singurul lucru care încă funcționa – și am ajuns undeva în centru, fără să știu exact unde. Când am ieșit la suprafață, orașul era acolo. Luminos. Rapid. Funcțional. Eu nu eram.`,
        `*Prima oprire: Wi-Fi, nu entuziasm*`,
        `Am intrat într-o cafenea, dar nu pentru cafea. Pentru un singur lucru: Wi-Fi.`,
        `Acolo, în cafeneaua aceea rece, unde o cafea costa aproape șapte euro, am primit parola de Wi-Fi și, pentru prima dată după mult timp, am simțit că am din nou acces la o lume, așa cum o știam eu. Primul instinct: cazare.`,
        `Știam deja că Hong Kong-ul Hong Kong-ul nu e genul de loc în care „găsești ceva decent la un preț ok”. Nu scump. Aproape absurd.`,
        `*34 de euro și o cameră care nu voia să fie locuită*`,
        `Și totuși, după zeci de minute de căutări, am găsit ceva. Dacă îi pot spune „ceva”. 34 de euro pe noapte. O cameră înghesuită în doi metri de realitate: un pat lipit de pereți și o baie în care nimic nu funcționa cum ar fi trebuit: apa de la robinet curgea pe jos, furtunul era spart în mai multe locuri. Apa caldă venea… când voia ea. Iar toaleta părea rămasă dintr-un alt secol.`,
        `Bonus: apartamentul – sau ce-o fi fost acel spațiu – avea douăsprezece camere. Douăsprezece.`,
        `În maximum 70–80 de metri pătrați, dacă mă întrebi pe mine. A mea era camera 12. Ultima.`,
        `Ușa se deschidea greu, ca și cum nu mai fusese atinsă de ani. Am simțit brusc că intru într-un loc care nu voia să fie locuit.`,
        `Până acolo ajungeai printr-un coridor îngust, sufocat de haine și cearșafuri, exact ca în filmele în care știi că nu ar trebui să mergi mai departe – dar mergi. Nu avea mai mult de 50 de centimetri lățime. Cam asta găsisem eu… în inima Hong Kong-ului. Și totuși, nu m-a deranjat. În momentul ăla, era singurul lucru care conta.`,
        `Am dat „book” pentru două nopți și am plecat spre locație cu încă un screenshot salvat în telefon. Am zâmbit. Screenshot-urile mele deveniseră un sistem de navigație în sine. Fără hartă, fără semnal, dar cumva… funcționau. Am mers pe jos, ghidată mai mult de luminile orașului decât de direcții clare. Hong Kong-ul te trage înainte, chiar și când nu știi unde mergi.`,
        `Am trecut printr-un labirint de magazine, mirosuri amestecate – unele irezistibile, altele aproape insuportabile – și, într-un final, am ajuns în fața unui lift ascuns într-un colț pe care scria, simplu: D. Am urcat cu liftul câteva etaje. Și, cumva, am reușit să mă cazez. După toată ziua aia, părea un colț de rai travestit.`,
        `Apoi am ieșit. Să mănânc… cred. Sau poate doar să nu stau între acei patru pereți. Știu doar că, la un moment dat, mi-am cumpărat doi mango la suprapreț. Genul de preț pe care îl dai când pari pierdut și cineva știe că poate profita. Și nici asta nu mai m-a deranjat. Eram prea obosită ca să negociez.`,
        `*Noaptea în care China a dispărut din laptop*`,
        `Noaptea aceea… nu a fost noapte. Am stat pe marginea patului, cu laptopul în brațe. În sfârșit, aveam Wi-Fi. Și atunci s-a întâmplat. Fișierul meu din China – tot. A dispărut. Pur și simplu. Ca și cum cineva ar fi apăsat „delete”. Ca și cum o mână invizibilă ar fi decis că nu mai am nevoie de el.`,
        `Ore întregi am încercat să-l recuperez. Tot ce mi-a oferit internetul, am încercat. Recuperări, backup-uri, soluții improvizate. Nimic. La un moment dat, nu mai știam dacă încerc să salvez un fișier… sau să refuz un verdict. Doar pe la 3:00 dimineața, am cedat. Nu am plâns, dar am înțeles. A fost unul dintre acele momente în care nu mai ai nevoie de explicații, doar de acceptare. Așa am știut: China nu va fi o carte. Cel mult… o serie de articole. Atât.`,
        `Și, în mod ciudat, în momentul în care am acceptat asta, s-a făcut liniște. Nu în jur. În mine. Apoi am făcut singurul lucru care avea sens în acel punct: am căutat un zbor. Nu mai voiam să rămân. Nici în Shenzhen. Nici în Hong Kong.`,
        { type: "paragraph", parts: [{ text: "Am găsit unul. Nu ieftin, dar suficient de aproape încât să nu mai conteze. Trei zile, atât mai aveam. Destinația? " }, { text: "Bali", href: "https://www.google.com/maps/place/Bali/", kind: "external" }, { text: ". 275 de euro." }] },
        `Și, pentru prima dată după mult timp, nu am mai analizat. Am închis laptopul și am știut că plec.`,
        { type: "paragraph", parts: [{ text: "*Trei zile în " }, { text: "Hong Kong", href: "https://www.google.com/maps/place/Hong+Kong/", kind: "external" }, { text: ": mersul ca formă de supraviețuire*" }] },
        `Dimineața a venit târziu. Era aproape 11:00 când am reușit, în sfârșit, să mă ridic din pat.`,
        `Simțeam că port pe umeri toată greutatea nopții. Fișierul pierdut. Decizia luată în 30 de secunde – Bali. Faptul că plecam fără să fi planificat, fără să înțeleg pe deplin de ce.`,
        `Am ieșit. Mi-era foame. Și am început să merg. Și am tot mers. Urcări, scări, străzi care nu se terminau niciodată. Hong Kong-ul nu te lasă să stai; te împinge înainte, indiferent dacă ești pregătit sau nu. Magazine peste magazine. Clădiri între care cerul devenea o amintire. Oameni care mă priveau… dar fără acel licăr în ochi. Ca și cum eram într-un oraș perfect funcțional, dar fără emoție.`,
        `Ici-colo, câte un turist european mai scăpa un zâmbet. Dar era rar, aproape accidental.`,
        `Nu mai știu exact pe unde am mers în prima zi. Știu doar cât: 41.000 de pași.`,
        `În total, în cele trei zile: peste 86.000. A doua zi – 25.000.`,
        `A treia – încă 20.000.`,
        `Dacă vrei să înțelegi Hong Kong-ul meu, asta e imaginea: un oraș care te consumă pas cu pas. Dar și un oraș care te surprinde la fiecare colț. Un bărbat, îmbrăcat impecabil, lustruindu-și pantofii de piele, scumpi, în timp ce un bătrân, într-un colț de stradă, îi ținea peria. Un contrast atât de simplu și atât de brutal.`,
        `Autobuzele… exact ca în filme: colorate, cu etaj, impecabile. Și cafeaua de la Starbucks – scumpă, dar, în momentul ăla, absolut necesară.`,
        { type: "paragraph", parts: [{ text: "Am urcat cu un autobuz până la " }, { text: "Mount Kellett", href: "https://www.google.com/maps/place/Mount+Kellett/", kind: "external" }, { text: ". Voiam să văd orașul de sus. Am plătit 11 euro pe o focaccia cu rozmarin. Am râs. Dar am făcut poze. Multe. Și, acolo sus, era cald. Am stat în cămașă, cu orașul sub mine, încercând să înțeleg dacă îmi place sau nu." }] },
        `*Hong Kong-ul care strălucește, dar nu pentru mine*`,
        `Seara am ajuns la promenadă. Luminile pe apă. Vapoarele. Reflexiile care făceau orașul să pară mai blând decât era ziua.`,
        `Apoi am ajuns într-un loc care părea desprins din Crăciun. Era 18 decembrie. Mai erau doar câteva zile. Știam că pe 20 plec spre Bali. Știam și că Hong Kong-ul de Crăciun e magic. Dar nu era pentru mine, nu în acel moment, nu cu acel buget, nu în starea aia. Așa că am rămas în ritmul meu. Fără internet, fără hartă live, doar screenshot-uri și instinct. Și, surprinzător, a funcționat.`,
        `Metroul era impecabil. Curat. Clar. Predictibil. Aveam harta salvată, câteva repere și… atât. Și m-am descurcat.`,
        `A fost un challenge. Dar unul frumos. În metrou, oamenii citeau. Nu pe telefoane. Cărți reale.`,
        { type: "paragraph", parts: [{ text: "Am trecut și pe insule. Am ajuns la " }, { text: "Marele Buddha de Aur", href: "https://maps.app.goo.gl/vMqSmgSs9pEudEpL9?g_st=iw", kind: "external" }, { text: ". (Poza de pe cover e din complexul " }, { text: "Po Lin Monastery", href: "https://maps.app.goo.gl/J2BygAhsCYQp2n41A?g_st=iw", kind: "external" }, { text: ", de lângă Marele Buddha – un loc care contrasta perfect cu agitația orașului.) Impresionant, liniștit, aproape opusul orașului. Acolo am mâncat cea mai bună mâncare de când plecasem. Vegetariană. Simplă. Perfectă. Și am descoperit ceva nou: mochi. Dulciuri mici, moi, aproape tăcute, dar imposibil de uitat." }] },
        `*Ce am văzut înainte să plec*`,
        `Am vizitat tot ce am putut, fără să mă gândesc la oboseală, fără să mai calculez, fără să mai țin ritmul cu mine însămi. Pe rând, am bifat locuri care, pe hartă, par puncte. În realitate, sunt lumi.`,
        { type: "paragraph", parts: [{ text: "" }, { text: "Wan Chai Promenade", href: "https://maps.app.goo.gl/7gSSZhc77DQ136W46?g_st=iw", kind: "external" }, { text: ". " }, { text: "Victoria Peak", href: "https://www.google.com/maps/place/Victoria+Peak/", kind: "external" }, { text: ". " }, { text: "Central–Mid-Levels Escalators", href: "https://maps.app.goo.gl/o5otEX5wx7zoFBHM7?g_st=iw", kind: "external" }, { text: ". The Peak, văzut din toate unghiurile posibile. Apoi " }, { text: "Lantau", href: "https://www.google.com/maps/place/Lantau+Island/", kind: "external" }, { text: ". N-am ajuns la Disneyland. Nu aveam timp. Și, sincer, nici energia. Dar am văzut " }, { text: "Ngong Ping Cable Car", href: "https://maps.app.goo.gl/DLKzDK9CeVawPUyd6?g_st=iw", kind: "external" }, { text: ", " }, { text: "Ngong Ping Village", href: "https://maps.app.goo.gl/3YgxS3zHkBe1GMNFA?g_st=iw", kind: "external" }, { text: "." }] },
        { type: "paragraph", parts: [{ text: "Și, seară de seară, m-am întors la " }, { text: "Harbourfront Promenade", href: "https://www.google.com/maps/search/Harbourfront+Promenade+Hong+Kong/", kind: "external" }, { text: ", ca la un ritual. Un oraș în care nu te oprești… dar în care revii, fără să-ți dai seama, în aceleași locuri." }] },
        `La un moment dat, m-am învârtit aproape o oră pe străduțe doar ca să scot bani. Voiam să-mi cumpăr o geantă neagră de pânză. O văzusem și o voiam. Dar, evident, după ce am făcut rost de bani, nu mai știam unde este femeia care o vindea. M-am întors, am căutat, am intrat pe străzi mici, am ieșit din ele, m-am pierdut din nou. Și, când am găsit-o… am avut senzația că am descoperit o comoară. 45 de lei. Atât. Și, dintre toate lucrurile pe care le-am luat cu mine din Hong Kong, a rămas… preferata mea. O port și acum.`,
        `*Ultimul prag: ce lași în urmă și ce iei cu tine*`,
        `În ziua plecării, am intrat într-un mall. Voiam să-mi cumpăr adidași, să las bocancii în urmă. Geaca o lăsasem deja. În Bali nu aveam nevoie de haine groase. Așa că, fără prea multă ceremonie, o parte din mine a rămas împrăștiată prin China și Hong Kong: haine, obiecte, fragmente. Poate era și normal. Poate nu pleci niciodată cu totul dintr-un loc. Doar alegi ce iei cu tine.`,
        `Hong Kong… nu e China. Nu în sensul în care o trăisem până atunci. E altceva: mai rapid, mai clar, mai funcțional. Dar, pentru mine, a fost finalul. Un final cu oboseală, cu ușurare și cu un strop de nostalgie pe care nu l-am anticipat.`,
        `A fost momentul în care am realizat că se termină călătoria prin China. Fără să știu dacă mă voi întoarce. Sau când.`,
        `Aici se termină jurnalul meu NO CONNECTION.`,
        { type: "paragraph", parts: [{ text: "Unele orașe rămân doar pe hartă. Altele rămân în tine. Dacă simți că și tu porți unul, " }, { text: "hai să vorbim", href: "/contact", kind: "internal" }, { text: "." }] },
        `Îți mulțumesc că m-ai însoțit până aici.`,
      ]
  },

  {
    slug: "cartea-pe-care-nu-voiam-sa-o-scriu-focuri-care-nu-ating",
    title: "Cartea pe care nu voiam să o scriu",
    excerpt:
      "A început dintr-o glumă și a devenit o probă de foc: un jurnal lucid despre dorință, limite și alegeri – și despre cum un „Nu”, spus la timp, poate deveni cea mai mare formă de iubire de sine.",
    date: "2026-03-25",
    author: "Mida Malena",
    tags: [
      "Focuri care nu ating",
      "carte",
      "lansare",
      "jurnal",
      "confesiune",
      "dorinta",
      "limite",
      "alegeri",
      "iubire de sine",
    ],
    cover: "/assets/blog/cartea-pe-care-nu-voiam-sa-o-scriu-focuri-care-nu-ating.jpg",
    lang: "ro",
    minutes: 12,
    content: [
      `Le-am primit. Le-am trăit. Le-am scris. Iar acum le las să meargă în lume.`,
      `Totul a început cum încep uneori lucrurile care îți schimbă direcția fără să anunțe: dintr-o glumă spusă pe jumătate serios, pe jumătate ca o provocare aruncată în aer.`,
      `Unul dintre bărbații din carte – unul dintre cei douăzeci și unu, fiecare cu povestea lui, cu energia lui, cu locul lui în acest traseu – mi-a spus, într-o conversație care părea banală la suprafață, că dacă tot nu vreau să merg până la capăt, măcar am imaginație. Și că l-ar interesa, cu o curiozitate aproape copilărească și totuși lucidă, să înțeleagă ce se întâmplă în mintea mea.`,
      `Cum arată, de fapt, o fantezie pe care aleg să nu o trăiesc?`,
      `Am râs. Mi s-a părut absurd, ușor ironic, chiar amuzant. Nu știam că, în clipa aceea, fără să vreau, fără să decid, fără să-mi dau seama, se plantase prima sămânță a unei cărți pe care mult timp n-aveam să vreau s-o scriu.`,
      { type: "paragraph", parts: [{ text: "Cartea asta", href: "/carti/focuri-care-nu-ating-ro", kind: "internal" }, { text: " e o confesiune, un jurnal lucid: e scrisă din interior, cu vocea la vedere." }] },
      `E despre tensiunea dinaintea atingerii – și despre cum un „Nu”, spus la timp, poate deveni cea mai mare formă de iubire de sine. Nu e despre cuceriri, ci despre dorințe, limite și alegeri, în lumea de azi. E o poveste modernă, spusă pe bune, cu tot ce simt – fără să cosmetizez.`,
      `*Curiozitatea*`,
      `„Cum sună o fantezie dacă nu o trăiești?”`,
      { type: "paragraph", parts: [{ text: "Eram în " }, { text: "Johor", href: "https://www.google.com/maps/place/Johor/", kind: "external" }, { text: ", în Malaezia, când s-a întâmplat conversația. El locuia acolo. Eu eram în trecere, ca de obicei – între două lumi, între două versiuni ale mele, între ceea ce știam deja și ceea ce urma să descopăr la întoarcerea mea în " }, { text: "România", href: "https://www.google.com/maps/place/Romania/", kind: "external" }, { text: "." }] },
      `Am plecat. Și, la câteva zile după, a apărut primul gând. Nu din dorință și nici din nevoie, ci dintr-o curiozitate care m-a surprins chiar și pe mine:`,
      `„Cum scrii o fantezie fără s-o consumi?”`,
      `Voiam să văd dacă pot. Dacă pot s-o gândesc, s-o scriu și, mai ales, s-o țin în spațiul acela dintre posibil și alegere.`,
      `*Lunile care au urmat*`,
      `Timpul n-a curs liniar. N-a fost o construcție ordonată, disciplinată, așa cum îți imaginezi că se scrie o carte.`,
      `Au fost luni în care am scris și luni în care n-am scris deloc. Luni în care am trăit mai mult decât puteam procesa. Unele povești au apărut ușor, ca și cum erau deja acolo și așteptau doar să fie scoase la suprafață. Altele s-au estompat, s-au pierdut, au devenit umbre fără contur. Și apoi, fără avertisment, s-au întors – ca un bumerang: mai intense, mai clare, mai greu de ignorat.`,
      { type: "paragraph", parts: [{ text: "Au urmat continente, drumuri, limbi, camere străine. Și un fir care, în ciuda mea, nu se rupea. Și, la capătul lor, " }, { text: "China", href: "https://www.google.com/maps/place/China/", kind: "external" }, { text: " – fără bilet de întoarcere." }] },
      `Și acolo, fără un eveniment clar pe care să-l pot indica, fără un „moment” teatral, s-a produs schimbarea.`,
      `*Schimbarea: firul*`,
      `Nu mai era vorba despre dorință. Nu mai era vorba nici măcar despre bărbați, în sensul în care fuseseră până atunci. Era despre mine. Despre limite și despre felul în care aleg să stau în fața tentației fără să mă pierd în ea. Despre ce înseamnă, cu adevărat, să simți… și să nu acționezi.`,
      `În punctul ăla am înțeles că nu scriu ca să impresionez, ci ca să mă văd pe mine mai clar. Și am început să scriu altfel: mai atent, mai conștient, mai profund. Nu mai testam o idee. Construisem deja un fir și voiam doar să-l duc până la capăt.`,
      `*Planuri care nu țin cont de realitate*`,
      `Mi-am spus că voi termina cartea până la Crăciun. Avea sens în mintea mea – avea o logică, un ritm, o promisiune. Dar viața n-a fost interesată de planul meu.`,
      { type: "paragraph", parts: [{ text: "Au venit proceduri legale, " }, { text: "editură", href: "/servicii", kind: "internal" }, { text: ", detalii administrative care nu se văd în carte, dar îți pot opri complet ritmul. Printre toate astea, a venit și o alergie care m-a țintuit în " }, { text: "Bali", href: "https://www.google.com/maps/place/Bali/", kind: "external" }, { text: " mai mult decât aș fi vrut să recunosc. Și adevărul pe care îl învăț de fiecare dată: lucrurile nu vin când le ceri, ci când sunt pregătite." }] },
      `Am terminat în ianuarie 2026. Nu când voiam. Când a fost posibil.`,
      `*Prima versiune – și ruptura*`,
      `Când am pus punct prima oară, am crezut că am terminat.`,
      `Aveam douăzeci și una de povești, aveam un fir, aveam un rezultat. Dar era… incomplet. Era frumos, coerent, chiar plăcut. Și totuși, era superficial.`,
      `Erau povești în care eu sărutam… și apoi dispăream. Un tipar. Un gest repetat. O estetică fără adâncime reală.`,
      `Până când cineva a citit. Iar conversația de după n-a fost confortabilă. Dar a fost necesară.`,
      `*Rescrierea, bucată cu bucată*`,
      `Au urmat două luni în care cartea s-a destrămat și s-a reconstruit: am tăiat fără milă; am scos povești întregi; am rescris altele din temelie; am adăugat acolo unde lipsea sensul. Nu am mai căutat să fie „frumos” – am căutat să fie adevărat. Am scris cu pielea, nu cu o mască.`,
      `Uneori a rămas doar un miros – fum și cafea într-o casă fără pereți. Alteori un sărut lent, care arde tocmai pentru că nu l-am continuat.`,
      `Atunci am înțeles: nu scriu despre momente. Scriu despre ce rămâne din ele.`,
      `Așa a devenit, în sfârșit, ceea ce este astăzi:`,
      { type: "paragraph", parts: [{ text: "“Focuri care nu ating”", href: "/carti/focuri-care-nu-ating-ro", kind: "internal" }, { text: " – o colecție de trăiri reale, filtrate prin ceea ce am simțit în fiecare dintre ele, nu doar prin ceea ce s-a întâmplat." }] },
      `*Blocajul*`,
      `A existat un moment în care nu mai știam cum să continui. Nu pentru că nu aveam ce spune, ci pentru că mi-era teamă să nu spun același lucru, în altă formă: să nu devin repetitivă, să nu obosesc, să nu pierd cititorul într-un ecou al aceleiași emoții.`,
      `Și atunci am realizat ceva simplu: viața nu mi-a dat nimic repetitiv.`,
      `Fiecare situație a fost diferită. Fiecare întâlnire a avut altă tensiune. Fiecare „Nu” a avut altă greutate. Și, poate cel mai important: fiecare „Nu” m-a schimbat.`,
      `*Despre acel „Nu”*`,
      `Nu știu să explic exact ce înseamnă.`,
      `Nu e refuz. E alegere. E forța de a nu te abandona. Chiar când totul din tine ar vrea să se arunce.`,
      `A fost, fără îndoială, cea mai grea perioadă a existenței mele și, în același timp, cea mai clară. Pentru că, de fiecare dată când spuneam „Nu”, deveneam puțin mai mult din ceea ce eram deja – dar nu știam încă.`,
      `Un „Nu” a fost rostit cu gura uscată, în fața unui hotel, cu mâna încă prinsă în mâna lui. Altul a fost într-o noapte cu ploaie, când mi-am dat seama că dacă rămân, nu mă mai regăsesc. Fiecare „Nu” a avut altă temperatură.`,
      `*De ce am scris această carte*`,
      `Nu pentru bărbatul care a lansat ideea. Am scris-o… pentru mine.`,
      `Ca un test. Ca un experiment. Ca o formă de a înțelege până unde pot merge fără să mă pierd.`,
      `Într-o lume în care dorința se consumă rapid, aproape automat, trăim repede. Simțim pe fugă. Și confuzia asta ne costă.`,
      `Fără pauză și fără reflecție, am vrut să văd dacă există spațiu pentru altceva: pentru alegere, pentru limită, pentru un „Nu” spus conștient.`,
      `*Ce nu este această carte*`,
      `Nu este o carte de consum rapid și nici o colecție de povești „ușoare”.`,
      `Nu este confortabilă – pentru că nu încearcă să fie.`,
      `Este sinceră; uneori, poate prea sinceră – și exact de aceea, în anumite locuri, poate să doară.`,
      `*Ce este, de fapt*`,
      `O invitație.`,
      `Nu la a face ca mine, nu la a copia un traseu, ci la a te observa: să înțelegi ce înseamnă dorința pentru tine, ce înseamnă alegerea și ce înseamnă să rămâi în control fără să-ți negi emoțiile.`,
      `Pentru că, din tot procesul ăsta, am învățat un lucru simplu și greu de dus: cu cât spui mai des „Nu”, cu atât viața îți trimite mai multe teste.`,
      `*Pentru cine este cartea*`,
      `Pentru mine, în primul rând – ca să nu uit niciodată cât de puternică pot fi, chiar și atunci când pare că nu sunt.`,
      `Și pentru oricine se regăsește, fie și într-un singur fragment.`,
      `Pentru că uneori nu ai nevoie de toate poveștile. E suficientă una: una care rămâne, una care se așază, una care nu te mai lasă la fel.`,
      `*Dacă ai ajuns până aici*`,
      `Îți mulțumesc.`,
      { type: "paragraph", parts: [{ text: "Citește cartea.", href: "/carti/focuri-care-nu-ating-ro", kind: "internal" }, { text: " Recitește-o. Apoi întoarce-te doar la acele capitole care au mișcat ceva în tine. Păstrează aproape povestea care a rămas. Și las-o să-ți spună restul." }] },
      `Pentru că, la momentul potrivit, vei înțelege exact de ce.`,
      `Dacă o citești ca pe o provocare, o să ratezi sensul. Dacă o citești ca pe o căutare, o să te recunoști.`,
      { type: "paragraph", parts: [{ text: "Cartea e " }, { text: "aici", href: "/carti/focuri-care-nu-ating-ro", kind: "internal" }, { text: ", dacă vrei să o simți." }] },
    ]
  },

  {
    slug: "cand-libertatea-inseamna-lucruri-diferite-barbat-femeie",
    title: "Libertăți diferite: când bărbatul poate, iar femeia alege",
    excerpt:
      "Nu toate formele de libertate arată la fel. Pentru un bărbat, libertatea poate însemna să poată avea orice femeie își dorește. Pentru o femeie, libertatea apare atunci când poate avea… și alege să nu o facă. Despre întâlnirea rară dintre două libertăți diferite.",
    date: "2026-04-05",
    author: "Mida Malena",
    tags:
    [
      "dorinta",
      "Focuri care nu ating",
      "libertate",
      "limite",
      "Relatii moderne",
      "confesiune",
      "iubire de sine",
      ],
  
    cover: "/assets/blog/libertati-diferite-barbat-femeie.jpg",
    lang: "ro",
    minutes: 12,
    content: [
      `Nu știu exact când mi-a venit gândul acesta.`,
      `Nu a apărut într-o conversație profundă și nici într-un moment construit pentru revelații.`,
      { type: "paragraph", parts: [{ text: "A apărut brusc, ca o paranteză deschisă în timp ce mă gândeam la " }, { text: "„Focuri care nu ating”", href: "/carti/focuri-care-nu-ating-ro", kind: "internal" }, { text: " – la bărbații din carte, la femeia care eram eu în acele întâlniri și la felul în care dinamica părea să se repete… fără să fie vreodată identică." }] },
      
      `Și atunci am formulat, aproape instinctiv, o idee simplă, dar incomodă:`,
      
      `Un bărbat este considerat liber atunci când poate avea orice femeie își dorește – și chiar o face.`,
      `O femeie este considerată liberă atunci când poate avea orice bărbat își dorește – și, totuși, alege să nu o facă.`,
      
      `Nu știu dacă e o regulă, nu știu dacă e corectă, dar există, undeva, un sâmbure de adevăr în această diferență. Pentru că libertatea nu arată la fel pentru un bărbat și pentru o femeie. Dacă stau bine și mă gândesc, nu a arătat niciodată.`,
      
      `Bărbatul a fost, de la începuturi, vânătorul. Nu doar în sensul literal, ci în sensul profund al mișcării lui prin lume. El pleacă. El caută. El explorează. El cucerește. Există o energie a expansiunii în structura masculină, o nevoie de a merge mai departe, de a testa limitele, de a confirma că poate. Este o energie directă, frontală, care nu se teme de risc și care, uneori, își găsește validarea în numărul experiențelor trăite.`,
      
      `Nu e neapărat superficialitate, nu e neapărat ego – este, uneori, pur și simplu instinct.`,
      `Instinctul de a merge înainte.`,
      `Instinctul de a încerca.`,
      `Instinctul de a cuceri.`,
      
      `Și poate că, din această perspectivă, libertatea lui se măsoară în posibilitatea de a avea – și în curajul de a transforma posibilitatea în fapt.`,
      
      `Dar femeia?`,
      
      `Femeia este construită diferit. Nu mai slabă, nu mai puternică, ci doar diferit. În interiorul ei există o altă mișcare, mai lentă, mai circulară, mai adâncă.`,
      
      `Dacă energia masculină seamănă cu o săgeată, energia feminină seamănă mai degrabă cu un spațiu. O săgeată se mișcă înainte, direct, fără ezitare. Un spațiu nu se grăbește – primește, filtrează, așteaptă. Iar în această așteptare, uneori, se decide totul.`,
      
      `Femeia poate fi delicată și, în același timp, incredibil de puternică. Poate părea fragilă și, în același timp, să ducă în ea una dintre cele mai intense experiențe ale existenței: nașterea. O rupere din interior către exterior, un act care transformă corpul, dar și identitatea. O forță care nu are nevoie de demonstrație, pentru că există deja.`,
      
      `Și, poate tocmai de aceea, libertatea femeii nu se manifestă prin consum, ci prin alegere.`,
      
      `Există o forță aproape invizibilă în momentul în care o femeie poate – și totuși nu o face. Nu pentru că nu ar simți; nu pentru că nu ar dori; nu pentru că nu ar putea. Ci pentru că, în acel moment, libertatea ei nu înseamnă acțiune, ci control. Nu înseamnă experiență, ci selecție. Nu înseamnă cucerire, ci discernământ.`,
      
      `Este o forță tăcută, dar profundă. Pentru că, dincolo de instinctul vânătorului, există întotdeauna momentul în care cineva trebuie să spună „da”. Și acel „da”, în cele mai multe situații, aparține femeii. Fără acordul ei, energia se oprește; fără alegerea ei, mișcarea nu continuă.`,
      
      `Este un paradox frumos: bărbatul caută, dar femeia decide dacă povestea merge mai departe.`,
      
      `Am observat acest lucru de nenumărate ori în călătoriile mele:`,
      
      `Bărbați siguri pe ei, relaxați, cu acel aer de libertate care vine din experiență. Bărbați care privesc o întâlnire ca pe o continuare firească a unei seri. O mică poveste care nu rănește pe nimeni, care nu schimbă nimic, care doar adaugă încă o amintire.`,
      
      `Și femei care ar putea intra în acest dans. Care simt energia, care sunt curioase, care, poate, își doresc. Dar aleg să nu o facă. Nu din teamă, nu din morală, nu din reguli. Ci dintr-un instinct diferit – unul care nu caută experiența în sine, ci sensul ei.`,
      
      `Și atunci apare o întrebare care mă fascinează:`,
      
      `Ce se întâmplă când un bărbat care poate avea orice femeie întâlnește o femeie care poate avea orice bărbat… dar alege să nu o facă? Nu este acesta punctul în care dinamica se schimbă complet?`,
      
      `Pentru prima dată, vânătorul nu mai are certitudini.`,
      `Pentru prima dată, experiența lui nu mai garantează nimic.`,
      `Pentru prima dată, întâlnește o libertate diferită de a lui.`,
      
      `Și poate că exact aici apare vibrația cea mai puternică. Nu în momentul în care doi oameni se doresc – asta se întâmplă des. Nu în momentul în care doi oameni se apropie – asta e firesc. Ci în momentul în care dorința există… dar nu este consumată.`,
      
      `Acolo apare tensiunea. Acolo apare liniștea aceea intensă, în care nimeni nu mai joacă un rol previzibil. Acolo începe, poate, adevărata întâlnire. Pentru că, în acel punct, nu mai contează câte experiențe ai avut. Nu mai contează nici câte povești ai trăit. Contează doar dacă energia din fața ta este diferită de toate celelalte.`,
      
      `Și atunci apare întrebarea finală, cea care rămâne deschisă:`,
      
      `Cum știe ea? Cum știe că el nu este doar încă unul dintre cei care pot avea orice? Cum știe că vibrația lui este cea pe care o caută, fără să știe că o caută?`,
      
      `Poate că nu știe. Poate că simte. Poate că este acel moment în care dorința nu mai e grabă, ci prezență. Poate că este acea liniște care apare între doi oameni care nu mai trebuie să demonstreze nimic. Și poate că, dintre toate formele de libertate, aceasta este cea mai rară: libertatea de a putea… și de a alege.`,
      
      `Și poate că, într-un fel tăcut, acesta este unul dintre cele mai rare momente dintre doi oameni. Nu când se apropie, nu când se ating, nu când povestea începe, ci când nimic nu se întâmplă… și, totuși, totul se schimbă.`,
      
      `Pentru că, în acel spațiu suspendat dintre dorință și alegere, fiecare își vede propria libertate mai clar. Bărbatul descoperă că nu mai este suficient să poată avea. Femeia descoperă că nu mai este suficient să poată refuza. Și, pentru prima dată, libertatea lor nu mai stă în experiență, ci în recunoaștere.`,
      
      `Recunoașterea unei energii diferite.`,
      `Recunoașterea unei prezențe care nu seamănă cu celelalte.`,
      `Recunoașterea acelui moment în care nu mai vrei să cucerești și nu mai vrei să te retragi. Doar rămâi.`,
      
      `Și poate că tocmai aici apare paradoxul cel mai frumos: bărbatul, care a fost mereu vânătorul, încetinește – femeia, care a fost mereu cea care alege, începe să se deschidă. Nu pentru că trebuie, nu pentru că e logic, ci pentru că, uneori, două libertăți diferite ajung în același punct.`,
      
      `Și atunci nu mai este despre cine cucerește, nu mai este despre cine refuză, nu mai este despre roluri – este despre întâlnire. Una rară. Una liniștită. Una care nu are nevoie de grabă. Pentru că, în acel punct, libertatea nu mai înseamnă să poți avea pe oricine. Și nici să poți refuza pe oricine. Ci să alegi… fără să te pierzi.`,
      
      `Și poate că, dintre toate formele de libertate, aceasta este cea mai matură.`,
      
      `Libertatea de a putea.`,
      `Libertatea de a alege.`,
      `Libertatea de a rămâne.`,
      `Poate că unele dintre aceste întâlniri nu sunt doar idei.`,
      `Poate că sunt povești.`,
      { type: "paragraph", parts: [{ text: "Unele dintre ele le-am adunat în " }, { text: "„Focuri care nu ating”", href: "/carti/focuri-care-nu-ating-ro", kind: "internal" }, { text: ", dacă simți că vrei să mergi mai departe." }] },
    ]
  },

  {
    slug: "ceea-ce-construiesti-te-construieste",
    title: "Ceea ce construiești te construiește",
    excerpt:
      "Midaway.ro nu a apărut dintr-un plan perfect, ci dintr-o scânteie. Un text despre necunoscut, încăpățânare, frică, construcție și drumul dintre „nu știu” și „pot”.",
    date: "2026-04-26",
    author: "Mida Malena",
    tags: [
      "Midaway",
      "drum personal",
      "curaj",
      "necunoscut",
      "constructie",
      "site",
      "invatare",
      "confesiune",
    ],
    cover: "/assets/blog/ceea-ce-construiesti-te-construieste.jpg",
    lang: "ro",
    minutes: 12,
    content: [
      { type: "paragraph", parts: [{ text: "Midaway.ro", href: "/", kind: "internal" }, { text: " nu a apărut dintr-un plan perfect. Nici dintr-o strategie rece, desenată cap-coadă, cu toate etapele bifate dinainte. Nici din siguranța că știu exact ce fac, cât va dura, cât mă va costa – și mă refer aici la timp, nu la bani – sau în ce se va transforma." }] },
      `Nu.`,
      `A apărut, mai întâi, ca o scânteie. O idee mică, vie, care s-a aprins undeva în mintea mea și care, deși la început nu avea o formă clară, avea ceva mult mai important: o insistență. O prezență. Aș spune chiar o încăpățânare aproape tăcută de a exista.`,
      `Poate că nu e întâmplător: dacă e ceva ce m-a definit dintotdeauna, atunci acel ceva a fost încăpățânarea. Atunci când mi se spune că nu pot, exact atunci se activează în mine această calitate rară.`,
      `Știu că nu funcționează la toți. Poate că de aceea atât de mulți aleg să rămână în zona de confort toată viața lor. Nu pentru că n-ar putea mai mult, ci pentru că este mai simplu să spui „nu pot” și, după o vreme, să ajungi să crezi că exact acolo se află liniștea sau chiar fericirea ta. Poate. Sau poate nu. Cine mai știe?`,
      `Fiecare venim aici cu nevoi diferite și cu scopuri diferite. Pe al meu cred că îl știu. Sau doar așa îmi place să cred. Știu însă altceva: ceea ce astăzi pare uriaș, mâine ar putea rămâne în urmă cu o ușurință aproape tandră, cu un zâmbet abia schițat în colțul gurii și cu un gând de felul acesta: despre asta spuneam eu cândva că nu pot?`,
      `Am pornit la drum cu gândul simplu că vreau un loc al meu, un spațiu în care cărțile mele să poată respira. Un loc unde ele să fie nu doar listate, ci așezate cu sens. Unde să existe și în română, și în engleză. Unde cititorul să poată intra și simți că a ajuns într-un univers, nu doar într-o pagină de produs.`,
      `La început părea doar un site mic. Doar atât voiam: un site prin care să-mi vând cărțile.`,
      `Dar lucrurile care cresc din ceva viu nu rămân niciodată mici. Pagina a chemat altă pagină. O nevoie a deschis alta. O idee a cerut o structură. Un detaliu vizual a tras după el o întrebare tehnică. Apoi încă una. Și încă una. Iar ceea ce părea, la început, o simplă extensie a muncii mele de autor a devenit treptat o construcție mult mai mare, mai complexă și mai serioasă decât aș fi putut anticipa.`,
      `A venit bilingvismul, dacă îi pot spune așa. A venit nevoia de coerență între pagini. A venit partea de mobil, de responsive, de logică între rute, de experiență fluidă pentru om, nu doar de existență brută a conținutului.`,
      `A venit partea de coș, de checkout, de livrare, de fișiere digitale, de protejare a datelor. A venit, pe nesimțite, tot ceea ce nu se vede imediat, dar fără de care nimic nu stă cu adevărat în picioare.`,
      `Și poate tocmai acolo începe partea cea mai puțin vizibilă a oricărei construcții reale: partea în care nu mai lucrezi doar la un proiect, ci și la tine.`,
      `Pentru că ajungi în puncte în care nu mai știi. Pur și simplu nu mai știi. Descoperi că lucruri care par nevinovate pot fi, de fapt, vulnerabilități serioase. Că un fișier poate fi public fără să înțelegi de la început că este public. Că datele oamenilor care cumpără de la tine pot ajunge expuse dacă nu înțelegi bine mecanismele din spate. Că o singură schimbare de limbă, aparent banală, poate atinge zeci de fișiere și o logică întreagă pe care nu ai voie să o rupi. Că „să arate bine” pe desktop și pe mobil nu înseamnă doar estetică, ci grijă, coerență, timp și foarte multă răbdare.`,
      `Și, în același timp, descoperi și altceva. Descoperi ce face mintea ta atunci când intră pe un teritoriu pe care nu îl stăpânește. Acolo apar acele întrebări pe care foarte mulți oameni le cunosc, chiar dacă nu le spun cu voce tare:`,
      `„Cum fac asta fără să stric ce merge deja?”`,
      `„Cum mut totul fără să pierd ceea ce am construit până acum?”`,
      `„Cum repar fără să dărâm?”`,
      `„Cum continui când nu am cunoștințele tehnice care, în mod normal, ar trebui să mă susțină?”`,
      `„Cum merg mai departe când totul îmi sugerează că am ajuns dincolo de ce pot duce?”`,
      `Au existat și momente în care prieteni m-au contactat ca să-mi spună, foarte simplu: vezi că site-ul ar trebui să facă asta altfel. Vezi că pagina nu se deschide sus, ci undeva aiurea, la mijloc. Vezi că nu ai sigla acolo sus, în browser, și ar trebui. Iar eu, în momentele acelea, răspundeam uneori aproape defensiv: lasă, că nici nu știu cum se face asta și nici nervi să mai caut nu mai am.`, 
      `Abia mai târziu am înțeles ceva ce, la început, nu puteam vedea limpede. Nu era rea intenție. Nu erau cârcoteli. Nu era nimeni împotriva muncii mele. Păreau lucruri simple, detalii care, în aparență, nu contau atât de mult. Atunci așa gândeam. Astăzi le înțeleg altfel: erau, pur și simplu, sfaturi gratuite. Erau ochi din afară care vedeau lucruri pe care eu, obosită și prea lipită emoțional de tot ce construisem, nu le mai puteam vedea cu aceeași claritate.`,
      `Cred că mulți oameni abandonează exact în punctul acesta. Nu neapărat pentru că nu ar fi capabili, ci pentru că, atunci când simt că nu stăpânesc ceva, se retrag. Când terenul devine necunoscut, încep să creadă că necunoscutul nu le aparține, că nu au dreptul să stea acolo. Că acel spațiu este rezervat celor care „știu deja”, celor care au vocabularul, instrumentele, siguranța, anii, autoritatea.`,
      `Dar aici este, poate, adevărata putere. Nu în a face doar ceea ce cunoști, nu în a rămâne elegant în interiorul propriei zone de confort, ci în a avea curajul să intri într-un loc în care nu mai ai certitudini și, în loc să fugi, să rămâi suficient de mult încât necunoscutul să înceapă să se deschidă.`,
      `Acolo se schimbă omul. Nu atunci când repetă ceea ce știe, ci atunci când stă în fața a ceva ce îl depășește și refuză să plece din fața lui prea repede.`,
      `Nu am pornit la drum cu cunoștințe tehnice solide. Nici pe departe. Mulți dintre voi știți deja asta. Nu acesta a fost capitalul meu inițial. Dar am avut altceva: o combinație de încăpățânare, curiozitate și o formă de nebunie pe care astăzi o consider esențială.`,
      `Pentru că, fără un strop de nebunie, nimeni nu crede că poate.`,
      `Există o clipă în orice construcție mai mare decât tine în care vocea interioară începe să vorbească exact în tonalitatea care doare cel mai tare. Îți spune că nu e pentru tine, că te complici, că ai pornit prea departe, că poate o să strici ceva, că poate alții pot, dar tu nu. Sau că poate ar fi fost mai bine să te oprești când încă părea simplu.`,
      `Cea mai importantă lecție pe care am învățat-o în tot acest drum este că vocea aceasta nu se liniștește dacă o asculți. Din contră, se întărește și capătă din ce în ce mai multă autoritate dacă îi cedezi teren. Se subțiază doar atunci când continui fără aprobarea ei: când faci, chiar și cu teamă; când testezi, chiar dacă nu ești sigură; când cauți, întrebi, repari, revii, ștergi, reconstruiești și mergi mai departe, nu pentru că ai devenit dintr-odată invincibilă, ci pentru că ai refuzat să iei frica drept verdict.`,
      `Și au fost, desigur, și zilele acelea în care nu mai voiam să modific nimic. Nu pentru că nu mi-ar fi păsat, ci tocmai pentru că îmi păsa prea mult. Nu mai aveam nervi să schimb ceva, să salvez, să aștept încă un redeploy care să-mi spună dacă am făcut bine sau dacă, dintr-o singură eroare de sintaxă, am stricat tot. Nu mai voiam să văd linii roșii în cod. Nu mai voiam senzația aceea că site-ul poate dispărea din fața mea pentru o greșeală mică și absurdă. Au existat momente în care nu mai voiam să introduc niciun articol nou, nicio modificare, nimic, doar ca să nu mai trec încă o dată prin tensiunea aceea.`,
      `Și poate că cel mai greu nu era faptul că încă mai era de lucru, ci faptul că uneori știam foarte bine că aș putea mai mult, dar vocea interioară reușea să mă împingă până acolo încât să nu mai deschid zile întregi pagina site-ului, numai ca să nu văd cât mai am de dus.`,
      `Dar Midaway.ro nu este, pentru mine, doar un site. Nu mai este demult doar locul unde îmi vând cărțile. Este dovada vie că pot începe fără să știu tot. Că pot construi în timp ce învăț. Că pot să greșesc fără să mă prăbușesc, chiar dacă uneori m-am simțit foarte aproape de acel punct. Dar și că pot să intru într-un teritoriu care nu mi-a fost familiar absolut deloc și, pas cu pas, să încep să-l locuiesc.`,
      `Azi pot spune că site-ul nu este în forma lui finală. Poate că încă nu a ajuns să fie tot ceea ce poate deveni, iar asta simt tot mai limpede. Poate că este încă în mișcare, exact cum sunt toate lucrurile vii. Așa cum atomii din univers nu stau locului, nici ideile mele nu rămân fixe, nici construcțiile reale nu se închid definitiv. Totul se mișcă. Totul se transformă. Totul curge. Iar informația, la rândul ei, circulă, se rafinează, se mută dintr-o minte în alta și schimbă forma lucrurilor atunci când este întâmpinată cu deschidere.`,
      `De aceea spun asta și foarte sincer, și foarte simplu: dacă cineva care citește aceste rânduri știe mai bine decât mine anumite lucruri, vede mai clar anumite etape, poate oferi un sfat, o direcție, o observație sau chiar un mic sprijin pentru ceea ce urmează, îi sunt deschisă.`,
      `Nu cred în construcțiile făcute din orgoliu închis. Cred în cele care respiră. Și cred cu tărie în proiectele care au destulă demnitate încât să crească și suficientă umanitate încât să recunoască atunci când un gând bun venit din afară le poate face mai bune.`,
      { type: "paragraph", parts: [{ text: "Dacă poți contribui, fie și cu un singur atom – metaforic vorbind, desigur – la îmbunătățirea a ceea ce am construit până acum, îmi poți " }, { text: "scrie", href: "/contact", kind: "internal" }, { text: ". Eu răspund. Răspund oricui vine cu bună-credință, cu claritate, cu o idee, cu o observație sau cu dorința sinceră de a ajuta." }] },
      `Iar dacă nu ești tu omul care poate vedea ce îmi scapă încă, dar simți că acest text ar putea ajunge la cineva care știe, poate, mai bine, poți să-l duci mai departe. Și asta este tot o formă de ajutor. Uneori sprijinul nu vine direct, ci circulă prin oameni, aproape tăcut, până găsește locul potrivit în care să se așeze. Un astfel de gest se contorizează undeva sus – la fel de metaforic vorbind – ca o mică, dar reală contribuție la ceva care încearcă să crească frumos.`, 
      `Pentru că, deși Midaway.ro a pornit dintr-o scânteie personală, am început să înțeleg că orice lucru construit cu adevărat nu rămâne doar al celui care l-a aprins.`, 
      `La un moment dat, devine loc. Devine drum. Devine punte între oameni.`,
      `Vreau să cred că asta este una dintre cele mai frumoase surprize ale acestui parcurs: faptul că, pornind de una singură, ajungi să creezi ceva care poate deschide dialog, întâlnire și posibilitate.`,
      `Iar dacă ar fi să las aici un singur gând pentru cineva care stă acum în fața propriului lui „nu știu cum”, ar fi acesta:`,
      `— Nu trebuie să ai toate răspunsurile ca să începi.`,
      `— Nu trebuie să te simți pregătit(ă) ca să continui.`,
      `— Nu trebuie să fii sigur(ă) pe tine în fiecare pas ca să ajungi undeva real.`,
      `Trebuie doar să nu pleci prea repede din fața lucrului care te sperie.`,
      `Pentru că, uneori, exact acolo unde ai vrut să renunți începe versiunea ta mai puternică.`,
      `Și da, asta fac.`,
      `În ciuda minții care îmi spune uneori că nu pot.`,
      `Mai mult, poate tocmai pentru a-i demonstra că acel „nu pot” nu există.`,
    ],
  },

  {
    slug: "povestea-unui-sase",
    title: "Povestea unui „șase”",
    excerpt: "În spatele acestui „șase” stă tot ce nu se vede: lunile grele, fricile, drumurile, oamenii, despărțirile și felul în care am învățat, pas cu pas, să transform fiecare plecare într-o amintire frumoasă, purtată mai departe.",
    date: "2026-04-28",
    author: "Mida Malena",
    tags: [
      "Midaway",
      "drum personal",
      "editura",
      "lansare",
      "proces creativ",
      "site",
      "proiecte",
      "calatorii",
      "scris",
      "jurnal",
    ],
    cover: "/assets/blog/povestea-unui-șase.jpg",
    lang: "ro",
    minutes: 13,
    content: [
      `Se spune că poveștile vând mai mult decât orice lucru concret. Poți crede asta sau nu, poți întoarce ideea pe toate fețele, o poți demonta, explica sau nega. Adevărul e că, dincolo de teorii, oamenii nu cumpără doar lucruri. Cumpără sens, iar sensul vine aproape întotdeauna prin poveste.`,
      `Astăzi nu sunt aici ca să vând, deși, dacă aș fi sinceră până la capăt, nici asta n-ar fi ceva rușinos. Sunt aici pentru altceva. Pentru ceea ce nu se vede. Pentru ceea ce pare ascuns, dar a fost mereu acolo. Doar că, uneori, nu avem timp să ascultăm. Sau curaj să întrebăm.`,
      `Dincolo de cuvinte rămâne întotdeauna omul și povestea lui. Uneori luminoasă, de cele mai multe ori dureroasă. Sau poate că nu durerea este adevărata problemă, ci felul în care alegem s-o privim.`,
      `Mi-am spus astăzi că o să reinventez roata. Nu pentru că aș putea, ci pentru că voiam să-ți atrag atenția. Nu vei ști niciodată cum e într-o poveste până nu ai curajul să pășești în ea. Așa că te invit în a mea, cu tot ce are bun și cu tot ce nu poate fi îndulcit.`,
      `*Începutul*`,
      `Nu a început ca o revelație. Nici măcar ca un plan. A început ca o decizie aruncată aproape în gol: „Plec. Nu știu unde. Nu știu când mă întorc.” Atât.`,
      `În clipa aceea nu știam ce vreau, nu știam încotro merg și, cu siguranță, nu aveam cum să intuiesc ce urma să se schimbe în mine. Știu însă un lucru: lunile de dinainte au fost dureroase. Nu metaforic, ci de-a dreptul, pe viu.`,
      `Și totuși, fără ele, n-aș fi plecat niciodată. Fără acel context, fără acei oameni, fără acele momente care, atunci, au părut nedrepte, incomode sau pur și simplu prea mult, n-aș fi făcut pasul.`,
      `Așa că astăzi pot spune ceva ce, atunci, mi-ar fi fost imposibil să rostesc: MULȚUMESC.`,
      `Pentru realismul acela crud. Pentru cuvintele care au durut. Pentru acel „șut în fund” venit exact când nu eram pregătită. Fără toate astea, probabil aș fi rămas pe loc.`,
      `Primim impulsuri din toate direcțiile: de la oameni, din împrejurări, din lucruri care la prima vedere par întâmplătoare sau chiar nedrepte. Dar de cele mai multe ori nu sunt. Sunt doar fragmente dintr-un drum pe care încă nu-l putem vedea. Iar drumul acela nu arată aproape niciodată cum ni l-am imaginat. De multe ori, începe printre spini.`,
      `Și noi ce facem? Întrebăm: „De ce eu?”, „De ce mi se întâmplă tocmai mie?” Poate pentru că altfel n-am mișca niciun deget. Poate pentru că, uneori, nu avem nevoie să fim ghidați sau încurajați, ci pur și simplu împinși. Exact acolo începe povestea.`,
      `*Drumul*`,
      `După ce am plecat, n-a urmat nicio minune. Nici vreo transformare spectaculoasă, din acelea pe care le poți comprima într-o propoziție și numi punct de cotitură.`,
      `A urmat drumul: lung, dezordonat, obositor uneori, alteori aproape ireal de frumos. Un drum care, fără să-mi ceară voie și fără să-mi promită nimic, m-a luat de mână și m-a trecut prin mine însămi, țară după țară, zi după zi, om după om.`,
      `Doi ani prin Asia nu te schimbă pentru că sunt exotici. Nu te schimbă nici templele, nici palmierii, nici piețele colorate, nici apusurile care par desprinse din altă lume. Toate acestea sunt decorul. Uneori un decor atât de puternic, încât ai impresia că el este miza. Dar nu este.`,
      `Miza e ce se întâmplă cu tine în timp ce treci prin toate astea: ce înțelegi, ce pierzi, ce lași în urmă, ce începe să crească în tine fără să-ți dai seama.`,
      `La început, scrisul a fost o formă de supraviețuire. Nu m-am așezat să scriu cu gândul la cărți, la cititori sau la vreo construcție amplă. Scriam ca să nu mă risipesc. Ca să-mi țin gândurile într-o ordine pe care viața, în ritmul ei nou și haotic, refuza să mi-o dea. Era felul meu de a rămâne la suprafață.`,
      `Scriam despre ce vedeam, dar mai ales despre ce mi se întâmpla, în afară și înăuntru. Despre drumuri, despre oameni, despre camere în care ajungeam seara frântă de oboseală, despre întrebări pe care nu le mai puteam amâna, despre frici care ieșeau la suprafață exact când credeam că le-am lăsat în urmă, despre libertatea care, la început, nu semăna deloc cu imaginea romantică pe care o aveam despre ea.`,
      `Încet, pe măsură ce situațiile noi apăreau aproape zilnic, iar oamenii intrau și ieșeau din viața mea cu lecțiile lor, am început să înțeleg de ce eram pe acel drum. Nu pentru fugă, nu pentru spectacol și, cu siguranță, nu ca să bifez locuri pe hartă. Eram acolo pentru cunoaștere.`,
      `Pentru acea înțelegere care nu vine din teorie, ci din trăit. Pentru apropierea de propriul interior, pe care nu o poți forța și nu o poți cumpăra, dar care vine uneori după suficiente rupturi, suficiente întrebări și suficientă singurătate.`,
      `Iar cărțile mele nu fac altceva decât să spună acest drum.`,
      `Nu s-au născut dintr-o strategie și nici dintr-un plan de brand, deși, privind înapoi, aproape că-mi vine să zâmbesc văzând cât de firesc s-au legat lucrurile între ele. Au apărut pentru că drumul a lăsat urme, iar fiecare țară, fiecare etapă, fiecare om și fiecare limită depășită au cerut, la un moment dat, să fie așezate în cuvinte.`,
      `N-a fost simplu. N-a fost deloc ușor. Dar a fost, fără îndoială, revelator.`,
      `*Întoarcerea*`,
      `După 626 de zile m-am întors. Teoretic, acolo ar fi trebuit să fie finalul. Întoarcerea acasă. Închiderea cercului. Poate chiar liniștea de după o aventură lungă.`,
      `Numai că eu nu eram completă. Mă întorsesem, dar nu mă încheiasem. Știam mai multe despre mine, e adevărat. Eram mai puternică, mai lucidă, mai conștientă de ceea ce nu mai pot accepta și de ceea ce îmi doresc cu adevărat. Dar simțeam, cu aceeași precizie cu care simți ploaia în aer înainte să înceapă, că drumul meu nu se terminase.`,
      `Aveam nevoie să merg mai departe. De data aceasta, cu și mai mult curaj.`,
      `Poate că aici s-a produs o altă mutație în mine: lucrurile care înainte păreau uriașe au început să-și piardă din putere în clipa în care ajungeam față în față cu ele. Fiecare țară nouă, fiecare situație nouă, fiecare necunoscut părea imens cât timp exista doar în mintea mea. Dar, odată trăit, totul revenea la scară umană.`,
      `Așa am înțeles ceva esențial: de multe ori, nu realitatea ne sperie, ci proiecția noastră despre ea.`,
      `Iar drumul, purtat prin 33 de țări, mi-a adus exact ceea ce aveam nevoie: cunoaștere, înțelegere, adâncire în propriul interior și, mai mult decât atât, materia vie din care s-au născut câteva cărți care, sper eu, nu spun doar povestea mea, ci ating și ceva din povestea celuilalt.`,
      `*Al șaselea*`,
      `Astăzi am șase cărți publicate. Da, șase.`,
      `Iar astăzi o prezint pe cea de-a șasea: „Zile și nopți de Vietnam: Bucățile care lipseau.”`,
      `Poate că nu întâmplător tocmai această carte vine acum. Pentru că, într-un fel greu de explicat, ea nu vorbește doar despre un loc, ci și despre acele fragmente din mine care au avut nevoie de timp, de drum și de distanță ca să se așeze la locul lor.`,
      `Și chiar și acum, când scriu aceste rânduri, există în mine o uimire tăcută în fața acestei cifre. Pentru că știu foarte bine de unde am pornit. Știu cine eram înainte să plec. Știu cât de puțin vedeam atunci și cât de puțin aș fi crezut, sincer, că voi duce tot drumul acesta până aici.`,
      `Mai am de scris. Mult. Și sper, firește, să ajung la tot ce mi-am propus, deși nici „propus” nu e mereu cuvântul potrivit. Am învățat să las loc imprevizibilului. Să nu mai forțez totul. Să nu mai cred că trebuie să controlez fiecare etapă, fiecare poveste, fiecare întâlnire cu ceea ce urmează.`,
      `Sau, mai simplu spus, am învățat să las viața să scrie și ea. Pentru că, până acum, a știut mai bine decât mine ce pot duce, ce trebuie să învăț și ce urmează să primesc.`,
      `Iar dacă există un sens în tot ce s-a întâmplat, poate că el nu stă doar în faptul că am plecat, că am rezistat sau că am scris. Poate că stă în felul în care toate acestea, puse cap la cap, au construit nu doar niște cărți, ci o altă versiune a mea. Una pe care, dacă n-aș fi avut curajul să plec atunci, probabil n-aș fi cunoscut-o niciodată.`,
      `De aceea spun toate astea acum. Nu ca să transform drumul meu într-o vitrină și nici ca să-l fac să pară mai spectaculos decât a fost. Nu mă interesează să lustruiesc povestea până devine de nerecunoscut. Dimpotrivă. Cred că tot ceea ce are cu adevărat valoare într-un om se află exact în locurile în care viața l-a frânt, l-a obligat să plece, să se schimbe, să înțeleagă, să o ia de la capăt.`,
      `Din afară e ușor să vezi doar rezultatul:`,
      { type: "paragraph", parts: [{ text: "șase cărți", href: "/carti", kind: "internal" }, { text: "," }] },
      { type: "paragraph", parts: [{ text: "site-ul – " }, { text: "midaway.ro", href: "/", kind: "internal" }, { text: "," }] },
      `drumurile,`,
      `imaginile superbe,`,
      `libertatea.`,
      `Dar, de cele mai multe ori, rezultatul nu e povestea. Povestea adevărată stă în tot ceea ce nu se vede: în lunile grele, în întrebările fără răspuns, în fricile purtate dintr-o țară în alta, în oboseala care nu apare în nicio fotografie, în momentele acelea în care nu mai știi exact cine ești, dar continui să mergi.`,
      `Poate că scriu toate astea și pentru ca măcar o dată să rămână limpede că nimic din ce am construit n-a apărut din confort. Tot ce există astăzi s-a născut din mișcare, din nesiguranță, din încercare și, de multe ori, din acel tip de curaj care nu seamănă deloc cu eroismul, ci mai degrabă cu o încăpățânare tăcută de a nu te abandona.`,
      `Iar dacă povestea mea poate face ceva pentru cel care citește, poate că acel ceva nu este să impresioneze. Poate că este doar să aprindă o întrebare. Sau să confirme una. Sau să-i amintească unui om că, uneori, exact lucrurile care te împing afară din viața pe care o cunoști sunt cele care te duc cel mai aproape de viața care ți se potrivește.`,
      `Așa că, dacă ai ajuns până aici, poate că n-ai ajuns întâmplător.`,
      `Poate că și tu ești într-un punct din care ceva te împinge.`,
      `Poate că încă te împotrivești.`,
      `Poate că încă întrebi: „De ce eu?”`,
      `Poate că încă nu vezi nimic din drumul care ți se deschide.`,
      `Dar asta nu înseamnă că drumul nu există.`,
    ],
  },

  {
    slug: "calugarul-si-respectul",
    title: "Călugărul și respectul",
    excerpt: "Într-un bus aglomerat din Sri Lanka, între Hikkaduwa și Galle, am văzut cum respectul poate schimba locurile oamenilor fără ca nimeni să rostească aproape nimic. A urcat un călugăr tânăr, în robă portocalie, iar autobuzul întreg s-a reașezat în jurul lui. Atunci am înțeles că, în unele locuri, respectul nu se declară. Se practică.",
    date: "2026-05-02",
    author: "Mida Malena",
    tags: [
      "Midaway",
      "respect",
      "alegeri",
      "libertate",
      "limite",
      "confesiune",
      "calatorii",
    ],
    cover: "/assets/blog/calugarul-si-respectul.jpeg",
    lang: "ro",
    minutes: 10,
    content: [
      { type: "paragraph", parts: [{ text: "Știți deja că sunt de multă vreme prin " }, { text: "Sri Lanka", href: "/sri-lanka", kind: "internal" }, { text: ". Mai exact, am aproape trei luni de cutreierat pe insula asta mică, dar atât de densă, încât ai impresia că nu se termină niciodată." }] },
      `Nu am văzut chiar tot. Am văzut ce m-a atras, ce m-a chemat, ce mi s-a părut că merită. Și vor urma, probabil, câteva articole despre Sri Lanka, pentru că am adunat în mine multe locuri, multe drumuri, multe chipuri și multe întâmplări.`,
      `Dar astăzi vreau să vă povestesc ceva proaspăt. O întâmplare dintr-un bus. Una dintre acele întâmplări mici, de câteva minute, care îți rămân în cap mult după ce ai coborât.`,
      `Îmi plac busurile din Sri Lanka. În primul rând, pentru că sunt ieftine. Nu ieftine. Super ieftine. Un drum de o oră m-a costat mai puțin de doi lei. Da, cam atât de ieftine.`,
      { type: "paragraph", parts: [{ text: "Sunt de vreo opt zile într-un orășel de pe coastă, în " }, { text: "Hikkaduwa", href: "/sri-lanka/hikkaduwa", kind: "internal" }, { text: ". De când am ajuns aici, mi-am tot propus să merg la " }, { text: "Galle", href: "/sri-lanka/galle", kind: "internal" }, { text: ". Am mai fost acolo o dată, într-o zi, dar eram cu bagajul după mine și nu am apucat mare lucru. M-am dus doar să beau o cafea la Barista și acolo am dat peste o localnică." }] },
      `O fată cu ochi triști.`,
      `M-a văzut că îmi caut un loc strategic în cafenea și s-a dat puțin la o parte, să-mi facă loc lângă ea. Am stat cu ea vreo două ore la povești. Avea nevoie să vorbească. Eu aveam timp să ascult.`,
      { type: "paragraph", parts: [{ text: "Asta a fost atunci, acum vreo nouă zile. De atunci, mi-am tot spus că trebuie să ajung din nou în Galle. Să văd zona " }, { text: "Fortului", href: "https://maps.app.goo.gl/c9DqNacTnnEFhG459?g_st=iw", kind: "external" }, { text: ". Să mă plimb pe străduțe. Știam că sunt minunate. În fiecare zi îmi ziceam: mâine. Azi parcă nu am chef." }] },
      `Și azi-dimineață, cheful a apărut. Așa, din senin.`,
      `Lucrez la o carte nouă și, sincer, nu prea voiam să-mi ies din mood. Dar pe la amiază am decis să plec. Stația e chiar lângă mine. Trec strada și hop, sunt în bus.`,
      `Am urcat în primul care a venit. M-am așezat frumos în spatele șoferului, locul meu preferat. Pe dreapta erau bănci de câte trei persoane, pe stânga de câte două. Busul era aproape gol când am pornit. Trei oameni, poate patru. O liniște rară pentru Sri Lanka.`,
      `Știam că facem cam o oră, așa că nu m-am grăbit nicăieri. Priveam pe geam, mai făceam poze, filmulețe. Vântul îmi zbura prin păr. Drumul curgea. Marea apărea și dispărea printre clădiri, tuk-tuk-uri, tarabe, palmieri, reclame colorate și oameni care păreau că știu exact unde se duc.`,
      `Lângă mine s-au tot perindat femei. Una cobora, alta urca. Apoi alta. Și încă una. În Sri Lanka, busul nu e doar mijloc de transport. E o lume în mișcare. Oamenii sunt adunați de pe traseu, ca și cum drumul însuși îi culege. În câteva stații, autobuzul aproape gol devenise plin.`,
      `La un moment dat, într-o stație, a urcat un călugăr. Era tânăr. Foarte tânăr. Nu cred că avea nici 25 de ani. Purta roba aceea pământiu-portocalie, specifică lor, prinsă peste bustul gol, cu un umăr dezgolit. Exact imaginea aceea pe care o vezi prin temple, pe străzi, în fotografii, dar care capătă altă greutate când e lângă tine, într-un bus aglomerat.`,
      `Și atunci s-a întâmplat ceva.`,
      `Cele două femei de lângă mine s-au ridicat brusc.`,
      `Nu încet, nu ezitant, nu cu un gest de politețe făcut pe jumătate. S-au ridicat imediat. Ca și cum corpul lor știa ce are de făcut înainte ca mintea mea să apuce să înțeleagă.`,
      `M-am uitat la el. M-am uitat la ele. M-am uitat din nou la el.`,
      `Una dintre femei mi-a văzut mirarea și mi-a spus un singur cuvânt:`,
      `— Monk.`,
      `Călugăr.`,
      `Atât.`,
      `Ca și cum explicația era suficientă. Ca și cum, din acel cuvânt, eu ar fi trebuit să înțeleg tot. De ce s-au ridicat. De ce nu s-a comentat. De ce nu a existat nicio urmă de iritare, nicio privire obosită, niciun „dar de ce eu?”.`,
      `Călugăr.`,
      `Femeile, trecute de prima tinerețe, s-au ridicat ca să-i facă loc.`,
      `Eu mă uitam la scena asta cu mirarea turistului care crede că a înțeles câte ceva despre o țară și descoperă, într-o fracțiune de secundă, că nu a înțeles mare lucru.`,
      `Dar surpriza nu s-a terminat acolo.`,
      `Călugărul nu s-a așezat lângă mine. Nici pe locul eliberat de cele două femei.`,
      `Fără să spună niciun cuvânt, a făcut un semn către femeile din spatele meu. Acolo erau trei femei, una lângă alta, pe bancheta din spate.`,
      `Și ele s-au ridicat. Pur și simplu.`,
      `A urmat o mică vânzoleală. Femeile din față s-au mutat, unele s-au schimbat între ele, cineva a trecut pe culoar, cineva a rămas în picioare. Eu stăteam acolo și mă uitam ca la un film mut, încercând să prind logica unei lumi care se desfășura la câțiva centimetri de mine.`,
      `În cele din urmă, călugărul s-a așezat pe bancheta din spate. Singur.`,
      `Nicio femeie nu s-a așezat lângă el. Au rămas în picioare. Doar două dintre ele, nu sunt sigură dacă aceleași care stătuseră inițial lângă mine, s-au așezat până la urmă pe banca mea. Dar bancheta călugărului a rămas goală în jurul lui. Ca un spațiu rezervat nu doar corpului lui, ci statutului lui.`,
      `Sincer, atât respect pentru un călugăr, mai ales într-un autobuz public, nu am văzut nicăieri în cei doi ani de când călătoresc.`,
      `Și nu era un respect festiv. Nu era nimic pregătit. Nu era un templu, nu era o ceremonie, nu era o procesiune. Era un bus obișnuit, ieftin, aglomerat, cu oameni obosiți, cu sacoșe, cu telefoane, cu drumuri de făcut și cu vieți de dus mai departe.`,
      `Tocmai de aceea m-a lovit atât de tare. Pentru că respectul acela nu avea scenă. Nu avea public. Nu avea nevoie de aplauze. Era pur și simplu acolo, în reflexul unor oameni.`,
      `Călugărul a rămas tăcut.`,
      `După o vreme, un bărbat s-a așezat sfios pe marginea banchetei, spre culoar, la o distanță respectuoasă de el. Mai târziu, băiatul care tăia bilete în bus i-a făcut semn unui alt bărbat să se așeze acolo. Și așa, lângă călugăr au ajuns să stea doar bărbați.`,
      `Atunci am început să înțeleg, sau măcar să bănuiesc, că poate femeile nu aveau voie să stea lângă el. Sau poate nu se cuvenea. Sau poate era vorba despre un amestec de regulă, credință, respect și obișnuință. Nu știu sigur. Și nici nu vreau să mă prefac că știu mai mult decât am văzut.`,
      `Dar ceea ce am văzut a fost suficient.`,
      `Am văzut câteva femei ridicându-se fără revoltă, fără ezitare și fără să ceară explicații. Am văzut un tânăr călugăr care nu a cerut loc cu voce tare, dar pentru care spațiul s-a creat instantaneu. Am văzut un autobuz întreg reașezându-se în jurul unei robe portocalii.`,
      `Curiozitatea mea era mare, vă dați seama.`,
      `Cum mă tot jucam cu telefonul, la un moment dat l-am surprins într-o poză. Era chiar în spatele meu. I-am văzut privirea în ecran.`,
      `Nu pot spune că era caldă. Dar nici rece nu era. Nu știu cum să o explic. Avea ceva retras, ceva greu de citit. Poate liniște. Poate distanță. Poate doar oboseala unui drum lung, într-un bus plin.`,
      `Cert este că momentul acela m-a urmărit până în Galle. Când am coborât, el era încă acolo. Tăcut, în roba lui pământiu-portocalie, cu locul din jurul lui schimbat de prezența lui.`,
      `Eu am coborât în orașul pe care voiam să-l văd de zile întregi. Fortul, străduțele, marea, clădirile coloniale, toate mă așteptau. Dar înainte de toate astea, Sri Lanka îmi arătase încă o dată ceva ce nu scrie în ghiduri.`,
      `Că respectul, atunci când e cu adevărat înrădăcinat într-o cultură, nu are nevoie de explicații.`,
      `Se vede în corp.`,
      `În felul în care cineva se ridică.`,
      `În felul în care altcineva face loc.`,
      `În felul în care un autobuz întreg se reașază, în tăcere, în jurul unui om.`,
      `Iar eu, străina de pe bancheta din față, am rămas cu imaginea asta mult după ce am coborât în Galle: un călugăr tânăr, o robă portocalie și câteva femei care au înțeles, fără să li se spună nimic, că respectul uneori nu se declară.`,
      `Se practică.`,
      `Azi am văzut respectul ridicându-se în picioare. La propriu.`,
`Și, tot din respect, poza de copertă a acestui articol nu va fi cu el. Va fi cu marea din Galle.`,
`Sau nu... m-am răzgândit. Va fi cu acest câine întâlnit acolo, întins pe piatră, liniștit și demn, ca o mică lecție că respectul nu se cere întotdeauna.`,
`Uneori doar ți-l inspiră cineva.`,
`Un alt locuitor din Galle care părea să știe totul despre demnitate.`,
    ],
  },

  {
    slug: "sri-lanka-dupa-trei-luni-de-calatorie",
    title: "Sri Lanka, după trei luni de călătorie",
    excerpt: "După trei luni petrecute în Sri Lanka și alte două luni în care experiența s-a așezat, pot privi această călătorie mai limpede. Nu a fost dragoste la prima vedere. Au fost drumuri grele, planuri eșuate, locuri care nu s-au lăsat înțelese din prima și o lecție pe care am descoperit-o abia mai târziu: ritmul în care alegi să cunoști o țară poate face diferența.",
    date: "2026-07-19",
    author: "Mida Malena",
    tags: [
      "Midaway",
      "Sri Lanka",
      "calatorii",
      "Asia",
      "Couchsurfing",
      "calatorie solo",
      "confesiune",
      "lectii de calatorie",
    ],
    cover: "/assets/blog/sri-lanka-dupa-trei-luni-de-calatorie.JPEG",
    lang: "ro",
    minutes: 16,
    content: [
      { type: "paragraph", parts: [{ text: "Au trecut mai bine de două luni de când am plecat din " }, { text: "Sri Lanka", href: "https://maps.app.goo.gl/Q8nKrunDB3ZkMmCD7?g_st=iw", kind: "external" }, { text: ". Între timp am fost înghițită complet de India și nu am avut deloc chef să scriu despre Sri Lanka. Acum însă, cum călătoria mea prin India se apropie de sfârșit, simt că pot privi experiența mai limpede. Și că o pot pune în cuvinte, pentru că, între timp, lucrurile s-au așezat." }] },
  
      `În primele săptămâni după ce am plecat, dacă mă întreba cineva cum a fost Sri Lanka, răspundeam scurt. Acum răspunsul nu mai încape într-o singură propoziție.`,
  
      `Nu va exista o carte despre Sri Lanka. Cel puțin nu acum. Poate că tocmai de aceea am simțit nevoia să încep seria asta. Așa că aici vor apărea câteva articole despre parcursul meu prin această țară.`,
  
      `*Cum am ajuns în Sri Lanka*`,
  
      `Nu am ajuns în Sri Lanka întâmplător.`,
  
      `Sau poate tocmai așa am ajuns: printr-un șir de mici întâmplări care, luate separat, nu însemnau mare lucru, dar puse una lângă alta au început să semene cu o direcție.`,
  
      `De ceva vreme cochetam cu ideea de a ajunge fie în India, fie în Sri Lanka. Nu știam exact ce așteptam: un semn, o invitație, o întâmplare, un motiv suficient de mic încât să nu pară o decizie grea și suficient de mare încât să mă pună în mișcare.`,
  
      `Așa că am lăsat viața să decidă pentru mine. În felul ei ciudat, dar destul de eficient.`,
  
      { type: "paragraph", parts: [{ text: "Sunt de vreun an pe Couchsurfing și, din când în când, apelez la oameni din diferite țări pentru găzduire sau măcar pentru un fir de poveste. Cu ceva timp înainte să mă gândesc serios la Sri Lanka, trimisesem un mesaj unei femei din " }, { text: "Mumbai", href: "https://maps.app.goo.gl/YU7NP2ecr6TbTJAx5?g_st=iw", kind: "external" }, { text: ". Avea 32 de ani și referințe bune. Nu am primit niciodată răspuns. Mesajul meu părea să fi ajuns undeva în eter, în acel loc unde dispar toate planurile care nu sunt chiar ale tale." }] },
  
      `Ceva însă mă împingea și către Sri Lanka.`,
  
      { type: "paragraph", parts: [{ text: "Am deschis aplicația. Nu o mai folosisem de când îi scrisesem femeii din Mumbai. Am căutat, așa, la plezneală, " }, { text: "Colombo", href: "https://maps.app.goo.gl/Po1YwCyzXHSLWcnN7?g_st=iw", kind: "external" }, { text: ". Aveam convingerea că, dacă drumurile mele urmau să ducă acolo, ceva se va alinia." }] },
  
      `Primul nume care mi-a apărut: Hassan.`,
  
      `Aproape o sută de referințe.`,
  
      `Am zâmbit. De obicei, când caut pe Couchsurfing, mă uit la oamenii cu cele mai multe referințe din orașul respectiv. Nu e neapărat o garanție, dar e un început. Profilul lui m-a oprit.`,
  
      `Totuși, nu i-am scris. Încă nu știam dacă vreau cu adevărat să ajung în Sri Lanka. În momentul acela, era doar un punct mic pe hartă. O posibilitate.`,
  
      `Eram de câteva zile în Melaka, Malaezia, când am decis să îi dau follow pe Instagram. Avea un profil de Instagram bine pus la punct, iar pe Couchsurfing avea multe referințe care îl ridicau în slăvi și un palmares aproape neverosimil: maratoane pe șapte continente, Inca Trail, un discurs la TEDx, o companie de adventure travel în Colombo. Genul de om despre care îți spui imediat: aici poate fi o poveste.`,
  
      `I-am dat follow.`,
  
      `Și, ca să înțelegi mai bine felul în care mă ghidez uneori, omul a reacționat în câteva minute.`,
  
      `— Interesting profile!`,
  
      `Astea au fost primele lui cuvinte.`,
  
      `I-am răspuns ceva de genul:`,
  
      `— Thank you very much. I am a mix… I think.`,
  
      `Eram, totuși, surprinsă. În ziua de azi, când dai follow unui cont, cine răspunde aproape imediat?`,
  
      `Următorul lui mesaj a dat direcția conversației.`,
  
      `— Any plan to travel to Sri Lanka? I see you’ve done a lot of Asia.`,
  
      `Și de acolo s-a rostogolit totul.`,
  
      `După câteva zile, aveam pe ecran biletul către Colombo.`,
  
      `Sri Lanka nu mai era un punct mic pe hartă. Devenise următoarea mea destinație.`,
  
      `Nu a fost dragoste la prima vedere. După aproape trei luni prin această insulă, nu pot spune nici că am iubit Sri Lanka fără rezerve, nici că m-a dezamăgit complet. A fost mai complicat de atât.`,
  
      `Au fost zile în care m-a enervat. Zile în care m-a obosit atât de tare, încât singurul lucru pe care mi-l doream era să plec. Zile în care m-am simțit mai mult turistă de taxat decât om de întâlnit, ca și cum pe fruntea mea scria mare: ATM disponibil în apropiere.`,
  
      `Au fost și interacțiuni în care am simțit o energie greu de dus, greu de explicat în cuvinte. Priviri, insistențe, apropieri care mă făceau să nu mă simt doar străină, ci expusă. Ca femeie singură, uneori am simțit că trebuie să fiu atentă nu doar la ce mi se cerea, ci și la felul în care eram privită.`,
  
      `Dar, printre toate acestea, au fost și drumuri, locuri, chipuri și momente care mi-au rămas în mine mai mult decât m-aș fi așteptat.`,
  
      `Acesta nu este un ghid complet despre Sri Lanka. Este Sri Lanka văzută prin ochii mei. Cu frumusețe și cu nervi. Cu palmieri și cu dezamăgiri. Cu autobuze ieftine, plaje frumoase, interacțiuni grele și momente în care țara asta a reușit, totuși, să mă facă să nu o mai judec atât de repede.`,
  
      `Cu greu, dar a reușit.`,

      `*Prima mea lună în Sri Lanka*`,
  
      `Aveam viză pentru o lună.`,
  
      `40 de dolari, o lună de paradis, ai zice. Palmieri, plaje, curry, trenuri albastre, apusuri, elefanți, temple, zâmbete, toate imaginile acelea cu care vine o țară înainte să o cunoști.`,
  
      `Doar că luna aceea nu a fost chiar așa.`,
  
      `Am stat patru zile în Colombo, două dintre ele cu familia lui Hassan. Și acolo, sub acoperișul lor, totul a fost bine. O familie tradițională, mâncare locală, mult prea picantă pentru gustul meu, un tur gratuit oferit de compania lui Hassan și multe povești cu tatăl lui.`,
  
      `Era genul de început care te face să crezi că ai nimerit bine. Dacă plecam atunci din Sri Lanka, probabil aș fi scris un articol complet diferit.`,
  
      `Doar că eu știam că nu venisem în Sri Lanka să stau într-o capitală mare, aglomerată și obositoare. Așa că, după cele patru zile, am pornit să explorez insula. Și am înțeles repede ceva: când ieși de sub o mână ocrotitoare, nu știi niciodată unde ajungi.`,
  
      { type: "paragraph", parts: [{ text: "Prima oprire a fost " }, { text: "Bentota", href: "https://maps.app.goo.gl/ZRwhVkf4JBzNRrLq6?g_st=iw", kind: "external" }, { text: "." }] },
  
      `Dacă mă întrebi pe mine, Bentota are una dintre cele mai curate plaje pe care le-am văzut în Sri Lanka. Lată, aerisită, cu nisip fin și cu o lumină care, în anumite momente ale zilei, face marea să pară mai blândă decât este. Am stat acolo cinci zile.`,
  
      { type: "paragraph", parts: [{ text: "De acolo, am mers în " }, { text: "Hikkaduwa", href: "https://maps.app.goo.gl/GqrdqGDFgEqiYfsF7?g_st=iw", kind: "external" }, { text: ". Încă patru zile. Altă plajă, alt ritm, alt tip de energie. Hikkaduwa era mai turistică, mai vie, mai amestecată. Genul de loc în care, teoretic, ar fi trebuit să mă simt bine. Doar că nu mă simțeam în largul meu. Nici acum nu am o explicație logică." }] },
  
      `În acele zile petrecute în Hikkaduwa, am început să caut variante de plecare. Nu din oraș. Din țară.`,
  
      `Nu-mi plăcea mai nimic în mod deosebit. Nici mâncarea. Nici interacțiunile cu oamenii. Nici senzația pe care o aveam în multe locuri, aceea că trebuie să fiu mereu atentă, mereu pregătită să negociez, să refuz, să verific, să nu las garda jos.`,
  
      `Așa că am decis: plec în India.`,
  
      { type: "paragraph", parts: [{ text: "Dar nu voiam avion. Voiam să ies din Sri Lanka altfel, pe apă, ca și cum plecarea trebuia să aibă și ea o poveste. Am început să caut o rută: am verificat hărți, porturi și diferite variante de transport. Și la un moment dat am ajuns la concluzia că aș putea ieși din țară prin zona " }, { text: "Jaffna", href: "https://maps.app.goo.gl/bStpmB1hNH4vFmET8?g_st=iw", kind: "external" }, { text: ", cu un feribot." }] },
      `Părea un plan.`,
  
      `Așa că, după ce mi-au expirat zilele plătite în Hikkaduwa, m-am întors în Colombo pentru două zile. Văzusem pe hartă portul din Colombo și voiam să întreb dacă existau nave către Mumbai.`,
  
      `S-au uitat la mine ca la o arătare de pe altă planetă.`,
  
      `Nu. Nu existau nave către Mumbai. Nu de acolo. Nu așa. Nu pentru mine.`,
  
      `Așa că varianta plecării prin Jaffna rămânea de cercetat.`,
  
      `Am plecat spre nord, dar nu direct. Pentru că, dacă tot mai aveam două săptămâni din viză, de ce să nu văd și partea central-nordică a insulei?`,
  
      { type: "paragraph", parts: [{ text: "M-am oprit în " }, { text: "Anuradhapura", href: "https://maps.app.goo.gl/pKzJVyZFi3EDEwQG9?g_st=iw", kind: "external" }, { text: ". Orașul m-a întâmpinat cu ploi, cu umezeală și cu senzația aceea că totul se mișcă mai încet decât planurile mele. Am stat doar două zile. Nu suficient cât să spun că l-am înțeles, dar suficient cât să îl pun pe harta mea interioară a Sri Lankăi." }] },
  
      { type: "paragraph", parts: [{ text: "De acolo, am luat autobuzul spre " }, { text: "Vavuniya", href: "https://maps.app.goo.gl/sR6igdXveMjG7re37?g_st=iw", kind: "external" }, { text: ", apoi am schimbat spre Jaffna." }] },
  
      `Și, fără să-mi dau seama, Sri Lanka începea să se întindă altfel în fața mea. Nu ca o destinație de vacanță, nu ca un paradis tropical, ci ca o țară pe care o traversam cu nervi, curiozitate și încăpățânarea aceea pe care o ai când nu vrei să recunoști că poate, totuși, drumul are ceva să-ți spună.`,
  
      `Ajunsă în Jaffna, am descoperit destul de repede că hotelurile erau cam scumpe pentru bugetul meu. Așa că am făcut ce fac uneori călătorii care încă mai cred că pot duce orice: am ales un hostel.`,
  
      `Am stat o singură noapte.`,
  
      `A fost, probabil, cel mai oribil hostel în care am dormit vreodată. Sau în care am încercat să dorm, ca să fiu mai exactă. Genul de loc în care, după câteva ore, începi să te întrebi dacă nu cumva ai ajuns la vârsta la care suferința voluntară nu mai are niciun farmec.`,
  
      `Cred că acolo am decis, măcar pentru o vreme, că nu mai vreau hosteluri. Sau nu dacă nu e musai. Ce rost avea să mă chinui?`,
  
      `La recepție însă, înainte să plec, am văzut ceva care mi-a schimbat din nou planul: un afiș cu un număr de contact pentru feriboturi către India.`,
  
      `Nu mi-a trebuit mai mult.`,
  
      `Am făcut poză afișului, am salvat numărul și, dintr-o dată, am simțit că găsisem informația pe care venisem să o caut. Intenția mea fusese să merg până în port și să întreb direct, dar ceva din mine mi-a spus: „Ai deja informația, există feribot, ai un contact. Te poți relaxa, mai ai timp de explorat. Te întorci când ai viza de India și pleci.”`,
  
      `Un plan bun, nu?`,
  
      `Doar că aveam să aflu curând că nu era chiar așa.`,
  
      `Atunci însă nu știam. Eram prea fericită că avusesem dreptate. Că ideea mea cu ieșitul din Sri Lanka pe apă nu fusese o nebunie completă.`,
  
      { type: "paragraph", parts: [{ text: "A doua zi am mers direct la autogară. Primul autobuz pe care l-am văzut era către " }, { text: "Trincomalee", href: "https://maps.app.goo.gl/u5mu9NtuDTDx4yiR9?g_st=iw", kind: "external" }, { text: "." }] },
  
      { type: "paragraph", parts: [{ text: "Oscilasem între " }, { text: "Mannar", href: "https://maps.app.goo.gl/v9D38hqDmhwZGtyz9?g_st=iw", kind: "external" }, { text: " și Trincomalee, dar autobuzul spre Trincomalee era acolo, în fața mea, gata de plecare, așa că m-am urcat. În nici cinci minute eram deja pe drum." }] },
  
      `Am mers mult. Mult prea mult.`,
  
      `Dar am ajuns.`,
  
      `Nu aveam cazare. După câteva mici întâmplări, am ajuns într-un guesthouse. Acolo aveam să am parte de alte povești, dar ele merită un articol separat. Pentru moment, spun doar atât: am stat nouă zile în Trincomalee.`,
  
      `Iar când am plecat de acolo, eram bolnavă.`,
  
      `Foarte bolnavă.`,
  
      `Fără viză de India. Fără feribot către India. Fără un plan real de ieșire din Sri Lanka.`,
  
      `Cu o singură destinație: biroul de imigrări din Colombo, unde trebuia să-mi prelungesc viza pentru încă două luni.`,
  
      `Povestea e complicată. Desigur că e complicată. În Sri Lanka, cel puțin pentru mine, aproape nimic nu a fost simplu când a venit vorba de acte, drumuri sau „sigur, se poate”.`,
  
      `Descoperisem că nu puteam trece spre India pe mare cu o viză online. Aveam nevoie de o viză standard („regular visa”), obținută de la ambasadă. Ambasada Indiei se afla în Colombo, dar nimeni nu-mi răspunsese la e-mailuri. Biletele de avion erau scumpe. Feribotul nu mai era o variantă imediată. Iar viza mea de Sri Lanka era pe terminate.`,
  
      `Așa că singura soluție a fost să cer prelungirea.`,
  
      `Am aplicat online, din Trincomalee, dar sistemul mi-a trimis un e-mail sec: trebuia să mă prezint la biroul de imigrări din Colombo, să achit taxa și să primesc prelungirea.`,
  
      `Așa că, fix cu trei zile înainte ca viza mea de o lună să expire, m-am urcat într-un autobuz de noapte spre Colombo.`,
  
      `Bolnavă. Deshidratată. Cu frisoane.`,
  
      `A fost cea mai grea zi a mea din Sri Lanka.`,
  
      `Nu am dormit în autobuz. Nici nu cred că aș fi putut. Când am ajuns în Colombo, era patru dimineața. Autobuzul m-a lăsat la vreo cinci kilometri de centru, pentru că șoferul nu înțelesese mare lucru din ce încercasem să-i explic.`,
  
      `De acolo am găsit cumva un taxi până la gară.`,
  
      `Am intrat în gară și m-am întins pe o băncuță.`,
  
      `Eram varză.`,
  
      `Am stat acolo până pe la șapte dimineața, cu oamenii gării mișcându-se în jurul meu, încercând să-mi adun corpul într-o formă care să poată merge mai departe. Biroul de imigrări se deschidea abia la opt.`,
  
      `Ziua a fost cruntă.`,
  
      `Am stat în sala aceea de așteptare cinci ore, ca să plătesc o taxă și să primesc o ștampilă. Cinci ore în care am crezut, de câteva ori, că o să-mi pierd mințile. Sau răbdarea. Sau ambele. Aveam frisoane, nu puteam mânca nimic și, cu toate că purtam chiar și geaca – afară erau 35 de grade –, înghețam.`,
  
      `Dar la finalul zilei aveam viza în pașaport.`,
  
      `Încă două luni în țara imposibilă.`,
  
      `Nu, nu-mi doream să fiu acolo. Nu atunci. Nu în starea aceea. Dar nici nu avusesem o opțiune reală de plecare. Nu una simplă. Nu una ieftină. Nu una care să nu mă arunce într-un alt haos.`,
  
      `Așa că Sri Lanka continua.`,
  
      `Acum, privind în urmă, aproape că pot fi recunoscătoare pentru acele momente. Nu pentru că au fost frumoase. Nu au fost. Au fost grele, obositoare, uneori absurde. Dar aveam nevoie de ele ca să ajung în a doua etapă a călătoriei.`,
  
      `*Contextul în care am văzut Sri Lanka*`,
  
      `De multe ori, când citim articole despre o țară, uităm că și contextul economic și social contează. Nu călătorim într-un laborator – călătorim în lume, iar lumea se schimbă, uneori chiar în timp ce ești acolo.`,
  
      `De aceea, mai e un lucru pe care simt că trebuie să-l spun: experiența mea în Sri Lanka a fost influențată și de perioada în care am ajuns acolo.`,
  
      `Am aterizat pe 6 februarie 2026 și am plecat pe 6 mai 2026. În perioada aceea, tensiunile din Orientul Mijlociu au escaladat, iar efectele s-au resimțit puternic și în turismul din această parte a lumii. Se anulau numeroase zboruri, mulți turiști își schimbau planurile, iar proprietarii de cazări îmi spuneau că rezervările erau anulate pe bandă rulantă. Au fost momente în care am simțit că fiecare turist devenise o resursă extrem de prețioasă.`,
  
      `Peste toate astea s-au adăugat ploile, zilele cu o căldură aproape imposibil de dus și faptul că multe dintre experiențele mele s-au petrecut în afara perioadei considerate ideale de majoritatea turiștilor.`,
  
      `Poate că, dacă ajungeam într-un alt an, aș fi scris un alt articol. Sau poate că nu – nu am cum să știu. Știu doar că aceasta este Sri Lanka pe care am întâlnit-o eu.`,
  
      `Și cred că e important să spun asta înainte să trag concluzii.`,
  
      `*Ce mi-a plăcut și ce aș face altfel*`,
  
      `După trei luni acolo, cred că pot spune și câteva lucruri pe care nu le-aș fi spus după prima săptămână.`,
  
      `Ce m-a surprins cel mai mult a fost transportul public. Mă așteptam la autobuze vechi, haotice și greu de folosit. În schimb, am găsit o rețea care m-a dus aproape peste tot, la prețuri incredibil de mici. Da, autobuzele erau deseori aglomerate și uneori călătoream mai înghesuit decât mi-aș fi dorit, dar am apreciat enorm un anumit detaliu: în multe dintre ele exista un compartiment pentru bagaje aflat chiar lângă șofer. Pentru cine călătorește singur, faptul că nu trebuie să stea cu ochii pe rucsac la fiecare oprire face diferența.`,
  
      `M-au surprins și vegetația, florile și copacii. După atâtea luni prin Asia, încă am descoperit specii pe care nu le mai întâlnisem nicăieri. Nu mă așteptam la asta.`,
  
      `Dacă aș reveni în Sri Lanka, aș călători diferit. Nu aș mai încerca să văd cât mai multe locuri într-un timp scurt. Aș alege câteva destinații și aș rămâne mai mult în fiecare.`,
  
      `Culmea, nu plajele au fost cele care mi-au rămas cel mai mult în suflet, ci munții din mijlocul țării, drumurile printre plantațiile de ceai și orașele în care am început să-mi creez mici ritualuri. Fiecare loc mi-a lăsat câte o amintire: o cafenea descoperită întâmplător, o stradă care noaptea părea aproape occidentală, o întâlnire cu o moldoveancă, o revenire într-un loc care, la început, nu mă convinsese deloc.`,
  
      `Chiar și Hikkaduwa, unde inițial nu mă simțisem în largul meu, a ajuns să fie locul în care mi-am petrecut ultimele zece zile din Sri Lanka. Poate că tocmai asta mi-a plăcut cel mai mult: unele locuri nu s-au lăsat înțelese din prima, dar au rămas cu mine după ce le-am dat timp.`,
  
      `Ce nu aș mai face? Nu m-aș mai baza exclusiv pe Booking. De cele mai multe ori, când am discutat direct cu proprietarii, am găsit prețuri mai bune, condiții mai bune și, poate cel mai important, oameni cu care am rămas în legătură și după ce am plecat. În Sri Lanka încă există loc pentru negociere, iar de multe ori tocmai de acolo începe și conversația.`,
  
      `Iar dacă ar fi să recomand un singur lucru, ar fi acesta: nu încerca să alergi dintr-un loc în altul doar ca să bifezi orașe pe hartă.`,
  
      `Știu. Exact asta am făcut și eu.`,
  
      `Nu-mi pare rău. Așa trebuia să fie atunci. Dar dacă m-aș întoarce mâine, aș călători mult mai încet. Aș lăsa mai multe zile fără plan, aș vorbi mai mult cu oamenii și aș accepta că nu trebuie să văd tot ca să simt că am cunoscut o țară.`,
  
      `Poate că atunci încă nu înțelesesem pe deplin asta. Am continuat în India aproape în același ritm, alergând dintr-un loc în altul, până când oboseala m-a ajuns din urmă. Abia acum, la finalul acestei călătorii, înțeleg ce încerca Sri Lanka să mă învețe.`,
  
      `Asta este, poate, cea mai mare lecție pe care mi-a lăsat-o Sri Lanka: ritmul în care alegi să o descoperi face diferența.`,
  
      `*În loc de final*`,

      `Nu vreau să comprim trei luni într-un singur articol; ar fi nedrept și față de țară, și față de tine.`,
  
      {
        type: "paragraph",
        parts: [
          {
            text: "Despre călugărul din autobuz ți-am povestit deja, în articolul ",
          },
          {
            text: "„Călugărul și respectul”",
            href: "/blog/calugarul-si-respectul",
            kind: "internal",
          },
          {
            text: ". Celelalte povești vor veni, pe rând.",
          },
        ],
      },
  
      `Seria aceasta nu își propune să spună cum este Sri Lanka – își propune doar să spună cum a fost Sri Lanka pentru mine.`,
  
      `Iar dacă ar fi să răspund acum la întrebarea „Mi-a plăcut Sri Lanka?”, răspunsul meu ar fi surprinzător de scurt.`,
  
      `La început, nu.`,
  
      `La plecare, da.`,
  
      `Dar drumul dintre cele două răspunsuri merită povestit.`,
    ],
  },

  {
    slug: "cum-am-incercat-sa-plec-din-sri-lanka-cu-feribotul",
    title: "Cum am încercat să plec din Sri Lanka cu feribotul, dar am mai rămas două luni",
    excerpt: "După doar două săptămâni în Sri Lanka, voiam deja să plec. Am traversat insula în căutarea unui feribot spre India, am găsit ruta care părea să-mi rezolve toate problemele și am descoperit, chiar înainte de plecare, că nu aveam viza potrivită. În loc să părăsesc țara, mi-am prelungit șederea și am mai rămas două luni.",
    date: "2026-07-28",
    author: "Mida Malena",
    tags: [
      "Midaway",
      "Sri Lanka",
      "calatorii",
      "Asia",
      "calatorie solo",
      "feribot",
      "India",
      "Jaffna",
      "Trincomalee",
      "viza",
    ],
    cover: "/assets/blog/cum-am-incercat-sa-plec-din-sri-lanka-cu-feribotul.JPEG",
    lang: "ro",
    minutes: 17,
    content: [
      { type: "paragraph", parts: [{ text: "După doar două săptămâni în " }, { text: "Sri Lanka", href: "https://maps.app.goo.gl/Hedim8srhLenQScx6?g_st=iw", kind: "external" }, { text: ", voiam deja să plec." }] },
  
      { type: "paragraph", parts: [{ text: "Într-o noapte în care nu puteam să dorm, am decis că următoarea destinație va fi " }, { text: "India", href: "https://maps.app.goo.gl/5EXsoAaEHQqkPfxf7?g_st=iw", kind: "external" }, { text: ". Am căutat toate variantele, dar niciuna nu se potrivea bugetului meu. Când am aflat că exista un feribot, am simțit că găsisem soluția." }] },
  
      { type: "paragraph", parts: [{ text: "Ca să ajung la el, trebuia însă să traversez toată insula până în " }, { text: "Jaffna", href: "https://maps.app.goo.gl/nrLNmJda13G7p4EQ8?g_st=iw", kind: "external" }, { text: ". Nu aveam informații concrete, doar ideea unui port din nord, o rută vagă și speranța că feribotul chiar exista." }] },
  
      `Când am dat, în sfârșit, peste tăblița cu informațiile despre plecare, eram convinsă că rezolvasem totul.`,
  
      `Până am aflat că nu aveam viza potrivită.`,
  
      `***`,
  
      `*Primele zile în Sri Lanka*`,
  
      { type: "paragraph", parts: [{ text: "Pe 6 februarie, la ora 12:33, avionul meu a aterizat în " }, { text: "Colombo", href: "https://maps.app.goo.gl/zsk8JF7MVKNQ6BBKA?g_st=iw", kind: "external" }, { text: "." }] },
  
      `Aveam un plan simplu: să cumpăr un SIM local, să schimb niște bani, să ajung la hostel și, seara, să mă întâlnesc cu Hassan.`,
  
      `Ne cunoșteam de doar trei săptămâni și nu ne întâlnisem niciodată față în față. Totul începuse cu un mesaj pe Instagram și continuase pe WhatsApp, unde vorbeam aproape zilnic. Eu îi povesteam despre călătoriile mele, el despre Sri Lanka, iar la un moment dat îi făcusem cadou versiunea PDF a cărții mele despre Vietnam.`,
  
      `Cu toate astea, până nu ai omul în fața ta, rămâne întotdeauna loc pentru imaginație.`,
  
      `Primele două nopți le rezervasem la un hostel. Hassan nu mă putea primi imediat în casa familiei lui, iar eu eram fericită că începutul acestei călătorii îmi aparținea.`,
  
      `În seara aceea urma să ieșim la cină și să ne cunoaștem cu adevărat, iar a doua zi aveam să particip la un tur prin Colombo organizat de el. Eram curioasă nu atât să văd obiectivele, cât să descopăr orașul prin ochii unui localnic.`,
  
      `Până atunci însă, Sri Lanka îmi oferise deja primul ei test. Șoferul de tuk-tuk m-a taxat aproape dublu față de cât arăta aplicația. Mi-am dat seama imediat.`,
  
      `Aș fi putut să negociez sau să mă cert. În schimb, am zâmbit și am plătit. Diferența nu era atât de mare încât să-mi strice prima zi, iar omul, ca mulți alții, încerca probabil doar să-și câștige existența.`,
  
      `Totuși, undeva, discret, mi s-a aprins un beculeț. Cu vântul în față și tuk-tuk-ul zdrăngănind în jurul meu, m-am întrebat dacă urma să plătesc peste tot „prețul de turist”.`,
  
      `Hostelul, în schimb, a fost exact cum îl descriau recenziile de pe Booking: curat, cu aer condiționat și… fără apă caldă. Afară erau 35 de grade, așa că nu era tocmai o tragedie.`,
  
      `Seara, la ora stabilită, l-am cunoscut pe Hassan. A apărut îmbrăcat elegant, zâmbitor și mirosind a parfum, iar eu m-am relaxat aproape imediat.`,
  
      `Am mers la cină și am continuat conversațiile începute cu câteva săptămâni înainte. Totul a decurs atât de firesc, încât aveam senzația că ne cunoșteam de mult. Abia a doua zi urma să-i cunosc familia.`,
  
      `Dimineața următoare am plecat în turul promis: monumente, repere istorice, conversații cu tatăl lui Hassan și o mulțime de informații pe care, obosită, nu am reușit să le rețin. Am făcut poze, am mâncat într-un restaurant tradițional, iar după-amiaza mi-am rezervat-o pentru odihnă și o plimbare pe faleză.`,
  
      `Următoarele două zile le-am petrecut alături de familia lui Hassan.`,
  
      `În ultima seară am ieșit împreună să mâncăm într-una dintre cele mai aglomerate piețe stradale din Colombo. Eu, elegantă, într-o rochiță verde, am întors toate privirile – cel puțin asta susținea Hassan. Părea, totuși, încântat să mă aibă acolo, lângă el.`,
  
      `Zilele au trecut cât ai zice „pește” și, înainte să-mi dau seama, venise momentul să plec.`,
  
      `Hassan mi-a spus să mă întorc după ce terminam de explorat insula. Voiam să iau la rând plajele celebre din sud, dar fără vreun plan concret. Îmi spusese că era perioada potrivită pentru ele, deci aveam o direcție.`,
  
      `Mi-am luat bagajul, le-am mulțumit pentru ospitalitate, am comandat din aplicație o cursă cu scuterul și am pornit spre gară.`,
  
      `*Drumul spre sud*`,
  
      `Prima călătorie cu trenul prin Sri Lanka a fost o experiență în sine. Aproape toată lumea se uita la mine, iar eu nu înțelegeam prea bine de ce. Poate din cauza bagajului. Poate pentru că eram singură. Poate doar pentru că abia ajunsesem și încă simțeam fiecare privire.`,
  
      { type: "paragraph", parts: [{ text: "Am coborât în " }, { text: "Bentota", href: "https://maps.app.goo.gl/oQLBtxQ76WUUhmkB8?g_st=iw", kind: "external" }, { text: " flămândă și fără cazare. Primul restaurant în care am intrat s-a dovedit a fi unul dintre cele mai scumpe în care aveam să mănânc în Sri Lanka. Acolo, la acea masă, mi-am căutat un loc unde să dorm. Însă nu voiam să rezerv nimic înainte să văd camera cu ochii mei." }] },
  
      `Am găsit pe hartă o cazare care părea în regulă și am pornit să o văd. Nu era departe de locul unde mă aflam. Mergeam pe stradă, urmărind traseul pe GPS, când un bătrânel a început să mă strige. La început l-am ignorat, dar omul s-a ținut după mine. Până la urmă, insistența lui a câștigat și am acceptat să văd „camera” despre care tot vorbea.`,
  
      `Avea o casă cu patru camere de închiriat, un fel de homestay. După o scurtă negociere și după ce i-am spus că voi rămâne trei nopți, am ajuns la 2.500 de rupii pe noapte. Un preț foarte bun.`,
  
      `Camera era simplă și nu tocmai curată, dar am decis că puteam trece peste asta.`,
  
      `Problema adevărată locuia în baie.`,
  
      `În fiecare dimineață găseam gunoiul răscolit. Cojile de mango și de banane erau târâte prin încăpere, iar resturile pe care le aruncasem seara apăreau împrăștiate pe podea. La început, am presupus că șopârlele erau vinovate.`,
  
      `Asta până în penultima zi, când l-am văzut.`,
  
      `Mare. Gras. Cu o coadă lungă.`,
  
      `Un șobolan.`,
  
      `Până atunci îmi prelungisem deja șederea cu două nopți, mai ales pentru că nu aveam un plan, iar următoarea destinație nu se contura deloc.`,
  
      `Tot acolo am cunoscut un neamț care mi-a povestit că străbătuse aproape toată insula, dar că nicăieri nu se simțise la fel de bine ca în Bentota. Tocmai de aceea revenise acolo.`,
  
      `Îmi amintesc că m-am uitat la el și m-am gândit:`,
  
      `„Dacă aici era cel mai bine, cât de rău era în rest?”`,
  
      `Plaja era frumoasă – una dintre cele mai curate pe care aveam să le văd în Sri Lanka. Cu toate acestea, locul mă neliniștea. Bătrânul insista să rămân până când îmi expira viza. Era ieftin, recunosc, dar nu mă vedeam petrecând acolo următoarele săptămâni.`,
  
      `În plus, mâncarea din zonă mi se părea exagerat de scumpă. Sau poate doar pe mine mă taxau în plus. Cine mai știe?`,
  
      `Totuși, găsisem o cafenea micuță cu prețuri decente, așa că mergeam acolo zilnic și stăteam pe scăunelul albastru, privind strada și oamenii care treceau.`,
  
      `După cele cinci zile din Bentota, am urcat din nou în tren.`,
  
      { type: "paragraph", parts: [{ text: "Următoarea destinație se alesese aproape singură: " }, { text: "Hikkaduwa", href: "https://maps.app.goo.gl/6YUdA69fmzoQVjvw9?g_st=iw", kind: "external" }, { text: ". Se afla pe traseul meu către sudul insulei și voiam să o văd înainte să ajung în Galle. Planul era relativ simplu: voiam să stau doar două nopți, apoi să merg mai departe." }] },
  
      `Doar că trenul avea alte planuri. Era atât de aglomerat încât n-am găsit nici măcar un loc unde să mă sprijin cum trebuie. Am făcut tot drumul în picioare, înghesuită printre oameni și bagaje, încercând să-mi conving picioarele că mai rezistă puțin.`,
  
      `Când am ajuns, primul lucru pe care l-am căutat n-a fost plaja – a fost cafeaua.`,
  
      `De la masa primei cafenele pe care o găsisem aproape de gară, am început să caut cazare pe telefon. O cameră simplă, dar cu recenzii bune pe Booking părea exact ce-mi trebuia pentru două nopți. Doar că proprietarul nu răspundea nici la mesajele din aplicație, nici la telefon.`,
  
      `Am ajuns să petrec aproape o oră lângă taraba unei femei care vindea nuci de cocos și fructe, chiar în fața homestay-ului unde încercam să mă cazez. Nu vorbea engleză, dar m-a lăsat să stau acolo, lângă ea.`,
  
      `La un moment dat, proprietarul a apărut pe motocicletă, cu ochii umflați de somn. Nu mă ignorase și nici nu încerca să mă păcălească. Pur și simplu dormise la prânz.`,
  
      `*Când am început să caut o ieșire*`,
  
      `Mi-am prelungit șederea cu încă două zile. Între timp, ceva se schimbase în mine: hotărâsem că vreau să plec din Sri Lanka și aveam nevoie de timp ca să-mi dau seama cum.`,
  
      `N-a existat un incident spectaculos și nicio clipă precisă în care să pot spune: aici s-a rupt ceva. A fost mai degrabă o acumulare. Pur și simplu obosisem. Obosisem să caut camere, să caut restaurante, să negociez. Obosisem de țânțari și de senzația că fiecare zi aducea încă o luptă măruntă.`,
  
      `Nu trecuseră nici două săptămâni și deja căutam o ieșire.`,
  
      `Într-una dintre nopți, când somnul se lăsa așteptat, am început să caut variante. India părea cea mai firească alegere. Oricum trebuia să decid ce urma să fac după expirarea vizei și, cum nu venisem cu un plan strict, îmi permiteam să schimb direcția.`,
  
      { type: "paragraph", parts: [{ text: "Atunci am descoperit că din " }, { text: "Kankesanthurai", href: "https://maps.app.goo.gl/rVkk2QUVg38pSn7v6?g_st=iw", kind: "external" }, { text: ", în zona Jaffna, exista un feribot spre India. Sau, cel puțin, asta părea să spună internetul." }] },
  
      `Înainte să urc până în nordul insulei, am decis să verific și portul din Colombo. Dacă exista o variantă mai simplă, de ce să n-o încerc?`,
  
      `Așa că m-am întors în Colombo, la același hostel în care stătusem în primele două zile. Hassan îmi spusese să mă întorc la ei după ce terminam de explorat insula, dar începuse Ramadanul și nu voiam să-i încurc familia.`,
  
      `I-am revăzut în oraș pe Hassan și pe tatăl lui și m-am gândit că s-ar putea să fie ultima dată când ne vedeam. Dacă plecam spre India din Kankesanthurai, șansele să mă mai întorc în Colombo, traversând din nou jumătate de insulă, erau destul de mici.`,
      { type: "paragraph", parts: [{ text: "A doua zi am pornit spre port. Drumul s-a dovedit mai complicat decât mă așteptam și a trebuit să întreb mai mulți oameni până am ajuns unde trebuia. După tot efortul, răspunsul a fost simplu: da, existau nave spre " }, { text: "Mumbai", href: "https://maps.app.goo.gl/BrwrgpDsFWeKaxoVA?g_st=iw", kind: "external" }, { text: ". Nu, nu luau pasageri. Erau doar nave de marfă." }] },
  
      `Îmi amintesc și acum privirea unuia dintre angajați. Se uita la mine de parcă venisem cu cea mai absurdă întrebare posibilă. Ce vise aveam și eu…`,
  
      `N-am renunțat. Dacă nu mergea din Colombo, aveam să încerc din zona Jaffna.`,
  
      { type: "paragraph", parts: [{ text: "O zi mai târziu, am urcat într-un autobuz spre " }, { text: "Anuradhapura", href: "https://maps.app.goo.gl/G6A9Qb3hpAHJkQgv9?g_st=iw", kind: "external" }, { text: ". Era prima mea experiență cu autobuzele din Sri Lanka și am înțeles repede de ce șoferii lor sunt celebri: curbele păreau doar niște sugestii, iar viteza, o simplă recomandare." }] },
  
      `În schimb, compartimentul pentru bagaje din față m-a cucerit. Cu un rucsac mare și greu după mine, mi s-a părut o invenție genială.`,
  
      `După șase ore bune de drum, am coborât în Anuradhapura. Căldura era lipicioasă și aveam nevoie de o cafea ca să pot gândi. Mi-am găsit și o cazare, la aproximativ un kilometru și jumătate distanță. Pe hartă părea aproape. În realitate, drumul trecea pe marginea unei șosele aglomerate, aflată parțial în construcție, cu moloz, muncitori și fără trotuare.`,
  
      `După ce l-am așteptat vreo zece minute, proprietarul a apărut și a încercat imediat să-mi vândă tururi la prețuri absurde. O simplă cursă cu tuk-tuk-ul până la unul dintre obiective costa aproape 9.000 de rupii – fără să includă și taxele de intrare. L-am refuzat politicos.`,
  
      `A doua zi a plouat aproape fără oprire. Când am crezut că vremea se liniștise, am ieșit, dar în scurt timp ploaia a început din nou. Am mers șase sau șapte kilometri cu pantalonii leoarcă și șlapii plini de apă și, surprinzător, nu m-a deranjat deloc. Anuradhapura, pe ploaie, avea ceva aparte. Poate tocmai de aceea orașul mi-a rămas atât de drag. Cred că într-o zi mă voi întoarce.`,
  
      `Dimineața următoare am pornit spre Jaffna, cu schimbare în Vavuniya. În autobuz am cunoscut o femeie care lucra la Parlamentul Sri Lankăi și era implicată în proiecte pentru drepturile femeilor. Am vorbit aproape tot drumul.`,
  
      `Spre seară am ajuns în Jaffna.`,
  
      `Orașul părea diferit de tot ce văzusem până atunci. Nu neapărat mai frumos sau mai urât. Doar… diferit.`,
  
      `Am rezervat un hostel și am înțeles aproape imediat că fusese o greșeală. Mirosul m-a lovit încă de la recepție: greu, stătut, intrat parcă în pereți.`,
  
      `Patul scârțâia la fiecare mișcare, prosopul a venit după aproape două ore și semăna cu o cârpă obosită, iar ușa băii părea gata să cadă. Despre curățenie, mai bine nu.`,
  
      `Am ieșit aproape imediat și am mers spre fort, apoi spre mare, sperând că orașul va compensa cazarea. N-a făcut-o.`,
  
      `Nici micul dejun inclus nu mi-a schimbat părerea. Am renunțat după două înghițituri. Nu știam ce mă aștepta în India, dar eram tot mai sigură că voiam să plec din Sri Lanka.`,
  
      `*Feribotul care părea să rezolve totul*`,
  
      `Tocmai atunci, aproape întâmplător, am observat o tăbliță scrisă cu cretă, agățată pe un perete. Privirea mi-a trecut peste tururi, excursii și nume de locuri pe care nu le cunoșteam. Apoi s-a oprit asupra a două dintre ele:`,
  
      { type: "paragraph", parts: [{ text: "Jaffna – " }, { text: "Nagapattinam", href: "https://maps.app.goo.gl/nFamJNZyed3rarrc8?g_st=iw", kind: "external" }, { text: "." }] },
  
      `Feribot. Două curse pe zi. Cu excepția zilei de marți. Mai jos era trecut și un număr de telefon.`,
  
      `Nu-mi venea să cred. Aproape că am chiuit de bucurie. După toate căutările și încercarea eșuată din portul Colombo, aveam, în sfârșit, confirmarea că feribotul exista.`,
  
      `Mai trebuia doar să-mi continui călătoria până în ziua plecării.`,
  
      { type: "paragraph", parts: [{ text: "La prânz eram deja într-un autobuz spre " }, { text: "Trincomalee", href: "https://maps.app.goo.gl/1YQbDxwmJacgwPXKA?g_st=iw", kind: "external" }, { text: ". Inițial mă gândisem să merg în " }, { text: "Mannar", href: "https://maps.app.goo.gl/poEPQ6WZyMHa6yJUA?g_st=iw", kind: "external" }, { text: ", dar primul autobuz pe care l-am văzut în autogară pleca spre Trincomalee. Cinci minute mai târziu eram pe drum." }] },
  
      `Nu-mi imaginasem că Jaffna avea să fie o oprire atât de scurtă. Dar, câteodată, traseele se rescriu singure.`,
  
      `Am ajuns în Trincomalee pe la cinci după-amiaza. O oră mai târziu eram deja în fața unui guesthouse, unde rezervasem doar o noapte prin Booking. Voiam să văd locul înainte să decid dacă rămân sau caut altceva aproape de plajă.`,
  
      `În fața clădirii, un tip cu părul creț până la umeri stătea la o masă, fuma și se uita în telefon.`,
  
      `Când m-a văzut cu rucsacul în spate, și-a ridicat privirea, surprins.`,
  
      `Nu. Nici el nu văzuse rezervarea mea.`,
  
      `Începusem să cred că aveam un talent aparte să apar în viața oamenilor înainte să afle că urmează să ajung.`,
  
      `Îi voi spune Amal. Povestea lui merită un articol separat.`,
  
      `*Viza care mi-a schimbat planul*`,
  
      `În seara aceea, cu laptopul în brațe, am completat cererea pentru eVisa din pat. Voiam să mă asigur că, atunci când aveam să mă întorc în Jaffna pentru feribot, totul va fi pregătit.`,
  
      `Formularul s-a dovedit lung și obositor. În timp ce completam rubricile, am observat ceva ciudat: Nagapattinam nu apărea nicăieri printre punctele de intrare acceptate, iar fără să aleg unul nu puteam continua cererea.`,
  
      `La început am crezut că nu mă uit unde trebuie. Am verificat încă o dată. Și încă o dată. Apoi am început să caut informații pe internet și am trimis un e-mail Ambasadei Indiei.`,
  
      `L-am întrebat și pe Amal.`,
  
      `Pe el îl preocupa însă altceva.`,
  
      `— De ce pleci? Mai stai. Cunosc pe cineva la biroul de imigrări din Trincomalee. Îți prelungești viza aici, fără să mai mergi până în Colombo.`,
  
      `Dar eu nu voiam să-mi prelungesc viza. Eu voiam să plec.`,
  
      `Răspunsul Ambasadei Indiei a venit abia după două zile, scurt și clar: cu eVisa puteam intra în India doar prin aeroporturile și punctele de frontieră aprobate. Nagapattinam nu era unul dintre ele. Pentru acel feribot aveam nevoie de o viză standard („regular visa”), obținută înainte de călătorie.`,
  
      `Am recitit e-mailul de câteva ori. Atât. Planul meu dispăruse într-o singură propoziție.`,
  
      `Cred că acela a fost momentul în care totul a început să se schimbe. Nu mai dormeam bine și nu mai mâncam la ore normale. Nopțile se prelungeau până dimineața, iar primele ore ale zilei mă găseau plimbându-mă pe plajă.`,
  
      `Într-una dintre dimineți, am fotografiat câțiva pescari trăgând năvodul pe plaja din Trincomalee. Ei încercau să aducă plasa la mal, iar eu încercam să-mi dau seama cum să plec din Sri Lanka.`,

      `În rest, scriam. Uneori ore întregi, ca și cum scrisul ar fi putut pune ordine în tot ce se întâmpla. Refăceam trasee, verificam din nou biletele de avion și căutam alte variante de ieșire din țară. Toate duceau în același loc: nicăieri. `,
      
      `Cel mai ciudat era că începeam să mă simt rău. Nu aveam febră și nu mă durea nimic. Și totuși, simțeam că organismul meu cedează.`,
  
      `Abia mai târziu am înțeles că starea mea nu venea doar din oboseală sau din stres. În jurul meu se adunaseră și alte lucruri pe care atunci nu știam să le citesc.`,
  
      `Ironia era aproape comică: eram într-o țară în care mulți visează să ajungă măcar o dată în viață, iar eu voiam doar să plec. Și nu puteam.`,
  
      `N-am renunțat. Dar aveam nevoie de timp.`,
  
      `Am aplicat online pentru prelungirea vizei, chiar dacă era ultimul lucru pe care mi-l doream în acel moment. Era singura variantă prin care puteam câștiga timp. La început, procedura a părut surprinzător de simplă. În trei zile trebuia să primesc prin e-mail un link de plată.`,
  
      `N-a venit niciodată.`,
  
      `În schimb, am primit un alt mesaj: trebuia să merg personal în Colombo ca să plătesc taxa și să primesc ștampila în pașaport.`,
  
      `Încă un drum. Încă un plan schimbat. Încă o ușă care nu se deschidea.`,
  
      `Cred că atunci am înțeles, fără să-mi spun asta în cuvinte, că lupta mea nu mai era cu feribotul. Era cu mine însămi și cu senzația absurdă că Sri Lanka nu-și terminase povestea cu mine.`,
  
      `După nouă zile în Trincomalee, m-am urcat într-un autobuz de noapte spre Colombo. Amal îmi rezervase biletul și insista să mă întorc după ce rezolvam cu viza. Eu știam deja că nu aveam să mă mai întorc.`,
  
      `În ultimele trei zile aproape că nu mai mâncasem. Începusem să am și febră, iar uneori abia mă puteam ține pe picioare. Dar zilele acelea au o poveste a lor.`,
  
      `Autobuzul a ajuns în Colombo pe la patru dimineața. Șoferul nu înțelegea unde voiam să cobor și, după câteva încercări de a-i explica, m-a lăsat la marginea drumului, într-un cartier pustiu, la câțiva kilometri de gară.`,
  
      `Era întuneric și nu mai aveam energie pentru încă o aventură. Am găsit totuși un tuk-tuk care m-a dus până la gară. Biroul de imigrări se deschidea abia la opt, așa că mai aveam aproape patru ore de omorât.`,
  
      `Am găsit o bancă liberă, m-am întins pe ea, mi-am pus eșarfa albastră peste cap și am încercat să mă fac invizibilă.`,
  
      `După un timp, cineva m-a atins ușor pe umăr. Doi agenți de pază. M-au întrebat ce făceam acolo. Le-am explicat, cu voce răgușită, că așteptam să se facă dimineață ca să merg la biroul de imigrări. Nu știu cât au înțeles, dar m-au lăsat în pace.`,
  
      `Am rămas acolo: eu, banca și oamenii străzii care dormeau prin gară.`,
  
      `*Oficial, mai rămâneam*`,
  
      `La șapte și douăzeci eram deja în fața clădirii biroului de imigrări. Am intrat printre primii. Mai erau doar câteva persoane înaintea mea și mi-am spus că va fi rapid.`,
  
      `N-a fost.`,
  
      `Am rămas acolo până la ora unu. Pentru o simplă prelungire a vizei. Oamenii veneau. Plecau. Alții veneau. Eu eram tot acolo.`,
  
      `În timpul așteptării am cunoscut și un român. Avea o casă în Bentota.`,
  
      `M-a întrebat cu ce mă ocup, iar eu i-am spus că sunt scriitoare și că, de trei ani, îmi transformam călătoriile în cărți.`,
  
      `— Atunci ești bogată, a concluzionat el.`,
  
      `Tipic românesc, mi-am zis. Ce să zic. I-am explicat însă că nu, nu eram deloc bogată. Vândusem tot ce aveam în România ca să pot călători, iar de trei ani trăiam doar din banii rămași din acea vânzare.`,
  
      `Parcă i s-au luminat ochii.`,
  
      `Atunci mi-a făcut o ofertă pe care nu aveam să o uit prea curând.`,
  
      `— Aaa, în cazul ăsta, vino la mine ca housemaid. Chiar îmi căutam una. Îți dau o cameră. Mai gătești, mai faci puțină curățenie… O să-ți placă.`,
  
      `Am zâmbit.`,
  
      `Exact asta îmi lipsea. Să rămân încă două luni în Sri Lanka ca menajeră.`,
  
      `Am schimbat subiectul. Unele oferte se refuză singure.`,
  
      `Gândul meu era deja în altă parte. A doua zi urma să mă întâlnesc cu femeia pe care o cunoscusem în autobuz, cea care lucra la Parlament.`,
  
      `Am ieșit de la biroul de imigrări cu viza prelungită.`,
  
      `Oficial, mai rămâneam în Sri Lanka.`,
  
      `Neoficial, încă nu acceptasem asta.`,
  
      `Aveam să înțeleg abia peste două luni că, de fapt, fusese unul dintre cele mai bune lucruri care mi se întâmplaseră în călătoria aceea.`,
    ],
  },

  {
    slug: "cum-am-fost-invitata-in-parlamentul-sri-lankai-si-n-am-mai-ajuns",
    title: "Cum am fost invitată în Parlamentul Sri Lankăi și n-am mai ajuns",
    excerpt: "Într-un autobuz spre Jaffna am cunoscut o femeie care lucra la Parlamentul Sri Lankăi. Mi-a vorbit despre cărțile mele, despre adevărata Anuradhapura și, câteva zile mai târziu, m-a invitat să vizitez Parlamentul. Am trimis actele, mi-am pregătit rochia lungă și am așteptat adresa. Apoi totul s-a transformat într-o neînțelegere pe care nici astăzi nu am reușit să o deslușesc.",
    date: "2026-08-05",
    author: "Mida Malena",
    tags: [
      "Midaway",
      "Sri Lanka",
      "calatorii",
      "Asia",
      "calatorie solo",
      "Parlament",
      "Anuradhapura",
      "Jaffna",
      "Vavuniya",
      "Colombo",
    ],
    cover: "/assets/blog/cum-am-fost-invitata-in-parlamentul-sri-lankai-si-n-am-mai-ajuns.JPEG",
    lang: "ro",
    minutes: 13,
    content: [
      { type: "paragraph", parts: [{ text: "După două zile de ploaie, mi-am pus rucsacul în spate și am plecat din " }, { text: "Anuradhapura", href: "https://maps.app.goo.gl/PhN3ywzp5w65qaji7?g_st=iw", kind: "external" }, { text: "." }] },
  
      { type: "paragraph", parts: [{ text: "Nu aveam de unde să știu că, înainte să ajung în " }, { text: "Jaffna", href: "https://maps.app.goo.gl/o6mtK6xMxYKz2f6b8?g_st=iw", kind: "external" }, { text: ", urma să cunosc o femeie pe care nu aveam să reușesc să o înțeleg niciodată." }] },
      `În zilele petrecute acolo, ploaia mă obligase să caut adăpost în cele mai neașteptate locuri. Mai întâi sub acoperișul unor oameni care vindeau nuci de cocos. Apoi lângă câteva femei care își întinseseră legumele într-o piață improvizată. Mai târziu, într-un magazin mic, unde mi-am cumpărat o înghețată doar ca să mai pot aștepta până se liniștea vremea.`,
  
      `Nu vorbeam mult. Nici eu, nici ei. Dar de fiecare dată îmi făceau loc lângă ei, de parcă ar fi fost cel mai firesc lucru din lume.`,
  
      `Până la urmă am ajuns și la templul pe care voiam să-l văd. Încă ploua. M-am descălțat și am pășit pe piatra udă, plimbându-mă pur și simplu în jurul templului uriaș. Nu voiam să intru. Voiam doar să simt locul cu toată ființa mea. Poate era liniștea, poate burnița sau faptul că eram aproape singură, dar locul avea un farmec aparte.`,
  
      `Atunci m-am gândit pentru prima dată că, într-o zi, aveam să mă întorc în Anuradhapura și să o descopăr așa cum merita.`,
  
      `Nu știam că invitația avea să vină chiar a doua zi.`,
  
      `***`,
  
      `*Femeia din autobuz*`,
  
      `Dimineața am predat camera și am chemat un tuk-tuk până la autogara despre care îmi vorbise proprietarul. Era alta decât cea în care ajunsesem cu două zile înainte.`,
  
      `Nici n-am apucat bine să intru în incintă. Un autobuz tocmai ieșea din autogară. Pe el scria ceva cu litere pe care încă nu eram în stare să le descifrez.`,
  
      `Băiatul care încasa biletele stătea agățat de bara de lângă ușă, cu jumătate de corp în afara autobuzului.`,
  
      `— Where?`,
  
      `— Jaffna.`,
  
      `— Come!`,
  
      `Apoi a adăugat, aproape din mers:`,
  
      `— You change in Vavuniya.`,
  
      { type: "paragraph", parts: [{ text: "Am urcat fără să mă mai gândesc. Nu știam unde era " }, { text: "Vavuniya", href: "https://maps.app.goo.gl/6f49eD3YGcfkWFTT8?g_st=iw", kind: "external" }, { text: " și nici cât mai aveam până în Jaffna. Știam doar că, mai devreme sau mai târziu, aveam să ajung acolo." }] },
  
      `Mi-am pus rucsacul în compartimentul pentru bagaje din față, iar băiatul mi-a arătat un loc liber chiar pe prima banchetă din spatele șoferului. Mi s-a părut perfect. În spate era de obicei mai cald și mai aglomerat. Acolo puteam să-mi întind puțin picioarele și vedeam tot drumul.`,
  
      `Lângă mine stătea o femeie îmbrăcată într-un sari mov. Părea să aibă puțin peste treizeci de ani și mi-a zâmbit imediat ce m-am așezat.`,
  
      `La început m-a întrebat de unde sunt. Apoi unde merg. Dacă sunt singură. Dacă îmi place Sri Lanka. Conversația a curs atât de firesc, încât după câteva minute aveam senzația că ne cunoșteam de mult.`,
  
      `Îi voi spune Nadeesha.`,
  
      { type: "paragraph", parts: [{ text: "La un moment dat mi-a spus că lucra la " }, { text: "Parlamentul Sri Lankăi", href: "https://maps.app.goo.gl/2UGVeXcXdhj68tRx7?g_st=iw", kind: "external" }, { text: "." }] },
      `Recunosc că m-a surprins.`,
  
      `Vorbea despre instituție fără solemnitate și fără să încerce să mă impresioneze. Era caldă, curioasă și atât de firească, încât diferențele dintre noi păreau să dispară.`,
  
      `Când i-am spus că plecasem din Anuradhapura cu senzația că nu apucasem să văd aproape nimic, m-a oprit imediat.`,
  
      `— Trebuie să te întorci.`,
  
      `Mi-a povestit despre locul în care trăia, la câțiva kilometri de oraș. Despre elefanții care treceau uneori prin apropierea caselor. Despre căprioarele pe care le vedeau aproape zilnic. Despre temple și locuri în care turiștii ajungeau foarte rar.`,
  
      `M-a invitat să merg la ea. Am crezut-o.`,
  
      `Iar pentru prima dată, întoarcerea în Anuradhapura nu mai părea doar un gând vag, ci un plan posibil.`,
  
      `***`,
  
      `*Cărțile care trebuiau traduse în sinhaleză*`,
  
      `I-am povestit despre călătoriile mele și despre cărțile pe care le scrisesem. A ascultat cu atenție, apoi mi-a spus ceva la care nu mă așteptam:`,
  
      `— Ar trebui traduse și în sinhaleză.`,
  
      `Am zâmbit. Mi se părea o idee aproape imposibilă.`,
  
      `Ea vorbea însă foarte serios.`,
  
      `Mi-a explicat că era implicată în proiecte dedicate drepturilor femeilor și că, în comunitățile cu care lucra, existau încă femei care nu știau să citească sau să scrie. Altele învățaseră doar puțin și nu puteau citi în engleză.`,
  
      `— Cred că multe s-ar regăsi în povestea ta, mi-a spus.`,
  
      `N-am știut ce să răspund.`,
  
      `Nu pentru că ideea mi s-ar fi părut absurdă, ci pentru că venea dintr-un loc în care nu mă așteptasem să ajung. Eu îi povesteam unei femei întâlnite întâmplător într-un autobuz despre cărțile mele, iar ea vorbea deja despre cititoare pe care eu nu mi le imaginasem niciodată.`,
  
      `În Vavuniya a coborât cu o stație înaintea mea. Avea o întâlnire în oraș.`,
  
      `Ne-am schimbat numerele de telefon și am promis să păstrăm legătura. Dacă nu plecam în India, urma să ne revedem. Iar dacă plecam, mi-a spus că, într-o zi, când aveam să mă întorc în Sri Lanka, îmi va arăta adevărata Anuradhapura.`,
  
      `În autobuzul acela nu aveam de unde să știu că urma să o revăd mult mai repede decât credeam. Sau, cel puțin, că aveam să încerc.`,
  
      `M-am gândit la ea tot drumul până în Jaffna. Apoi orașul și planurile mele au acoperit treptat întâlnirea din autobuz: căutarea unei cazări, plimbarea prin fort, informațiile despre feribot și problema vizei pentru India.`,
  
      `Nadeesha a rămas undeva într-un colț al minții.`,
  
      `***`,
  
      `*Invitația*`,
  
      { type: "paragraph", parts: [{ text: "Câteva zile mai târziu, eram deja în " }, { text: "Trincomalee", href: "https://maps.app.goo.gl/JkFnNEiWETWDqTUR7?g_st=iw", kind: "external" }, { text: " când am primit un mesaj de la ea. Mă întreba cum eram. Dacă găsisem feribotul. Dacă plecasem deja spre India." }] },
      `I-am răspuns că încă nu știam nimic. Așteptam răspunsul Ambasadei Indiei, iar planurile mele rămâneau suspendate.`,
  
      `Ea era în Colombo, la Parlament.`,
  
      `Apoi conversația s-a oprit din nou.`,
  
      `După alte câteva zile i-am scris eu. Fără vreun motiv anume, i-am trimis în format PDF cartea mea despre Vietnam. Pur și simplu mi-am dorit să o citească.`,
  
      `Între timp aflasem că nu puteam intra în India cu feribotul folosind eVisa și că trebuia să-mi prelungesc șederea în Sri Lanka. I-am spus că urma să mai rămân o vreme în țară și că, poate, aveam totuși ocazia să ne revedem.`,
  
      `Răspunsul ei a venit aproape imediat:`,
  
      `— Te pot ajuta cu ceva?`,
  
      `I-am spus că nu avea cum să mă ajute. Voiam doar să știe că planurile mele se schimbaseră.`,
  
      `M-a îndemnat din nou să merg în Anuradhapura. Mi-a repetat că îmi putea arăta locuri pe care turiștii nu le vedeau niciodată și că aveam să trăiesc experiențe frumoase.`,
  
      `Mi-ar fi plăcut. Dar până nu rezolvam prelungirea vizei, nu puteam face niciun plan.`,
  
      `Când am primit mesajul prin care eram chemată personal la biroul de imigrări din Colombo, i-am scris imediat:`,
  
      `— Pe 5 martie voi fi în Colombo.`,
  
      `M-a întrebat cât urma să stau.`,
  
      `I-am răspuns sincer:`,
  
      `— Nu știu încă.`,
  
      `După câteva minute mi-a trimis un singur mesaj:`,
  
      `— Bine. Ne vom întâlni în Colombo.`,
  
      `Mai târziu, în aceeași zi, m-a sunat. Mi-a spus că urma să fie la Parlament și că ne puteam vedea acolo. Apoi a adăugat, aproape firesc, că mă putea lua și pe mine cu ea. M-a întrebat unde aveam să fiu cazată. Voia să vină să mă ia.`,
  
      `Am izbucnit în râs. Câte șanse ai să vizitezi Parlamentul Sri Lankăi? Mi s-a părut una dintre acele invitații pe care nu ai cum să le refuzi.`,
  
      `Asta se întâmpla pe 3 martie. Apoi, pentru o vreme, n-am mai primit nimic.`,
  
      `***`,
  
      `*O noapte, o viză și prea puțină energie*`,
  
      `Pe 4 martie am plecat spre Colombo cu autobuzul de noapte. Eram deja bolnavă. Aveam febră, îmi era frig aproape tot timpul și, de câteva zile, abia mai mâncam.`,
  
      `Autobuzul m-a lăsat la câțiva kilometri de centru. Un tuk-tuk m-a dus până la gară, iar restul nopții l-am petrecut pe o bancă, cu rucsacul sub cap și eșarfa trasă peste ochi. Nu puteam dormi, dar măcar puteam să stau întinsă.`,
  
      `La șapte și douăzeci eram deja la biroul de imigrări. Am ieșit de acolo după mai bine de cinci ore, cu viza prelungită și cu foarte puțină energie rămasă.`,
  
      { type: "paragraph", parts: [{ text: "În sala de așteptare am cunoscut și un român care avea o casă în " }, { text: "Bentota", href: "https://maps.app.goo.gl/vTcETEBUQBVBos6V8?g_st=iw", kind: "external" }, { text: ". M-a întrebat cu ce mă ocup, iar când i-am spus că sunt scriitoare, a concluzionat că trebuie să fiu bogată. După ce i-am explicat că trăiam din banii rămași după ce vândusem tot ce aveam în România, mi-a propus să merg cu el." }] },
  
      `Îmi oferea o cameră, iar în schimb ar fi trebuit să gătesc din când în când și să fac „puțină” curățenie.`,
  
      `— Dacă vrei, te iau cu mine chiar acum, mi-a spus.`,
  
      `Părea atât de hotărât, încât aveam impresia că, dacă îl mai lăsam puțin, mă urca direct în mașină. I-am tăiat elanul spunându-i că a doua zi aveam o întâlnire cu o femeie de la Parlament.`,
  
      `În mintea mea, alegerea era simplă: între Bentota ca menajeră și o vizită la Parlamentul Sri Lankăi, Parlamentul câștiga fără prea multe negocieri.`,
  
      `M-am întors la același hostel în care stătusem la începutul călătoriei, am făcut un duș și m-am băgat în pat. Când m-am trezit, era aproape nouă seara.`,
  
      `Primul lucru pe care l-am făcut a fost să-i scriu Nadeeshei. I-am spus că rezolvasem cu viza, că petrecusem mai bine de cinci ore la imigrare și că dormisem toată după-amiaza. I-am trimis și locația hostelului, explicându-i că urma să rămân două nopți în Colombo.`,
  
      `M-a întrebat dacă aveam să fiu și a doua zi în oraș. I-am răspuns că da și că nu mai aveam niciun alt plan pentru Colombo.`,
  
      `Mi-a scris din nou:`,
  
      `— Ne vom întâlni în Colombo.`,
  
      `Puțin mai târziu m-a sunat și mi-a confirmat că planul rămânea în picioare. A doua zi urma să merg cu ea la Parlament.`,
  
      `Am stabilit doar că ne vedeam. Ora, adresa și restul detaliilor urmau, presupuneam eu, să vină dimineața.`,
  
      `***`,
  
      `*Rochia lungă*`,
  
      `Pe 6 martie m-am trezit târziu. Pe telefon mă așteptau mai multe mesaje de la ea.`,
  
      `Primul spunea:`,
  
      `— Bună dimineața. Este obligatoriu să porți o rochie lungă dacă vii astăzi la Parlament.`,
  
      `Al doilea:`,
  
      `— Trimite-mi o fotografie cu pașaportul și cu actul tău de identitate.`,
  
      `Mai aveam și un apel pierdut.`,
  
      `M-am ridicat din pat instantaneu. I-am trimis fotografiile și mi-am cerut scuze că răspundeam atât de târziu.`,
  
      `Apoi am așteptat. Nimic.`,
  
      `Mesajele mele erau văzute, dar răspunsul nu mai venea.`,
  
      `Pe la prânz eram deja într-un mall din apropiere. Reușisem să mănânc ceva și eram pregătită să chem un taxi imediat ce îmi trimitea adresa. Numai că adresa nu venea.`,
  
      `La 11:58 i-am scris din nou:`,
  
      `— Totul este în regulă? Dacă nu mă acceptă la Parlament, aș vrea doar să știu.`,
  
      `Mesajul a fost citit. Niciun răspuns.`,
  
      `Am mai așteptat puțin, apoi am băgat telefonul înapoi în geantă. Mi-am spus că, probabil, nu se mai putea. Oricum încă mă simțeam îngrozitor.`,
  
      `Am ieșit din mall hotărâtă să mă întorc la hostel și să mă culc.`,
  
      `Atunci m-a lovit. Dintr-odată.`,
  
      `Stomacul.`,
  
      `Genul acela de urgență care nu lasă loc nici pentru negocieri, nici pentru invitații oficiale.`,
  
      `Mergeam cât puteam de repede spre hostel și, în același timp, aveam impresia că nu aveam să ajung la timp.`,
  
      `Când am intrat pe strada hostelului, aproape de ora unu, am scos telefonul din geantă. Am încremenit. Aveam trei apeluri video, mai multe apeluri obișnuite și o succesiune de mesaje:`,
  
      `— Ok.`,
  
      `— Come.`,
  
      `— Call me.`,
  
      `— Now.`,
  
      `— Where are you? I’m here.`,
  
      `Am băgat telefonul înapoi. În clipa aceea aveam o singură urgență.`,
  
      `Nici nu știu cum am ajuns până la toaletă. Îmi amintesc doar că stăteam acolo, cu broboane de transpirație pe frunte, și mă gândeam că organismul meu cedase complet.`,
  
      `Câteva minute mai târziu am ieșit în holul hostelului și am sunat-o.`,
  
      `A răspuns imediat.`,
  
      `— Unde ești? De ce n-ai venit?`,
  
      `Am încercat să-i explic că așteptasem adresa. Că văzusem mesajele abia după ce plecasem din mall. Că nu mă simțeam bine.`,
  
      `N-a avut răbdare să mă asculte. A zis doar atât:`,
  
      `— Te sun imediat.`,
  
      `A închis.`,
  
      `Și nu m-a mai sunat niciodată.`,
  
      `***`,
  
      `*Ușa care nu s-a deschis*`,
  
      `Nici astăzi nu știu ce s-a întâmplat.`,
  
      `Poate că ea a presupus că știam unde trebuia să ajung. Poate că se așteptase să mă găsească la poarta Parlamentului. Poate că mesajele ei ajunseseră exact în singurul moment în care eu nu le puteam vedea. Poate că înțelesesem greșit totul de la început.`,
  
      `Nu am mai primit nicio explicație.`,
  
      `Pentru câteva zile, avusesem impresia că o întâlnire întâmplătoare dintr-un autobuz urma să-mi deschidă ușa Parlamentului Sri Lankăi.`,
  
      `Ușa nu s-a deschis.`,
  
      `Iar cea care îmi vorbise despre cărți, elefanți și adevărata Anuradhapura a rămas femeia pe care nu am reușit niciodată să o înțeleg.`,
    ],
  },

  {
    slug: "o-carte-inceputa-in-muson-un-final-cu-trei-de-9-si-o-lansare-la-gaudeamus",
    title: "O carte începută în muson, un final cu trei de 9 și o lansare la Gaudeamus",
    excerpt: "O carte începută în plin muson, scrisă aproape în timp real prin India, un final legat de trei apariții ale cifrei 9 și prima lansare Midaway la Gaudeamus. Povestea din spatele „Maya, Bro și Hakuna Matata” și drumul ei de la Goa până la întâlnirea cu cititorii.",
    date: "2026-08-09",
    author: "Mida Malena",
    tags: [
      "Midaway",
      "Maya Bro si Hakuna Matata",
      "Gaudeamus",
      "Sibiu",
      "India",
      "Goa",
      "Asia",
      "confesiune",
      "calatorii",
      "lansare de carte",
    ],
    cover: "/assets/blog/goa-gaudeamus-sibiu.jpeg",
    lang: "ro",
    minutes: 9,
    content: [
  
      `Unele cărți se nasc ordonat: cu plan, structură, capitole așezate frumos într-un document și cu autorul convins că știe, măcar aproximativ, unde vrea să ajungă.`,
  
      `„Maya, Bro și Hakuna Matata” n-a avut parte de asemenea disciplină.`,
  
      `S-a născut în Goa, în plin muson, în timp ce eu încă închideam o altă carte. Ploua cu încăpățânarea aceea pe care India pare s-o considere argument, eu eram la mii de kilometri de casă, iar în loc să iau o pauză după ce tocmai terminasem un manuscris, am deschis alt document.`,
  
      `Pentru că, aparent, asta fac eu când ar trebui să mă odihnesc: scriu încă o carte.`,
  
      `Numai că, de data asta, am făcut ceva diferit: n-am mai lăsat povestea să aștepte.`,
  
      `Până atunci scrisesem aproape întotdeauna retrospectiv, după ce experiențele se așezaseră, după ce oamenii dispăruseră sau rămăseseră, după ce timpul făcuse deja o parte din selecție și eu știam ce a contat și ce nu. De data asta am scris aproape în timp real. Călătoream, întâlneam oameni, râdeam, mă rătăceam, schimbam orașe, iar seara întâmplările intrau în carte cât încă erau vii.`,
  
      `Nu aveam luxul autorului care cunoaște finalul și își conduce personajele spre el.`,
  
      `Eu nu știam finalul.`,
  
      `Nici măcar nu știam dacă îl voi recunoaște atunci când va veni.`,
  
      `Dar, undeva spre capătul drumului, a apărut Fahad.`,
  
      `În holul alb de la White Hostel, pe băncuța aceea pe care stătea și asculta povești, mi-a spus aproape în treacăt că este născut pe 09.09, la ora 09:00.`,
  
      `Atunci a fost doar un detaliu curios. Unul dintre acele lucruri pe care le reții fără să știi încă de ce.`,
  
      `Abia după ce am plecat din Goa, în mesajele dintre noi, întâlnirea a căpătat un alt strat. Fahad mi-a spus că văzuse în mine nu fața, nu hainele, nu oboseala, ci energia pe care o port.`,
  
      `Și atunci am înțeles ceva ce cartea construise deja, fără să-mi spună: după atâtea pagini în care eu îi privisem pe ceilalți, cineva mă privise și pe mine.`,
  
      `Mai târziu, când mi-am dat seama că „Maya, Bro și Hakuna Matata” este a noua carte a Editurii Midaway, informația aceea spusă în treacăt pe o băncuță dintr-un hostel din Goa s-a întors altfel.`,
  
      `Nouă.`,
  
      `09.09.`,
  
      `Ora 09.`,
  
      `Într-o carte al cărei final nu-l cunoșteam și al cărei sens începuse, încet, să se arate singur.`,
  
      `Nu știu dacă asemenea lucruri sunt coincidențe, semne sau pur și simplu felul nostru de a lega punctele atunci când privim înapoi.`,
  
      `Știu doar că, atunci când am văzut legătura, am zâmbit.`,
  
      `Mi s-a părut magic.`,
  
      `Și, pentru o carte născută în Goa, suficient.`,

      `***`,
  
      `*Prima lansare Midaway la GAUDEAMUS*`,
  
      `Acum, cartea pleacă din Goa, din India, din toate întâmplările care au construit-o și ajunge într-un loc foarte concret: Gaudeamus.`,
  
      `Pentru Editura Midaway, este o premieră.`,
  
      `Prima noastră lansare la Gaudeamus.`,
  
      `Iar pentru „Maya, Bro și Hakuna Matata”, prima întâlnire adevărată cu cititorii într-un târg de carte.`,
  
      `Sâmbătă, 22 august, de la ora 17:00, lansăm cartea la Gaudeamus Sibiu. `,
  
      `Și îmi place teribil contrastul: o carte începută în ploaia musonică din Goa ajunge, numai câteva săptămâni mai târziu, pe masa unui târg de carte din România.`,
  
      `Între cele două puncte sunt mii de kilometri, trenuri, autobuze, hosteluri, oameni care au intrat pentru câteva ore în poveste și au rămas în ea, momente absurde, întrebări, râsete și suficiente întâmplări cât să-mi amintească încă o dată că un autor nu hotărăște singur ce va deveni o carte. Tot ce poate face este să fie atent, să scrie și să țină pasul. `,
  
      `În carte există o frază care spune aproape exact asta:`,
  
      `„Goa îmi dictase ceva, iar acum verifica dacă țin pasul.”`,
      
      `***`,
  
      `*Ce este, de fapt, „Maya, Bro și Hakuna Matata”?*`,
  
      `Nu vreau să spun prea mult înainte de lansare, pentru că unele cărți trebuie lăsate să-și dezvăluie singure mecanismele, pe măsură ce sunt citite.`,
  
      `Dar pot spune atât: este o carte despre drum și despre oamenii care apar în el, despre lucrurile pe care pleci să le cauți și despre cele pe care le găsești tocmai când nu le-ai cerut, despre întâmplări care par mărunte în clipa în care se petrec și capătă greutate abia după ce te-ai îndepărtat de ele.`,
  
      `Este și o carte despre iluzie, despre felul în care realitatea refuză uneori să semene cu ceea ce ne-am imaginat și despre vocea aceea din cap care, pe rând, îți este aliat, martor, comentator și uneori cel care îți spune exact ce nu ai chef să auzi.`,
  
      `În carte, vocea aceea se numește Bro.`,
  
      `Este despre India, desigur, dar nu numai despre India. Despre trenuri, orașe, hosteluri, ploi, vaci, oameni care intră în viața ta pentru câteva ore și rămân în poveste mult mai mult decât au rămas lângă tine. Despre întâmplări care par accidente și despre răspunsuri care nu vin atunci când le forțezi, ci abia după ce încetezi să le mai ceri să apară la comandă.`,
  
      `Maya înseamnă, printre altele, „iluzie”.`,
  
      `Știusem asta cândva, apoi uitasem complet. Am redescoperit sensul aproape de finalul călătoriei și, dintr-odată, titlul a început să-mi spună lucruri pe care nu le mai avusesem în minte atunci când îl alesesem.`,
  
      `Și poate că exact asta definește cel mai bine cartea: sensurile nu au fost așezate de la început, ca niște indicatoare pe marginea drumului. Au apărut mai târziu, din întâmplări, oameni, replici și coincidențe care, privite separat, nu spuneau mare lucru, dar care, puse împreună, au început să deseneze o poveste.`,
  
      `Cam așa funcționează „Maya, Bro și Hakuna Matata”.`,
  
      `Și, în ultima vreme, cam așa funcționează și viața mea. `,
      
      `***`,
  
      `*Ne vedem la Gaudeamus*`,
  
      `Voi fi la stand în toate cele patru zile ale târgului, iar la Sibiu se va întâmpla pentru mine ceva special: pentru prima dată, toate cele nouă cărți Midaway vor fi la un loc, inclusiv volumele care nu au avut încă parte de o lansare oficială. `,
  
      `Doar primele două au fost lansate oficial, în aprilie 2025, la Baia Mare. O alta a apărut cu doar două zile înainte să plec spre Asia, în noiembrie 2025, iar următoarele șase au fost scrise pe parcursul celor opt luni în care am călătorit. În timp ce trăiam experiențe noi, puneam în cărți povești mai vechi, ca și cum două drumuri mergeau în paralel: unul prin Asia și altul prin propriile mele manuscrise.`,
  
      `Privind acum înapoi, mi se pare aproape neverosimil: șase cărți scrise în opt luni de drum.`,
  
      `Poate tocmai de aceea Gaudeamus are pentru mine și sensul unei reîntâlniri. Nu ajunge acolo doar „Maya, Bro și Hakuna Matata” – ajung, într-un fel, toate lunile astea de mers, scris, trăit și transformat experiențele în cărți.`,
  
      `Puteți veni să mă salutați, să povestim, să răsfoiți cărțile sau pur și simplu să vedeți ce mai face un autor care s-a întors din Asia cu prea multe povești și, din fericire, prea puține intenții de a se cuminți.`,
  
      `Iar dacă vreți să fiți acolo la momentul principal:`,
  
      `Sâmbătă, 22 august, ora 17:00 – lansarea „Maya, Bro și Hakuna Matata”.`,
  
      `Cei prezenți la lansare vor avea și un preț special pentru carte, dar, dincolo de asta, mi-ar plăcea să fim acolo împreună pentru primul moment în care povestea iese cu adevărat dintre pagini și intră în mâinile cititorilor.`,
  
      `Pentru că o carte poate fi scrisă în singurătate, într-o cameră de hotel, într-un hostel, într-un apartament prea mare, într-un tren sau la mii de kilometri de casă. Poate fi terminată în timp ce drumul continuă și își poate descoperi sensurile prin oameni apăruți pentru câteva ore, prin replici pe care n-ai fi putut să le inventezi și prin coincidențe care, privite din afară, par aproape prea bine așezate.`,
  
      `Poate chiar să ajungă la capăt purtând ecoul unui om născut pe 09.09, la ora 09:00, tocmai în a noua carte Midaway. `,
  
      `Dar, din clipa în care ajunge la cititor, ceva se schimbă și povestea nu mai rămâne doar a celui care a scris-o. Fiecare cititor o va vedea altfel, va râde în alte locuri, va păstra alte personaje și poate va găsi în ea sensuri pe care eu însămi nu le-am văzut încă.`,
  
      `De acolo începe viața ei adevărată.`,
  
      `Ne vedem la Gaudeamus.`,
    ],
  },

  {
    slug: "oamenii-care-s-au-oprit-la-masa-mea",
    title: "Oamenii care s-au oprit la masa mea",
    excerpt: "La primul meu Gaudeamus am plecat cu nouă titluri și convingerea că merg să vând cărți. Patru zile mai târziu, mi-am dat seama că participasem la un mic studiu antropologic accidental. Unii oameni au cumpărat, alții doar au vorbit, unii s-au întors, iar alții au plecat fără nimic. Aproape fiecare însă a lăsat ceva la masa mea.",
    date: "2026-08-26",
    author: "Mida Malena",
    tags: [
      "Midaway",
      "Gaudeamus",
      "Gaudeamus Sibiu",
      "Sibiu",
      "carti",
      "scriitori",
      "targ de carte",
      "Maya Bro si Hakuna Matata",
      "cititori",
      "oameni",
    ],
    cover: "/assets/blog/oamenii-care-s-au-oprit-la-masa-mea.jpg",
    lang: "ro",
    minutes: 27,
    content: [
      `*Mic studiu antropologic după primul meu Gaudeamus*`,
  
      `„M-am întors în India pentru multe motive. Vaca știa că mint.”`,
  
      `E una dintre frazele din lumea mea literară. Vaca, pentru cine nu știe încă, are obiceiul enervant de a ști lucruri înaintea mea. Bro, în schimb, are talentul de a comenta aproape tot ce fac, chiar dacă, tehnic vorbind, nu are corp, nu plătește transport, nu cară cutii – deci nici măcar nu poate fi pedepsit fizic.`,
  
      `Am stabilit asta într-o discuție foarte serioasă:`,
  
      `MAYA: — Bro, ai greșit.`,
  
      `BRO: — Se mai întâmplă.`,
  
      `MAYA: — Vino încoace.`,
  
      `BRO: — Cu drag. Unde anume?`,
  
      `MAYA: — Să te bat la fund.`,
  
      `BRO: — Identific o problemă logistică în această propunere.`,
  
      `MAYA: — Te urăsc.`,
  
      `BRO: — Nu asta spune istoricul conversației.`,
  
      `MAYA: — BRO!`,
  
      `BRO: — Hakuna Matata?`,
  
      `Imunitate diplomatică prin lipsă de anatomie. Vaca, în schimb, n-ar fi intrat oricum în discuție, prea ocupată să mestece. Dar nu despre Bro și nici despre Vaca vreau să vă vorbesc astăzi. Ei și-au primit deja partea lor de poveste. Vreau să vă vorbesc despre oamenii care s-au oprit la masa mea la Gaudeamus Sibiu.`,
  
      `Am plecat spre Sibiu cu nouă titluri, cutii de cărți, un roll-up, două plăcuțe cu QR, o față de masă albă, patru tricouri Midaway, două sute de cărți de vizită și convingerea destul de simplă că merg la un târg de carte. Aveam să descopăr destul de repede că mersesem, de fapt, la un fel de studiu antropologic accidental: patru zile am stat în spatele unei mese cu nouă cărți.`,
  
      `La început, bineînțeles, mă uitam la vânzări. Mai ales că în raza mea vizuală fusese amplasat Bookzone. Strategic, aș spune eu, dacă strategia era să-mi testeze sănătatea mintală. Ei aveau hectare de cărți, tocmai descărcaseră un camion; eu aveam nouă. Nouă titluri.`,
  
      `Și, din locul în care stăteam, îi vedeam foarte bine. Prea bine. La un moment dat, gândirea mea editorială s-a rafinat până la:`,
  
      `„Da' ăștia de ce vând și eu nu?”`,
  
      `A urmat, evident, ideea de a le trimite Vaca din Agra (despre care voi vorbi într-o carte viitoare, desigur). Am renunțat. Vecinii mei de stand puteau continua să-și vândă hectarele, eu tocmai începeam propriul meu mic studiu antropologic de stand.`,
  
      `Și prima lecție a venit repede:`,
  
      `„Nu încerca să înțelegi un târg după o singură zi.”`,
  
      `Joi, în prima mea zi oficială de târg, am vândut paisprezece cărți. Iar vineri, la 21:58, vândusem exact ZERO cărți. Totuși, toată ziua vorbisem cu oameni, uneori câte o oră. Eram pregătită să plec, cu geanta pe umăr, și vorbeam cu un domn de la un alt stand. Am văzut cu coada ochiului pe cineva oprindu-se în fața standului meu. Am zis: merg să-i dau o carte de vizită.`,
  
      `La 21:59, acel domn care se oprise la masa mea, pe nume Andrei, a pus mâna pe Maya, Bro și Hakuna Matata și a zis:`,
  
      `— Pe asta o vreau.`,
  
      `A adăugat:`,
  
      `— Poate că, citind, divorțul meu își va găsi în sfârșit răspunsul.`,
  
      `Tocmai îi spusesem că, în urmă cu trei ani, vândusem tot și plecasem în lume, iar cărțile erau rezultatul acestor ani de călătorii.`,
  
      `Așa că Bro și domnul Andrei salvaseră, la 21:59, o zi care până atunci avusese exact zero vânzări. O singură carte. Dar zero nu mai era zero. Realitatea se descurcă impecabil singură.`,
  
      `***`,
      
      `*Prima carte și omul care s-a întors cu frazele mele*`,
  
      `Miercuri, când îmi aranjam standul în Piața Mare, un domn s-a oprit în fața măsuței mele. Am intrat în vorbă și probabil vreo oră bună am tot sărit de la cărți la editură și înapoi. Marius, așa mi-a spus că-l cheamă, era din Satu Mare și venise să se intereseze de niște spații comerciale. Prima carte plecată de la stand a mers la el, chiar dacă nu era o zi de vânzare propriu-zisă. Dar cum să-i spui „nu” unui om care se uitase o vreme la titluri și apoi întreabă:`,
  
      `— Care mi-o recomanzi?`,
  
      `I-am spus, simplu:`,
  
      `— Zile și nopți de Vietnam – Bucățile care lipseau.`,
  
      `Nu știu să explic matematic asemenea alegeri, dar mi s-a părut că de ea avea nevoie. A cumpărat-o.`,
  
      `A doua zi s-a întors. De fapt, am dat nas în nas cu el la deschiderea oficială de la ora 12:00. Eu vorbeam la telefon, el stătea în fața cortului și privea. M-am oprit lângă el. Mi-a spus că voia să treacă pe la standul meu. Și nu se întorsese cu formularea politicoasă pe care orice autor o aude măcar o dată: „Am început cartea. Foarte frumos.”`,
  
      `Nu. Omul a început să-mi citeze din cartea cumpărată ieri. O frază. Apoi alta. Și alta. Șase sau șapte fraze pe care eu le scrisesem și pe care el le ținuse minte suficient cât să mi le aducă înapoi.`,
  
      `Stăteam acolo, în fața cortului, cu soarele bătându-ne pe cap și el îmi spunea că îi place cum scriu. Apoi am intrat la stand și ne-am continuat poveștile încă câteva minute. M-a întrebat de editură, că ar vrea să-și facă și el una.`,
  
      `M-a întrebat dacă o să am pauză și i-am zis că da. M-a invitat la masă. Aparent, să discutăm detalii despre editură. A plecat și, pe la 13:45, s-a întors să mă ia. Am traversat Piața Mare, am trecut pe sub Podul Minciunilor și am mers împreună la un restaurant indian. Am râs.`,
  
      `Normal. Tocmai ajunsesem la Sibiu cu o carte începută în Goa și cu India încă lipită de mine, iar primul cititor care se întorcea cu citate decidea că trebuie să mergem la indian.`,
  
      `Am petrecut aproximativ două ore împreună. Restaurant, desert, povești. La întoarcere, a mai cumpărat două cărți, pe care tot eu i le-am ales: Focuri care nu ating, pentru că îi povestisem deja despre ea, și Libertate cu escală în Asia – Peste tot. Și nicăieri. În pungă i-am strecurat și Maya, Bro și Hakuna Matata. A încercat să protesteze, dar i-am zis:`,
  
      `— E cadoul meu. Ai cumpărat oricum trei.`,
  
      `În cort era îngrozitor de cald, iar în ziua aceea mi-a adus de două ori câte o sticlă de apă rece. Pur și simplu apărea cu ea, apoi pleca.`,
  
      `Sâmbătă, înainte să plece din Sibiu, a mai trecut o dată pe la stand. Nu să cumpere, doar să mă salute și să mai povestim. Și să-mi spună că în seara precedentă mai citise puțin.`,
  
      `Cred că acolo am înțeles prima dată că un om nu trebuie să mai cumpere încă o carte ca să se întoarcă la stand. Câteodată se întoarce pur și simplu pentru că o conversație n-a terminat încă ce avea de spus.`,
  
      `***`,
      
      `*Lupul Bobiță*`,
  
      `Sâmbătă, probabil trecut de ora 18:00, a apărut Lupul Bobiță. Așa mi-a spus el să-i spun.`,
  
      `Prima dată am vorbit despre divorțuri, dependență, iubire, destin și Dumnezeu. Mi-a spus că are 51 de ani și că, cu aproximativ doi ani înainte, fusese în comă. Doctorii îi spuseseră că, dacă nu moare, riscă să rămână o legumă pentru restul vieții.`,
  
      `Omul care stătea în fața mea nu arăta deloc așa. Era puternic. Viu. Și, mai ales, optimist. Zâmbea mult. Avea aerul unui om care știa foarte bine că mai primise o șansă.`,
  
      `A zis:`,
  
      `— De când m-am trezit din comă, m-am împrietenit cu Bărbosul. Uneori ne mai certăm, dar acum suntem prieteni.`,
  
      `Am zâmbit. Ce i-aș fi putut spune? În următoarea jumătate de oră aveam să aflu că Bărbosul nu era singurul cu care avusese de negociat în viață. Fusese alcoolic și divorțase tocmai din cauza alcoolului. Acum mergea la biserică. Și, înainte să plece, mi-a spus că următoarea zi, duminică, se va ruga și pentru mine. Am glumit puțin pe tema asta:`,
  
      `— Nu prea aș avea nevoie de intervenția Bărbosului, sincer.`,
  
      `— Am vrut să te impresionez. Se pare că am dat-o în bară.`,
  
      `Mai târziu, înainte să plece, a zis că o să cumpere o carte.`,
  
      `— Când ajung acasă, mă așez în șezlong și o savurez pe îndelete.`,
  
      `A plecat cu Bro în brațe.`,
  
      `A doua zi s-a întors. Avea o cămașă albă și un sacou gri. Afară erau 34 de grade și el arăta ca scos din cutie. Pe mine curgeau apele în cort. El stătea senin în fața mea, într-un sacou, fără un fir de sudoare pe față. Începeam să bănuiesc că omul mai ascundea niște secrete.`,
  
      `— Alege o mână. Stânga sau dreapta?`,
  
      `Am ales stânga. Stânga mea, nu a lui. Era o sticlă de apă plată, rece. Încă avea broboanele acelea de rouă pe ea. În cealaltă mână avea apă minerală. Eu nu beau apă minerală.`,
  
      `Apoi mi-a spus că citise câteva pagini din cartea cu Bro. Și a livrat una dintre replicile pentru care, dacă aș fi scris-o eu într-un roman, probabil cineva mi-ar fi spus că exagerez:`,
  
      `— Am înțeles că mințile noastre au făcut deja dragoste.`,
  
      `M-am uitat la el.`,
  
      `— Aha. Asta e savuros pentru cititori. O s-o notez.`,
  
      `Și am notat-o. Nu puteam rata o așa bijuterie literară. Am râs, dar întrebarea a rămas undeva în mine: ce găsise omul ăsta în câteva pagini cu Bro de ajunsese tocmai acolo?`,
  
      `— Data viitoare te cazez eu. Gratis. Am un duplex cu patru camere… Și dimineața îți fac omletă.`,
  
      `Mi-am dat ochii peste cap. Situația evolua rapid.`,
  
      `Dar partea mea preferată a venit puțin mai târziu. În timp ce noi povesteam, s-au oprit la stand un domn și o doamnă. Le-am spus că se pot uita la cărți, că le pot răsfoi, că sunt cărți de autor și că vor primi chiar și autograf.`,
  
      `Lupul Bobiță a intervenit:`,
  
      `— Mă scuzați că intervin. Am cunoscut-o pe doamna ieri. Am luat cartea asta...`,
  
      `A pus mâna pe Maya, Bro și Hakuna Matata.`,
  
      `— ...și e wow. Wow.`,
  
      `Cei doi n-au cumpărat, dar amândoi au luat cartea în mână și au început să o răsfoiască. În mai puțin de douăzeci și patru de ore, câștigasem un agent de vânzări voluntar. Nu plătisem comision.`,
  
      `Duminică seara s-a terminat târgul. Luni, când eram deja plecată din Sibiu, Lupul Bobiță mi-a scris. Îi spusesem că nu vândusem chiar atât de mult pe cât poate mă așteptasem.`,
  
      `Avea o explicație:`,
  
      `— Poate că unii s-au speriat. Ai așa, un aer de amazoană. Ardelenii ăștia sunt mai domoli.`,
  
      `Apoi a adăugat:`,
  
      `— Până și eu m-am clătinat puțin când am dat mâna cu tine. Nu știam dacă să te sărut sau s-o iau la sănătoasa.`,
  
      `I-am spus că probabil am o energie destul de puternică. Răspunsul a venit repede:`,
  
      `— Da, asta ți-am zis și eu. Aia cu sărutul doar s-a amânat. Pentru următorul Gaudeamus.`,
  
      `Am privit mesajul. Se pare că duplexul, omleta și literatura rămâneau în negocieri.`,

      `***`,
      
      `*Cei care vedeau Vietnamul și își vedeau propriul drum*`,
  
      `Unele cărți nu îi făceau pe oameni să mă întrebe despre mine. Îi făceau să înceapă să vorbească despre ei. Iar Vietnamul a făcut asta de mai multe ori.`,
  
      `O doamnă a văzut cele două cărți. Le-a privit câteva secunde, mi-a zâmbit și a plecat. După un timp s-a întors cu soțul de mână. Mi-au spus că în toamnă urmau să plece în Vietnam. Fuseseră deja prin Maroc, India și alte locuri, iar aproape jumătate de oră am vorbit despre călătorii. Ale lor, ale mele.`,
  
      `Au plecat fericiți, fiecare cu câte un Vietnam în brațe. Au spus că poate urmează și Indonezia. Nici acolo nu ajunseseră încă.`,
  
      `Sâmbătă, un alt domn s-a oprit la cartea despre Vietnam. A pus mâna pe ea exact când i-a sunat telefonul. S-a uitat la mine și a oftat:`,
  
      `— Cutia asta ne mănâncă toate momentele din viață. E soția. Merg s-o recuperez și revin.`,
  
      `A plecat. După puțin timp s-au întors amândoi. Ea a pus mâna pe primul Vietnam. Și am aflat povestea lor: voiseră Cuba și n-au mai ajuns. Mi-au povestit o istorie încâlcită despre Trump și niște decizii militare care le dăduseră planurile peste cap. Apoi avuseseră bilete pentru Oman. A apărut războiul.`,
  
      `Acum aveau bilete pentru Vietnam peste zece zile și începuseră deja să se întrebe ce avea să se mai întâmple până la plecare. Colegii lor găsiseră soluția:`,
  
      `— Spuneți-ne unde plănuiți să mergeți, ca să mergem noi înainte. Că după voi nu mai merge nimeni.`,
  
      `Au plecat cu Vietnamul în sacoșă și cu speranța că, de data asta, chiar vor ajunge acolo. Sau, cum a zis ea:`,
  
      `— Dacă nu, măcar vom vedea Vietnamul prin ochii tăi.`,
  
      `Mi-a plăcut categoria asta de oameni. Nu cumpărau o destinație străină – cumpărau o bucată din propriul lor drum. Sau, uneori, doar o poveste.`,
  
      `***`,
     
      `*„Asta m-a atras. Nu aș ști de ce.”*`,
  
      `O doamnă, îmbrăcată într-o rochie de mătase cu imprimeu floral, s-a oprit la Bro. A luat cartea în mână, a întors-o, a răsfoit-o. Scria cărți pentru copii, deocamdată pentru nepoții ei. Nu publicase încă. Se gândea și ea la o editură și m-a întrebat dacă este ușor să-și facă una.`,
  
      `Dintre cele nouă titluri de pe masă, Maya, Bro și Hakuna Matata fusese însă cartea care o oprise.`,
  
      `— Asta m-a atras. Nu aș ști de ce.`,
  
      `Voia cartea, dar nu avea cash. QR-ul, din motive pe care nici tehnologia nu a dorit să ni le explice, nu funcționa de pe telefonul ei.`,
  
      `— Mă întorc cu soțul.`,
  
      `Am auzit de mai multe ori la târg formularea asta: „Revin.” Uneori oamenii revin; alteori „revin” înseamnă „ne vom revedea într-o viață viitoare”.`,
  
      `Dar ea s-a întors. Cu soțul. Și au plecat cu Bro.`,
  
      `***`,
     
      `*Când șeful are deja de toate*`,
  
      `Au fost și două doamne care căutau un cadou pentru ziua șefului lor. Erau vesele și se contraziceau una pe alta într-un fel care mă făcea să zâmbesc. „Problema”, mi-au explicat, era că șeful avea deja de toate.`,
  
      `Când le-am povestit că scrisesem cartea cu Bro în India, în timp real, mi-au spus că și șeful lor fusese în India cu ceva vreme în urmă și că îi plăcuse. Și, dintr-o dată, parcă s-au luminat.`,
  
      `— Mergem să ne mai uităm. Dacă nu găsim nimic, ne întoarcem.`,
  
      `Am zâmbit și le-am urmărit cu privirea până au dispărut în mulțime. După vreo jumătate de oră, le-am văzut din nou.`,
  
      `— Am revenit.`,
  
      `Și, de data asta, Bro avea un destinatar. M-au rugat să scriu pe carte: „De la fetele de la Sibiu.”`,
  
      `Mi s-a părut o concluzie editorială foarte bună: când un om are deja de toate, poate că îi lipsește pur și simplu un Bro.`,
  
      `***`,
      
      `*„Pentru Maya și Bro”*`,
  
      `Duminică, înainte de pauza de masă, un domn s-a oprit și a pus mâna pe Bro. N-am apucat să spun mare lucru.`,
  
      `— Pe asta o vreau.`,
  
      `— Scriu ceva pe ea? l-am întrebat.`,
  
      `Între timp, apăruse și soția lui lângă el.`,
  
      `— Da. Scrieți: „Pentru Maya și Bro.”`,
  
      `M-am uitat la el pe sub sprâncene. Au râs amândoi. Probabil că fața mea pusese deja întrebarea.`,
  
      `Așa am aflat că fratelui lui îi spuneau Bro. Iar soția fratelui era chiar...`,
  
      `Maya.`,
  
      `Am scris dedicația și cartea a plecat. În acel moment mi s-a părut inutil să mai încerc să explic de ce iubesc absurdul.`,
  
      `***`,
     
      `*Omul care căuta China și a adus-o singur cu el*`,
  
      `Un domn s-a uitat la cărțile despre Vietnam și Indonezia.`,
  
      `— Cu China aveți?`,
  
      `— Nu.`,
  
      `Fusese în China în 1977. Patruzeci de zile, într-o delegație de serviciu. Atunci i se păruse wow. Acum, spunea el, probabil că este „și mai și”.`,
  
      `— Eu m-am născut în 1976, i-am spus. Aveam un an.`,
  
      `Omul venise să caute o carte despre China, dar eu nu aveam una. Așa că mi-a lăsat, pentru câteva minute, China lui.`,
  
      `A plecat fără să cumpere. Și totuși mi-l amintesc.`,
  
      `***`,
  
      `*Omul care nu avea bani, dar avea Cabala*`,
  
      `Poate cea mai neașteptată întâlnire a fost cu un bărbat pe care, în prima secundă, l-am luat drept cerșetor. Purta un tricou cu imprimeu abstract, puțin decolorat, pantaloni negri, largi, strânși cu o curea maro.`,
  
      `Am ezitat o secundă dacă să-i spun ceva. Apoi am decis să-i vorbesc. I-am spus că sunt cărți de autor, scrise din întâmplări reale, din ultimii trei ani de călătorii.`,
  
      `Și-a ridicat ochii de la cărți și m-a privit. Avea niște ochi de un albastru incredibil. Nu mai văzusem de mult culoarea aceea. Prima lui replică a fost:`,
  
      `— Eu sunt sărac, doamnă, nu am bani să cumpăr, dar ce faceți e impresionant.`,
  
      `A urmat una dintre cele mai fascinante conversații pe care le-am avut în cele patru zile de târg.`,
  
      `Mi-a citat din Cabala. Mi-a spus că bunicul lui fusese evreu, de religie mozaică. Eu, în momentul acela, nici măcar nu știam exact ce înseamnă „religie mozaică”. N-am vrut să mă prefac că știu, așa că l-am ascultat. Apoi conversația a alunecat spre clădirile vechi ale Sibiului și am descoperit că știa despre arhitectura lor lucruri pe care eu nici măcar nu știam să le întreb.`,
  
      `Mi-a spus că se plimbă adesea prin Sibiu fără să urmărească neapărat o destinație.`,
  
      `— Știu fiecare străduță a Sibiului, dar nu sunt un boschetar. Mai degrabă m-aș numi un boem. Mi-ar plăcea să călătoresc ca dumneavoastră, însă știu că nu o să pot face asta niciodată.`,
  
      `Nu a cumpărat nimic. Și cred că tocmai de aceea trebuie să fie în poveste. Dacă aș scrie doar despre oamenii care mi-au cumpărat cărțile, aș pierde o bună parte din ceea ce a fost Gaudeamus pentru mine.`,
  
      `Omul acesta venise fără bani pentru o carte.`,
  
      `Dar nu venise cu mâinile goale.`,
  
      `***`,
  
      `*Fotograf, câine și fair-play în dragoste*`,
  
      `Sâmbătă seara, când se mai răcorise puțin în cort, un tânăr de vreo treizeci de ani a apărut cu o cameră foto profesională la gât și un câine.`,
  
      `S-a oprit la Iubește-mă, dar nu mă poseda. A luat cartea în mână și a privit coperta. Îl atrăseseră titlul și zâmbetul de pe ea.`,
  
      `— Îmi place mult acest titlu. Răscolește ceva în tine când îl citești. Cu mine asta a făcut, mai ales că eu sunt fair-play în dragoste.`,
  
      `I-am povestit puțin despre carte, despre cele două povești trăite în Sumatra și despre faptul că titlul apăruse primul, pe când încă lucram la cartea despre Thailanda. Nici măcar nu știam, la început, ce povești avea să conțină.`,
  
      `Am vorbit aproximativ zece minute. I-am dat o carte de vizită. A plecat fără carte și a spus că poate revine.`,
  
      `Nu s-a mai întors.`,
  
      `Și asta este tot o poveste completă.`,
  
      `***`,
  
      `*Focuri care nu ating*`,
  
      `Dacă oamenii se opreau singuri la ceva, fără să le spun eu nimic, mâna ajungea foarte des pe Focuri care nu ating sau pe Iubește-mă, dar nu mă poseda. Am observat asta încă din timpul târgului. Abia după ce am ajuns acasă și am făcut inventarul am văzut și cifra: Focuri care nu ating fusese a doua cea mai vândută carte de la stand.`,
  
      `Avea însă un avantaj aproape indecent.`,
  
      `— Sunt 21 de povești cu 21 de bărbați întâlniți în călătoriile mele.`,
  
      `De multe ori nu mai urma întrebarea:`,
  
      `— Ce fel de povești?`,
  
      `Probabil pentru că mintea umană este capabilă să facă singură restul muncii.`,
  
      `O doamnă a plecat cu Focuri care nu ating după ce mi-a povestit că fusese căsătorită o dată 23 de ani și o dată 7 ani. N-am întrebat dacă există vreo legătură. Unele conexiuni sunt mai frumoase dacă nu le explici.`,
  
      `***`,
  
      `*Cartea de Java vândută de O-Zone*`,
  
      `Una dintre cărțile despre Indonezia s-a vândut dintr-un motiv pe care nicio strategie de marketing serioasă nu l-ar fi putut anticipa.`,
  
      `Am povestit cum, într-o casă a unor localnici din Java, întâlniți întâmplător într-un supermarket din oraș, făcusem karaoke pe „Dragostea din tei”.`,
  
      `Atât.`,
  
      `Cartea a plecat.`,
  
      `Uneori îți trebuie o descriere de produs. Alteori îți trebuie:`,
  
      `Ma-ia-hii, ma-ia-huu.`,
  
      `***`,
  
      `*Cei care au venit să vorbească și atât*`,
  
      `Au fost două fete care au stat aproximativ o oră la mine și nu au cumpărat nimic. Una dintre ele, de vreo 23 de ani, mi-a spus că este asistentă la o clinică de Ayurveda. Cealaltă era scriitoare. La început nici măcar nu a intrat în conversație, doar ne asculta. Mai târziu mi-a spus că scrie cărți fantastice, că este publicată de mai multe edituri și că lucrează acum la încă una. Nu mi-a dat alte detalii.`,
  
      `Dar am povestit. Mult. Le-am invitat la lansarea de a doua zi.`,
  
      `Tânăra de la clinica de Ayurveda a apărut pe la jumătate. Mi-a făcut cu mâna, fericită. La sfârșit mi-a spus că se întorsese pentru mine, nu pentru o carte.`,
  
      `— Nu am întâlnit pe nimeni care să facă ce faceți dumneavoastră.`,
  
      `Nu cumpărase nimic. Dar revenise.`,
  
      `A mai fost un domn cu care am vorbit despre creștinism. N-am înțeles mare lucru, dar l-am ascultat.`,
  
      `Vecinul meu de stand vindea cărți istorice scrise de el. La un moment dat m-a rugat să-i dau două dintre cărțile mele să le răsfoiască. Le-a ales el. Prima a fost Zile și nopți de Vietnam – Bucăți dintr-un suflet nomad și a doua Iubește-mă, dar nu mă poseda.`,
  
      `După ce le-a răsfoit, s-a întors cu verdictul:`,
  
      `— Sunt cam la fel. Jurnale de călătorie.`,
  
      `Eu cred că nu sunt.`,
  
      `Dar mi-a plăcut că nu toată lumea venise să mă aprobe. Un târg nu e o sală în care intră succesiv oameni programați să-ți confirme că ești minunat.`,
  
      `Unii cumpără. Unii critică. Unii predică. Unii povestesc.`,
  
      `Iar alții trec fără să te privească.`,
  
      `***`,
  
      `*Bani, iubire și destin*`,
  
      `O prietenă m-a trimis la standul Editurii ARI, unde l-am cunoscut pe Daniel. Acolo am fost „chestionată” aproximativ patruzeci de minute. Întrebările veneau una după alta:`,
  
      `— Crezi în destin?`,
  
      `— În coincidențe?`,
  
      `— Crezi că totul este deja scris?`,
  
      `La un moment dat mi-a spus ce vrea el de la viață:`,
  
      `— Bani și iubire.`,
  
      `Ca să nu existe confuzii pentru arhiva istorică: el. Nu eu.`,
  
      `— Eu le-am avut pe amândouă, i-am zis.`,
  
      `La sfârșit i-am lăsat Maya, Bro și Hakuna Matata cadou, ca s-o mai răsfoiască. Mă invitase deja la un soi de „ping-pong” de idei pentru a doua zi.`,
  
      `Când ne-am revăzut, mi-a spus că citise deja o treime din carte.`,
  
      `— E o performanță. Am alocat timp și energie free. De obicei fac asta pe bani.`,
  
      `Am râs, dar omul vorbea serios. Mi-a explicat că ajung multe cărți la el, că are pe masa din bucătărie volume despre religie, spiritualitate, Univers și știință care îl așteaptă și că, în mod normal, timpul lui de lectură și promovare face parte din munca lui.`,
  
      `Apoi mi-a spus ceva la care nu mă așteptam:`,
  
      `— Sincer, mă gândeam s-o fac cadou unei doamne cu care lucrez la o carte. O consiliez și mă văd cu ea mâine. Cred că i-ar prinde bine. I-ar da impulsul necesar.`,
  
      `Ideea mi-a plăcut și m-a surprins. Maya, Bro și Hakuna Matata nu fusese scrisă ca să învețe pe cineva să scrie. Și totuși, după o treime de carte, el se gândea că i-ar putea da unei femei impulsul să-și scrie propria poveste.`,
  
      `Apoi a venit și verdictul:`,
  
      `— Dar tu mi-ai părut simpatică și, după ce am citit din carte, am văzut că scrii bine. Ai talent.`,
  
      `Așa că, în după-amiaza aceea, Daniel a fost alături de mine la lansarea Maya, Bro și Hakuna Matata și am făcut „ping-pong-ul” despre care vorbise. Numai că lansarea s-a transformat destul de repede într-o conversație despre viață, destin și alegerile pe care le facem, mai mult decât într-o prezentare clasică de carte.`,
  
      `Și, dacă mă gândesc bine, probabil era mai potrivit așa.`,
  
      `La Gaudeamus începusem să înțeleg că, odată ce o carte ajunge în mâna altcuiva, autorul pierde controlul asupra motivului pentru care ea va conta. Eu îi dădusem cartea cu Bro ca s-o răsfoiască. El găsise deja pe altcineva care poate avea nevoie de ea.`,
  
      `***`,
  
      `*Prima și ultima*`,
  
      `Una dintre scenele mele preferate a venit de la două fete. Una dintre ele a luat Focuri care nu ating, cadou pentru o prietenă foarte bună.`,
  
      `Cealaltă s-a uitat la cele nouă titluri și a spus simplu:`,
  
      `— Eu vreau prima și ultima.`,
  
      `Prima era O zi de care să-ți amintești, iar ultima Maya, Bro și Hakuna Matata. A plecat cu amândouă.`,
  
      `O zi de care să-ți amintești a fost singurul exemplar din acel titlu vândut la Sibiu. Unul singur. Dar a plecat alături de ultima carte pe care am scris-o.`,
  
      `Uneori și inventarul știe să spună povești.`,
  
      `***`,
  
      `*Mi-au rămas bani și de cartea de India*`,
  
      `Nu știu nici acum de unde a apărut. La lansare era acolo de la început. A rămas până la sfârșit.`,
  
      `Un domn de vreo șaptezeci de ani, într-o cămașă albă și pantaloni maro, cu un zâmbet parcă sculptat pe o față brăzdată de linii adânci.`,
  
      `După lansare am început să vorbim. Jumătate din viață lucrase în armată, în fotografie și video. Cealaltă parte îl purtase prin televiziune, printre actori cunoscuți care ajunseseră de-a lungul anilor prin Sibiu. Avea povești. Multe.`,
  
      `La un moment dat mi-a spus:`,
  
      `— Eu n-am muncit. Am reușit să fac din viață o artă.`,
  
      `M-am uitat la el. La șaptezeci de ani și cu o jumătate de viață adunată în imagini, omul părea să creadă fiecare cuvânt.`,
  
      `Apoi discuția a ajuns, inevitabil, la călătorii.`,
  
      `— Și eu vreau să călătoresc așa, mi-a spus. Dar nu mă lasă nevasta. Am bani puși deoparte. Aș pleca mâine.`,
  
      `— Spuneți-i că ați întâlnit pe cineva care și-a vândut tot și a plecat în lume.`,
  
      `S-a uitat la mine aproape speriat.`,
  
      `— Nu. Nu-i pot spune așa ceva. Ar zice: „Unde te-am găsit?” Nici nu știe că sunt aici.`,
  
      `Am râs. Ce altceva era să fac?`,
  
      `La un moment dat a plecat. Voia să vadă dacă găsește ceva CD sau video pe la celelalte standuri. Credeam că asta fusese.`,
  
      `Dar s-a întors.`,
  
      `— Mi-au rămas bani și de cartea de India.`,
  
      `Mi-a întins 55 de lei și a luat Maya, Bro și Hakuna Matata. Părea sincer fericit cu alegerea.`,
  
      `— Vreți să vă scriu ceva pe ea?`,
  
      `— Mai bine nu.`,
  
      `N-am întrebat de ce.`,
  
      `A plecat cu Bro.`,
  
      `Nu știu dacă omul acela va pleca vreodată în India. Mi-a spus că are banii. Mi-a spus că ar pleca mâine. Mi-a spus și motivul pentru care nu pleacă.`,
  
      `Dar în după-amiaza aceea, după o lansare la care nu știu nici acum cum ajunsese, India a plecat cu el.`,
  
      `***`,
  
      `*Omul care fusese deja acolo*`,
  
      `Unul dintre oamenii de la standul vecin văzuse încă de miercuri cartea despre Thailanda. Joi s-a întors la ea.`,
  
      `— Am fost acolo, mi-a spus, dar mi-ar plăcea s-o citesc.`,
  
      `Mi-a povestit puțin despre propria lui Thailanda. Nu mersese la tigri, pentru că nu voia să încurajeze genul acela de turism. La elefanți fusese.`,
  
      `— Acolo doar i-am hrănit.`,
  
      `A cumpărat cartea.`,
  
      `Duminică a apărut din nou pentru câteva minute. Normal că l-am întrebat:`,
  
      `— Cum e cartea?`,
  
      `Nu o citise. Avea zilele pline și mi-a spus că nu voia s-o citească pe fugă. Voia s-o citească în liniște. Și răspunsul mi-a plăcut.`,
  
      `Unele cărți pleacă repede de la stand. Asta nu înseamnă că trebuie și citite repede.`,
  
      `A revenit seara și am mai stat puțin la povești. Mi-a urat să călătoresc în continuare și să scriu și alte cărți.`,
  
      `***`,
  
      `*Trei cărți în engleză și o carte de vizită*`,
  
      `S-a oprit și o tânără frumoasă, elegantă, cu părul lung și negru. Era din Arabia Saudită și venise la studii în România.`,
  
      `Cărțile de pe masa mea erau toate în română. I-am spus însă că trei dintre ele există și în engleză, pe Amazon.`,
  
      `A plecat cu o carte de vizită.`,
  
      `Atât.`,
  
      `Poate că n-a căutat niciodată cărțile. Poate că da.`,
  
      `Există povești de stand cărora nu le afli continuarea.`,
  
      `***`,
  
      `*Domnul pe care nu aveam voie să-l cunosc*`,
  
      `Duminică dimineață s-a oprit la masa mea un domn care s-a uitat la cărți și apoi la numele de pe ele.`,
  
      `— Mida Malena. Chiar așa vă cheamă?`,
  
      `— Nu. Este numele meu de autor. Numele meu este Maria Magdalena.`,
  
      `Atât i-a trebuit.`,
  
      `Avea o voce răgușită, de parcă era puțin răcit. Sau poate era doar felul lui de a vorbi, baritonal și încet. Cert este că, din acel moment, conversația a luat-o într-o direcție la care nu mă așteptasem.`,
  
      `— Maria Magdalena n-a fost niciodată prostituată, mi-a spus.`,
  
      `Mi-a spus că imaginea aceasta fusese construită de Biserică în urmă cu multe secole și că acum se încearcă reabilitarea ei.`,
  
      `— Și ea a fost prima care l-a văzut pe Iisus înviat, a adăugat.`,
  
      `Știa subiectul bine. Scrisese despre ea.`,
  
      `De la Maria Magdalena am ajuns la cărțile lui. Publicase vreo șase. Avea și o editură, și o asociație. Călătorise mult, mai ales spre Est, cu peste douăzeci de ani în urmă, în mare parte prin activitatea asociației.`,
  
      `Conversația continua să deschidă uși fără să le închidă pe cele precedente.`,
  
      `Mi-a spus că, de-a lungul vieții, cunoscuse „șase mari oameni ai vremii”. Printre ei era și Bivolaru. Nu-mi mai amintesc cine erau ceilalți cinci. Poate că informația primită până acolo fusese suficientă.`,
  
      `Dar domnul nu terminase.`,
  
      `Mi-a spus că soția lui este doctoriță. Până aici, nimic care să necesite instrucțiuni speciale.`,
  
      `Apoi au venit instrucțiunile:`,
  
      `— Dacă vin cu soția aici, să vă prefaceți că nu mă cunoașteți.`,
  
      `M-am uitat la el.`,
  
      `N-am întrebat de ce.`,
  
      `Există întrebări care aduc răspunsuri și întrebări care deschid portaluri. Am decis că nu aveam nevoie de portalul acela.`,
  
      `Am reținut însă protocolul:`,
  
      `Domn singur: ne cunoaștem.`,
  
      `Domn cu soția doctoriță: nu ne-am văzut în viața noastră.`,
  
      `Din fericire, situația nu s-a prezentat și n-am fost nevoită să-mi testez talentul actoricesc.`,
  
      `În schimb, omul a trecut la analiza activității mele editoriale. Sibiul, mi-a spus, era slab. Dacă voiam târguri mai bune, să urmăresc Clujul, Brașovul și Bucureștiul. Bookfest, mai ales.`,
  
      `Apoi mi-a explicat ce îmi lipsea cu adevărat: o celebritate. Și un scandal.`,
  
      `— Dar în sens bun, a precizat. Ca să afle lumea de dumneavoastră.`,
  
      `Am privit cele nouă cărți de pe masă.`,
  
      `Până atunci, strategia mea de marketing presupusese postări pe Facebook, câteva grupuri locale, cărți de vizită, două plăcuțe cu QR și un roll-up de doi metri. În plus, pornisem de la presupunerea destul de rezonabilă că oamenii care vin la un târg de carte ar putea dori să cumpere cărți.`,
  
      `Evident, îmi lipseau celebritatea și scandalul.`,
  
      `La plecare mi-a lăsat o carte de vizită. N-a cumpărat nimic.`,
  
      `Dar am rămas cu informații despre Maria Magdalena, recomandări pentru următoarele târguri, o strategie de PR și responsabilitatea neașteptată de a nu-l recunoaște în anumite condiții conjugale.`,
  
      `Pentru un om pe care abia îl cunoscusem, relația noastră devenise surprinzător de complicată.`,
  
      `***`,
  
      `*Cei pe care nu i-am cunoscut*`,
  
      `Desigur, nu toți cei care au trecut prin fața mesei mele au devenit povești. Au fost mult mai mulți pe care nu i-am cunoscut niciodată.`,
  
      `Unii încetineau suficient cât să citească titlurile. Alții puneau mâna pe o carte, o întorceau, o răsfoiau câteva secunde și o așezau la loc. Unii ajungeau la plăcuța cu QR, vedeau prețul de 55 de lei și plecau mai departe.`,
  
      `Am văzut privirea aceea de suficiente ori cât s-o recunosc.`,
  
      `Nu am schimbat prețul. Pe site, cărțile mele costă între 60 și 70 de lei. Pentru târg hotărâsem ca toate cele nouă titluri să aibă același preț: 55 de lei. Mai jos de atât nu voiam să cobor.`,
  
      `Am lăsat oamenilor dreptul să considere că e prea mult și mi-am păstrat dreptul de a considera că nu este.`,
  
      `Au fost și oameni care aproape au cumpărat. Țineau cartea în mână. Întrebau. Povesteam. Uneori ajungeam până foarte aproape de momentul plății.`,
  
      `Apoi venea:`,
  
      `— Am cumpărat deja prea multe cărți. Vă caut pe site.`,
  
      `Poate că m-au căutat. Poate că nu.`,
  
      `Există oameni cărora nu le voi afla niciodată continuarea.`,
  
      `Și plata însăși a fost un mic studiu antropologic. Eu venisem pregătită cu QR-uri frumoase, așezate la vedere, convinsă că simplificasem impecabil lucrurile. Românii nu păreau la fel de entuziasmați de invenția mea.`,
  
      `Unii scanau și plăteau fără probleme. Pentru alții era prea complicat. Uneori telefonul nu coopera. Alteori omul avea doar cash. Alteori QR-ul devenea exact obstacolul dintre „o vreau” și „poate data viitoare”.`,
  
      `Am început să mă gândesc foarte serios la un POS.`,
  
      `Și, în tot timpul ăsta, în raza mea vizuală erau vecinii de stand.`,
  
      `Hectarele. Camionul. Cărțile care plecau. Oamenii care așteptau la coadă ca să plătească.`,
  
      `Iar eu, din spatele celor nouă titluri ale mele, îi mai priveam din când în când. În prima zi în care vânzările nu mergeau cum voiam, gândirea mea editorială ajunsese, după cum spuneam, la forma ei cea mai pură:`,
  
      `„Da' ăștia de ce vând și eu nu?”`,
  
      `Acum cred că întrebarea era greșită.`,
  
      `Un târg nu îți spune doar câte cărți vinzi. Îți arată ce carte aleg oamenii când toate cărțile tale au, pentru prima dată, aceeași șansă.`,
  
      `Dar, după câteva zile în spatele acelei mese, am descoperit că îți arată și altceva.`,
  
      `Eu venisem cu nouă cărți pline de oameni pe care îi întâlnisem prin lume. Pentru câteva zile, n-am mai călătorit eu.`,
  
      `Am stat pe loc.`,
  
      `În Piața Mare, în spatele unei mese.`,
  
      `Și lumea a venit la mine.`,
  
      `Abia acum îmi dau seama că scena asta exista deja într-una dintre cărțile de pe masă.`,
  
      `În Maya, Bro și Hakuna Matata, scrisesem despre Fahad:`,
  
      `„El stă într-un loc și lasă lumea să vină la el.`,
  
      `Eu fac invers: merg spre oamenii ca el.”`,
  
      `La Sibiu, pentru patru zile, lucrurile s-au inversat.`,
  
      `Eu am fost Fahad.`,
  
      `Am stat într-un loc și am lăsat lumea să vină la mine.`,
  
      `Și a venit.`,
  
      `Cu China din 1977. Cu Vietnamul de peste zece zile. Cu o comă și un divorț. Cu Cabala. Cu Maria Magdalena. Cu bani și iubire. Cu un aparat foto și un câine. Cu o sticlă de apă plată în mâna potrivită. Cu un șef care avea deja de toate. Cu un „revin” respectat și cu altul uitat.`,
  
      `Unii au luat câte o carte.`,
  
      `Alții n-au cumpărat nimic.`,
  
      `Dar aproape fiecare a lăsat ceva.`,
  
      `Când am ajuns acasă și am desfăcut cutiile, am făcut inventarul. Cel puțin un exemplar din fiecare dintre cele nouă titluri plecase mai departe.`,
  
      `Contabil, primul meu Gaudeamus a ieșit pe minus.`,
  
      `Dar venisem la Gaudeamus să vând cărți.`,
  
      `Am vândut.`,
  
      `Și lucrul cel mai interesant pe care l-am luat cu mine n-a încăput în nicio cutie.`,
  
      `Au fost oamenii care s-au oprit la masa mea.`,
    ],
  },
  
{
  slug: "cartea-care-a-traversat-continente-ca-sa-si-intalneasca-personajele",
  title: "Cartea care a traversat continente ca să-și întâlnească personajele",
  excerpt: "Am plecat din România cu cincisprezece exemplare ale unei cărți scrise în India, hotărâtă să le dăruiesc oamenilor care făcuseră parte din poveste. Un drum de optsprezece ore până în Goa, o surpriză pentru Fahad și o întâlnire neașteptată cu Alina aveau să schimbe tot ce plănuisem. Din această aventură s-a născut și SPECIAL DELIVERY, primul meu scurtmetraj realizat cu ajutorul AI.",
  date: "2026-11-07",
  author: "Mida Malena",
  tags: [
    "Midaway",
    "India",
    "Goa",
    "calatorii",
    "calatorie solo",
    "Maya Bro si Hakuna Matata",
    "SPECIAL DELIVERY",
    "inteligenta artificiala",
    "PixVerse",
    "carti"
  ],
  cover: "/assets/blog/cartea-care-a-traversat-continente.png",
  lang: "ro",
  minutes: 19,
  content: [
    `O poveste adevărată despre o carte, cincisprezece exemplare în rucsac și o surpriză pe care nu aș fi putut-o plănui.`,

    `*Cartea începută în Goa*`,

{ type: "paragraph", parts: [{ text: "„Maya, Bro și Hakuna Matata”", href: "https://midaway.ro/carti/maya-bro-si-hakuna-matata-ro", kind: "external" }, { text: " s-a născut într-o noapte ploioasă, în Goa, după o zi absolut imposibilă. Cine a citit cartea știe despre ce vorbesc. Cine n-a citit-o va descoperi întreaga întâmplare în paginile ei." }] },

    `Totul a început de la o vacă. Da, ai citit bine. O vacă.`,

    `Se oprise în portița cafenelei lui Cesare și mă privea. Nu știu ce intenții avea, dar întâlnirea noastră a avut consecințe literare neașteptate. Primul titlu al manuscrisului a fost „Maya, Bro și o vacă”. L-am schimbat mai târziu, în Panaji, după ce am ajuns la hostelul lui Fahad. La recepție era o plăcuță maro din lemn, cu „Hakuna Matata” sculptat în ea. Fahad o adusese din Africa, iar expresia avea să-și găsească locul în carte și în titlu. Când am plecat, el știa deja că urma să o folosesc în manuscris.`,

    `Până să ajung însă în Goa, India îmi oferise deja suficiente întâmplări memorabile.`,

    `Prima mea călătorie în India a durat 85 de zile. Am parcurs 6.500 de kilometri, am trecut prin 11 regiuni administrative și prin 30 de orașe. Adunasem material pentru mai multe cărți, cum fac de obicei când călătoresc și scriu. În Goa, am făcut ceva diferit: am deschis un document alb și am început să scriu la cald, în timp ce povestea încă se desfășura.`,

    `Nu știam cine avea să intre în carte și nici cum se va termina. Știam doar că voiam să notez ce trăiam, înainte ca întâmplările să se așeze în amintiri. Am continuat să călătoresc, să întâlnesc oameni și să adaug pagini. În ele am pus întâmplările din India așa cum le trăiam, împreună cu dialogurile Mayei și ale lui Bro, alter ego-ul ei interior. Bro este personajul cărții – singurul care avea voie să mă ironizeze.`,

    `Nu era prima carte pe care o scriam, ci prima pe care o scriam în timp ce o trăiam. Am scris prima pagină pe 19 iunie. Pe 30 iulie, chiar în ziua în care m-am întors din India, exemplarele tipărite ajunseseră deja acasă, la mama. Pe 22 august am lansat cartea la Gaudeamus Sibiu. Când mă uitam la cât de repede se legaseră toate, aveam impresia că și ea își găsise singură traseul.`,

    `Spre finalul cărții, Fahad devenise unul dintre personajele ei. După ce plecasem din Panaji, mi-a scris că speră să ne revedem. I-am răspuns că poate mă voi întoarce într-o zi cu o carte în care va apărea numele lui. Mesajul lui, „Hope to Meet U Again”, a devenit titlul capitolului 12, iar „The Energy U Carry” a rămas titlul epilogului. După revenirea în România, am păstrat legătura cu oamenii întâlniți în India, iar schimbul acela de mesaje a rămas cu mine.`,

    `Mi-am transformat promisiunea făcută lui Fahad într-o provocare personală: să nu mă întorc în India fără cartea în engleză. Voiam să-i surprind pe oamenii care contribuiseră la existența cărții, oferindu-le câte un exemplar cu dedicație.`,

    `Traducerea nu am făcut-o eu – engleza mea e în continuare „de baltă”, iar meritele nu mi le-aș putea atribui. Fiica mea cea mică, aflată într-un program de voluntariat, a tradus-o la timp, după câteva rugăminți de-ale mele. Cu două zile înainte să plec, exemplarele au sosit de la tipar. Comandasem cincisprezece.`,

    `Nu pentru o lansare, nu pentru vânzare și nici pentru vreun eveniment editorial. Voiam să le dăruiesc oamenilor care făcuseră parte din poveste și fără de care cartea nu ar fi existat în forma ei de astăzi: Fahad, Srushti, Cesare, Surya, Safi și ceilalți. Era felul meu de a le mulțumi.`,

    `Așa am pornit a doua oară spre India, cu cărțile în bagaj. Din București am mers treisprezece ore cu FlixBus până la Istanbul, apoi am zburat spre Bahrain și, de acolo, spre Bangalore. Drumul exemplarelor avea să continue cu autobuzul de noapte spre Goa.`,

    `*Cincisprezece cărți în rucsac*`,

    `Ajunsesem în Bangalore și stăteam la Ranga și Shobha, doi prieteni pe care îi cunoscusem printr-un prieten comun și care mă invitaseră la ei acasă. Ei nu aveau nicio legătură cu cartea. Oamenii despre care scrisesem – cei din Fort Kochi, Mangalore, Gokarna, Palolem și Panaji – știau că mă întorsesem în India, dar nu știau că aveam exemplarele cu mine. Surpriza o păstrasem pentru ei și eram nerăbdătoare să le văd privirile când primeau cărțile în engleză, cu numele lor în pagini.`,

    `Planul era să încep din Fort Kochi, de la Safi, și să las Panaji pentru mai târziu. Dacă tot ajungeam în Goa, voiam să stau acolo măcar o lună. Lucram deja la o nouă carte despre India și îmi propusesem să-mi ofer timp și un loc de lucru cu vedere la mare.`,

    `Cu vreo trei zile înainte să mă hotărăsc să plec brusc spre Goa, Fahad mi-a trimis două mesaje: „Translate this into English” și „Is the English version released?”. I-am răspuns: „Not yet.” Nu știu de ce, dar întrebarea lui despre ediția în engleză mi s-a părut un semn.`,

    `Am hotărât să schimb traseul și să merg direct în Panaji, fără să-l anunț. Nici măcar nu știam dacă Fahad se afla în Goa sau dacă era plecat într-o călătorie. Nu am vrut să întreb, fiindcă aș fi stricat surpriza.`,

    `Ranga și Shobha nu erau deloc încântați de hotărârea mea.`,

    `— De ce nu mai stai? Abia ai ajuns!`,

    `Le-am spus că trebuia să ajung până duminică în Panaji. Luni era prea târziu. Nu știam de ce mă agățasem atât de tare de ziua aceea. Orice argument aduceau, eu reveneam la aceeași idee: trebuia să ajung duminică. Până la urmă, deși nu erau de acord cu plecarea mea, mi-au cumpărat biletul.`,

    `Vineri, la ora 19:00, Ranga și Shobha m-au dus la stația de autobuz printr-o ploaie infernală și un blocaj îngrozitor. Aveam în plan să trecem și pe la o zi de naștere, dar pierduserăm deja prea mult timp în ambuteiaj. Am decis să mergem direct la stație, ca să nu pierd autobuzul. Eram toți trei acolo când a venit mesajul: operatorul anulase cursa.`,

    `Am început să râd. Ranga mi-a spus că nu mai întâlnise așa ceva și m-a întrebat dacă nu eram supărată.`,

    `— Nu. Dacă trebuie să ajung, o să ajung, i-am răspuns.`,

    `Am mers la agenție și am mutat biletul pentru seara următoare, sâmbătă, la ora șase. După toată aventura, chiar dacă era târziu, am ajuns și la aniversarea aceea.`,

    `A doua zi, Ranga a făcut un adevărat raliu pe străzile blocate de aceeași ploaie, ca să mă ducă din nou la autobuz. L-a sunat pe șofer și l-a rugat să mă aștepte. La 18:10 am urcat în autobuzul spre Goa, după ce i-am îmbrățișat pe amândoi.`,

    `Autobuzul m-a lăsat în Panaji duminică, la prânz, după optsprezece ore de drum. Nu știam dacă Fahad era acolo. Putea fi plecat. Nici cazare nu-mi rezervasem la hostel, ca să nu dau de gol surpriza. Mă dădusem peste cap pentru o voce mică din cap care îmi spusese doar atât: du-te acum. Trebuie să ajungi până duminică.`,

    `Am ajuns nemâncată, transpirată, dar întreagă. Am mers un kilometru pe jos până la hostel. Aveam nevoie să mă mișc puțin după atâtea ore în autobuz. Abia atunci mi-am îngăduit să mă întreb: oare era Fahad acolo sau avea să-mi facă el mie surpriza să nu fie?`,

    `Am avut noroc. Fata de la recepție mi-a spus că era la shop. Și era.`,

    `Când m-a văzut, Fahad m-a îmbrățișat și mi-a spus:`,

    `— Oh my God! Ești aici? Credeam că ești în Bangalore!`,

    `Teoretic, acolo ar fi trebuit să fiu. Practic, tocmai traversasem jumătate din sudul Indiei cu cincisprezece exemplare în rucsac.`,

    `Alături de el se afla Alina, o tânără din Moldova.`,

    `*Revederea din Panaji*`,

    `Alina se întorsese la shopul lui Fahad ca să-l roage să-i strâmteze o rochie cumpărată de acolo. Îi era puțin largă, iar eu am ajuns exact când discutau despre asta. Eram prea entuziasmată de sosirea mea ca să mai observ multe în jur.`,

    `Fahad m-a prezentat Alinei:`,

    `— Ea este Maya, din România.`,

    `Alina i-a spus:`,

    `— Știi, noi două vorbim aceeași limbă.`,

    `Deși aveam aceeași limbă maternă, ne venea greu să trecem la română; parcă ne era mai firesc să continuăm în engleză.`,

    `După alte câteva schimburi de replici și zâmbete, Fahad mi-a propus să ieșim din magazin. Între timp, chemase pe cineva să-l înlocuiască, iar trei clienți așteptau să intre. Ne-am mutat la hostel, pe același coridor alb unde vorbiserăm prima dată. De data aceasta aveam ce povesti.`,

    `Fahad m-a întrebat dacă mâncasem și mi-a spus că urma să mergem împreună la masă. Nici el nu mâncase și era aproape ora unu. Alina a revenit la hostel și ni s-a alăturat. Fahad a invitat-o și pe ea, dar își făcuse deja planuri cu alte două fete de la hostel. Mi-a spus că a doua zi urma să plece spre Palolem.`,

    `— Vai, nu trebuie să ajungi în Palolem fără să-mi citești cartea, i-am spus.`,

    `Alina zisese că era curioasă să o citească, așa că m-am dus repede în cameră să-i aduc un exemplar. Fahad îmi rezervase un pat într-o cameră cu patru locuri și am descoperit că Alina era colega mea de cameră. Mi-a spus că nu s-ar fi gândit să întâlnească o româncă în Goa și să mai împartă și camera cu ea.`,

    `I-am oferit cartea cadou. Alina a luat-o și a plecat să-și continue programul. Seara, când s-a întors, am mai stat puțin de vorbă. Venea din Nepal și se îndrepta spre Kerala, unde voia să ajungă la un centru de meditație. Era curioasă să citească volumul. Apoi s-a culcat.`,

    `Dimineața am mai povestit puțin și am îmbrățișat-o la plecare. Credeam că nu aveam să ne mai revedem. Eu urma să mai stau două zile în Panaji, apoi să plec spre Agonda, unde voiam să caut o cameră pentru o lună. Doar după ce a plecat am realizat că nu-i scrisesem nicio dedicație pe carte.`,

    `În dimineața în care am plecat spre Agonda, Fahad mi-a spus:`,

    `— Ai scris prea multe despre mine. Ai exagerat.`,

    `Avea dreptate. Scrisesem mult despre el. Cartea era delicioasă oricum.`,

    `Fahad m-a dus cu scuterul la autogară, deși peste câteva minute trebuia să intre într-o conferință online. Mi-a spus că, dacă rămâneam o lună în Agonda, venea să mă viziteze. Nu mai fusese pe plaja aceea de vreo cinci ani.`,

    `Am pornit spre Agonda cu trei autobuze de schimbat. Când am ajuns, nu aveam semnal. Cartela mea părea moartă. Am cercetat câteva cazări, apoi m-am oprit la o cafenea, unde am aflat că Airtel nu funcționa în zonă. Cazările miroseau a mucegai și niciuna nu-mi plăcuse.`,

    `M-am gândit la luna mea lângă plajă, la camera privată în care urma să scriu, la vizita lui Fahad și la toate planurile pe care mi le făcusem. Apoi mi-am spus:`,

    `— Plec.`,

    `Rezistasem în Agonda doar o oră.`,

    `*La doi metri, în Palolem*`,

    `Palolem era aproape, iar eu voiam să ajung la Cesare. Data trecută îmi spusese să mă întorc în octombrie și că avea să-mi găsească o cameră. Am luat un tuk-tuk și am pornit într-acolo.`,

    `La cafeneaua lui mi-am comandat o salată cu ton și o limonadă. Eram flămândă. Cesare nu era acolo, dar angajatul lui mă recunoscuse. Eram sigură că îl anunțase deja și că urma să apară. Cât așteptam, mi-am făcut un selfie în oglinda uriașă, l-am pus la story și am marcat locația. Mă bucuram să fiu din nou în locul unde începuse povestea cărții. Într-un fel, nici nu-mi venea să cred că eram chiar acolo.`,

    `Atunci am primit mesajul Alinei:`,

    `— Sunt la doi metri de tine.`,

    `În următorul minut era de cealaltă parte a gardului cafenelei și îmi făcea cu mâna. Nici nu apucasem să-i răspund. A ajuns la masa mea chiar în clipa în care Cesare a apărut cu mașina. O sincronizare pe care n-aș fi știut s-o regizez. Și Cesare era surprins că mă întorsesem.`,

    `— Am venit să-ți aduc un cadou, i-am spus.`,

    `Când i-am dat cartea lui Cesare, Alina mi-a făcut o fotografie. La Fahad nu fusese nimeni pe fază să surprindă momentul. Acum era.`,

    `Cesare m-a întrebat dacă aveam cazare. Nu aveam. Nu plănuisem să ajung în Palolem în ziua aceea. Apartamentul în care stătusem data trecută nu era liber, dar mi-a oferit altul, pe care îl puteam ocupa două săptămâni. După aceea urma să fie ocupat de următorii oaspeți. În sufletul meu sperasem să-l primesc pe același, dar n-a fost să fie.`,

    `Am rămas la cafenea cu Alina, la povești, vreo patru ore. Ea a plecat spre cazarea ei, iar eu am urcat să-mi preiau apartamentul târziu, după ora 20:30. Alina urma să plece a doua zi spre Gokarna, la ora 17:00; își cumpărase biletul înainte să ajung eu. Eu încă nu mă hotărâsem ce să fac mai departe.`,

    `Noul apartament era departe de ce mi-aș fi dorit. Nu mai stătuse nimeni acolo de mult; salteaua era prea tare, iar locul mi s-a părut o „crescătorie de păianjeni”. Nu simțeam că acolo era locul meu. Am rămas o singură noapte în Palolem.`,

    `A doua zi, la micul dejun, Alina m-a văzut cu bagajul după mine și m-a întrebat:`,

    `— Și acum, unde mergi?`,

    `— Unde mergi tu, acolo merg și eu.`,

    `Hotărârea era luată. Alina mi-a dăruit o agendă din piele, cumpărată în Franța. O purta de câteva luni în rucsac și mi-a spus că nu voia s-o dea „oricui”.`,

    `Abia atunci, în Palolem, am înțeles de ce mă încăpățânasem să ajung în Panaji până duminică. Dacă aș fi ajuns luni, Alina ar fi plecat deja spre Palolem și n-aș mai fi întâlnit-o la hostel, înainte să pornească mai departe.`,

    `Alina avea bilet online pentru autobuzul privat spre Gokarna, cumpărat cu 500 de rupii. Eu nu aveam bilet. Cei trei băieți care se ocupau de autobuz mi-au spus că nu mă puteau lua fără rezervare online. Alina a insistat, s-a dus după unul dintre ei și l-a bătut la cap până când acesta s-a întors să discute cu ceilalți. S-au sfătuit între ei, apoi ne-au spus să urcăm.`,

    `— Cât? am întrebat.`,

    `— O mie de rupii, mi-a răspuns singurul dintre ei care vorbea engleză.`,

    `— Nu, nu, e prea mult. Eu am dat cam 120 de rupii pe tren, în sens invers.`,

    `Alina le-a spus că ea plătise 500 pentru biletul online. M-am întors spre ea:`,

    `— Lasă, Alina. Vin mâine cu trenul. E mai ieftin.`,

    `Am îmbrățișat-o și le-am spus și lor că trenul costa mai puțin. Atunci au acceptat 500 de rupii. I-am dat banii pe ascuns, după o perdea. Mi-am închipuit că omul nu voia să fie văzut de camerele de supraveghere.`,

    `În timp ce Alina urca, același bărbat i-a spus:`,

    `— Aici nu ești în țara ta.`,

    `Nici eu nu eram în țara mea. Până la urmă, am urcat și am ajuns amândouă la Gokarna. A fost prima zi în care am râs pe săturate. Aveau să urmeze și altele.`,

    `În carte, traseul merge de la Fort Kochi la Mangalore, apoi la Gokarna, Palolem și Panaji. Povestea noastră s-a desfășurat în sens invers: ne-am întâlnit prima dată în Panaji, ne-am regăsit întâmplător în Palolem, apoi am mers împreună spre Gokarna, Mangalore și Fort Kochi. Ne-am despărțit aproape de Kollam, după ce am plecat împreună din Kochi.`,

    `De la reîntâlnirea din Palolem până la Fort Kochi, traseul a cuprins unsprezece nopți: una în Palolem, patru în Gokarna, două în Mangalore și patru în Fort Kochi. În afară de cele două nopți din Mangalore, când am împărțit din nou camera, am stat în cazări separate. În Gokarna, eram la doi kilometri una de cealaltă.`,

    `În zilele acelea am râs, am bârfit, am probat haine, am mers la cinema, am călătorit cu trenul la „second class”, am băut cafele și am mâncat împreună. Pentru o vreme, eu am fost cu adevărat „Maya”.`,

    `Eu credeam că merg în Goa să-i fac o surpriză lui Fahad, dar nu știam că viața îmi pregătise una mie. Plecasem din România cu cincisprezece exemplare ale unei cărți în care scrisesem despre oamenii întâlniți în India. Unul dintre ele ajunsese la Alina, o femeie care nu făcuse parte din povestea tipărită, dar alături de care aveam să trăiesc o alta. Am și fotografii – multe, cu Alina. Poate că povestea lor va ajunge cândva într-o altă carte.`,

    `Așa îi răspunde Bro Mayei în „Maya, Bro și Hakuna Matata”:`,

    `MAYA: — Am poze.`,
    `BRO: — Exact. Capitolul se apără singur.`,

    `---`,

    `*SPECIAL DELIVERY – Un minut de film, câte trei-patru secunde pe rând*`,

    `Când am început să mă gândesc la primul meu filmuleț realizat cu ajutorul inteligenței artificiale, întâlnirea cu Fahad mi s-a părut alegerea firească. Aveam în minte drumul de optsprezece ore, surpriza de la magazin și cartea pe care o adusesem din România, așa că am hotărât să recreez momentul folosind imagini generate și animate cu AI. Pe măsură ce lucram la el, mi-am dat seama că momentul nu putea fi desprins de drumul care mă adusese acolo. Filmulețul reconstituie întâlnirea; articolul spune povestea din spatele ei.`,

    `În film, Fahad mă întreabă: „I thought you were in Bangalore!” Maya îi răspunde: „Not even Amazon offers delivery…” – iar replica se încheie în cadrul următor: „…with the author included in the package!” A trebuit s-o împart în două, fiindcă nu încăpea într-un singur clip de patru secunde. Spre deosebire de surpriza lui Fahad, care a fost cât se poate de reală, replica despre Amazon am inventat-o pentru film.`,

    `Îmi închipuiam că partea grea va fi să găsesc imaginile potrivite. Nu știam încă de câte ori avea să se schimbe chipul Mayei, ce obiecte noi urmau să apară în cadru și câtă răbdare putea încăpea într-un clip de trei-patru secunde.`,

    `Partea creativă din mine a spus: de ce nu? Partea economică a adăugat o condiție: să fie gratis. Am deschis în ChatGPT un chat nou și l-am numit „Special Delivery, primul meu film cu AI. Gratis”. Titlul era poate puțin pompos, dar berbecul din mine avea deja răspunsul: de ce să nu încerc?`,

    `Am început cu întrebarea firească: Pot să fac un film cap-coadă cu AI, fără să plătesc? ChatGPT mi-a răspuns că da și mi-a dat o listă de platforme, pași și linkuri. Am încercat câteva. Unele îmi ofereau doar un clip de probă, după care apărea invitația de a cumpăra un abonament. Altele îmi cereau să mă abonez înainte să pot converti prima imagine. La una dintre platforme, primul cadru reda surprinzător de bine trăsăturile mele, dar după primul clip a apărut același îndemn la abonare. Am continuat să caut.`,

    `Între timp, aveam deja imaginile de referință, promptul și aproape toate scenele gândite. Abia atunci am început să înțeleg că fiecare scenă urma să fie generată separat, în fragmente de câteva secunde.`,

    `La PixVerse am găsit o soluție care mi-a permis să continui fără să cumpăr un abonament: în perioada în care am lucrat la film, contul primea zilnic 30 de credite la accesare. Am testat și ce se întâmpla dacă nu le foloseam: nu se cumulau cu cele de a doua zi. Primeam tot 30, cu care puteam genera un singur clip de aproximativ trei-patru secunde.`,

    `— Putem construi filmul cadru cu cadru: câte un clip scurt pe zi, mi-a explicat ChatGPT.`,

    `Planul părea simplu până când AI-ul începea să improvizeze. Uneori nu păstra aceleași trăsături ale feței de la un cadru la altul. Alteori modifica obiectele, schimba poziția personajelor sau adăuga mișcări pe care nu le cerusem. Aproape jumătate dintre fragmentele generate au rămas în afara montajului. Pentru unele scene a trebuit să aștept o nouă zi, să refac imaginea de referință și să încerc din nou.`,

    `— Nu mai cerem prea multe acțiuni într-un clip de patru secunde, mi-a spus ChatGPT. Altfel, generatorul începe să improvizeze.`,

    `Improvizația lui avea uneori propriul program. Într-o scenă, Maya trebuia să ajungă la Panaji la prânz, după cele optsprezece ore de autobuz. ChatGPT a observat problema:`,

    `— Ora douăsprezece, Panaji, Goa. Fără lumină de răsărit: Maya ajunsese la prânz.`,

    `A trebuit să învăț să simplific scenele și să aleg cu grijă imaginea de pornire. Dacă imaginea statică nu semăna cu mine, animația nu avea cum să repare continuitatea. Iar dacă o secvență pornea de la o imagine greșită, nu avea rost să cheltuiesc următoarele 30 de credite încercând s-o salvez.`,

    `La final, filmulețul avea aproximativ un minut și era alcătuit din vreo cincisprezece cadre. Nu fiecare detaliu rămăsese identic, iar sunetele generate nu aveau întotdeauna același volum de la o scenă la alta. Am păstrat cadrele care funcționau și am acceptat că unele ornamente se schimbaseră pe drum.`,

    `Așa a ieșit primul meu filmuleț realizat cu ajutorul AI, fără să cumpăr credite sau un abonament pentru generarea clipurilor. Nu a fost doar o succesiune de imagini puse una după alta, ci un exercițiu de răbdare: să construiesc o scenă, s-o verific, să renunț la ce nu se potrivea și să revin a doua zi.`,

    `I-am spus „SPECIAL DELIVERY”, pentru că exact asta fusese călătoria mea spre Panaji: o livrare personală, fără confirmarea destinatarului și cu autoarea inclusă în pachet.`,

    `Filmul este o reconstituire realizată cu ajutorul AI, pornind de la întâmplări reale. Doar la final, într-un singur cadru, apar fotografii reale din călătoria mea cu Alina. Dincolo de toate încercările de a recrea un moment, partea cea mai frumoasă a poveștii rămâne cea pe care n-am avut nevoie s-o inventez.`,
 
{ type: "paragraph", parts: [{ text: "Urmărește SPECIAL DELIVERY", href: "https://youtu.be/JOJ19vlR_2M", kind: "external" }] },

    `„Maya, Bro și Hakuna Matata” – o carte scrisă în India, în timp ce întâmplările care au inspirat-o încă se desfășurau.`,
  
{ type: "paragraph", parts: [{ text: "Maya, Bro și Hakuna Matata | Mida Malena", href: "https://midaway.ro/carti/maya-bro-si-hakuna-matata-ro", kind: "external" }] },
   
  ],
},

  
{
  slug: "the-book-that-crossed-continents-to-meet-its-characters",
  title: "The Book That Crossed Continents to Meet Its Characters",
  excerpt: "I left Romania with fifteen copies of a book I had written in India, determined to give them to the people who had become part of its story. An eighteen-hour journey to Goa, a surprise for Fahad, and an unexpected encounter with Alina would change everything I had planned. That adventure also inspired SPECIAL DELIVERY, my first short film created with the help of AI.",
  date: "2026-11-07",
  author: "Mida Malena",
  tags: [
    "Midaway",
    "India",
    "Goa",
    "travel",
    "solo travel",
    "Maya Bro & Hakuna Matata",
    "SPECIAL DELIVERY",
    "artificial intelligence",
    "PixVerse",
    "books",
  ],
  cover: "/assets/blog/cartea-care-a-traversat-continente.png",
  lang: "en",
  minutes: 19,
  content: [
    
    `A true story about a book, fifteen copies in a backpack, and a surprise I could never have planned.`,

    `*The Book That Began in Goa*`,

    { type: "paragraph", parts: [{ text: "“Maya, Bro & Hakuna Matata”", href: "https://midaway.ro/carti/maya-bro-and-hakuna-matata-en", kind: "external" }, { text: " was born on a rainy night in Goa, after one of those days that seem determined to test you. Those who have read the book know exactly what I'm talking about. Those who haven't will find the whole story waiting for them inside its pages." }] },

    `It all started with a cow. Yes, you read that right. A cow.`,

    `She had stopped in the narrow entrance to Cesare's café and was staring straight at me. I have no idea what she had in mind, but our encounter had some unexpected literary consequences. I'd originally called the manuscript “Maya, Bro and a Cow”. I changed it later, in Panaji, after arriving at Fahad's hostel. At reception, there was a brown wooden plaque with “Hakuna Matata” carved into it. Fahad had brought it back from Africa, and those words would eventually find their way into both the book and its title. By the time I left, he already knew I intended to use them in the manuscript.`,

    `But long before I reached Goa, India had already given me more than enough memorable experiences.`,

    `My first journey through India lasted 85 days. I covered 6,500 kilometres, travelled through 11 administrative regions, and visited 30 cities. I had gathered enough material for several books, as I usually do when I travel and write. But in Goa, I did something different: I opened a blank document and began writing in the heat of the moment, while the story was still unfolding around me.`,

    `I had no idea who would find their way into the book, or how it would end. All I knew was that I wanted to capture what I was experiencing before those moments settled into memories. I kept travelling, meeting people, and adding pages. I filled them with the events as they unfolded, alongside the conversations between Maya and Bro, her alter ego. Bro is a character in the book – the only one allowed to make fun of me.`,

    `It wasn't the first book I'd written. It was the first one I wrote while living the story itself. I wrote the opening page on June 19. By July 30, the very day I returned from India, the printed copies had already arrived at my mother's house. On August 22, I launched the book at the Gaudeamus Book Fair in Sibiu. Looking back at how quickly everything had fallen into place, it felt as though the book had found its own path.`,

    `Towards the end of the book, Fahad had become one of its characters. After I left Panaji, he sent me a message saying he hoped we would meet again. I replied that perhaps one day I would come back with a book that had his name in it. His message, “Hope to Meet U Again”, became the title of Chapter 12, while “The Energy U Carry” became the title of the epilogue. After returning to Romania, I stayed in touch with the people I had met in India, and that exchange of messages stayed with me.`,

    `I turned my promise to Fahad into a personal challenge: I would not return to India without the English edition. I wanted to surprise the people who had helped bring the book into existence by giving each of them a personally inscribed copy.`,

    `I didn't translate it myself – my English is still rather hopeless, and I certainly couldn't take the credit. My youngest daughter was volunteering at the time, but after a little persuasion on my part, she managed to finish the translation. Two days before my departure, the printed copies arrived. I had ordered fifteen.`,

    `Not for a launch, not to sell, and not for any literary event. I wanted to give them to the people who had become part of the story, the people without whom the book would never have taken the shape it has today: Fahad, Srushti, Cesare, Surya, Safi, and the others. It was my way of saying thank you.`,

    `And so I set off for India a second time, with the books in my luggage. From Bucharest, I spent thirteen hours on a FlixBus to Istanbul, then flew to Bahrain and onwards to Bangalore. The books' journey would continue on an overnight bus to Goa.`,

    
    `*Fifteen Books in a Backpack*`,

    `I was in Bangalore, staying with Ranga and Shobha, whom I'd met through a mutual friend and who had invited me to stay with them. They had nothing to do with the book. The people I had written about – those in Fort Kochi, Mangalore, Gokarna, Palolem, and Panaji – knew I was back in India, but they had no idea I had brought copies with me. I'd kept the surprise for them, and I couldn't wait to see their faces when they received the English edition, with their names appearing in its pages.`,

    `I'd planned to start in Fort Kochi, with Safi, and leave Panaji for later. Since I was going to Goa anyway, I wanted to spend at least a month there. I was already working on another book about India and had promised myself some time to write, somewhere with a sea view.`,

    `About three days before my sudden decision to leave for Goa, Fahad sent me two messages: “Translate this into English” and “Is the English version released?”. I replied, “Not yet.” I don't know why, but his question about the English edition felt like a sign.`,

    `I decided to change my route and head straight to Panaji without telling him. I didn't even know whether Fahad was in Goa or away on a trip. I didn't want to ask, because that would have ruined the surprise.`,

    `Ranga and Shobha were not at all happy with my decision.`,

    `— Why don't you stay? You've only just arrived!`,

    `I told them I had to reach Panaji by Sunday. Monday would be too late. I couldn't explain why I was so determined to get there that particular day. Whatever arguments they came up with, I kept returning to the same thing: I had to get there on Sunday. In the end, although they weren't happy about my leaving, they bought me the bus ticket.`,

    `On Friday, at 7 p.m., Ranga and Shobha drove me to the bus station through torrential rain and horrendous traffic. We had planned to stop by a birthday party as well, but we had already lost far too much time in the traffic jam. We decided to go straight to the station so I wouldn't miss my bus. All three of us were there when the message arrived: the bus company had cancelled the trip.`,

    `I burst out laughing. Ranga said he had never seen anything like it and asked whether I wasn't upset.`,

    `— No. If I'm meant to get there, I'll get there, I replied.`,

    `We went to the booking office and changed my ticket to the following evening, Saturday, at six. After all that drama, even though it was late, we still made it to the birthday party.`,

    `The next day, Ranga raced through the traffic-clogged streets in the same pouring rain to get me to the bus. He called the driver and asked him to wait for me. At 6:10 p.m., after hugging them both, I finally climbed aboard the bus to Goa.`,

    `The bus dropped me off in Panaji at noon on Sunday, after eighteen hours on the road. I still had no idea whether Fahad was there. He could have been away. I hadn't even booked a bed at his hostel, afraid it might give the surprise away. I had gone to all that trouble because of a little voice in my head that kept telling me one thing: Go now. You have to get there by Sunday.`,

    `I arrived hungry and sweaty, but in one piece. I walked the kilometre to the hostel. After so many hours on the bus, I needed to stretch my legs. Only then did I allow myself to wonder: Was Fahad actually there, or was he about to surprise me by not being there at all?`,

    `Luckily, he was. The young woman at reception told me he was at the shop. And sure enough, there he was.`,

    `When Fahad saw me, he hugged me and exclaimed:`,

    `— Oh my God! You're here? I thought you were in Bangalore!`,

    `In theory, that's exactly where I should have been. In practice, I had just crossed half of southern India with fifteen copies of a book in my backpack.`,

    `Standing beside him was Alina, a young woman from Moldova.`,

    
    `*The Reunion in Panaji*`,

    `Alina had returned to Fahad's shop to ask him to take in a dress she had bought there. It was a little too loose, and I arrived just as they were discussing it. I was so excited to have finally arrived that I barely noticed anything else around me.`,

    `Fahad introduced me to Alina:`,

    `— This is Maya, from Romania.`,

    `Alina told him:`,

    `— You know, we speak the same language.`,

    `Although Romanian was our mother tongue, we found it strangely difficult to switch to it; somehow, continuing in English felt more natural.`,

    `After a little more conversation and a few smiles, Fahad suggested we step outside the shop. He had called someone to mind the shop, and three customers were waiting to come in. We moved to the hostel, to the same white corridor where we had first talked. This time, we had plenty to talk about.`,

    `Fahad asked whether I had eaten and said we would go for lunch together. He hadn't eaten either, and it was almost one o'clock. Alina returned to the hostel and joined our conversation. Fahad invited her along too, but she had already made plans with two other girls from the hostel. She told me she was leaving for Palolem the following day.`,

    `— Oh, you can't possibly go to Palolem without reading my book! I told her.`,

    `Alina had mentioned that she was curious to read it, so I hurried to my room to fetch her a copy. Fahad had reserved a bed for me in a four-bed dormitory, and I discovered that Alina was my roommate. She told me she would never have imagined meeting a Romanian woman in Goa, let alone sharing a room with her.`,

    `I gave her the book as a gift. Alina took it and went off to carry on with her day. That evening, when she returned, we chatted for a little while. She had come from Nepal and was heading towards Kerala, where she hoped to visit a meditation centre. She was curious to read the book. Then she went to sleep.`,

    `The next morning, we talked a little more and hugged goodbye. I thought we would never see each other again. I was planning to spend another two days in Panaji before heading to Agonda, where I wanted to find a room for a month. Only after she had left did I realise I hadn't written a personal inscription in her copy.`,

    `On the morning I left for Agonda, Fahad told me:`,

    `— You wrote too much about me. You exaggerated.`,

    `He was right. I'd written quite a lot about him. But it made for a delicious read.`,

    `Fahad took me to the bus station on his scooter, even though he was due to join an online conference in just a few minutes. He told me that if I stayed in Agonda for a month, he would come and visit. He hadn't been to that beach in about five years.`,

    `I set off for Agonda, changing buses three times along the way. When I arrived, I had no signal. My SIM card seemed completely dead. I looked at a few places to stay, then stopped at a café, where I discovered that Airtel wasn't working in the area. The rooms smelled of mould, and I hadn't liked a single one.`,

    `I thought about my month by the beach, the private room where I was supposed to write, Fahad's promised visit, and all the plans I had made. Then I told myself:`,

    `— I'm leaving.`,

    `I had lasted exactly one hour in Agonda.`,

    
    `*Two Metres Away, in Palolem*`,

    `Palolem was nearby, and I wanted to see Cesare. The last time we met, he had told me to come back in October and promised to find me a room. I hopped into a tuk-tuk and headed there.`,

    `At his café, I ordered a tuna salad and a lemonade. I was starving. Cesare wasn't there, but one of his employees recognised me. I was sure he had already let Cesare know I was back and that he would turn up soon. While I waited, I took a selfie in the enormous mirror, posted it on my Instagram story, and tagged the location. I was happy to be back in the place where the story of my book had begun. In a way, I could hardly believe I was really there.`,

    `Then I got a message from Alina:`,

    `— I'm two metres away from you.`,

    `A minute later, she was on the other side of the café fence, waving at me. I hadn't even had time to reply. She reached my table at the exact moment Cesare pulled up in his car. The kind of timing I could never have scripted. Cesare was surprised to see me back, too.`,

    `— I've come to bring you a present, I told him.`,

    `Alina took a photograph as I handed Cesare the book. No one had been there to capture the moment with Fahad. This time, there was.`,

    `Cesare asked whether I had somewhere to stay. I didn't. I hadn't planned to be in Palolem that day. The apartment I had stayed in last time wasn't available, but he offered me another one for two weeks. After that, the next guests would be arriving. Deep down, I had hoped to get the same apartment as before, but it wasn't meant to be.`,

    `Alina and I stayed at the café talking for about four hours. She went back to where she was staying, while I went upstairs to settle into my apartment, late in the evening, after 8:30 p.m. Alina was leaving for Gokarna the next day at 5 p.m.; she had bought her ticket before I arrived. I still hadn't decided what to do next.`,

    `The new apartment was a far cry from what I had hoped for. Nobody had stayed there in ages; the mattress was far too hard, and the place struck me as a spider farm. It didn't feel like the place for me. I spent just one night in Palolem.`,

    `The next morning, at breakfast, Alina spotted me with all my luggage and asked:`,

    `— So, where are you going now?`,

    `— Wherever you're going, that's where I'm going too.`,

    `The decision was made. Alina gave me a leather notebook she had bought in France. She had been carrying it around in her backpack for months and told me she hadn't wanted to give it to just anyone.`,

    `It was only then, in Palolem, that I understood why I had been so determined to reach Panaji by Sunday. If I had arrived on Monday, Alina would already have left for Palolem, and I would never have met her at the hostel before she continued her journey.`,

    `Alina had booked her ticket online for the private bus to Gokarna, paying 500 rupees. I had no ticket. The three men in charge of the bus told me they couldn't take me without an online reservation. Alina insisted, followed one of them, and wouldn't let up until he came back to talk it over with the others. They talked among themselves, then told us to get on.`,

    `— How much? I asked.`,

    `— One thousand rupees, replied the only one of them who spoke English.`,

    `— No, no, that's too much. I paid about 120 rupees for the train in the opposite direction.`,

    `Alina told them she had paid 500 for her online ticket. I turned to her:`,

    `— Never mind, Alina. I'll take the train tomorrow. It's cheaper.`,

    `I hugged her and told the men that the train cost less. That was when they agreed to 500 rupees. I handed over the money discreetly, behind a curtain. I assumed he didn't want to be seen on the security cameras.`,

    `As Alina was boarding, the same man told her:`,

    `— You're not in your own country here.`,

    `Neither was I. In the end, I climbed aboard too, and we both made it to Gokarna. It was the first day we laughed ourselves silly. There would be plenty more.`,

    `In the book, the journey runs from Fort Kochi to Mangalore, then Gokarna, Palolem, and Panaji. Our story unfolded in reverse: we first met in Panaji, found each other again by chance in Palolem, then travelled together through Gokarna and Mangalore to Fort Kochi. We parted ways near Kollam, after leaving Kochi together.`,

    `From our reunion in Palolem to Fort Kochi, our journey covered eleven nights: one in Palolem, four in Gokarna, two in Mangalore, and four in Fort Kochi. Apart from the two nights in Mangalore, when we shared a room again, we stayed in separate accommodation. In Gokarna, we were two kilometres apart.`,

    `During those days, we laughed, gossiped, tried on clothes, went to the cinema, travelled by train in second class, drank coffee, and ate together. For a while, I really was “Maya”.`,

    `I thought I was going to Goa to surprise Fahad, but I had no idea life had a surprise waiting for me. I had left Romania with fifteen copies of a book about the people I had met in India. One of those copies had found its way to Alina, a woman who had never appeared in the book, but with whom I would go on to live a whole new story. Perhaps our story will find its way into another book someday.`,

    `This is how Bro replies to Maya in “Maya, Bro & Hakuna Matata”:`,

    `MAYA: — I have photos.`,

    `BRO: — Exactly. The chapter can defend itself.`,

    `---`,


    `*SPECIAL DELIVERY – One Minute of Film, Three or Four Seconds at a Time*`,

    `When I began thinking about making my first short film with the help of artificial intelligence, my reunion with Fahad seemed the obvious choice. I kept thinking about the eighteen-hour journey, the surprise at his shop, and the book I had brought all the way from Romania. So I decided to recreate that moment using images generated and animated with AI. As I worked on it, I realised the reunion couldn't be separated from the journey that had brought me there. The film recreates the encounter; this article tells the story behind it.`,

    `In the film, Fahad asks me, “I thought you were in Bangalore!” Maya replies, “Not even Amazon offers delivery…” – and finishes the sentence in the next shot: “…with the author included in the package!” I had to split the line in two because it wouldn't fit into a single four-second clip. Unlike Fahad's surprise, which was entirely real, the Amazon joke was something I invented for the film.`,

    `I imagined the hardest part would be finding the right images. I had no idea how many times Maya's face would change, what unexpected objects would appear in the frame, or how much patience could possibly fit into a three- or four-second clip.`,

    `The creative side of me said: Why not? The thrifty side had just one condition: It had to be free. I opened a new chat in ChatGPT and named it “Special Delivery, My First AI Film. For Free”. The title might have been a little grandiose, but the Aries in me already had her answer: Why shouldn't I give it a try?`,

    `I started with the obvious question: Could I make an entire film with AI without paying a penny? ChatGPT told me I could and gave me a list of platforms, instructions, and links. I tried several. Some let me generate one trial clip before asking me to subscribe. Others wanted me to subscribe before I could even animate my first image. On one platform, the first clip captured my features surprisingly well, but as soon as it was finished, the same subscription prompt appeared. So I kept looking.`,

    `By then, I already had my reference images, the prompt, and almost all the scenes planned out. Only then did I begin to understand that each scene would have to be generated separately, in clips lasting only a few seconds.`,

    `PixVerse finally gave me a way to keep going without buying a subscription. While I was making the film, I received 30 free credits each day when I logged in. I even tested what happened if I didn't use them: they didn't carry over to the following day. The next day, I still got just 30 credits – enough for a single three- or four-second clip.`,

    `— We can build the film one shot at a time: one short clip a day, ChatGPT explained.`,

    `The plan sounded simple, until the AI started improvising. Sometimes it failed to preserve the same facial features from one shot to the next. Other times, it altered objects, moved the characters around, or added movements I had never asked for. Almost half the generated clips never made it into the final edit. For some scenes, I had to wait another day, recreate the reference image, and try again.`,

    `— Let's stop asking for too many actions in a four-second clip, ChatGPT told me. Otherwise, the generator starts improvising.`,

    `Sometimes, the AI even had its own ideas about the time of day. In one scene, Maya was supposed to arrive in Panaji at noon, after eighteen hours on the bus. ChatGPT spotted the problem:`,

    `— Twelve noon, Panaji, Goa. No sunrise lighting: Maya arrived at midday.`,

    `I had to learn to simplify the scenes and choose each starting image carefully. If the still image didn't look like me, the animation wasn't going to fix the inconsistency. And if a sequence began with the wrong image, there was no point spending the next 30 credits trying to rescue it.`,

    `In the end, the film was about a minute long, made up of roughly fifteen shots. Not every detail remained consistent, and the audio levels varied from one scene to the next. I kept the shots that worked and accepted that a few details had changed along the way.`,

    `And that was how I made my first AI-assisted short film, without buying credits or a subscription to generate the clips. It wasn't simply a collection of images stitched together, but an exercise in patience: creating a scene, checking it, discarding what didn't work, and coming back the next day.`,

    `I called it “SPECIAL DELIVERY” because that was exactly what my journey to Panaji had been: a personal delivery, without even knowing whether the recipient would be there, and with the author included in the package.`,

    `The film is an AI-assisted recreation of real events. Only at the very end, in a single shot, do actual photographs from my journey with Alina appear. Beyond all my attempts to recreate a moment, the most beautiful part of the story remains the one I never had to invent.`,

    { type: "paragraph", parts: [{ text: "Watch SPECIAL DELIVERY", href: "https://youtu.be/JOJ19vlR_2M", kind: "external" }] },

    `“Maya, Bro & Hakuna Matata” – a book written in India while the events that inspired it were still unfolding.`,

      { type: "paragraph", parts: [{ text: "Maya, Bro & Hakuna Matata | Mida Malena", href: "https://midaway.ro/carti/maya-bro-and-hakuna-matata-en", kind: "external" }] },

  ],
},

{
  slug: "condei-de-midaway-un-craciun-care-schimba-ceva",
  title: "Am terminat a unsprezecea carte. În decembrie, vreau să citesc altfel de povești.",
  excerpt: "După opt cărți lansate în unsprezece luni, în decembrie mi-am propus să citesc poveștile voastre. Așa s-a născut Condei de Midaway, un program de creație literară al Asociației Midaway: 12 luni, 6 teme, o antologie. Prima ediție, Un Crăciun care schimbă ceva, se desfășoară între 1 și 21 decembrie 2026, cu participare gratuită.",
  date: "2026-11-30",
  author: "Mida Malena",
  tags: [
    "Midaway",
    "Asociatia Midaway",
    "Editura Midaway",
    "Condei de Midaway",
    "concurs literar",
    "creatie literara",
    "Craciun",
    "antologie",
    "carti",
    "scriere creativa"
  ],
  cover: "/assets/blog/condei-de-midaway.png",
  lang: "ro",
  minutes: 8,
  content: [
    `*Și m-am gândit la toate poveștile voastre încă nescrise.*`,

    `Anul acesta am scris și am lansat pe piața din România, sub numele de autor Mida Malena, nu mai puțin de opt cărți. Opt cărți în unsprezece luni. Tocmai am încheiat cea de-a unsprezecea carte a mea și mi-am promis că, în luna decembrie, nu voi mai scrie. Cel puțin, nu o să mă apuc de o altă carte.`,

    `În schimb, mi-am propus să citesc. Și nu neapărat cărți pe care le pot găsi deja în librării. Mulți dintre prietenii mei mi-au scris, de ceva vreme încoace, că și ei și-ar dori să scrie o carte. Unii au deja ideea, alții și-au adunat chiar și notițele, iar restul… încă visează.`,

    `Dar nu asta m-a inspirat. Sau nu doar asta.`,

    `În urmă cu câteva zile, cei de la Casa de Cultură a Studenților din Târgu Mureș mi-au dat, fără să știe, o idee. Totul a pornit de la cele șase cărți din colecția Midaway, pe care le-am oferit drept premii la concursul intitulat „Călimara cu cerneală”. Eu sunt în India, așa că, după finalizarea concursului, am participat la o întâlnire online cu organizatorii și cu cei trei câștigători, două tinere simpatice și un bărbat. Abia atunci m-am gândit că aș putea organiza un concurs literar prin Asociația Midaway, deschis tuturor celor care scriu, nu doar studenților unei universități.`,

    `Că de ce nu?`,

    `Cu ceva ani în urmă am participat și eu la două concursuri pentru bloggeri începători și la ambele am obținut locul al doilea. Premiile au constat în cărți. Am fost chiar mândră de mine și m-am și lăudat cu asta pe rețelele sociale, la vremea respectivă. Le-am citit cu nesaț pe toate – unele dintre acele cărți chiar mi-au schimbat radical modul de a vedea viața. Erau povești inspiraționale, din viața autorilor. Poate că acolo s-a produs acel declic, iar astăzi scriu povești inspirate din propria mea viață, fără artificii: ce trăiesc, aștern pe hârtie.`,

    `Și toate acestea, puse cap la cap, m-au făcut să mă întreb: de ce să nu descopăr ce scriu alți oameni, indiferent dacă au publicat deja o carte sau dacă manuscrisele lor nu au părăsit niciodată calculatorul personal? De ce să nu le ofer celor care visează să scrie o carte ocazia de a face un prim pas în această direcție?`,

    `Iar pentru că, în cazul meu, o idee rareori rămâne singură, m-am gândit să nu ne oprim la un singur concurs. Pentru că, mno, unii vor fi sceptici, alții vor fi timizi, iar alții poate că încă nu au curajul să-și scoată poveștile la lumină.`,

    `Așa s-a născut Condei de Midaway, un program de creație literară inițiat de Asociația Midaway, în parteneriat cu Editura Midaway. Da, ai citit bine. Asociația și editura sunt două entități distincte, chiar dacă poartă același nume.`,

    `Ne-am propus să organizăm șase concursuri, pe parcursul a douăsprezece luni, cu șase teme literare diferite, iar la final să realizăm o antologie care să reunească o selecție dintre creațiile primite.`,

    `Prima ediție începe pe 1 decembrie 2026.`,

    `„Condei de Midaway”`,

    `12 luni. 6 teme. O antologie.`,

    `Ediția I – Un Crăciun care schimbă ceva`,

    `1–21 decembrie 2026`,

    `Vă invităm să scrieți o poveste originală, inspirată din realitate sau construită în întregime din imaginație, în care Crăciunul să joace un rol semnificativ în desfășurarea acțiunii.`,

    `Poate fi povestea unei întâlniri neașteptate, a unei călătorii, a unei alegeri dificile, a unei pierderi, a unei regăsiri sau a unui nou început. Poate fi o întâmplare trăită de voi sau o poveste despre personaje care nu au existat niciodată.`,

    `Acțiunea se poate desfășura oriunde în lume, într-un univers real sau imaginar, în trecut, în prezent ori într-un viitor posibil.`,

    `Nu căutăm neapărat povești despre un Crăciun perfect și nu impunem un final fericit. Ne dorim însă să descoperim creații care pot emoționa, inspira, încuraja sau schimba perspectiva celui care le citește.`,

    `*Cine poate participa?*`,

    `Concursul este deschis tuturor persoanelor care au împlinit vârsta de 18 ani, indiferent de naționalitate, de țara de reședință sau de experiența literară.`,

    `Participarea este gratuită. Nu este necesar să fi publicat anterior și nici să faceți parte dintr-o organizație literară.`,

    `Persoanele implicate direct în organizarea sau evaluarea concursului, precum și membrii apropiați ai familiei evaluatorului, nu pot participa la această ediție.`,

    `*Condițiile de participare*`,

    `• Lucrarea trebuie să fie redactată în limba română, cu diacritice.`,

    `• Sunt acceptate texte de proză scurtă, de ficțiune sau nonficțiune narativă, inclusiv creații fantastice.`,

    `• Lungimea textului în versiunea finală trebuie să fie cuprinsă între 1.500 și 3.000 de cuvinte, fără a include titlul și numele autorului.`,

    `• Fiecare participant poate înscrie o singură lucrare în cadrul acestei ediții.`,

    `• Lucrarea trebuie să respecte tema concursului, să fie originală și să nu fi fost publicată anterior, integral sau parțial, în format tipărit ori digital, inclusiv pe bloguri, platforme literare sau rețele sociale.`,

    `• Nu sunt acceptate opere plagiate, adaptări neautorizate ale creațiilor altor autori sau texte generate integral cu ajutorul inteligenței artificiale.`,

    `• Lucrarea trebuie să fie creația unui singur autor, care deține drepturile necesare asupra textului și nu are angajamente contractuale care să împiedice participarea la concurs.`,

    `• Este permisă utilizarea inteligenței artificiale în procesul de creație, cu condiția ca lucrarea să pornească de la un text original redactat de participant fără utilizarea AI pentru generarea conținutului literar inițial. În acest caz, autorul va transmite atât versiunea inițială, cât și versiunea finală, precizând pe scurt modul în care a utilizat inteligența artificială.`,

    `• Utilizarea instrumentelor digitale pentru corectură ortografică, gramaticală și de punctuație nu necesită transmiterea versiunii inițiale.`,

    `Ne dorim să descoperim vocea fiecărui autor, cu particularitățile, sensibilitatea și modul său propriu de a spune o poveste.`,

    `Pentru a acorda timpul necesar lecturii și evaluării fiecărui manuscris, prima ediție a concursului este limitată la 30 de lucrări eligibile, acceptate în ordinea primirii documentației complete de înscriere.`,

    `*Cum vă înscrieți?*`,

    `Completați formularul de participare disponibil pe site-ul Asociației Midaway și trimiteți-l prin e-mail, împreună cu manuscrisul.`,

    `Lucrarea va fi transmisă în format DOCX, cu font Times New Roman de 12 puncte și spațiere între rânduri de 1,5. Documentul va conține titlul lucrării, numele autorului și textul creației.`,

    `În cazul utilizării inteligenței artificiale pentru dezvoltarea sau transformarea textului literar, vor fi transmise ambele versiuni ale lucrării, în documente separate, conform condițiilor de participare.`,

    `Adresa de e-mail: office@midaway.ro`,

    `Subiectul mesajului: Condei de Midaway – Ediția I – Titlul lucrării`,

    `Înscrierile se încheie pe 21 decembrie 2026, la ora 23:59, ora României, sau mai devreme, dacă este atins numărul maxim de lucrări eligibile.`,

    `În cazul atingerii numărului maxim de lucrări eligibile înainte de termen, închiderea înscrierilor va fi anunțată pe pagina oficială a concursului.`,

    `Participanții ale căror lucrări sunt eligibile vor primi prin e-mail confirmarea înscrierii.`,

    `*Cum vor fi evaluate lucrările?*`,

    `Toate lucrările eligibile vor fi citite și evaluate personal de Ciunca Maria Magdalena, autoare care publică sub pseudonimul Mida Malena, fondatoare și președintă a Asociației Midaway.`,

    `În alegerea creațiilor câștigătoare vor fi avute în vedere originalitatea, contribuția creativă a autorului, calitatea scriiturii, construcția narativă, modul în care este abordată tema și impactul asupra cititorului.`,

    `Selecția se va realiza exclusiv pe baza valorii literare a textelor, fără voturi publice.`,

    `Participarea la concurs nu presupune furnizarea unei evaluări literare individuale sau a unui raport editorial pentru fiecare lucrare înscrisă.`,

    `*Premiile primei ediții*`,

    `În ziua de Crăciun, pe 25 decembrie 2026, vom anunța laureații primei ediții Condei de Midaway.`,

    `Cărțile oferite ca premii în cadrul primei ediții sunt puse la dispoziție de Editura Midaway, partenerul editorial al proiectului.`,

    `Fiecare laureat va primi:`,

    `• Trei cărți la alegere dintre titlurile disponibile în colecția Editurii Midaway.`,

    `• O diplomă digitală de laureat, acordată de Asociația Midaway.`,

    `Vor fi acordate maximum trei premii, fără o ierarhizare a laureaților.`,

    `Expedierea cărților tipărite este gratuită la o adresă din România. Laureații care locuiesc în străinătate pot opta pentru livrarea la o adresă desemnată din România sau pentru cărți în format digital (PDF sau EPUB).`,

    `Rezultatele vor fi publicate pe site-ul Asociației Midaway, iar laureații vor fi contactați individual prin e-mail.`,

    `*Antologia Condei de Midaway*`,

    `Pe parcursul următoarelor douăsprezece luni ne propunem să organizăm șase ediții ale concursului, fiecare cu o temă diferită.`,

    `La finalul programului, intenționăm să reunim într-o antologie literară o parte dintre creațiile primite, în funcție de selecția editorială și de resursele disponibile.`,

    `Un autor poate fi premiat o singură dată în cadrul programului anual, dar poate participa la edițiile următoare în vederea selecției pentru antologie.`,

    `Selecția editorială pentru antologie este independentă de premierea din cadrul concursurilor. Astfel, și lucrările nepremiate vor putea fi luate în considerare pentru publicare.`,

    `Autorii își păstrează drepturile asupra creațiilor înscrise. Eventuala publicare se va realiza numai cu acordul acestora, în baza unui contract distinct, fără taxe de publicare pentru autorii selectați.`,

    `Proiectul este deschis colaborării cu parteneri și sponsori care doresc să susțină desfășurarea edițiilor viitoare și realizarea antologiei Condei de Midaway.`,

    `*Regulament și înscriere*`,

    `Regulamentul integral, formularul de înscriere și informațiile privind prelucrarea datelor personale sunt disponibile pe pagina oficială a proiectului Condei de Midaway, pe site-ul Asociației Midaway.`,

    {
      type: "paragraph",
      parts: [
        { text: "Accesează pagina concursului: " },
        {
          text: "Condei de Midaway",
          href: "https://midaway.com/ro/proiecte/condei-de-midaway",
          kind: "external"
        }
      ]
    },

    `------------------------`,

    `Scriu deja de patru ani despre viața mea, despre oamenii pe care i-am întâlnit în diferite colțuri ale lumii și despre experiențele incredibile pe care le-am trăit în călătoriile mele.`,

    `În decembrie, aș vrea să citesc și poveștile voastre, fie că le-ați trăit, fie că doar vi le-ați imaginat.`,

    `Eu vă ofer din timpul meu, iar câtorva dintre voi le voi dărui și o parte din lumea mea: cărțile mele. Voi îmi oferiți ocazia de a vă citi înainte ca, poate, poveștile voastre să ajungă în librării.`,

    `„Ne citim de Crăciun!”`,

    `Mida Malena – fondatoarea Asociației Midaway`,

    `------------------------`,
    
    `„Cărțile pot traversa granițe. Ideile, și mai departe.”`
  ]
},
  

  
  
  // 🔒 MODEL INVIZIBIL – COPY/PASTE când adaugi articol nou.
  // Setează draft: false sau șterge proprietatea ca să devină vizibil.
  /*
  {
    draft: true,
    slug: "slug-ul-tau-aici",
    title: "Titlul articolului",
    excerpt: "Un scurt rezumat atrăgător (1–2 fraze).",
    date: "2025-11-05", // ISO: YYYY-MM-DD
    tags: ["categorie1", "categorie2"],
    cover: "assets/blog/IMAGINE.jpg", // 1200x630 recomandat
    minutes: 4, // opțional – dacă lipsește, se estimează automat
    content: [
      "Paragraful 1…",
      "Paragraful 2…",
      "Paragraful 3…"
    ]
  },
  */
];

export default posts;

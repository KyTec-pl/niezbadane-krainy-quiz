/* ============================================================
   TREŚĆ APKI: tu dopisujesz pytania, linki i teksty.
   WAŻNE: nowe pytania dodawaj NA KOŃCU listy danego świata (maks. 36 na świat)
   i nie zmieniaj kolejności starych, bo kody pojedynków wskazują pytania po numerze.
   ============================================================ */

const STRONA = 'https://www.niezbadane-krainy.pl';

/* Adres, pod którym działa apka. Pusty = weź z paska przeglądarki (na własnym hostingu zostaw pusty). */
const ADRES_APKI = '';

const SOCIALE = [
  { id: 'fb', nazwa: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61576589696075', zacheta: 'Newsy, memy i kłótnie o to, kto by wygrał. Dołącz do kompanii.' },
  { id: 'tt', nazwa: 'TikTok', url: 'https://www.tiktok.com/@niezbadane_krainy', zacheta: 'Krótkie opowieści ze światów fantasy. Siadaj, coś Ci opowiem.' },
  { id: 'ig', nazwa: 'Instagram', url: 'https://www.instagram.com/niezbadane_krainy', zacheta: 'Rolki, porównania i głosowania. Kronikarz wrzuca, Ty wybierasz.' },
  { id: 'dc', nazwa: 'Discord', url: 'https://discord.gg/nz5ePvN7', zacheta: 'Karczma otwarta całą dobę. Pogadaj z innymi wędrowcami.' }
];

/* Rolki pokazywane co jakiś czas po quizie. */
const ROLKI = [
  { tytul: 'Jest 2010, właśnie wróciłeś ze szkoły i odpaliłeś Gothica 3', url: 'https://www.instagram.com/niezbadane_krainy/reel/DTDCOGQDLm6/', swiat: 'gothic' },
  { tytul: 'Najbardziej popieprzone światy fantasy, w których nie chciałbym się znaleźć', url: 'https://www.instagram.com/niezbadane_krainy/reel/DUV9skxjN8H/', swiat: 'mix' }
];

/* Artykuły podpowiadane pod wynikiem, dobrane do świata. */
const ARTYKULY = {
  hp: { tytul: 'Harry Potter HBO: dlaczego nowy serial pozytywnie mnie zaskoczył?', url: '/harry-potter-hbo---dlaczego-nowy-serial-pozytywnie-mnie-zaskoczyl' },
  tolkien: { tytul: 'Jedyny Pierścień: jak naprawdę działa najpotężniejszy artefakt Śródziemia?', url: '/jedyny-pierscien---jak-naprawde-dziala-najpotezniejszy-artefakt-srodziemia-ksiega-wedrowca-fantasy---wladca-pierscieni' },
  wiedzmin: { tytul: 'Najlepsze mody do Wiedźmina 1: poradnik instalacji', url: '/najlepsze-mody-do-wiedzmina-1---poradnik-instalacji' },
  gothic: { tytul: 'Gothic Remake: pierwsze wrażenia, czyli powrót do Górniczej Doliny', url: '/kronikarz-gra-gothic-remake-pierwsze-wrazenia-czyli-powrot-do-gorniczej-doliny%21' },
  got: { tytul: '„Rycerz Siedmiu Królestw” to najlepsza odtrutka na „Ród smoka”', url: '/rycerz-siedmiu-krolestw-to-najlepsza-odtrutka-na-rod-smoka-recenzja' },
  sanderson: { tytul: '„Z mgły zrodzony”, czyli mgła i dziwna magia', url: '/recenzja-z-mgly-zrodzony-tom-1---brandon-sanderson-czyli-mgla-i-dziwna-magia' },
  mix: { tytul: '8 nadchodzących gier fantasy, na które warto czekać', url: '/8-nadchodzacych-gier-na-ktore-warto-czekac-fantasy-rpg-i-wielkie-przygody-2027-roku-i-pozniej' }
};

/* ---------- TESTY WIEDZY ----------
   [pytanie, DOBRA odpowiedź, zła, zła, zła, ciekawostka po odpowiedzi]  */
const TESTY = {
  hp: { nazwa: 'Harry Potter', opis: 'Od peronu po Zakazany Las', pytania: [
    ['Z którego peronu odjeżdża Ekspres do Hogwartu?', '9 i ¾', '7 i ½', '10 i ¼', '13', 'Wejście kryje się w barierce między peronami 9 i 10 na King’s Cross.'],
    ['Jaki kształt ma patronus Harry’ego?', 'Jeleń', 'Pies', 'Wydra', 'Feniks', 'Taki sam jak animagiczna postać jego ojca, Jamesa.'],
    ['Które zaklęcie wytrąca przeciwnikowi różdżkę z ręki?', 'Expelliarmus', 'Lumos', 'Alohomora', 'Accio', 'To popisowe zaklęcie Harry’ego, nawet w starciu z Voldemortem.'],
    ['Jak nazywa się skrzat, który służył Malfoyom?', 'Zgredek', 'Stworek', 'Mrużka', 'Irytek', 'Wolność dała mu skarpetka.'],
    ['Ile punktów daje złapanie złotego znicza?', '150', '50', '100', '200', 'I zwykle od razu kończy mecz quidditcha.'],
    ['W jakie zwierzę zmienia się Syriusz Black?', 'W czarnego psa', 'W szczura', 'W wilka', 'W kruka', 'Stąd jego przezwisko: Łapa.'],
    ['Jak nazywa się wioska czarodziejów obok Hogwartu?', 'Hogsmeade', 'Dolina Godryka', 'Little Whinging', 'Ottery St Catchpole', 'Uczniowie mogą ją odwiedzać od trzeciej klasy, z pisemną zgodą opiekuna.'],
    ['Kto podarował Harry’emu Mapę Huncwotów?', 'Fred i George', 'Remus Lupin', 'Hagrid', 'Syriusz Black', 'Bliźniacy podwędzili ją wcześniej z gabinetu Filcha.'],
    ['Co rośnie nad tajnym przejściem do Wrzeszczącej Chaty?', 'Wierzba bijąca', 'Diabelskie sidła', 'Mandragora', 'Stary dąb', 'Posadzono ją z myślą o Remusie Lupinie i jego pełniach.'],
    ['Co stanowi rdzeń różdżki Harry’ego?', 'Pióro feniksa', 'Włos jednorożca', 'Włókno ze smoczego serca', 'Włos testrala', 'Drugie pióro tego samego feniksa trafiło do różdżki Voldemorta.'],
    ['Kto napisał podręcznik „Fantastyczne zwierzęta i jak je znaleźć”?', 'Newt Skamander', 'Gilderoy Lockhart', 'Bathilda Bagshot', 'Rubeus Hagrid', 'Po latach doczekał się własnej serii filmów.'],
    ['Czego uczy Severus Snape, gdy Harry trafia do Hogwartu?', 'Eliksirów', 'Transmutacji', 'Zielarstwa', 'Historii magii', 'Choć przez lata starał się o obronę przed czarną magią.']
  ]},
  tolkien: { nazwa: 'Śródziemie', opis: 'Pierścienie, elfy i drugie śniadanie', pytania: [
    ['Ile Pierścieni Władzy dostali władcy krasnoludów?', 'Siedem', 'Trzy', 'Pięć', 'Dziewięć', 'Trzy dostały elfy, a dziewięć ludzie. Ci ostatni skończyli jako Nazgûle.'],
    ['Kto odciął Sauronowi palec z Jedynym Pierścieniem?', 'Isildur', 'Aragorn', 'Elrond', 'Gil-galad', 'Zrobił to złamanym mieczem swojego ojca, Elendila.'],
    ['Jak nazywa się mieczyk, który Bilbo oddał Frodowi?', 'Żądło', 'Glamdring', 'Andúril', 'Orkrist', 'Świeci na niebiesko, gdy w pobliżu są orkowie.'],
    ['Jak nazywa się koń Gandalfa?', 'Cienistogrzywy', 'Bill', 'Hasufel', 'Śnieżnogrzywy', 'To najszybszy z rumaków Rohanu.'],
    ['Który smok zajął Samotną Górę?', 'Smaug', 'Glaurung', 'Ancalagon', 'Balerion', 'Balerion to też smok, ale z Westeros.'],
    ['Jak Gollum nazywał się, zanim znalazł go Pierścień?', 'Sméagol', 'Déagol', 'Gríma', 'Bombur', 'Déagol był jego krewnym i to on pierwszy podniósł Pierścień z rzeki.'],
    ['Gdzie Drużyna Pierścienia traci Gandalfa?', 'W Morii', 'W Rivendell', 'W Isengardzie', 'Na Wichrowym Czubie', 'Na moście Khazad-dûm, w starciu z Balrogiem.'],
    ['Ilu członków liczyła Drużyna Pierścienia?', 'Dziewięciu', 'Siedmiu', 'Ośmiu', 'Dwunastu', 'Dziewięciu Wędrowców miało odpowiadać dziewięciu Nazgûlom.'],
    ['Którą krainą władał król Théoden?', 'Rohanem', 'Gondorem', 'Arnorem', 'Mordorem', 'To kraina jeźdźców, a jej stolicą jest Edoras.'],
    ['Jak nazywa się stolica Gondoru z czasów Wojny o Pierścień?', 'Minas Tirith', 'Minas Morgul', 'Edoras', 'Helmowy Jar', 'Miasto ma siedem poziomów, wykutych w zboczu góry.'],
    ['Kto zadał śmiertelny cios Czarnoksiężnikowi z Angmaru?', 'Éowyna', 'Aragorn', 'Faramir', 'Legolas', 'Pomógł jej Merry. Przepowiednia mówiła, że nie zginie z ręki męża.'],
    ['Kim są entowie?', 'Pasterzami drzew', 'Górskimi olbrzymami', 'Duchami bagien', 'Leśnymi elfami', 'Najstarszy z nich, Drzewiec, nie lubi pochopnych decyzji.']
  ]},
  wiedzmin: { nazwa: 'Wiedźmin', opis: 'Książki, gry i kilka monet', pytania: [
    ['Jak nazywa się siedziba wiedźminów ze Szkoły Wilka?', 'Kaer Morhen', 'Kaer Trolde', 'Aretuza', 'Novigrad', 'Kaer Trolde też istnieje, ale leży na wyspach Skellige.'],
    ['Jak Geralt nazywa każdego swojego konia?', 'Płotka', 'Kelpie', 'Cień', 'Burza', 'Kelpie to czarna klacz Ciri.'],
    ['Na co wiedźmini noszą srebrny miecz?', 'Na potwory', 'Na ludzi', 'Na smoki', 'Na pokaz', 'Stalowy jest na ludzi. Choć w książkach Geralt powtarza, że oba są na potwory.'],
    ['Jak nazywa się bard i przyjaciel Geralta?', 'Jaskier', 'Zoltan', 'Vesemir', 'Regis', 'Zachodnim czytelnikom znany jako Dandelion.'],
    ['Czym pachnie Yennefer?', 'Bzem i agrestem', 'Różą i miodem', 'Lawendą i dymem', 'Wanilią i miętą', 'Te perfumy są pierwszym tropem w „Dzikim Gonie”.'],
    ['Z którego królestwa pochodzi Ciri?', 'Z Cintry', 'Z Temerii', 'Z Redanii', 'Z Kaedwen', 'Była wnuczką królowej Calanthe, zwanej Lwicą z Cintry.'],
    ['W jaką grę karcianą gra się w „Dzikim Gonie”?', 'W gwinta', 'W oczko', 'W tarota', 'W pasjansa', 'Okazała się tak popularna, że doczekała się osobnej gry.'],
    ['W którym dodatku Geralt trafia do Toussaint?', 'Krew i wino', 'Serca z kamienia', 'Zabójcy królów', 'Cena neutralności', 'W nagrodę dostaje własną winnicę, Corvo Bianco.'],
    ['Pod jakim ponurym przydomkiem znany jest Geralt?', 'Rzeźnik z Blaviken', 'Kat z Wyzimy', 'Upiór z Rivii', 'Rzeźnik z Novigradu', 'To pamiątka po starciu z Renfri i jej bandą na targu.'],
    ['Który znak służy do rzucania ogniem?', 'Igni', 'Aard', 'Quen', 'Yrden', 'Aard odpycha, Quen chroni, Yrden zastawia pułapkę.'],
    ['Którym państwem włada cesarz Emhyr var Emreis?', 'Nilfgaardem', 'Redanią', 'Temerią', 'Skellige', 'Zwą go Białym Płomieniem Tańczącym na Kurhanach Wrogów.'],
    ['Kto napisał sagę o wiedźminie?', 'Andrzej Sapkowski', 'Jacek Dukaj', 'Jarosław Grzędowicz', 'Andrzej Pilipiuk', 'Pierwsze opowiadanie ukazało się w „Fantastyce” w 1986 roku.']
  ]},
  gothic: { nazwa: 'Gothic', opis: 'Dla tych, co wracali do Kolonii', pytania: [
    ['Jak nazywa się główny bohater Gothica?', 'Nie ma imienia', 'Diego', 'Marvin', 'Gorn', 'Fani mówią na niego Bezimienny. Gdy próbuje się przedstawić, ktoś mu przerywa.'],
    ['Co wydobywają skazańcy w Górniczej Dolinie?', 'Magiczną rudę', 'Złoto', 'Srebro', 'Węgiel', 'Król potrzebuje jej na broń do wojny z orkami.'],
    ['Kto stoi na czele Starego Obozu?', 'Gomez', 'Lee', 'Y’Berion', 'Lares', 'Rządzi z zamku, w otoczeniu magnatów.'],
    ['Kto jako pierwszy pomaga bohaterowi po wrzuceniu do Kolonii?', 'Diego', 'Milten', 'Lester', 'Xardas', 'Diego, Milten, Gorn i Lester zostają z nami na całą serię.'],
    ['Do kogo modli się Bractwo z obozu na bagnach?', 'Do Śniącego', 'Do Innosa', 'Do Adanosa', 'Do Kruka', 'Jak się okazuje, nie był to najlepszy wybór.'],
    ['Który bóg jest patronem ognia i światła?', 'Innos', 'Adanos', 'Beliar', 'Śniący', 'Adanos strzeże równowagi, a Beliar włada ciemnością.'],
    ['Jak nazywa się nekromanta mieszkający w wieży?', 'Xardas', 'Corristo', 'Saturas', 'Pyrokar', 'Kiedyś był magiem ognia i pomagał stworzyć Barierę.'],
    ['Kto dowodzi najemnikami w Nowym Obozie?', 'Lee', 'Gomez', 'Thorus', 'Cor Angar', 'Zanim trafił do Kolonii, był generałem króla.'],
    ['Co palą i sprzedają nowicjusze z bagien?', 'Bagienne ziele', 'Ogniste ziele', 'Królewski szczaw', 'Piekielnik', 'Towar rozchodził się po całej Kolonii.'],
    ['Jaki tytuł nosi dodatek do Gothica II?', 'Noc Kruka', 'Zmierzch bogów', 'Powrót Śniącego', 'Arcania', 'Dorzucił krainę Jarkendar i mocno podkręcił trudność.'],
    ['Jak nazywa się król Myrtany?', 'Rhobar II', 'Gomez I', 'Lee II', 'Zuben', 'Zuben też rządzi, ale w pustynnym Varancie.'],
    ['Kto jest bohaterem „Kronik Myrtany: Archolos”?', 'Marvin', 'Jorn', 'Diego', 'Lares', 'To polski mod do Gothica II, dostępny za darmo.']
  ]},
  got: { nazwa: 'Gra o tron', opis: 'Westeros nie wybacza błędów', pytania: [
    ['Jak brzmi dewiza rodu Starków?', 'Nadchodzi zima', 'Ogień i krew', 'Nasza jest furia', 'Rośniemy w siłę', 'Większość rodów się przechwala. Starkowie ostrzegają.'],
    ['Jakie zwierzę widnieje w herbie Lannisterów?', 'Lew', 'Jeleń', 'Smok', 'Kraken', 'Jeleń należy do Baratheonów, a kraken do Greyjoyów.'],
    ['Jak nazywa się wilkor Jona Snow?', 'Duch', 'Szary Wicher', 'Lato', 'Nymeria', 'Biały i cichy, najmniejszy z całego miotu.'],
    ['Który smok NIE należał do Daenerys?', 'Balerion', 'Drogon', 'Rhaegal', 'Viserion', 'Balerion Czarny Strach nosił na grzbiecie Aegona Zdobywcę.'],
    ['Jak nazywa się miecz Aryi?', 'Igła', 'Lód', 'Długi Pazur', 'Wierny Przysiędze', 'Dostała ją od Jona, zanim ruszył na Mur.'],
    ['Jakie nazwisko noszą nieślubne dzieci szlachty na Północy?', 'Snow', 'Sand', 'Rivers', 'Stone', 'Sand to Dorne, Rivers to Dorzecze, a Stone to Dolina.'],
    ['Kto z rodu Starków zginął na Krwawych Godach?', 'Robb', 'Bran', 'Sansa', 'Rickon', 'Gospodarzem wesela był Walder Frey.'],
    ['Z czego wykuto Żelazny Tron?', 'Z mieczy pokonanych', 'Z kości smoka', 'Ze zbroi Aegona', 'Z żelaza spod Muru', 'Broń stopił smoczy ogień Baleriona.'],
    ['Jak nazywa się giermek ser Duncana Wysokiego?', 'Jajo', 'Pod', 'Edric', 'Hodor', 'Ogolona głowa ukrywała, że chłopak jest Targaryenem.'],
    ['Gdzie mieści się główna siedziba Nocnej Straży?', 'W Czarnym Zamku', 'W Winterfell', 'W Harrenhal', 'W Orlim Gnieździe', 'Na Murze stoi dziewiętnaście zamków, ale większość opustoszała.'],
    ['Co znaczy „valar morghulis”?', 'Wszyscy muszą umrzeć', 'Wszyscy muszą służyć', 'Ogień i krew', 'Zima się skończyła', 'Odpowiada się „valar dohaeris”: wszyscy muszą służyć.'],
    ['Kto napisał „Pieśń Lodu i Ognia”?', 'George R.R. Martin', 'Robert Jordan', 'Terry Pratchett', 'Joe Abercrombie', 'Pierwszy tom ukazał się w 1996 roku. Na finał czekamy do dziś.']
  ]},
  sanderson: { nazwa: 'Światy Sandersona', opis: 'Burze, mgła i spalanie metali', pytania: [
    ['Na jakiej planecie dzieje się „Archiwum Burzowego Światła”?', 'Na Rosharze', 'Na Scadrialu', 'Na Selu', 'Na Nalthisie', 'Scadrial to z kolei świat „Z mgły zrodzonego”.'],
    ['Jak nazywa się system magii, którym włada Vin?', 'Allomancja', 'Alchemia', 'Nekromancja', 'Geomancja', 'Działa dzięki metalom, a każdy z nich daje inną zdolność.'],
    ['Co musi zrobić allomanta, by użyć mocy?', 'Połknąć i spalić metal', 'Wypowiedzieć zaklęcie', 'Narysować runę', 'Złożyć ofiarę', 'Dlatego nosi przy sobie fiolki z opiłkami.'],
    ['Kto zbiera ekipę do obalenia Ostatniego Imperatora?', 'Kelsier', 'Elend', 'Sazed', 'Dalinar', 'Zwany Ocalałym z Hathsin.'],
    ['Co stale spada z nieba w Ostatnim Imperium?', 'Popiół', 'Śnieg', 'Szkło', 'Deszcz iskier', 'A nocą świat spowija mgła.'],
    ['Jak nazywa się pierwszy tom „Archiwum Burzowego Światła”?', 'Droga królów', 'Słowa światłości', 'Dawca przysięgi', 'Rytm wojny', 'Taki sam tytuł nosi ważna księga w samej powieści.'],
    ['Jak nazywa się sprenka towarzysząca Kaladinowi?', 'Syl', 'Wzór', 'Hoid', 'Navani', 'Pełne imię to Sylphrena. Wzór trzyma się Shallan.'],
    ['Do której drużyny mostowej trafia Kaladin?', 'Do Mostu Czwartego', 'Do Mostu Pierwszego', 'Do Mostu Siódmego', 'Do Mostu Dziesiątego', 'Z oddziału spisanego na straty zrobił rodzinę.'],
    ['Jak nazywa się wspólne uniwersum wielu książek Sandersona?', 'Cosmere', 'Multiversum', 'Randland', 'Faerûn', 'Uważni czytelnicy tropią w nim postać imieniem Hoid.'],
    ['Którą serię Sanderson dokończył po śmierci jej autora?', 'Koło Czasu', 'Ziemiomorze', 'Świat Dysku', 'Malazańską Księgę Poległych', 'Robert Jordan zostawił notatki do finału.'],
    ['Jak nazywa się główna bohaterka „Z mgły zrodzonego”?', 'Vin', 'Shallan', 'Jasnah', 'Sarene', 'Zaczyna jako złodziejka z ulic Luthadel.'],
    ['W czym celuje Shallan Davar?', 'W rysowaniu', 'W kowalstwie', 'W gotowaniu', 'W jeździe konnej', 'Jej szkicownik jest pełen stworzeń i roślin Rosharu.']
  ]}
};

/* ---------- QUIZY „KIM JESTEŚ” ----------
   wyniki: lista możliwych wyników; każde pytanie ma tyle odpowiedzi, ile jest wyników, W TEJ SAMEJ KOLEJNOŚCI. */
const KIM = {
  tiara: { nazwa: 'Tiara Przydziału', pytanie: 'Do którego domu trafisz?', swiat: 'hp', wynikPrzed: 'Twój dom to', wyniki: [
    { nazwa: 'Gryffindor', znak: 'plomien', kolor: '#a3262a', opis: 'Najpierw wchodzisz, potem pytasz, czy było wolno. Przyjaciele mogą na Ciebie liczyć, nawet gdy plan jest fatalny. Zwłaszcza wtedy.', cecha: 'Odwaga' },
    { nazwa: 'Hufflepuff', znak: 'lisc', kolor: '#b98a1d', opis: 'Trzymasz ekipę w kupie i pamiętasz, kto jeszcze nie jadł. Inni gonią za sławą, a Ty po prostu robisz swoje. I robisz to dobrze.', cecha: 'Lojalność' },
    { nazwa: 'Ravenclaw', znak: 'gwiazda', kolor: '#27508c', opis: 'Masz czternaście otwartych kart i każda jest ważna. Zanim ktoś skończy pytanie, Ty już szukasz źródeł.', cecha: 'Ciekawość' },
    { nazwa: 'Slytherin', znak: 'ksiezyc', kolor: '#1f7048', opis: 'Zawsze widzisz trzy ruchy naprzód i jedno tylne wyjście. Nie jesteś zły. Po prostu lubisz wygrywać.', cecha: 'Ambicja' }
  ], pytania: [
    ['W nocy słyszysz hałas w zamkniętym skrzydle zamku. Co robisz?', 'Idę sprawdzić, od tego mam nogi', 'Budzę resztę, żeby nikt nie poszedł sam', 'Najpierw szukam, co się tam kiedyś wydarzyło', 'Czekam, aż ktoś inny pójdzie i wróci z wieściami'],
    ['Znajdujesz sakiewkę pełną galeonów. Twój pierwszy odruch?', 'Biegnę za tym, kto ją zgubił', 'Pytam wszystkich wokół, czyja to', 'Oglądam ją, może są na niej inicjały', 'Rozglądam się, czy ktoś patrzy'],
    ['Masz jutro ważny egzamin. Jak wygląda Twój wieczór?', 'Jakoś to będzie, idę na miotłę', 'Uczymy się razem i robię wszystkim herbatę', 'Powtarzam trzeci raz, bo temat mnie wciągnął', 'Załatwiam pytania od kogoś ze starszego rocznika'],
    ['Co najbardziej denerwuje Cię w ludziach?', 'Tchórzostwo', 'Nielojalność', 'Głupota z wyboru', 'Brak ambicji'],
    ['Wybierasz jeden magiczny przedmiot. Który?', 'Miecz, który pojawia się w potrzebie', 'Kociołek, który nigdy nie jest pusty', 'Księga, która odpowiada na pytania', 'Płaszcz, w którym nikt mnie nie zauważy'],
    ['Twój przyjaciel ma kłopoty i sam jest sobie winien. Co wtedy?', 'Staję obok niego i bierzemy to na klatę', 'Pomagam mu to naprawić, bez wypominania', 'Rozkładam problem na części i szukam wyjścia', 'Wyciągam go, ale będzie mi winien przysługę'],
    ['Jak chcesz zostać zapamiętany?', 'Jako ktoś, kto się nie cofnął', 'Jako ktoś, na kogo można było liczyć', 'Jako ktoś, kto odkrył coś nowego', 'Jako ktoś, kto zaszedł najdalej'],
    ['Tiara waha się i pyta, czego chcesz. Co odpowiadasz?', 'Przygody', 'Dobrych ludzi wokół', 'Biblioteki bez godzin zamknięcia', 'Znajomości, które się przydadzą']
  ]},
  druzyna: { nazwa: 'Karczma pod Kompasem', pytanie: 'Kim jesteś w drużynie?', swiat: 'mix', wynikPrzed: 'W drużynie jesteś jak', wyniki: [
    { nazwa: 'Wojownik', znak: 'miecz', kolor: '#96402a', opis: 'Plan? Ty jesteś planem. Wchodzisz pierwszy, wychodzisz ostatni i nosisz cudze plecaki, bo tak szybciej.', cecha: 'Siła' },
    { nazwa: 'Mag', znak: 'gwiazda', kolor: '#4a4a9c', opis: 'Dziewięćdziesiąt procent czasu czytasz, a przez pozostałe dziesięć coś płonie. Drużyna Cię potrzebuje i trochę się Ciebie boi.', cecha: 'Wiedza' },
    { nazwa: 'Łotrzyk', znak: 'ksiezyc', kolor: '#2c5f5a', opis: 'Zamki są dla Ciebie sugestią. Nikt nie wie, skąd masz ten pierścień, i wszyscy wolą nie pytać.', cecha: 'Spryt' },
    { nazwa: 'Bard', znak: 'nuta', kolor: '#8c5a1c', opis: 'Zagadałeś już smoka, strażnika i karczmarza. Walczyć umiesz tak sobie, ale to Twoją wersję wydarzeń zapamięta świat.', cecha: 'Urok' }
  ], pytania: [
    ['Drużyna wchodzi do karczmy. Gdzie Cię szukać?', 'Przy stole, na którym siłują się na rękę', 'W kącie, z książką i świecą', 'Pod ścianą, z widokiem na wszystkie drzwi', 'Na stole, z kuflem i opowieścią'],
    ['Drogę blokuje troll. Co proponujesz?', 'Odsuńcie się, zajmę się tym', 'Dajcie mi chwilę, gdzieś mam na to zaklęcie', 'Obejdziemy go, zanim się zorientuje', 'Zagadam go, wygląda na samotnego'],
    ['Co na pewno masz w plecaku?', 'Osełkę i zapas mięsa', 'Zwoje, składniki i notatki', 'Wytrychy i linę', 'Instrument i czystą koszulę'],
    ['Znajdujecie skarb. Jak go dzielimy?', 'Po równo, jak wszystko', 'Biorę tylko te dziwne, świecące rzeczy', 'Już podzielone. Nie musicie liczyć', 'Wydajemy razem na ucztę'],
    ['Czego boisz się najbardziej?', 'Że zawiodę drużynę w walce', 'Że czegoś nie zrozumiem', 'Że mnie ktoś przejrzy', 'Że zostanę zapomniany'],
    ['Nocna warta. Co robisz?', 'Stoję i pilnuję. To poważna sprawa', 'Badam gwiazdy i notuję', 'Siedzę na drzewie, nikt mnie nie widzi', 'Nucę, żeby wszystkim lepiej się spało'],
    ['Jak kończy się Twoja legenda?', 'Pomnikiem na rynku', 'Wieżą pełną ksiąg', 'Nikt nie wie, zniknąłem', 'Piosenką, którą znają wszyscy']
  ]},
  oboz: { nazwa: 'Witamy w Kolonii', pytanie: 'Który obóz jest Twój?', swiat: 'gothic', wynikPrzed: 'Twoje miejsce to', wyniki: [
    { nazwa: 'Stary Obóz', znak: 'miecz', kolor: '#9c2f24', opis: 'Porządek musi być, a najlepiej, żeby to Ty go pilnował. Płacisz za ochronę tylko do czasu, aż sam zaczniesz ją pobierać.', cecha: 'Porządek' },
    { nazwa: 'Nowy Obóz', znak: 'plomien', kolor: '#2d5f86', opis: 'Nikt Ci nie będzie mówił, co masz robić. Ryż, wolność i mocny trunek w karczmie na jeziorze w zupełności wystarczą.', cecha: 'Wolność' },
    { nazwa: 'Bractwo Śniącego', znak: 'lisc', kolor: '#4c7336', opis: 'Szukasz sensu, a znalazłeś bagno i świetnych ludzi. Czasem lepiej nie pytać, co jest w tym skręcie.', cecha: 'Duch' }
  ], pytania: [
    ['Właśnie wrzucono Cię za Barierę. Pierwsza myśl?', 'Kto tu rządzi i jak się do niego dostać', 'Jak się stąd wydostać', 'Może tak właśnie miało być'],
    ['Strażnik żąda opłaty za ochronę. Co robisz?', 'Płacę i zapamiętuję, komu', 'Śmieję mu się w twarz', 'Częstuję go czymś na rozluźnienie'],
    ['Twój wymarzony wieczór w Kolonii?', 'Walki na arenie i zakłady', 'Karczma, kufel i kłótnia o plan ucieczki', 'Ognisko na bagnach i długie rozmowy'],
    ['Znajdujesz bryłkę rudy. Co z nią zrobisz?', 'Zainwestuję w lepszy pancerz', 'Dorzucę do wspólnej sprawy', 'Oddam, rzeczy tylko ciążą'],
    ['Jaka praca Ci pasuje?', 'Dowodzenie ludźmi', 'Skoki na konwoje', 'Zbieranie ziół'],
    ['Co myślisz o magii?', 'Dobrze mieć magów po swojej stronie', 'Niech wreszcie wysadzą tę Barierę', 'Magia to sny, trzeba tylko słuchać'],
    ['Za co ludzie Cię cenią?', 'Dotrzymuję umów', 'Mówię, co myślę', 'Przy mnie każdy się uspokaja']
  ]}
};

import type { Dictionary } from "./types";

export const hu: Dictionary = {
  locale: "hu",
  htmlLang: "hu",
  ogLocale: "hu_HU",
  alternateLocale: "ro",
  alternateLabel: "Română",
  meta: {
    title: "Csobogó Panzió | Szállás Torockón a Székelykő lábánál",
    description:
      "Csobogó Panzió Torockón: 9 fős, 3 szobás szállás saját fürdőszobákkal. 150 lej/fő/éjszaka, május 1. és szeptember 1. között. Kérjen ajánlatot közvetlenül.",
  },
  nav: {
    rooms: "Szobák",
    prices: "Árak",
    gallery: "Galéria",
    contact: "Kapcsolat",
    enquire: "Ajánlatkérés",
    skip: "Ugrás a tartalomhoz",
    language: "Nyelv",
  },
  hero: {
    eyebrow: "Torockó · Székelykő",
    title: "Csobogó Panzió",
    subtitle: "szállás Torockón",
    lead: "A falu központjához közel, a Székelykő lábánál. 9 fős, 3 szobás panzió, teljes házként és szobánként is bérelhető.",
    primaryCta: "Ajánlatot kérek",
    secondaryCta: "Szobák megtekintése",
    imageAlt: "Kilátás a Székelykőre a torockói Csobogó Panzióból",
  },
  enquiry: {
    title: "Foglalási ajánlatkérés",
    intro:
      "Adja meg az érkezést, a távozást és a létszámot. Az üzenet e-mailben nyílik meg, vagy hívjon, illetve írjon WhatsAppon.",
    name: "Név",
    contact: "E-mail vagy telefon",
    arrival: "Érkezés",
    departure: "Távozás",
    guests: "Vendégek száma",
    stayType: "Szállás típusa",
    wholeHouse: "Teljes ház",
    room1: "1. szoba",
    room2: "2. szoba",
    room3: "3. szoba",
    message: "Megjegyzés",
    submit: "Ajánlatkérés elküldése",
    formFallback: "Űrlap megnyitása",
    whatsapp: "WhatsApp",
    call: "Hívás",
    minNightsError: "A szálláshely legalább 2 éjszakára foglalható.",
    requiredError: "Kérjük, töltse ki a kötelező mezőket.",
    capacityError: "A választott szálláshelyhez a megadott létszám túl nagy.",
    seasonNote: "Panziónk május 1. és szeptember 1. között fogad vendégeket.",
    mailSubject: "Ajánlatkérés – Csobogó Panzió",
  },
  rooms: {
    title: "Szobák",
    intro:
      "Mindhárom szobához saját, zuhanyzós fürdőszoba és WC tartozik. A panzió teljes házként és szobánként is bérelhető.",
    bathroom: "Saját zuhanyzós fürdőszoba és WC",
    enquire: "Erre a szobára kérek ajánlatot",
    items: [
      {
        id: "room-1",
        name: "1. szoba",
        capacity: "3 fő",
        beds: "2 egyszemélyes ágy + 1 pótágy",
      },
      {
        id: "room-2",
        name: "2. szoba",
        capacity: "4 fő",
        beds: "2 egyszemélyes ágy + 1 kihúzható kétszemélyes ágy",
      },
      {
        id: "room-3",
        name: "3. szoba",
        capacity: "2 fő",
        beds: "2 egyszemélyes ágy",
      },
    ],
  },
  wholeHouse: {
    title: "Teljes ház",
    text: "A 9 fős, 3 szobás panzió teljes házként is bérelhető. A vendégek közös, teljesen felszerelt kis konyhát használnak.",
    cta: "Teljes házra kérek ajánlatot",
  },
  amenities: {
    title: "Felszereltség",
    items: [
      "Wi-Fi",
      "Zárt udvar",
      "Tornác",
      "Kerti pihenőhely",
      "Grillezési lehetőség",
      "Teljesen felszerelt kis közös konyha",
      "Saját fürdőszoba minden szobához",
    ],
  },
  pricing: {
    title: "Áraink",
    season: "Panziónk május 1. és szeptember 1. között fogad vendégeket.",
    rateLabel: "Szállás ára",
    rate: "150 lej/fő/éjszaka",
    minStay: "A szálláshely legalább 2 éjszakára foglalható.",
    discountsTitle: "Kedvezmények",
    discounts: [
      "5 éves kor alatt a szállás ingyenes.",
      "5 és 10 éves kor között 10% kedvezmény jár a gyermek szállásdíjából.",
      "Legalább 4 éjszakás foglalás esetén a 4. éjszakától 10% kedvezmény jár.",
    ],
    timesTitle: "Érkezés és távozás",
    times: [
      "A szobák az érkezés napján 16:00 óra után foglalhatók el.",
      "Távozáskor a szobákat 10:00 óráig kell elhagyni.",
    ],
    availability: "Szabad időpontok",
    calendarTitles: ["1. szoba", "2. szoba", "3. szoba"],
  },
  calendar: {
    intro:
      "Válassza ki az érkezés és a távozás napját. A naptár a panzió Google-naptáraiból készült, csak a foglalt időszakokat mutatja.",
    enquiryOnly: "A kiválasztás ajánlatkérés, nem visszaigazolt foglalás.",
    prevMonth: "Előző hónap",
    nextMonth: "Következő hónap",
    stayTabs: "Szállás típusa",
    wholeHouse: "Teljes ház",
    room1: "1. szoba",
    room2: "2. szoba",
    room3: "3. szoba",
    capacity: "Legfeljebb {count} fő",
    months: [
      "január",
      "február",
      "március",
      "április",
      "május",
      "június",
      "július",
      "augusztus",
      "szeptember",
      "október",
      "november",
      "december",
    ],
    weekdays: ["H", "K", "Sze", "Cs", "P", "Szo", "V"],
    legend: "Jelmagyarázat",
    available: "Szabad",
    occupied: "Foglalt",
    selected: "Kiválasztott",
    offSeason: "Szezonon kívül",
    unknown: "Nem ellenőrzött",
    arrival: "Érkezés",
    departure: "Távozás",
    chooseArrival: "Válasszon érkezési napot.",
    chooseDeparture: "Válasszon távozási napot. A tartózkodás legalább 2 éjszaka.",
    selectedRange: "{arrival} → {departure}, {nights} éjszaka",
    enquire: "Ajánlatkérés ezekre a napokra",
    manualConfirm: "Kérek kézi visszaigazolást",
    unverified:
      "A szabad időpontok most nem ellenőrizhetők. Kérjük, kérjen kézi visszaigazolást. A naptár nem mutat kitalált szabad napokat.",
    stale:
      "A szabadidő-adatok elavultak, ezért a napok állapota nem ellenőrzött. Kérjük, kérjen kézi visszaigazolást.",
    boundaryNote:
      "A szezon végét, a szeptember 1-jei napot a panzióval még egyeztetni kell. Ez a nap nem jelenik meg szabadként.",
    minStay: "A szálláshely legalább 2 éjszakára foglalható.",
    occupiedRange: "A kiválasztott időszak foglalt éjszakát tartalmaz.",
    offSeasonRange: "A panzió ebben az időszakban nem fogad vendégeket.",
    unknownRange: "Ennek az időszaknak a szabad állapota nem ellenőrzött.",
    invalidRange: "A távozás napja legyen későbbi, mint az érkezés.",
    nightCount: "{count} éjszaka",
  },
  reviews: {
    title: "Vendégvélemények",
    intro:
      "A Travelminiten közzétett, ellenőrzött vendégértékelések. A panzió 27 értékelés alapján 9,9-es pontszámot kapott.",
    sourceLabel: "Összes értékelés a Travelminiten",
  },
  gallery: {
    title: "Galéria",
    intro: "A panzió saját fényképei: udvar, tornác, konyha, szobák és fürdőszobák.",
  },
  attractions: {
    localTitle: "Torockó látnivalói",
    localIntro:
      "Torockó különleges faluképe, népi öröksége és természeti környezete gyalogosan is könnyen felfedezhető:",
    local: [
      {
        name: "Székelykő",
        text: "A település fölé magasodó, 1129 méteres mészkőhegy. A Torockóról induló túra a falu legismertebb természeti programja.",
      },
      {
        name: "Torockói Néprajzi Múzeum",
        text: "Öt teremben mutatja be Torockó bányászati múltját, népviseletét, festett bútorait, kézművességét és használati tárgyait.",
      },
      {
        name: "Torockói vízimalom",
        text: "Torockó egyetlen fennmaradt vízimalma, a település ipari és kézműves múltjának emléke.",
      },
      {
        name: "Torockói főtér és a hagyományos fehér házak",
        text: "A Felső és Alsó Piacsor egységes, fehérre meszelt házsorai Torockó legjellegzetesebb építészeti örökségét alkotják. A helyreállított falukép 1999-ben Europa Nostra-díjat kapott.",
      },
      {
        name: "Unitárius templom",
        text: "A falu főterén álló, magas kőfallal körülvett templom. Belső tere előzetes egyeztetéssel vagy istentisztelet alkalmával látogatható.",
      },
      {
        name: "Vajor és a főtéri forrás",
        text: "A főtéren található hagyományos vízgyűjtő és itató, amelyet a Tilalmas oldalából érkező forrás táplál.",
      },
      {
        name: "Duna-Ház",
        text: "Felújított műemlék épület és kulturális központ, ahol kiállításokat, kézműves programokat, előadásokat és rendezvényeket szerveznek.",
      },
    ],
    nearbyTitle: "Közelünkben találod",
    nearbyIntro:
      "Torockóról rövid autóúttal történelmi emlékhelyek, sziklaszorosok és Erdély egyik legismertebb föld alatti látványossága is elérhető:",
    nearby: [
      {
        name: "Torockószentgyörgyi vár – 5,9 km",
        text: "A közelmúltban felújított és újra megnyitott középkori erődítmény. A kialakított útvonalakról és kilátópontokról Torockószentgyörgyre és a Torockói-hegységre nyílik kilátás.",
      },
      {
        name: "Kőközi-szoros – 9,7 km",
        text: "A Torockó és Nagyenyed között fekvő sziklaszoroson autóút vezet keresztül. A szoros fölötti turistaösvényekről a Torockói-hegységre nyílik kilátás.",
      },
      {
        name: "Tordai-hasadék – 20,7 km",
        text: "Erdély egyik legismertebb természeti látnivalója. A sziklák között vezető túraút függőhidakon és keskeny ösvényeken halad végig.",
      },
      {
        name: "Tordai sóbánya – 29,8 km",
        text: "Az egykori sóbánya hatalmas föld alatti termeivel, látványos bányajárataival és szabadidős lehetőségeivel várja a látogatókat.",
      },
      {
        name: "Nagyenyed – 24,9 km",
        text: "Történelmi város, amelynek legismertebb épített emlékei közé tartozik a vártemplom és a Bethlen Gábor Kollégium.",
      },
    ],
  },
  faq: {
    title: "Gyakori kérdések",
    items: [
      {
        question: "Mikor fogad vendégeket a panzió?",
        answer: "Panziónk május 1. és szeptember 1. között fogad vendégeket.",
      },
      {
        question: "Mennyi a szállás ára?",
        answer: "150 lej/fő/éjszaka. A szálláshely legalább 2 éjszakára foglalható.",
      },
      {
        question: "Mikor lehet elfoglalni és elhagyni a szobát?",
        answer:
          "A szobák az érkezés napján 16:00 óra után foglalhatók el. Távozáskor a szobákat 10:00 óráig kell elhagyni.",
      },
      {
        question: "Lehet háziállatot hozni?",
        answer: "Háziállat kizárólag előzetes egyeztetés alapján hozható.",
      },
      {
        question: "Hol lehet dohányozni?",
        answer: "Dohányozni csak a szabadban megengedett.",
      },
      {
        question: "Tartható rendezvény?",
        answer: "Rendezvények és összejövetelek kizárólag előzetes egyeztetés alapján tarthatók.",
      },
      {
        question: "Mikor van csendes időszak?",
        answer: "A csendes időszak 22:00 és 08:00 között tart. Ezalatt a hangoskodás nem megengedett.",
      },
    ],
  },
  contact: {
    title: "Elérhetőségünk",
    addressLines: ["Fő utca 44", "Torockó", "Fehér megye", "517610"],
    phoneLabel: "Telefon",
    emailLabel: "E-mail",
    maps: "Megnyitás térképen",
    call: "Felhívom",
  },
  footer: {
    tagline: "Szállás Torockón, a Székelykő lábánál.",
    rights: "Csobogó Panzió",
  },
  sticky: {
    label: "Ajánlatkérés",
  },
};

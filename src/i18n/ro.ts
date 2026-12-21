import type { Dictionary } from "./types";

export const ro: Dictionary = {
  locale: "ro",
  htmlLang: "ro",
  ogLocale: "ro_RO",
  alternateLocale: "hu",
  alternateLabel: "Magyar",
  meta: {
    title: "Pensiunea Csobogó | Cazare în Rimetea, la poalele Pietrei Secuiului",
    description:
      "Pensiunea Csobogó din Rimetea: cazare pentru 9 persoane, în 3 camere cu baie proprie. 150 lei/persoană/noapte, între 1 mai și 1 septembrie. Cereți o ofertă directă.",
  },
  nav: {
    rooms: "Camere",
    prices: "Prețuri",
    gallery: "Galerie",
    contact: "Contact",
    enquire: "Cerere ofertă",
    skip: "Sari la conținut",
    language: "Limbă",
  },
  hero: {
    eyebrow: "Rimetea · Piatra Secuiului",
    title: "Pensiunea Csobogó",
    subtitle: "cazare în Rimetea",
    lead: "Aproape de centrul localității, la poalele Pietrei Secuiului. Pensiune cu 3 camere și o capacitate totală de 9 persoane. Se poate închiria integral sau pe camere.",
    primaryCta: "Cer o ofertă",
    secondaryCta: "Vezi camerele",
    imageAlt: "Vedere spre Piatra Secuiului de la Pensiunea Csobogó din Rimetea",
  },
  enquiry: {
    title: "Cerere de ofertă",
    intro:
      "Completați sosirea, plecarea și numărul de oaspeți. Mesajul se deschide în e-mail, sau ne puteți suna ori scrie pe WhatsApp.",
    name: "Nume",
    contact: "E-mail sau telefon",
    arrival: "Sosire",
    departure: "Plecare",
    guests: "Număr de oaspeți",
    stayType: "Tipul cazării",
    wholeHouse: "Toată pensiunea",
    room1: "Camera 1",
    room2: "Camera 2",
    room3: "Camera 3",
    message: "Mesaj",
    submit: "Trimite cererea",
    formFallback: "Deschide formularul",
    whatsapp: "WhatsApp",
    call: "Apel",
    minNightsError: "Unitatea de cazare poate fi rezervată pentru minimum 2 nopți.",
    requiredError: "Vă rugăm să completați câmpurile obligatorii.",
    capacityError: "Numărul de oaspeți depășește capacitatea cazării alese.",
    seasonNote: "Pensiunea primește oaspeți în perioada 1 mai–1 septembrie.",
    mailSubject: "Cerere de ofertă – Pensiunea Csobogó",
  },
  rooms: {
    title: "Camere",
    intro:
      "Fiecare cameră are baie proprie, dotată cu duș și WC. Pensiunea se poate închiria integral sau pe camere.",
    bathroom: "Baie proprie, cu duș și WC",
    enquire: "Cer ofertă pentru această cameră",
    items: [
      {
        id: "room-1",
        name: "Camera 1",
        capacity: "3 persoane",
        beds: "2 paturi de o persoană și 1 pat suplimentar",
      },
      {
        id: "room-2",
        name: "Camera 2",
        capacity: "4 persoane",
        beds: "2 paturi de o persoană și 1 pat extensibil de două persoane",
      },
      {
        id: "room-3",
        name: "Camera 3",
        capacity: "2 persoane",
        beds: "2 paturi de o persoană",
      },
    ],
  },
  wholeHouse: {
    title: "Toată pensiunea",
    text: "Pensiunea cu 3 camere și capacitate de 9 persoane se poate închiria integral. Oaspeții au la dispoziție o bucătărie comună mică, complet utilată.",
    cta: "Cer ofertă pentru toată pensiunea",
  },
  amenities: {
    title: "Facilități",
    items: [
      "Wi-Fi",
      "Curte închisă",
      "Pridvor",
      "Zonă de relaxare în grădină",
      "Posibilitate de grătar",
      "Bucătărie comună mică, complet utilată",
      "Baie proprie în fiecare cameră",
    ],
  },
  pricing: {
    title: "Prețurile noastre",
    season: "Pensiunea primește oaspeți în perioada 1 mai–1 septembrie.",
    rateLabel: "Tarif de cazare",
    rate: "150 lei/persoană/noapte",
    minStay: "Unitatea de cazare poate fi rezervată pentru minimum 2 nopți.",
    discountsTitle: "Reduceri",
    discounts: [
      "Cazarea este gratuită pentru copiii cu vârsta sub 5 ani.",
      "Copiii cu vârsta între 5 și 10 ani beneficiază de o reducere de 10% din tariful de cazare.",
      "Pentru rezervările de minimum 4 nopți, începând cu a 4-a noapte se acordă o reducere de 10%.",
    ],
    timesTitle: "Sosire și plecare",
    times: [
      "Camerele pot fi ocupate în ziua sosirii după ora 16:00.",
      "În ziua plecării, camerele trebuie eliberate până la ora 10:00.",
    ],
    availability: "Disponibilitate",
    calendarTitles: ["Camera 1", "Camera 2", "Camera 3"],
  },
  calendar: {
    intro:
      "Alegeți ziua sosirii și a plecării. Calendarul folosește calendarele Google ale pensiunii și arată numai intervalele ocupate.",
    enquiryOnly: "Selecția este o cerere de ofertă, nu o rezervare confirmată.",
    prevMonth: "Luna anterioară",
    nextMonth: "Luna următoare",
    stayTabs: "Tipul cazării",
    wholeHouse: "Toată pensiunea",
    room1: "Camera 1",
    room2: "Camera 2",
    room3: "Camera 3",
    capacity: "Maximum {count} persoane",
    months: [
      "ianuarie",
      "februarie",
      "martie",
      "aprilie",
      "mai",
      "iunie",
      "iulie",
      "august",
      "septembrie",
      "octombrie",
      "noiembrie",
      "decembrie",
    ],
    weekdays: ["L", "Ma", "Mi", "J", "V", "S", "D"],
    legend: "Legendă",
    available: "Liber",
    occupied: "Ocupat",
    selected: "Selectat",
    offSeason: "În afara sezonului",
    unknown: "Neverificat",
    arrival: "Sosire",
    departure: "Plecare",
    chooseArrival: "Alegeți ziua sosirii.",
    chooseDeparture: "Alegeți ziua plecării. Șederea minimă este de 2 nopți.",
    selectedRange: "{arrival} → {departure}, {nights} nopți",
    enquire: "Cer ofertă pentru aceste zile",
    manualConfirm: "Cer confirmare manuală",
    unverified:
      "Disponibilitatea nu poate fi verificată acum. Vă rugăm să cereți o confirmare manuală. Calendarul nu afișează zile libere inventate.",
    stale:
      "Datele de disponibilitate sunt expirate, deci starea zilelor nu este verificată. Vă rugăm să cereți o confirmare manuală.",
    boundaryNote:
      "Sfârșitul sezonului, ziua de 1 septembrie, trebuie încă confirmat cu pensiunea. Această zi nu apare ca liberă.",
    minStay: "Unitatea de cazare poate fi rezervată pentru minimum 2 nopți.",
    occupiedRange: "Intervalul selectat include o noapte ocupată.",
    offSeasonRange: "Pensiunea nu primește oaspeți în această perioadă.",
    unknownRange: "Disponibilitatea acestui interval nu este verificată.",
    invalidRange: "Ziua plecării trebuie să fie după ziua sosirii.",
    nightCount: "{count} nopți",
  },
  reviews: {
    title: "Recenzii ale oaspeților",
    intro:
      "Recenzii verificate, publicate pe Travelminit. Pensiunea are nota 9,9 pe baza a 27 de recenzii.",
    sourceLabel: "Toate recenziile pe Travelminit",
  },
  gallery: {
    title: "Galerie",
    intro: "Fotografii originale ale pensiunii: curte, pridvor, bucătărie, camere și băi.",
  },
  attractions: {
    localTitle: "Atracții în Rimetea",
    localIntro:
      "Peisajul aparte al localității Rimetea, patrimoniul popular și împrejurimile naturale pot fi descoperite cu ușurință la pas:",
    local: [
      {
        name: "Piatra Secuiului",
        text: "Munte calcaros cu o altitudine de 1.129 de metri, care se înalță deasupra localității. Traseul care pornește din Rimetea este cea mai cunoscută drumeție din zonă.",
      },
      {
        name: "Muzeul Etnografic din Rimetea",
        text: "În cele cinci săli sunt prezentate trecutul minier al localității, portul popular, mobilierul pictat, meșteșugurile și obiectele tradiționale.",
      },
      {
        name: "Moara de apă din Rimetea",
        text: "Singura moară de apă păstrată în localitate, mărturie a trecutului industrial și meșteșugăresc al satului.",
      },
      {
        name: "Piața centrală și casele tradiționale albe",
        text: "Casele văruite în alb din Piața de Sus și Piața de Jos formează cea mai reprezentativă moștenire arhitecturală a localității Rimetea. Pentru restaurarea aspectului tradițional, localitatea a primit în anul 1999 premiul Europa Nostra.",
      },
      {
        name: "Biserica Unitariană",
        text: "Biserică situată în piața centrală a localității, înconjurată de un zid înalt din piatră. Interiorul poate fi vizitat cu programare prealabilă sau în timpul slujbelor religioase.",
      },
      {
        name: "Vaiorul Mare",
        text: "Bazin tradițional alimentat de izvoare, situat în Piața Centrală. Era folosit pentru adăparea animalelor, spălarea rufelor și curățarea covoarelor.",
      },
      {
        name: "Casa Duna",
        text: "Clădire monument istoric restaurată și centru cultural în care sunt organizate expoziții, activități meșteșugărești, prezentări și evenimente.",
      },
    ],
    nearbyTitle: "În apropiere",
    nearbyIntro:
      "La o distanță scurtă cu mașina de Rimetea pot fi vizitate monumente istorice, chei spectaculoase și una dintre cele mai cunoscute atracții subterane din Transilvania:",
    nearby: [
      {
        name: "Cetatea Trăscăului – 5,9 km",
        text: "Fortificație medievală recent restaurată și redeschisă vizitatorilor. Traseele amenajate și punctele de belvedere oferă priveliști asupra localității Colțești și a Munților Trascău.",
      },
      {
        name: "Cheile Vălișoarei – 9,7 km",
        text: "Drumul dintre Rimetea și Aiud traversează aceste chei spectaculoase. Traseele turistice de deasupra cheilor oferă priveliști asupra Munților Trascău.",
      },
      {
        name: "Cheile Turzii – 20,7 km",
        text: "Una dintre cele mai cunoscute atracții naturale din Transilvania. Traseul dintre stânci trece peste poduri suspendate și de-a lungul unor poteci înguste.",
      },
      {
        name: "Salina Turda – 29,8 km",
        text: "Fosta mină de sare impresionează prin sălile sale subterane uriașe, galeriile spectaculoase și posibilitățile de agrement.",
      },
      {
        name: "Aiud – 24,9 km",
        text: "Oraș istoric cunoscut pentru Cetatea Aiudului, una dintre cele mai bine păstrate cetăți medievale din Transilvania, și pentru Muzeul de Științele Naturii, cel mai vechi muzeu de acest profil din România.",
      },
    ],
  },
  faq: {
    title: "Întrebări frecvente",
    items: [
      {
        question: "În ce perioadă primește oaspeți pensiunea?",
        answer: "Pensiunea primește oaspeți în perioada 1 mai–1 septembrie.",
      },
      {
        question: "Care este tariful de cazare?",
        answer:
          "150 lei/persoană/noapte. Unitatea de cazare poate fi rezervată pentru minimum 2 nopți.",
      },
      {
        question: "Care sunt orele de sosire și de plecare?",
        answer:
          "Camerele pot fi ocupate în ziua sosirii după ora 16:00. În ziua plecării, camerele trebuie eliberate până la ora 10:00.",
      },
      {
        question: "Sunt acceptate animalele de companie?",
        answer: "Animalele de companie sunt acceptate numai cu acord prealabil.",
      },
      {
        question: "Unde este permis fumatul?",
        answer: "Fumatul este permis numai în aer liber.",
      },
      {
        question: "Se pot organiza evenimente?",
        answer: "Evenimentele și petrecerile pot fi organizate numai cu acord prealabil.",
      },
      {
        question: "Care este intervalul de liniște?",
        answer:
          "Intervalul de liniște este între orele 22:00 și 08:00. În acest interval, gălăgia nu este permisă.",
      },
    ],
  },
  contact: {
    title: "Contact",
    addressLines: ["Str. Principală nr. 44", "Rimetea", "Jud. Alba", "517610"],
    phoneLabel: "Telefon",
    emailLabel: "E-mail",
    maps: "Deschide pe hartă",
    call: "Apelează acum",
  },
  footer: {
    tagline: "Cazare în Rimetea, la poalele Pietrei Secuiului.",
    rights: "Pensiunea Csobogó",
  },
  sticky: {
    label: "Cerere ofertă",
  },
};

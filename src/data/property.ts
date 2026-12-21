export const property = {
  phoneDisplay: "+40 787 702 024",
  phoneTel: "+40787702024",
  email: "jozsagabriela@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61559475810234",
  whatsapp: "https://wa.me/40787702024",
  bookingForm: "https://forms.gle/9ukERbRguFtMipwz5",
  maps: "https://www.google.com/maps/search/?api=1&query=Strada+Principal%C4%83+44+Rimetea",
  postalCode: "517610",
  pricePerPerson: 150,
  minNights: 2,
  maxGuests: 9,
  seasonStart: "05-01",
  seasonEnd: "09-01",
  checkIn: "16:00",
  checkOut: "10:00",
  quietHoursStart: "22:00",
  quietHoursEnd: "08:00",
  calendars: [
    {
      id: "room-1",
      src: "https://calendar.google.com/calendar/embed?color=%23f691b2&mode=month&showCalendars=0&showPrint=0&showTz=0&src=8cba78375a194dddb59d822188b516cfc88550d4c0c03f110efd45fa266c914c@group.calendar.google.com&ctz=Europe/Bucharest",
    },
    {
      id: "room-2",
      src: "https://calendar.google.com/calendar/embed?color=%23f691b2&mode=month&showCalendars=0&showPrint=0&showTz=0&src=d20026cbef97fda2428d0d4d11f1c7df1c848761ad247047b0a381df7215a582@group.calendar.google.com&ctz=Europe/Bucharest",
    },
    {
      id: "room-3",
      src: "https://calendar.google.com/calendar/embed?color=%23f691b2&mode=month&showCalendars=0&showPrint=0&showTz=0&src=9589423dcac386aec5fab1ea3f0155efa28c524f9280e04069c631d42e4be90f@group.calendar.google.com&ctz=Europe/Bucharest",
    },
  ],
} as const;

export const rooms = [
  {
    id: "room-1",
    guests: 3,
    image: "/images/gallery-08-beds.jpg",
  },
  {
    id: "room-2",
    guests: 4,
    image: "/images/gallery-06-room.jpg",
  },
  {
    id: "room-3",
    guests: 2,
    image: "/images/gallery-09-twin.jpg",
  },
] as const;

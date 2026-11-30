// data/movies.js - Movie Theaters - All Countries
const MOVIES = [
  {
    country: "India",
    theaters: [
      { name: "PVR Cinemas - Hyderabad", type: "PVR, IMAX", apps: ["BookMyShow", "District App", "PVR App"], link: "https://in.bookmyshow.com/", price: "INR 150 - 500", facilities: "IMAX, 4DX, Dolby Atmos" },
      { name: "Asian Cinemas - Hyderabad", type: "Asian, Cinepolis", apps: ["BookMyShow", "District"], link: "https://in.bookmyshow.com/", price: "INR 120 - 300", facilities: "4K, Dolby" },
      { name: "INOX - Mumbai", type: "INOX", apps: ["BookMyShow"], link: "https://in.bookmyshow.com/", price: "INR 200 - 600", facilities: "IMAX" }
    ],
    payment: ["UPI", "Google Pay", "Credit Card"],
    couponApi: "BOOKMYSHOW_API_KEY"
  },
  {
    country: "UK",
    theaters: [
      { name: "Cineworld - London", type: "Cineworld, IMAX", apps: ["Cineworld App", "Odeon App"], link: "https://www.cineworld.co.uk/", price: "GBP 10 - 20", facilities: "IMAX, 4DX, ScreenX" },
      { name: "Odeon - Manchester", type: "Odeon, IMAX", apps: ["Odeon App"], link: "https://www.odeon.co.uk/", price: "GBP 10 - 18", facilities: "IMAX, Dolby" },
      { name: "Vue - Birmingham", type: "Vue", apps: ["Vue App"], link: "https://www.myvue.com/", price: "GBP 8 - 15", facilities: "4K" }
    ],
    payment: ["Apple Pay", "Google Pay", "Credit Card"],
    couponApi: "CINEWORLD_API_KEY"
  },
  {
    country: "USA",
    theaters: [
      { name: "AMC Theatres - New York", type: "AMC, IMAX", apps: ["AMC App", "Fandango"], link: "https://www.amctheatres.com/", price: "USD 15 - 25", facilities: "IMAX, Dolby Cinema" },
      { name: "Regal Cinemas - Los Angeles", type: "Regal, IMAX", apps: ["Regal App", "Fandango"], link: "https://www.regmovies.com/", price: "USD 14 - 22", facilities: "4DX, IMAX" }
    ],
    payment: ["Apple Pay", "Google Pay", "Credit Card", "PayPal"],
    couponApi: "FANDANGO_API_KEY"
  },
  {
    country: "UAE",
    theaters: [
      { name: "VOX Cinemas - Dubai Mall", type: "VOX, IMAX", apps: ["VOX App"], link: "https://www.voxcinemas.com/", price: "AED 40 - 80", facilities: "IMAX, 4DX, GOLD" },
      { name: "Novo Cinemas - Abu Dhabi", type: "Novo, IMAX", apps: ["Novo App"], link: "https://www.novocinemas.com/", price: "AED 35 - 70", facilities: "IMAX" }
    ],
    payment: ["Apple Pay", "Credit Card", "Forex Card"],
    couponApi: "VOX_API_KEY"
  }
  // Same format for remaining 191 countries
  // Add: Japan - Toho Cinemas / France - Gaumont / Germany - CineStar / Australia - Hoyts, Event Cinemas
];

const MOVIE_BOOKING_FLOW = [
  "1. Select Country > City > Theater",
  "2. Select Movie, Date, Show Time, Seat",
  "3. Apply Live Coupon from BookMyShow / Cineworld / VOX API",
  "4. Pay - UPI / Apple Pay / Google Pay / Credit Card / PayPal",
  "5. Ticket QR Code in App + Email"
];

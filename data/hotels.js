// data/hotels.js - Hotel Bookings - All Countries
const HOTELS = [
  {
    country: "India",
    apps: ["Booking.com", "MakeMyTrip", "Goibibo", "OYO", "Airbnb India"],
    hotels: [
      { name: "Taj Mahal Palace - Mumbai", price: "From INR 15000 / night", rating: "5 Star", link: "https://www.booking.com/" },
      { name: "ITC Kohenur - Hyderabad", price: "From INR 8000 / night", rating: "5 Star", link: "https://www.booking.com/" }
    ],
    bookingLink: "https://www.booking.com/",
    payment: ["UPI", "Google Pay", "Credit Card", "Forex Card"],
    couponApi: "BOOKING_AFFILIATE_API_KEY"
  },
  {
    country: "USA",
    apps: ["Booking.com", "Expedia", "Airbnb USA", "Hilton"],
    hotels: [
      { name: "The Plaza - New York", price: "From USD 500 / night", rating: "5 Star", link: "https://www.booking.com/" },
      { name: "Bellagio - Las Vegas", price: "From USD 300 / night", rating: "5 Star", link: "https://www.booking.com/" }
    ],
    bookingLink: "https://www.booking.com/",
    payment: ["Apple Pay", "Google Pay", "Credit Card", "PayPal"],
    couponApi: "BOOKING_AFFILIATE_API_KEY"
  },
  {
    country: "UK",
    apps: ["Booking.com", "Expedia UK", "Premier Inn", "Airbnb UK"],
    hotels: [
      { name: "The Ritz London", price: "From GBP 400 / night", rating: "5 Star", link: "https://www.booking.com/" },
      { name: "Premier Inn London", price: "From GBP 80 / night", rating: "3 Star", link: "https://www.booking.com/" }
    ],
    bookingLink: "https://www.booking.com/",
    payment: ["Apple Pay", "Google Pay", "Credit Card"],
    couponApi: "BOOKING_AFFILIATE_API_KEY"
  },
  {
    country: "UAE",
    apps: ["Booking.com", "Airbnb UAE", "Atlantis Dubai"],
    hotels: [
      { name: "Burj Al Arab - Dubai", price: "From AED 2000 / night", rating: "7 Star", link: "https://www.booking.com/" },
      { name: "Atlantis The Palm - Dubai", price: "From AED 1200 / night", rating: "5 Star", link: "https://www.booking.com/" }
    ],
    bookingLink: "https://www.booking.com/",
    payment: ["Apple Pay", "Credit Card", "Forex Card"],
    couponApi: "BOOKING_AFFILIATE_API_KEY"
  }
  // Same format for remaining 191 countries
];

const HOTEL_BOOKING_FLOW = [
  "1. Select Country > City > Check-in Date > Check-out Date",
  "2. Select Hotel and Room Type",
  "3. Apply Live Coupon from Booking.com Affiliate API",
  "4. Pay - UPI / Apple Pay / Google Pay / Credit Card / Forex Card / PayPal",
  "5. Booking Confirmation with Hotel Address and Map Link"
];

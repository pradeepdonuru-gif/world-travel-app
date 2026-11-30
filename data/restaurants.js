// data/restaurants.js - Bar, Restaurants & Pubs - All Countries
const RESTAURANTS = [
  {
    country: "India",
    restaurants: [
      { name: "Paradise Biryani - Hyderabad", type: "Restaurant", famous: "Hyderabad Dum Biryani", price: "INR 300 - 600", link: "https://www.swiggy.com/", rating: "4.5" },
      { name: "Bawarchi - Hyderabad", type: "Restaurant", famous: "Biryani, Haleem", price: "INR 300 - 500", link: "https://www.zomato.com/", rating: "4.4" },
      { name: "Toit - Bengaluru", type: "Pub / Bar", famous: "Craft Beer", price: "INR 1000 - 1500", link: "https://www.zomato.com/", rating: "4.6" },
      { name: "Social - Mumbai", type: "Bar / Restaurant", famous: "Cocktails, Burgers", price: "INR 800 - 1200", link: "https://www.zomato.com/", rating: "4.3" }
    ],
    bookingApps: ["Swiggy", "Zomato", "EazyDiner"],
    payment: ["UPI", "Google Pay", "Credit Card", "Cash"],
    couponApi: "ZOMATO_AFFILIATE_API_KEY",
    ageRule: "India - 21+ for Bar / Alcohol - Check State Law"
  },
  {
    country: "USA",
    restaurants: [
      { name: "Katz's Delicatessen - New York", type: "Restaurant", famous: "Pastrami Sandwich", price: "USD 20 - 30", link: "https://www.ubereats.com/", rating: "4.7" },
      { name: "The Spotted Pig - New York", type: "Bar / Restaurant", famous: "Burger, Cocktails", price: "USD 30 - 50", link: "https://www.opentable.com/", rating: "4.5" }
    ],
    bookingApps: ["Uber Eats", "OpenTable", "DoorDash"],
    payment: ["Apple Pay", "Google Pay", "Credit Card", "PayPal"],
    couponApi: "OPENTABLE_API_KEY",
    ageRule: "USA - 21+ for Bar / Alcohol"
  },
  {
    country: "UK",
    restaurants: [
      { name: "Dishoom - London", type: "Restaurant", famous: "Indian Food, Breakfast", price: "GBP 15 - 25", link: "https://deliveroo.co.uk/", rating: "4.7" },
      { name: "The Churchill Arms - London", type: "Pub", famous: "Thai Food, Beer", price: "GBP 15 - 30", link: "https://www.greeneking.co.uk/", rating: "4.5" },
      { name: "Hakkasan - London", type: "Bar / Restaurant", famous: "Chinese, Cocktails", price: "GBP 40 - 80", link: "https://www.opentable.co.uk/", rating: "4.6" }
    ],
    bookingApps: ["Deliveroo", "OpenTable UK", "Just Eat"],
    payment: ["Apple Pay", "Google Pay", "Credit Card"],
    couponApi: "DELIVEROO_API_KEY",
    ageRule: "UK - 18+ for Bar / Alcohol"
  },
  {
    country: "UAE",
    restaurants: [
      { name: "Pierchic - Dubai", type: "Restaurant", famous: "Seafood", price: "AED 200 - 400", link: "https://www.talabat.com/", rating: "4.7" },
      { name: "Zero Gravity - Dubai", type: "Beach Club / Bar", famous: "Beach, Cocktails", price: "AED 150 - 300", link: "https://www.zerogravity.ae/", rating: "4.5" }
    ],
    bookingApps: ["Talabat", "Deliveroo UAE", "Zomato UAE"],
    payment: ["Apple Pay", "Credit Card", "Forex Card"],
    couponApi: "TALABAT_API_KEY",
    ageRule: "UAE - 21+ for Bar / Alcohol - License Required"
  }
  // Same format for remaining 191 countries
  // Add: Japan - Izakaya, Sushi Bars / France - Paris Cafes / Germany - Beer Halls / Australia - Pubs
];

const RESTAURANT_BOOKING_FLOW = [
  "1. Select Country > City > Restaurant / Bar / Pub",
  "2. Select Table and Time",
  "3. Apply Live Coupon from Zomato / OpenTable / Deliveroo API",
  "4. Pay Advance - UPI / Apple Pay / Google Pay / Credit Card / PayPal",
  "5. Booking Confirmation + Map Link"
];

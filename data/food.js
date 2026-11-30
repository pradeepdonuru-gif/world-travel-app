// data/food.js - Food - Grocery + Restaurants + Delivery
const FOOD = [
  {
    country: "India",
    grocery: ["Blinkit", "BigBasket", "DMart Ready", "Amazon Fresh"],
    pizza: ["Domino's", "Pizza Hut", "La Pino'z"],
    burger: ["McDonald's", "KFC", "Burger King"],
    delivery: ["Swiggy", "Zomato", "Zepto"],
    shopping: ["Amazon", "Flipkart", "Ikea India"],
    famousFood: ["Hyderabad Biryani", "Mumbai Vada Pav", "Delhi Chole Bhature"],
    bookingLink: "https://www.swiggy.com/",
    payment: ["UPI", "Google Pay", "Credit Card", "Cash on Delivery"],
    couponApi: "SWIGGY_AFFILIATE_API_KEY"
  },
  {
    country: "USA",
    grocery: ["Walmart", "Amazon Fresh", "Instacart"],
    pizza: ["Domino's", "Pizza Hut", "Papa Johns"],
    burger: ["McDonald's", "KFC", "Burger King"],
    delivery: ["Uber Eats", "DoorDash", "Grubhub"],
    shopping: ["Amazon", "Walmart", "Ikea USA"],
    famousFood: ["New York Pizza", "Texas BBQ", "California Burger"],
    bookingLink: "https://www.ubereats.com/",
    payment: ["Apple Pay", "Google Pay", "Credit Card", "PayPal"],
    couponApi: "UBER_EATS_API_KEY"
  },
  {
    country: "UK",
    grocery: ["Tesco", "Asda", "Sainsbury's", "Lidl"],
    pizza: ["Domino's UK", "Pizza Hut UK"],
    burger: ["McDonald's UK", "KFC UK"],
    delivery: ["Deliveroo", "Uber Eats UK", "Just Eat"],
    shopping: ["Amazon UK", "Tesco", "Ikea UK"],
    famousFood: ["Fish and Chips", "Sunday Roast", "Full English Breakfast"],
    bookingLink: "https://deliveroo.co.uk/",
    payment: ["Apple Pay", "Google Pay", "Credit Card"],
    couponApi: "DELIVEROO_API_KEY"
  },
  {
    country: "UAE",
    grocery: ["Carrefour", "Lulu", "Noon"],
    pizza: ["Domino's UAE", "Pizza Hut UAE"],
    burger: ["McDonald's UAE", "KFC UAE"],
    delivery: ["Talabat", "Deliveroo UAE", "Careem Now"],
    shopping: ["Amazon UAE", "Noon", "Ikea UAE"],
    famousFood: ["Shawarma", "Mandi", "Luqaimat"],
    bookingLink: "https://www.talabat.com/",
    payment: ["Apple Pay", "Credit Card", "Forex Card"],
    couponApi: "TALABAT_API_KEY"
  }
  // Same format for remaining 191 countries
  // Add: Australia - Woolworths, Coles, Uber Eats / Canada - Tim Hortons, SkipTheDishes / Japan - Uber Eats Japan, Demae-can / etc.
];

// How Food Order Works
const FOOD_ORDER_FLOW = [
  "1. Select Country > City > Food Type",
  "2. Select Shop - Swiggy / Zomato / Uber Eats / Deliveroo",
  "3. Select Item and Add to Cart",
  "4. Apply Live Coupon from API",
  "5. Pay - UPI / Apple Pay / Google Pay / Credit Card / Forex Card",
  "6. Track Order Live on Map"
];

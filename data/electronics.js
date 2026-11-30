// data/electronics.js - Electronics - Phones, Laptops, TV, Accessories
const ELECTRONICS = [
  {
    country: "India",
    apps: ["Amazon India", "Flipkart", "Blinkit", "Croma", "Reliance Digital"],
    categories: ["Mobile", "Laptop", "TV", "Headphones", "Smart Watch", "Camera", "Home Appliances"],
    bookingLink: "https://www.amazon.in/electronics",
    payment: ["UPI", "Google Pay", "Credit Card", "EMI", "Cash on Delivery"],
    couponApi: "AMAZON_AFFILIATE_API_KEY",
    delivery: "Same Day in Hyderabad, Mumbai, Delhi"
  },
  {
    country: "USA",
    apps: ["Amazon USA", "Best Buy", "Walmart Electronics", "Apple Store USA"],
    categories: ["Mobile", "Laptop", "TV", "Headphones", "Smart Watch", "Camera"],
    bookingLink: "https://www.bestbuy.com/",
    payment: ["Apple Pay", "Google Pay", "Credit Card", "PayPal"],
    couponApi: "BESTBUY_API_KEY",
    delivery: "Same Day in New York, Los Angeles"
  },
  {
    country: "UK",
    apps: ["Amazon UK", "Currys", "Argos", "Apple Store UK"],
    categories: ["Mobile", "Laptop", "TV", "Headphones", "Smart Watch"],
    bookingLink: "https://www.currys.co.uk/",
    payment: ["Apple Pay", "Google Pay", "Credit Card"],
    couponApi: "CURRYS_API_KEY",
    delivery: "Next Day in London, Manchester"
  },
  {
    country: "UAE",
    apps: ["Amazon UAE", "Noon Electronics", "Sharaf DG", "Carrefour Electronics"],
    categories: ["Mobile", "Laptop", "TV", "Headphones", "Smart Watch"],
    bookingLink: "https://www.noon.com/",
    payment: ["Apple Pay", "Credit Card", "Forex Card"],
    couponApi: "NOON_API_KEY",
    delivery: "Same Day in Dubai, Abu Dhabi"
  }
  // Same format for remaining 191 countries
  // Add: Japan - Yodobashi, Bic Camera / Germany - MediaMarkt, Saturn / Australia - JB Hi-Fi
];

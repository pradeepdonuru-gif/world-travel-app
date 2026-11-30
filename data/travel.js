// data/travel.js - Travel - 195 Countries
const TRAVEL = {
  // HOW TICKET BUYING WORKS - REAL FLOW
  howToBuy: [
    "Step 1: Select Country and City",
    "Step 2: Select From and To Station / Airport",
    "Step 3: Select Date and Passengers",
    "Step 4: Compare Price - Flight / Bus / Train / Metro / Cab / Ship",
    "Step 5: Apply Coupon - Coupon comes from official API",
    "Step 6: Pay with UPI / Apple Pay / Google Pay / Credit Card / Forex Card / Bank Transfer",
    "Step 7: Ticket is sent to Email and in App"
  ],

  // FLIGHTS - REAL PROVIDERS
  flights: [
    { country: "India", apps: ["MakeMyTrip", "Goibibo", "Cleartrip", "Air India", "IndiGo"], airport: "Delhi Airport - DEL, Mumbai Airport - BOM, Hyderabad Airport - HYD", bookingLink: "https://www.makemytrip.com/flights/", api: "AMADEUS_API_KEY - Put your key here", payment: ["UPI", "Google Pay", "Credit Card", "Forex Card"] },
    { country: "USA", apps: ["Expedia", "Kayak", "United Airlines", "Delta"], airport: "JFK New York, LAX Los Angeles, ORD Chicago", bookingLink: "https://www.expedia.com/Flights", api: "AMADEUS_API_KEY", payment: ["Apple Pay", "Google Pay", "Credit Card", "PayPal"] },
    { country: "UK", apps: ["Skyscanner", "British Airways", "Expedia UK"], airport: "Heathrow - LHR, Gatwick - LGW, Manchester - MAN", bookingLink: "https://www.skyscanner.co.uk/", api: "SKYSCANNER_API_KEY", payment: ["Apple Pay", "Google Pay", "Credit Card"] },
    { country: "UAE", apps: ["Emirates", "Etihad", "Wego"], airport: "Dubai - DXB, Abu Dhabi - AUH", bookingLink: "https://www.emirates.com/", api: "AMADEUS_API_KEY", payment: ["Apple Pay", "Credit Card", "Forex Card"] }
    // Same format for remaining 191 countries - Add Country, Apps, Airport, Link, API, Payment
  ],

  // TRAINS
  trains: [
    { country: "India", apps: ["IRCTC", "ixigo", "ConfirmTkt"], stations: ["Hyderabad Deccan - HYB", "Secunderabad - SC", "Mumbai Central - BCT", "Delhi - NDLS"], bookingLink: "https://www.irctc.co.in/", payment: ["UPI", "Google Pay", "Credit Card"] },
    { country: "UK", apps: ["Trainline", "National Rail"], stations: ["London Kings Cross", "Manchester Piccadilly", "Edinburgh Waverley"], bookingLink: "https://www.thetrainline.com/", payment: ["Apple Pay", "Google Pay", "Credit Card"] },
    { country: "Japan", apps: ["JR Rail", "Japan Rail Pass"], stations: ["Tokyo Station", "Osaka Station", "Kyoto Station"], bookingLink: "https://www.japanrailpass.net/", payment: ["Credit Card", "Apple Pay"] },
    { country: "USA", apps: ["Amtrak"], stations: ["New York Penn", "Washington Union", "Chicago Union"], bookingLink: "https://www.amtrak.com/", payment: ["Apple Pay", "Credit Card", "PayPal"] }
  ],

  // BUS
  buses: [
    { country: "India", apps: ["RedBus", "AbhiBus", "TSRTC"], stops: ["Hyderabad - MGBS", "Secunderabad - JBS", "Mallapur Bus Stop"], bookingLink: "https://www.redbus.in/", payment: ["UPI", "Google Pay"] },
    { country: "UK", apps: ["National Express", "Megabus"], stops: ["London Victoria Coach Station", "Manchester Coach Station"], bookingLink: "https://www.nationalexpress.com/", payment: ["Apple Pay", "Credit Card"] },
    { country: "USA", apps: ["Greyhound", "FlixBus"], stops: ["New York Port Authority", "Los Angeles Union"], bookingLink: "https://www.greyhound.com/", payment: ["Apple Pay", "Credit Card"] }
  ],

  // METRO
  metro: [
    { country: "India", apps: ["Hyderabad Metro", "Delhi Metro", "Mumbai Metro"], stations: ["Hyderabad - Ameerpet", "Miyapur", "LB Nagar", "Mallapur - Near Uppal"], bookingLink: "https://www.hyderabadmetrorail.com/", payment: ["UPI", "Metro Card", "Google Pay"] },
    { country: "UK", apps: ["TfL - London Underground"], stations: ["Kings Cross", "Oxford Circus", "Victoria"], bookingLink: "https://tfl.gov.uk/", payment: ["Apple Pay", "Contactless Card"] },
    { country: "UAE", apps: ["Dubai Metro - RTA"], stations: ["Burj Khalifa / Dubai Mall", "Mall of Emirates", "Dubai Airport"], bookingLink: "https://www.rta.ae/", payment: ["Nol Card", "Apple Pay"] }
  ],

  // CABS, CARS, BIKES
  cabs: [
    { country: "India", apps: ["Ola", "Uber", "Rapido"], payment: ["UPI", "Google Pay", "Cash"] },
    { country: "USA", apps: ["Uber", "Lyft"], payment: ["Apple Pay", "Credit Card"] },
    { country: "UK", apps: ["Uber", "Bolt"], payment: ["Apple Pay", "Credit Card"] },
    { country: "UAE", apps: ["Careem", "Uber"], payment: ["Apple Pay", "Credit Card"] }
  ],

  // SHIPS / FERRIES
  ships: [
    { country: "India", apps: ["Cordelia Cruises"], routes: ["Mumbai - Goa - Lakshadweep"], bookingLink: "https://www.cordeliacruises.com/", payment: ["UPI", "Credit Card"] },
    { country: "UK", apps: ["P&O Ferries", "DFDS"], routes: ["Dover - Calais", "Newcastle - Amsterdam"], bookingLink: "https://www.poferries.com/", payment: ["Credit Card", "Apple Pay"] }
  ],

  // COUPONS - REAL SYSTEM - DO NOT HARDCODE FAKE COUPONS
  coupons: {
    info: "Coupons load live from official partner API. Example: MakeMyTrip API, Expedia Affiliate API, Trainline API.",
    apiExample: "fetch('https://api.partner.com/coupons?country=IN&key=YOUR_API_KEY')",
    paymentMethods: ["UPI", "Apple Pay", "Google Pay", "Credit Card", "Forex Card", "Bank Transfer", "PayPal"],
    note: "If coupon is expired, API will not show it. This keeps app real and legal."
  }
};

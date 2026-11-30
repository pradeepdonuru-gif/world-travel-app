// data/hospitals.js - Hospitals & Pharmacy Stores
const HOSPITALS = [
  {
    country: "India",
    hospitals: [
      { name: "Apollo Hospitals - Hyderabad", address: "Jubilee Hills, Hyderabad", phone: "Via Official Website", speciality: "Cardiology, Neurology, Ortho", link: "https://www.apollohospitals.com/" },
      { name: "Yashoda Hospitals - Hyderabad", address: "Secunderabad, Hyderabad", speciality: "Cancer, Heart, Neuro", link: "https://www.yashodahospitals.com/" },
      { name: "AIIMS Delhi", address: "New Delhi", speciality: "All Specialities", link: "https://www.aiims.edu/" }
    ],
    pharmacy: ["Apollo Pharmacy", "MedPlus", "PharmEasy", "1mg"],
    pharmacyLink: "https://www.apollopharmacy.in/",
    emergency: "108 - Ambulance India",
    payment: ["UPI", "Google Pay", "Credit Card", "Health Insurance"],
    couponApi: "APOLLO_API_KEY"
  },
  {
    country: "USA",
    hospitals: [
      { name: "Mayo Clinic", address: "Rochester, Minnesota", speciality: "All Specialities", link: "https://www.mayoclinic.org/" },
      { name: "Johns Hopkins Hospital", address: "Baltimore", speciality: "Cancer, Neuro", link: "https://www.hopkinsmedicine.org/" }
    ],
    pharmacy: ["CVS Pharmacy", "Walgreens", "Amazon Pharmacy USA"],
    pharmacyLink: "https://www.cvs.com/",
    emergency: "911 - Ambulance USA",
    payment: ["Apple Pay", "Credit Card", "Health Insurance", "PayPal"],
    couponApi: "CVS_API_KEY"
  },
  {
    country: "UK",
    hospitals: [
      { name: "St Thomas Hospital - London", address: "London", speciality: "All Specialities - NHS", link: "https://www.nhs.uk/" },
      { name: "Royal London Hospital", address: "London", speciality: "Trauma, Emergency", link: "https://www.nhs.uk/" }
    ],
    pharmacy: ["Boots Pharmacy", "Lloyds Pharmacy", "Superdrug"],
    pharmacyLink: "https://www.boots.com/",
    emergency: "999 - Ambulance UK",
    payment: ["Apple Pay", "Credit Card", "NHS"],
    couponApi: "BOOTS_API_KEY"
  },
  {
    country: "UAE",
    hospitals: [
      { name: "Aster Hospital Dubai", address: "Dubai", speciality: "All Specialities", link: "https://www.asterhospitals.com/" },
      { name: "NMC Hospital Abu Dhabi", address: "Abu Dhabi", speciality: "All Specialities", link: "https://www.nmc.ae/" }
    ],
    pharmacy: ["Aster Pharmacy", "Life Pharmacy"],
    pharmacyLink: "https://www.asterpharmacy.ae/",
    emergency: "998 - Ambulance UAE",
    payment: ["Apple Pay", "Credit Card", "Health Insurance"],
    couponApi: "ASTER_API_KEY"
  }
  // Same format for remaining 191 countries - Add Hospital Name, Address, Speciality, Link, Pharmacy, Emergency Number
];

const HOSPITAL_BOOKING_FLOW = [
  "1. Select Country > City > Hospital",
  "2. Select Doctor and Speciality",
  "3. Select Date and Time",
  "4. Apply Coupon from Hospital API",
  "5. Pay - UPI / Apple Pay / Google Pay / Credit Card / Insurance",
  "6. Appointment Confirmation in Email + App"
];

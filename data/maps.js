// data/maps.js - Maps - Google, Apple, Waze + Country Maps
const MAPS = {
  // GLOBAL MAPS - Works in all 195 countries
  global: [
    { name: "Google Maps", link: "https://maps.google.com/", features: "Live Traffic, Directions, Bus / Train / Metro, Street View", countries: "195 Countries" },
    { name: "Apple Maps", link: "https://maps.apple.com/", features: "3D Maps, Flyover, Directions", countries: "180+ Countries" },
    { name: "Waze Maps", link: "https://www.waze.com/live-map", features: "Live Traffic, Police Alert, Accident Alert", countries: "185+ Countries" },
    { name: "OpenStreetMap", link: "https://www.openstreetmap.org/", features: "Free Map, Offline Map", countries: "195 Countries" }
  ],

  // COUNTRY SPECIFIC MAPS
  countryMaps: [
    { country: "India", apps: ["Google Maps India", "MapMyIndia - Mappls"], link: "https://www.mappls.com/", features: "Indian Languages, House Numbers" },
    { country: "China", apps: ["Baidu Maps", "Amap - Gaode Maps"], link: "https://map.baidu.com/", features: "China Offline Map - Google Maps does not work well in China" },
    { country: "Japan", apps: ["Google Maps Japan", "Yahoo Japan Maps"], link: "https://map.yahoo.co.jp/", features: "Train Timetable" },
    { country: "South Korea", apps: ["Naver Maps", "KakaoMap"], link: "https://map.naver.com/", features: "Korea Best Map - Google Maps Limited" },
    { country: "Russia", apps: ["Yandex Maps"], link: "https://yandex.com/maps/", features: "Russia Best Map" },
    { country: "UAE", apps: ["Google Maps UAE", "Waze UAE"], link: "https://maps.google.com/", features: "Dubai Metro Map" },
    { country: "UK", apps: ["Google Maps UK", "Citymapper London"], link: "https://citymapper.com/", features: "London Bus, Tube" }
    // Same format for remaining 188 countries
  ],

  // HOW MAPS WORKS IN APP
  howToUse: [
    "1. User selects Country > City > Place - Temple, Hotel, Stadium, Hospital",
    "2. App opens Google Maps link with that place",
    "3. User can choose - Google Maps / Apple Maps / Waze",
    "4. User gets Route - Car / Bike / Bus / Train / Walk",
    "5. User gets Distance + Time + Traffic"
  ],

  // FUNCTION - Open Map
  openMap: function(place, country){
    const query = encodeURIComponent(place + ", " + country);
    return {
      google: `https://www.google.com/maps/search/?api=1&query=${query}`,
      apple: `https://maps.apple.com/?q=${query}`,
      waze: `https://www.waze.com/live-map?query=${query}`
    };
  }
};

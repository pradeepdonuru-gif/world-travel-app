// data/worldclock.js - World Clock - Real Time - No API Needed - Uses Browser Time
const WORLDCLOCK = [
  { country: "India", timezone: "Asia/Kolkata", capital: "New Delhi" },
  { country: "Pakistan", timezone: "Asia/Karachi", capital: "Islamabad" },
  { country: "Bangladesh", timezone: "Asia/Dhaka", capital: "Dhaka" },
  { country: "Nepal", timezone: "Asia/Kathmandu", capital: "Kathmandu" },
  { country: "Sri Lanka", timezone: "Asia/Colombo", capital: "Colombo" },
  { country: "USA - New York", timezone: "America/New_York", capital: "Washington D.C." },
  { country: "USA - Los Angeles", timezone: "America/Los_Angeles", capital: "Washington D.C." },
  { country: "UK", timezone: "Europe/London", capital: "London" },
  { country: "France", timezone: "Europe/Paris", capital: "Paris" },
  { country: "Germany", timezone: "Europe/Berlin", capital: "Berlin" },
  { country: "UAE", timezone: "Asia/Dubai", capital: "Abu Dhabi" },
  { country: "Saudi Arabia", timezone: "Asia/Riyadh", capital: "Riyadh" },
  { country: "Japan", timezone: "Asia/Tokyo", capital: "Tokyo" },
  { country: "China", timezone: "Asia/Shanghai", capital: "Beijing" },
  { country: "Australia - Sydney", timezone: "Australia/Sydney", capital: "Canberra" },
  { country: "New Zealand", timezone: "Pacific/Auckland", capital: "Wellington" },
  { country: "Canada - Toronto", timezone: "America/Toronto", capital: "Ottawa" },
  { country: "Singapore", timezone: "Asia/Singapore", capital: "Singapore" },
  { country: "Thailand", timezone: "Asia/Bangkok", capital: "Bangkok" },
  { country: "Italy", timezone: "Europe/Rome", capital: "Rome" }
  // Same format for remaining 175 countries - Add Country, Timezone, Capital
  // Full timezone list: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
];

// FUNCTION - Show Real Time
function getWorldTime(){
  return WORLDCLOCK.map(c=>{
    const time = new Date().toLocaleString('en-US', { timeZone: c.timezone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
    const date = new Date().toLocaleDateString('en-US', { timeZone: c.timezone });
    return `<p><b>${c.country} - ${c.capital}:</b> ${time} - ${date}</p>`;
  }).join('');
}

// Auto update every 1 second
setInterval(()=>{
  const el = document.getElementById('worldclock');
  if(el) el.innerHTML = getWorldTime();
}, 1000);

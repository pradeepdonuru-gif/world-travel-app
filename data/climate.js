// data/climate.js - Climate & Weather - Real Live Data
const CLIMATE = {
  // REAL WEATHER API - Use OpenWeatherMap - Free
  api: "OPENWEATHER_API_KEY - Get free key from openweathermap.org",
  apiExample: "https://api.openweathermap.org/data/2.5/weather?q=Hyderabad&appid=YOUR_KEY&units=metric",

  // FUNCTION - Get Live Weather - Call this in app.js
  getWeather: async function(city){
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_KEY&units=metric`);
    const data = await res.json();
    return {
      city: data.name,
      temp: data.main.temp + "°C",
      feelsLike: data.main.feels_like + "°C",
      humidity: data.main.humidity + "%",
      weather: data.weather[0].description,
      wind: data.wind.speed + " km/h",
      image: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
    };
  },

  // BEST TIME TO VISIT - 195 COUNTRIES - SAMPLE - COPY SAME FORMAT FOR ALL
  bestTime: [
    { country: "India", bestTime: "October to March", climate: "Summer Hot 35-45°C, Monsoon June-Sept, Winter Pleasant 15-25°C", image: "https://images.unsplash.com/photo-india-weather" },
    { country: "USA", bestTime: "April to June, Sept to Oct", climate: "Summer Hot, Winter Cold with Snow in North", image: "https://images.unsplash.com/photo-usa-weather" },
    { country: "UK", bestTime: "May to September", climate: "Cool, Rainy, Summer 18-25°C, Winter 2-8°C", image: "https://images.unsplash.com/photo-uk-weather" },
    { country: "UAE", bestTime: "November to March", climate: "Summer Very Hot 40-50°C, Winter Pleasant 20-28°C", image: "https://images.unsplash.com/photo-uae-weather" },
    { country: "Japan", bestTime: "March to May - Cherry Blossom, Oct to Nov - Autumn", climate: "Spring Pleasant, Summer Humid, Winter Snow", image: "https://images.unsplash.com/photo-japan-weather" },
    { country: "Thailand", bestTime: "November to February", climate: "Hot and Humid, Monsoon June-Oct", image: "https://images.unsplash.com/photo-thailand-weather" },
    { country: "Australia", bestTime: "October to April", climate: "Summer Dec-Feb, Winter June-Aug - Opposite of India", image: "https://images.unsplash.com/photo-australia-weather" },
    { country: "New Zealand", bestTime: "November to April", climate: "Summer Dec-Feb, Winter June-Aug, Christchurch Rain in Dec", image: "https://images.unsplash.com/photo-nz-weather" },
    { country: "France", bestTime: "April to June, Sept to Oct", climate: "Mild Summer, Cold Winter", image: "https://images.unsplash.com/photo-france-weather" },
    { country: "Canada", bestTime: "June to September", climate: "Very Cold Winter -20°C, Pleasant Summer 20-28°C", image: "https://images.unsplash.com/photo-canada-weather" }
    // Same format for remaining 185 countries - Add Country, BestTime, Climate, Image
  ]
};

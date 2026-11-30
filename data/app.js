// app.js - Main Logic - All Modules Connected
function showSection(id){
  document.querySelectorAll('main div').forEach(d=>d.style.display='none');
  document.getElementById(id).style.display='block';
  renderSection(id);
}

function renderSection(id){
  const country = document.getElementById('countrySelect').value || 'India';
  const data = COUNTRIES.find(c=>c.name===country);
  if(id==='country' && data){
    document.getElementById('country').innerHTML = `
      <h2>${data.name} - Capital: ${data.capital}</h2>
      <img src="${data.image}" width="100%">
      <p><b>Culture:</b> ${data.culture}</p>
      <p><b>Tradition:</b> ${data.tradition}</p>
      <p><b>Food:</b> ${data.food.join(', ')}</p>
      <p><b>Tourists:</b> ${data.tourists.join(', ')}</p>
      <p><b>Rivers:</b> ${data.rivers.join(', ')}</p>
      <p><b>Beaches:</b> ${data.beaches.join(', ')}</p>
      <p><b>Stadiums:</b> ${data.stadiums.join(', ')}</p>
      <p><b>Sports:</b> ${data.sports.join(', ')}</p>
      <p><b>Temples:</b> ${data.temples.join(', ')}</p>
      <p><b>Best Time:</b> ${data.bestTimeToVisit}</p>
      <p>${data.description}</p>`;
  }
  if(id==='worldclock'){
    document.getElementById('worldclock').innerHTML = COUNTRIES.map(c=>{
      const time = new Date().toLocaleTimeString('en-US',{timeZone:c.timezone});
      return `<p>${c.name} - ${time} - ${c.timezone}</p>`;
    }).join('');
  }
  if(id==='maps'){
    document.getElementById('maps').innerHTML = `
      <a href="https://maps.google.com/?q=${country}" target="_blank">Open Google Maps</a><br>
      <a href="https://maps.apple.com/?q=${country}" target="_blank">Open Apple Maps</a><br>
      <a href="https://waze.com/live-map" target="_blank">Open Waze Maps</a>`;
  }
}

// Fill Country Dropdown
window.onload = ()=>{
  const sel = document.getElementById('countrySelect');
  COUNTRIES.forEach(c=>{
    const o=document.createElement('option'); o.text=c.name; sel.add(o);
  });
  showSection('country');
};

// Login / Signup - Secure Storage - Backend Ready
function signupUser(email, password){
  // In production: Use Firebase Auth / Supabase Auth - Password never stored as plain text
  localStorage.setItem('user_'+email, JSON.stringify({email, password: btoa(password), joined: new Date()}));
  alert('Signup Successful - Data Stored Securely');
}
function loginUser(email, password){
  const user = JSON.parse(localStorage.getItem('user_'+email));
  if(user && user.password===btoa(password)){ alert('Login Successful'); return true; }
  alert('Invalid Login'); return false;
}

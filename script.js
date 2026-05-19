const APIKey = "1262b5fdb2e0423067478fbd9e73df25";
const api_key = 'TUNvRDM2cXJkWkZ1cURYODlqWWJQc2lXb0YzNDZPUWtpY2JsOERieg==';
let country = document.getElementById('country');
let state = document.getElementById('state');
let city = document.getElementById('city');
let desc = document.getElementById('desc');
let temp = document.getElementById('temp');
let humidity = document.getElementById('humidity');
let pressure = document.getElementById('pressure');
let windSpeed = document.getElementById('windSpeed');
let placeName = document.getElementById('placeName');
let btn = document.getElementById('submit');
let topDiv = document.getElementById('top');
let metaData = document.getElementById('metaData');
let weatherIcon = document.getElementById('weatherIcon');
let notFound = document.getElementById('notFound');
let weatherData = document.getElementById('weatherData');
let displayForecast = document.getElementById('weatherForecast');


 let arr = [];
  let latitude;
  let longitude;
let weatherForeCast= [];
btn.addEventListener('click',()=>displayWeather())
document.addEventListener("DOMContentLoaded", () => {
   fetchAddress("countries");
});
country.addEventListener("change", (e) =>{
  fetchAddress("states", country.value)
}
);
state.addEventListener("change", (e) =>{
  fetchAddress("cities", country.value, state.value)
}
);
city.addEventListener('change',()=>{
fetchLocation();
})


async function fetchLocation(){
  let cityName;
  let stateName;
  let countryName;
  city.value? cityName = city.value : "";
  state.value? stateName = state.value : "";
 country.value? countryName = country.value : "";
  const res = await fetch(`http://api.openweathermap.org/geo/1.0/direct?q=${cityName},${stateName},${countryName}&appid=${APIKey}`);
  const data = await res.json();
  console.log(data)
  if(data.length==""){
    latitude = "";
    longitude= "";
  }
  data.forEach(el=>{
 latitude = el.lat;
  longitude = el.lon;
  })
  console.log(latitude,longitude)
    if(!latitude || !longitude) return;

  fetchWeather(latitude,longitude);
}
async function fetchWeather(latitude,longitude){
   weatherForeCast.length = 0;
  console.log(latitude,longitude)
  if(!latitude || !longitude){
    console.log('no')
  };
     const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${APIKey}`) 
     const data = await res.json();
     console.log(data)
    const name = {name : data.name};
    //  arr.push(...data.weather,data.main,data.wind,name)
    arr.push(data);
     console.log(arr)
     fetchWeatherForecast(latitude,longitude);
}

async function fetchWeatherForecast(latitude,longitude){
const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${APIKey}`)
let data = await res.json();
data = data.list;
console.log(data);
let date = data[0].dt_txt.split(" ")[0];
weatherForeCast.push(data[0]);
console.log(date);
data.forEach(el=>{
  if(date!=el.dt_txt.split(" ")[0]) {
    date=el.dt_txt.split(" ")[0];
    weatherForeCast.push(el);
  }
  console.log(date);
})
console.log(weatherForeCast)

}

function displayWeatherForecast(){
  displayForecast.innerHTML = "";
  if(!weatherForeCast.length) displayForecast.innerHTML = "";
  weatherForeCast.forEach(el=>{
    displayForecast.innerHTML += 
    `<div id="${el.dt_txt}" onclick="addWeatherData('${el.dt_txt}')">
    <span class="date">${el.dt_txt.split(" ")[0]}</span>
     <span class="img"><img src="http://openweathermap.org/img/wn/${el.weather[0].icon}@2x.png" alt=""></span>
     </div>`
  })
  // weatherForeCast.length = "";
}


function addWeatherData(id){
  console.log(id)
  console.log(weatherForeCast)
const dayData = weatherForeCast.find(el=> el.dt_txt==id);
console.log(dayData)
arr.push(dayData)
displayWeather();
}

function displayWeather(){
  if(!arr.length){
weatherData.classList.add('hidden');
notFound.classList.remove('hide');
weatherForeCast.length = "";
displayWeatherForecast();
    return;
  };
weatherData.classList.remove('hidden');
notFound.classList.add('hide');
   arr.forEach(el=>{
 el.weather[0].description? desc.innerHTML =  el.weather[0].description : "";
 el.main.temp? temp.innerHTML = `Temperature : ${el.main.temp} ` : "";
el.main.humidity? humidity.innerHTML = `Humidity : ${el.main.humidity}` : "";
 el.main.pressure? pressure.innerHTML = `Pressure : ${el.main.pressure}` : "";
  el.wind.speed? windSpeed.innerHTML = `Wind Speed : ${el.wind.speed}` : "";
  el.name? placeName.innerHTML = `in ${el.name}` : "";
 el.weather[0].icon? weatherIcon.src = `http://openweathermap.org/img/wn/${el.weather[0].icon}@2x.png`:"";
 })
 
 console.log(arr);
  arr.length = 0;
 console.log(arr);
 displayWeatherForecast();
 
}

async function fetchAddress(type, countryCode, stateCode) {
  let key ;
  switch (type) {
    case "countries":
      key = country;
      getLocationCountry(type)
      break;

    case "states":
      key = state;
      getLocationState(type,countryCode);
      break;

    case "cities":
       key = city;
      getLocationCity(type,countryCode,stateCode);
      break;
  }
}

async function getLocationCountry(type){
  const res = await fetch(` https://api.countrystatecity.in/v1/${type}`,
      { headers: { "X-CSCAPI-KEY": api_key } })
  const data = await res.json();
 renderAddress(data,country);
}
async function getLocationState(type,countryCode){
 const res = await fetch(`https://api.countrystatecity.in/v1/countries/${countryCode}/states`, 
  { headers: { "X-CSCAPI-KEY": api_key } })

  const data = await res.json();
  console.log(data)
 renderAddress(data,state);
}
async function getLocationCity(type,countryCode,stateCode){
   const res = await fetch(`https://api.countrystatecity.in/v1/countries/${countryCode}/states/${stateCode}/cities`,
     { headers: { "X-CSCAPI-KEY": api_key } })

  const data = await res.json();
  console.log(data)
 renderAddress(data,city );
}
function renderAddress(data,val) {
  val.innerHTML = "";
  if (!data.length)  val.innerHTML += `<option value="">Not available</option>`;
 else {
  val.innerHTML += `<option value="">--Select--</option>`;
    data.forEach((el) => {
  val==city ? val.innerHTML += `<option value="${el.name}">${el.name}</option>`:  val.innerHTML += `<option value="${el.iso2}">${el.name}</option>`;
    });
  }
}
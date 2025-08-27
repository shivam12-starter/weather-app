let  cityname = document.getElementById("city")
let countryname =document.getElementById("country")
let cityval = cityname.value;
let countryval = countryname.value;
let  gobtn = document.getElementById("go")
let icon = document.getElementById("icon");
let temp = document.getElementById("temp");
let humidity = document.getElementById("humidity");
let windspeed = document.getElementById("wind");
let aqi  = document.getElementById("aqi");
let place = document.getElementById("place");
let weathericon = document.getElementById("map");

gobtn.addEventListener("click",()=>{
    place.innerText = `${cityval},${countryval}`
})
function getweather() {

    fetch(`http://api.weatherapi.com/v1/current.json?key=4f87ff16c94642fb866193847251708&q=${cityval},${countryval}&aqi=yes
`)
    .then((res)=>res.json())
    .then((data)=>{
   let apitemp =  data.current.temp_c
   temp.innerText = `${apitemp}°C`
   let apihumidity = data.current.humidity
   humidity.innerText = `${apihumidity}%`
   let apiwind = data.current.wind_kph
   windspeed.innerText = `${apiwind}km/h`
   let apiaqi = data.current.air_quality.pm2_5
   aqi.innerText = `${apiaqi}µg/m³`
   let apiicon = data.current.condition.icon
   weathericon.src = `${apiicon}`
   weathericon.alt = `${apiicon}`
   weathericon.style.height = `150px`
   weathericon.style.width = `100px`
   let condition = data.current.condition.text
   icon.innerText = `${condition}`
   console.log(data)
    })
    .catch((err) => {
        console.error("Error fetching weather:", err);
        alert("Could not fetch weather. Please check the city/state name.");
    });

}
gobtn.addEventListener("click",getweather)
getweather()

window.onload = () => {
    cityname.value = "Delhi";
    countryval.value = "India";
    getweather();
};
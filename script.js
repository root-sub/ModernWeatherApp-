const button = document.querySelector("#getLocation");

const country = document.querySelector("#country");
const reg = document.querySelector("#region");
const city = document.querySelector("#cityName");
const temp = document.querySelector("#temperature");
const localtime = document.querySelector("#localtime");
const weatherIcon = document.querySelector("#weatherIcon");

async function getData(lat, long) {
  //function to fetch data from the weather API and i used async because fetching data is a asynchronous operation.
  const promise = await fetch(
    `http://api.weatherapi.com/v1/current.json?key=dbff1e3ce1344d26863190701251011&q=${lat},${long}&aqi=yes`
  );

  return await promise.json(); // returning the data in json format.
}

async function gotLocation(position) {
  const result = await getData(
    position.coords.latitude,
    position.coords.longitude
  );
  console.log(result); //logging the result obtained from the API.
  country.innerText = result.location.country; // country
  city.innerText = result.location.name; // city
  reg.innerText = result.location.region; // region
  temp.innerText = result.current.temp_c + "°C";
  localtime.innerText = result.location.localtime; // local time
  weatherIcon.src = "https:" + result.current.condition.icon; // weather icon
}

function errorInGettingLocation() {
  alert("Unable to retrieve your location");
  console.log(" There is an error in getting location");
}

button.addEventListener("click", async () => {
  const status = navigator.geolocation.getCurrentPosition(
    gotLocation,
    errorInGettingLocation
  );
});

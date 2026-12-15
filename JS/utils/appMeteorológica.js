import {WEATHER_API_KEY} from "../config.js"
export async function getWeather() {

try{
const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${WEATHER_API_KEY}&q=auto:ip&days=1&aqi=no&alerts=no`)

if(!response.ok){
    throw new Error("esto no funciona")
}

const data = await response.json()
 pintarDatosCurrentLocation(data)
 pintarPronosticoHoras(data)

return data
}
catch(error){throw error
}}

const emojisClima = [
  { codes: [1000], dia: "☀️", noche: "🌙" },
  { codes: [1003], dia: "⛅", noche: "☁️" }, 
  { codes: [1006, 1009], dia: "☁️" },
  { codes: [1030, 1135, 1147], dia: "🌫️" },
  { codes: [1150, 1153, 1168, 1171], dia: "🌦️", noche: "🌧️" },
  { codes: [1063, 1180, 1183, 1186, 1189, 1240], dia: "🌧️" },
  { codes: [1192, 1195, 1243, 1246], dia: "⛈️" },
  { codes: [1069, 1072, 1198, 1201, 1204, 1207, 1249, 1252, 1261, 1264], dia: "🌨️" },
  { codes: [1066, 1114, 1117, 1210, 1213, 1216, 1219, 1222, 1225, 1255, 1258], dia: "❄️" },
  { codes: [1087, 1273, 1276, 1279, 1282], dia: "⚡" }
];

function obenterEmojisClima(code, isDay){

    const encontrado = emojisClima.find((item) => item.codes.includes(code))
    if (encontrado) {
       return  isDay === 0 && encontrado.noche ? encontrado.noche : encontrado.dia
    } else {
       return "🌡️";
    }
   
}

function pintarPronosticoHoras(data){
   const pronostico = document.getElementById("forecastWeather")
   const horas = data.forecast.forecastday[0].hour
   

  const targjesHoras = horas.map((hora) => {
    const emojiHora = obenterEmojisClima(hora.condition.code, hora.is_day)
    const horaFormateada = hora.time.split(" ")[1];
    return`
      <div class="hora-item">
        <span>${horaFormateada}</span>
        <span>${emojiHora}</span>
        <span>${hora.temp_c} °C</span>
      </div>
    `
})
  pronostico.innerHTML = targjesHoras.join("")
}

function pintarDatosCurrentLocation(data) {

   const emojiActual = obenterEmojisClima(data.current.condition.code, data.current.is_day)
   const tiempoactual = document.getElementById("currentWeather")


   const templatecurrent = `
                    <div class="ubicacion-fila">
                       <h2>${data.location.country}  |</h2>
                       <h3>${data.location.region} |</h3>
                       <p>${data.location.name}</p>
                     </div>
                     <p class="estado-clima">${data.current.condition.text}</p>
                   
                    
                    <div class="current-data">
                        <div class="current-grande">
                           <p class="emoji">${emojiActual}</p>
                           <div>
                            <p>${data.current.temp_c} °C</p>
                           </div>
                           <ul>
                            <li>Precipitaciones: ${data.current.precip_in}%</li>
                            <li>Humedad: ${data.current.humidity}%</li>
                            <li>viento: ${data.current.wind_kph} km/h</li>
                           </ul>
                        </div>
                    </div>
                           `
tiempoactual.innerHTML = templatecurrent

}




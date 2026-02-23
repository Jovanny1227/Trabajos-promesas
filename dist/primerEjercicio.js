"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
async function ClimaArmenia() {
    try {
        const api1 = fetch("https://api.open-meteo.com/v1/forecast?latitude=4.53&longitude=-75.68&current_weather=true");
        const api2 = fetch("https://wttr.in/Armenia,Colombia?format=j1");
        const api3 = fetch("https://goweather.herokuapp.com/weather/Armenia");
        const respuesta = await Promise.race([api1, api2, api3]);
        const datos = await respuesta.json();
        if (datos.current_weather) {
            console.log("Gano Open-Meteo");
            console.log("Temperatura:", datos.current_weather.temperature, "°C");
        }
        else if (datos.current_condition) {
            console.log("Gano wttr.in");
            console.log("Temperatura:", datos.current_condition[0].temp_C, "°C");
        }
        else if (datos.temperature) {
            console.log("Gano GoWeather");
            console.log("Temperatura:", datos.temperature);
        }
        else {
            console.log("No se pudo obtener la temperatura");
        }
    }
    catch (error) {
        console.log("Error:", error);
    }
}
ClimaArmenia();

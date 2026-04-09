async function getWeather() {
    let city = document.getElementById("city").value;

   let apiKey = "29209a4adcc600a4b7fe32294de03995";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`;

    try {
        let response = await fetch(url);
        let data = await response.json();

        if (data.cod === 200) {
            document.getElementById("result").innerText =
                `🌡 Temperature: ${data.main.temp}°C\n🌥 Weather: ${data.weather[0].main}`;
        } else {
            document.getElementById("result").innerText = "❌ City not found";
        }
    } catch (error) {
        document.getElementById("result").innerText = "⚠️ Error fetching data";
    }
}
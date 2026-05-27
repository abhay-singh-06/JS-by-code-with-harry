async function getWeather() {
  const city = document.getElementById("city").value;
  if (city === "") {
    alert("Please Enter a City Name");
    return;
  }
  const apiKey = "YOUR_API_KEY";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    if (data.cod === "404") {
      document.getElementById("result").innerHTML = "city not found!";
      return;
    }
    document.getElementById("result").innerHTML = `
    <h2>${data.name}</h2>
    <p>🌡 Temperature: ${data.main.temp} °C</p>
     <p>☁ Weather: ${data.weather[0].main}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
    `;
  } catch (error) {
    console.log("Error");
    document.getElementById("result").innerHTML = "Error fetching data";
  }
}

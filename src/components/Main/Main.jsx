import React, { useState } from 'react';
import './Main.css';
import { assets } from '../../assets/assets';

const Main = () => {
  const apiKey = "49708987a699193bf97ea516d5b85642";
  const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [weatherIcon, setWeatherIcon] = useState(assets.rain_icon);

  const checkWeather = async () => {
    if (!city) return;

    try {
      const response = await fetch(`${apiUrl}${city}&appid=${apiKey}`);
      const data = await response.json();

      if (data.cod === 200) {
        setWeatherData({
          name: data.name,
          temp: Math.round(data.main.temp),
          humidity: data.main.humidity,
          wind: data.wind.speed,
          main: data.weather[0].main,
        });

        // Change weather icon based on condition
        switch (data.weather[0].main) {
          case "Clouds":
            setWeatherIcon(assets.clouds_icon);
            break;
          case "Clear":
            setWeatherIcon(assets.clear_icon);
            break;
          case "Rain":
            setWeatherIcon(assets.rain_icon);
            break;
          case "Drizzle":
            setWeatherIcon(assets.drizzle_icon);
            break;
          case "Mist":
            setWeatherIcon(assets.mist_icon);
            break;
          default:
            setWeatherIcon(assets.rain_icon);
            break;
        }
      } else {
        alert("City not found!");
      }
    } catch (error) {
      console.error("Error fetching weather data:", error);
    }
  };

  return (
    <div className="main">
      <div className="card">
        <div className="search">
          <input
            type="text"
            placeholder="Enter city name"
            spellCheck="false"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && checkWeather()} // Search on Enter
          />
          <button onClick={checkWeather}>
            <img src={assets.search_icon} alt="search" />
          </button>
        </div>

        {weatherData && (
          <div className="weather">
            <img src={weatherIcon} alt="weather" className="weather-icon" />
            <h1 className="temp">{weatherData.temp}°C</h1>
            <h2 className="city">{weatherData.name}</h2>
            <div className="details">
              <div className="col">
                <img src={assets.humidity_icon} alt="humidity" />
                <div>
                  <p className="humidity">{weatherData.humidity}%</p>
                  <p>Humidity</p>
                </div>
              </div>
              <div className="col">
                <img src={assets.wind_icon} alt="wind" />
                <div>
                  <p className="wind">{weatherData.wind} kmph</p>
                  <p>Wind Speed</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Main;

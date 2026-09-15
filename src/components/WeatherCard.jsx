import { useEffect, useState } from "react";
import "../styles/WeatherCard.css";

function WeatherCard() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Hyderabad fallback coordinates
  const DEFAULT_LATITUDE = 17.3850;
  const DEFAULT_LONGITUDE = 78.4867;

  useEffect(() => {
    getWeather();
  }, []);

  const getWeather = () => {
    // Try to get the user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeather(
            position.coords.latitude,
            position.coords.longitude
          );
        },
        () => {
          // If location permission is denied,
          // use Hyderabad as fallback
          fetchWeather(
            DEFAULT_LATITUDE,
            DEFAULT_LONGITUDE
          );
        }
      );
    } else {
      // Browser does not support geolocation
      fetchWeather(
        DEFAULT_LATITUDE,
        DEFAULT_LONGITUDE
      );
    }
  };

  const fetchWeather = async (latitude, longitude) => {
    try {
      setLoading(true);
      setError(false);

      const url =
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${latitude}` +
        `&longitude=${longitude}` +
        `&current=temperature_2m,weather_code,precipitation` +
        `&hourly=precipitation_probability` +
        `&forecast_days=1` +
        `&timezone=auto`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Weather API failed");
      }

      const data = await response.json();

      const currentTime = data.current.time;

      // Find current hour index
      const currentHourIndex = data.hourly.time.findIndex(
        (time) => time === currentTime
      );

      let precipitationProbability = 0;

      if (currentHourIndex !== -1) {
        precipitationProbability =
          data.hourly.precipitation_probability[
            currentHourIndex
          ] || 0;
      }

      setWeather({
        temperature: Math.round(
          data.current.temperature_2m
        ),

        weatherCode: data.current.weather_code,

        precipitation: Math.round(
          precipitationProbability
        ),

        description: getWeatherDescription(
          data.current.weather_code
        ),

        icon: getWeatherIcon(
          data.current.weather_code
        ),
      });

      setLoading(false);
    } catch (error) {
      console.error(
        "Weather Error:",
        error
      );

      setError(true);
      setLoading(false);
    }
  };

  // Weather description based on WMO weather codes
  const getWeatherDescription = (code) => {
    if (code === 0) {
      return "Clear sky";
    }

    if (code === 1 || code === 2) {
      return "Partly cloudy";
    }

    if (code === 3) {
      return "Mostly cloudy";
    }

    if (
      code === 45 ||
      code === 48
    ) {
      return "Foggy";
    }

    if (
      code >= 51 &&
      code <= 57
    ) {
      return "Drizzle";
    }

    if (
      code >= 61 &&
      code <= 67
    ) {
      return "Rainy";
    }

    if (
      code >= 71 &&
      code <= 77
    ) {
      return "Snowy";
    }

    if (
      code >= 80 &&
      code <= 82
    ) {
      return "Rain showers";
    }

    if (
      code >= 95 &&
      code <= 99
    ) {
      return "Thunderstorm";
    }

    return "Mostly cloudy";
  };

  // Weather icon based on WMO code
  const getWeatherIcon = (code) => {
    if (code === 0) {
      return "☀️";
    }

    if (code === 1) {
      return "🌤️";
    }

    if (code === 2) {
      return "⛅";
    }

    if (code === 3) {
      return "☁️";
    }

    if (
      code === 45 ||
      code === 48
    ) {
      return "🌫️";
    }

    if (
      code >= 51 &&
      code <= 57
    ) {
      return "🌦️";
    }

    if (
      code >= 61 &&
      code <= 67
    ) {
      return "🌧️";
    }

    if (
      code >= 71 &&
      code <= 77
    ) {
      return "❄️";
    }

    if (
      code >= 80 &&
      code <= 82
    ) {
      return "🌦️";
    }

    if (
      code >= 95 &&
      code <= 99
    ) {
      return "⛈️";
    }

    return "☁️";
  };

  return (
    <div className="weather-card">

      {/* TITLE */}
      <div className="weather-title">
        <span className="weather-main-icon">
          {weather?.icon || "🌤️"}
        </span>

        <h2>
          Today's Weather
        </h2>
      </div>

      {loading ? (
        <div className="weather-loading">
          <p>Getting current weather...</p>
        </div>
      ) : error ? (
        <div className="weather-error">
          <p>
            Unable to load weather.
          </p>

          <button
            onClick={getWeather}
            className="weather-retry-btn"
          >
            Retry
          </button>
        </div>
      ) : (
        <div className="weather-content">

          {/* CURRENT TEMPERATURE */}
          <div className="weather-temperature-section">

            <span className="weather-label">
              Currently
            </span>

            <span className="weather-temperature">
              {weather.temperature}°C
            </span>

          </div>


          {/* WEATHER DESCRIPTION */}
          <div className="weather-condition">

            <span className="condition-icon">
              {weather.icon}
            </span>

            <div>
              <p className="condition-text">
                {weather.description}
              </p>

              <p className="precipitation">
                {weather.precipitation}% precip
              </p>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default WeatherCard;
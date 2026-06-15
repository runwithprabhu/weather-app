import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  // State management
  const [city, setCity] = useState('London');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchInput, setSearchInput] = useState('');

  // API configuration
  // Using free OpenWeatherMap API (you'll need to sign up for a free key)
  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
  const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

  // Function to fetch weather data
  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.get(API_URL, {
        params: {
          q: cityName,
          appid: API_KEY,
          units: 'metric'  // Celsius
        }
      });
      
      setWeatherData(response.data);
      setCity(cityName);
      setError(null);
    } catch (err) {
      console.error('API Error:', err);
      if (err.response && err.response.status === 404) {
        setError('City not found! Please check the city name.');
      } else if (err.response && err.response.status === 401) {
        setError('API key error. Please check your API key.');
      } else {
        setError('Failed to fetch weather data. Please try again.');
      }
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  // Load initial weather when component mounts
  useEffect(() => {
    fetchWeather(city);
  }, []); // Empty dependency array = run once on mount

  // Handle search form submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      fetchWeather(searchInput);
      setSearchInput('');
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🌤️ Weather Dashboard</h1>
        <p>Running in Docker Container</p>
      </header>

      <main>
        {/* Search Form */}
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Enter city name..."
            className="search-input"
          />
          <button type="submit" className="search-button">
            Search
          </button>
        </form>

        {/* Loading State */}
        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Fetching weather data...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="error">
            <p>❌ {error}</p>
          </div>
        )}

        {/* Weather Data Display */}
        {weatherData && !loading && (
          <div className="weather-card">
            <h2>
              {weatherData.name}, {weatherData.sys.country}
            </h2>
            
            <div className="weather-main">
              <img
                src={`http://openweathermap.org/img/w/${weatherData.weather[0].icon}.png`}
                alt={weatherData.weather[0].description}
                className="weather-icon"
              />
              <div className="temperature">
                {Math.round(weatherData.main.temp)}°C
              </div>
            </div>

            <div className="weather-details">
              <div className="detail">
                <span className="label">Feels like:</span>
                <span className="value">{Math.round(weatherData.main.feels_like)}°C</span>
              </div>
              <div className="detail">
                <span className="label">Conditions:</span>
                <span className="value">{weatherData.weather[0].description}</span>
              </div>
              <div className="detail">
                <span className="label">Humidity:</span>
                <span className="value">{weatherData.main.humidity}%</span>
              </div>
              <div className="detail">
                <span className="label">Wind speed:</span>
                <span className="value">{weatherData.wind.speed} m/s</span>
              </div>
              <div className="detail">
                <span className="label">Pressure:</span>
                <span className="value">{weatherData.main.pressure} hPa</span>
              </div>
            </div>

            <div className="container-info">
              <small>🌐 Container ID: {process.env.REACT_APP_CONTAINER_ID || 'unknown'}</small>
            </div>
          </div>
        )}

        {/* API Info */}
        <div className="api-info">
          <p>
            <small>
              Data from OpenWeatherMap API | 
              Running inside Docker container on port 80
            </small>
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
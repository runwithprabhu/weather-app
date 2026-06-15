# Weather App

A React weather dashboard that fetches real-time weather data from the OpenWeatherMap API. Containerized with Docker for easy deployment.

## Features

- Search weather by city name
- Displays temperature, humidity, wind speed, pressure, and conditions
- Responsive design
- Dockerized for production deployment with Nginx

## Getting Started

### Prerequisites

- Node.js 18+
- Docker (optional, for containerized deployment)

### Environment Variables

Create a `.env` file in the project root:

```
REACT_APP_WEATHER_API_KEY=your_openweathermap_api_key_here
REACT_APP_CONTAINER_ID=Weather App 1
```

- `REACT_APP_WEATHER_API_KEY` — Get a free API key from [OpenWeatherMap](https://openweathermap.org/api)
- `REACT_APP_CONTAINER_ID` — Optional label to identify the container instance

### Run Locally

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Run with Docker

```bash
docker build -t weather-app:latest .
docker run -d -p 8080:80 --name weather-app-container weather-app:latest
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

## Tech Stack

- React 19
- Axios
- OpenWeatherMap API
- Docker + Nginx

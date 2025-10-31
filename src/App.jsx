import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Cloud, Sun, CloudRain, MapPin, Calendar, Thermometer } from 'lucide-react'
import './App.css'

function App() {
  const [selectedCity, setSelectedCity] = useState('New Mexico')
  const [currentTemp, setCurrentTemp] = useState(30)

  const cities = [
    { name: 'New Mexico', temp: 28, condition: 'sunny' },
    { name: 'Park France', temp: 24, condition: 'cloudy' },
    { name: 'Barcelona, Spain', temp: 36, condition: 'sunny' }
  ]

  const weeklyForecast = [
    { day: 'Today', high: 34, low: 24, condition: 'sunny' },
    { day: 'Tue', high: 32, low: 22, condition: 'cloudy' },
    { day: 'Wed', high: 30, low: 20, condition: 'rainy' },
    { day: 'Thu', high: 28, low: 18, condition: 'sunny' },
    { day: 'Fri', high: 26, low: 16, condition: 'cloudy' }
  ]

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case 'sunny': return <Sun className="w-6 h-6 text-yellow-400" />
      case 'cloudy': return <Cloud className="w-6 h-6 text-gray-400" />
      case 'rainy': return <CloudRain className="w-6 h-6 text-blue-400" />
      default: return <Sun className="w-6 h-6 text-yellow-400" />
    }
  }

  return (
    <div className="weather-app">
      {/* Main Weather Card */}
      <div className="weather-card main-card">
        <div className="weather-icon-large">
          <Cloud className="w-16 h-16 text-white/80" />
          <Sun className="w-12 h-12 text-yellow-400 absolute top-2 right-2" />
          <CloudRain className="w-8 h-8 text-blue-300 absolute bottom-4 left-4" />
        </div>
        
        <h1 className="app-title">Weather</h1>
        <p className="app-subtitle">Forecast App.</p>
        <p className="app-description">
          Get to know your weather maps and radar precipitation forecast
        </p>
        
        <Button className="get-started-btn">
          Get Started
        </Button>
      </div>

      {/* Current Weather Card */}
      <div className="weather-card current-card">
        <div className="card-header">
          <MapPin className="w-4 h-4 text-gray-500" />
          <span className="location">{selectedCity}</span>
        </div>
        
        <div className="current-weather">
          <div className="weather-icon-current">
            <Sun className="w-12 h-12 text-yellow-400" />
          </div>
          <div className="temperature">
            <span className="temp-main">{currentTemp}°</span>
            <span className="temp-unit">C</span>
          </div>
        </div>
        
        <div className="weather-details">
          <span className="condition">Mostly Sunny</span>
          <div className="temp-range">
            <span>H: 34°</span>
            <span>L: 22°</span>
          </div>
        </div>
        
        <div className="weekly-forecast">
          {weeklyForecast.map((day, index) => (
            <div key={index} className="forecast-day">
              <span className="day-name">{day.day}</span>
              {getWeatherIcon(day.condition)}
              <div className="day-temps">
                <span className="high">{day.high}°</span>
                <span className="low">{day.low}°</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="every-day">
          <span>Every day</span>
          <span className="every-day-temp">H: 34° L: 22°</span>
        </div>
      </div>

      {/* City Selection Card */}
      <div className="weather-card cities-card">
        <div className="card-header">
          <span>Choose a city</span>
        </div>
        
        <div className="cities-list">
          {cities.map((city, index) => (
            <div 
              key={index} 
              className={`city-item ${selectedCity === city.name ? 'selected' : ''}`}
              onClick={() => setSelectedCity(city.name)}
            >
              <div className="city-info">
                <span className="city-name">{city.name}</span>
                <div className="city-weather">
                  {getWeatherIcon(city.condition)}
                  <span className="city-temp">{city.temp}°</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App


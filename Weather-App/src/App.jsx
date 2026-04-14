import React, { useState } from 'react'
import WeatherBackground from './components/WeatherBackground'
import { convertTemperature, getWindDirection, getHumidityValue, getVisibilityValue } from './components/helper'
import { humidityIcon, windIcon, visibilityIcon } from './components/Icons'

const App = () => {

  const [weather, setWeather] = useState(null)
  const [city, setCity] = useState("")
  const [suggestion, setSuggestion] = useState([])
  const [unit, setUnit] = useState('C')
  const [error, setError] = useState('')

  const API_KEY = 'fe4d15d302f37b68f67082e7c93fcd62'

  const fetchWeatherData = async (url, name = '') => {
    setError('');
    setWeather(null);

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('City not Found');
      const data = await response.json();
      setWeather(data);
      setCity(name || data.name);
      setSuggestion([]);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }
  }

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!city.trim()) return setError('Please enter a valid city Name.')
    await fetchWeatherData(
      `https://api.openweathermap.org/data/2.5/weather?q=${city.trim()}&appid=${API_KEY}&units=metric`
    )
  }

  const getWeatherCondition = () => weather && ({
    main: weather.weather[0].main,
    isDay: Date.now() / 1000 > weather.sys.sunrise && Date.now() / 1000 < weather.sys.sunset
  })

  return (
    <div className='min-h-screen'>
      <WeatherBackground condition={getWeatherCondition()} />
      <div className='flex items-center justify-center p-6 min-h-screen'>

        <div className='bg-transparent backdrop-filter backdrop-blur-md rounded-xl shadow-2xl p-8 max-w-md text-white w-full border-white/30 relative z-10'>

          <h1 className='text-4xl font-extrabold text-center mb-6'>
            Weather App
          </h1>

          {error && (
            <p className='text-red-300 text-center mb-4'>{error}</p>
          )}

          {!weather ? (
            <form onSubmit={handleSearch} className='flex flex-col relative'>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter your city (min 3 letters)"
                className='mb-4 p-3 rounded border border-white bg-transparent text-white placeholder-white focus:outline-none focus:ring-2 focus:border-blue-300 transition duration-300'
              />
              {suggestion.length > 0 && (
                <div className='absolute top-12 left-0 right-0 mt-2 bg-transparent shadow-md rounded-lg z-10'>
                  {suggestion.map((s) => (
                    <button
                      key={`${s.lat}-${s.lon}`}
                      type='button'
                      onClick={() =>
                        fetchWeatherData(
                          `https://openweathermap.org/data/2.5/weather?lat=${s.lat}&lon=${s.lon}&appid=${API_KEY}&units=metric`,
                          `${s.name}, ${s.country}${s.state ? `, ${s.state}` : ''}`
                        )
                      }
                      className='block hover:bg-blue-700 bg-transparent px-4 py-2 text-sm text-left w-full transition-colors'
                    >
                      {s.name}, {s.country}{s.state ? `, ${s.state}` : ''}
                    </button>
                  ))}
                </div>
              )}
              <button type='submit' className='bg-purple-700 hover:bg-blue-700 text-white font-semibold mt-4 py-2 px-4 rounded transition-colors'>
                Get Weather
              </button>
            </form>
          ) : (
            <>
              <div className='mt-6 text-center transition-opacity duration-500'>
                <button
                  onClick={() => { setWeather(null); setCity(''); setError(''); }}
                  className='mb-4 bg-purple-900 hover:bg-blue-700 text-white font-semibold py-1 px-3 rounded transition-colors'
                >
                  New Search
                </button>

                <div className='flex justify-between items-center'>
                  <h2 className='text-3xl font-bold'>{weather.name}</h2>
                  <button
                    onClick={() => setUnit(unit === 'C' ? 'F' : 'C')}
                    className='bg-purple-700 hover:bg-blue-700 text-white font-semibold py-1 px-3 rounded transition-colors'
                  >
                    &deg;{unit}
                  </button>
                </div>

                <img
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  alt={weather.weather[0].description}
                  className='mx-auto my-4 animate-bounce'
                />
              </div>

              <p className='text-4xl text-center'>
                {convertTemperature(weather.main.temp, unit)}&deg;{unit}
              </p>
              <p className='text-xl capitalize text-center'>
                {weather.weather[0].description}
              </p>

              <div className='flex flex-wrap justify-around mt-6'>
                {[
                  [humidityIcon(), 'Humidity', `${weather.main.humidity}% (${getHumidityValue(weather.main.humidity)})`],
                  [windIcon(), 'Wind', `${weather.wind.speed}m/s (${getWindDirection(weather.wind.deg)})`],
                  [visibilityIcon(), 'Visibility', getVisibilityValue(weather.visibility)]
                ].map(([icon, title, value], index) => (
                  <div key={index} className='flex flex-col items-center p-4'>
                    <div className='mb-2'>{icon}</div>
                    <p className='mt-1 font-semibold'>{title}</p>
                    <p className='text-sm'>{value}</p>
                  </div>
                ))}
              </div>

              <div className='flex flex-wrap justify-around mt-4'>
                {[
                  ['Sunrise', weather.sys.sunrise],
                  ['Sunset', weather.sys.sunset]
                ].map(([label, time]) => (
                  <div key={label} className='flex flex-col items-center p-4'>
                    <p className='mt-1 font-semibold'>{label}</p>
                    <p className='text-sm'>
                      {new Date(time * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                ))}
              </div>
 
              <div className='mt-6 text-sm ' >
                <p><strong>Feels like:</strong>{convertTemperature(weather.main.feels_like,unit)}&deg;{unit}</p>
                <p><strong>Pressure:</strong>{weather.main.pressure} hPa</p>
               
              </div>
            </>
          )}
          {error && <p className='text-red-300 text-center mb-4'>{error}</p>}
        </div>

      </div>
    </div>
  )
}

export default App
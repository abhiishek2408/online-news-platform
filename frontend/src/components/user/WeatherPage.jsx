import React, { useState, useEffect, useCallback } from "react";

const API_BASE = "https://online-news-platform-backend.onrender.com/api/weather";

const WeatherPage = () => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [cityInput, setCityInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getForecast = useCallback(async (lat, lon) => {
    try {
      const res = await fetch(`${API_BASE}/forecast?lat=${lat}&lon=${lon}`);
      if (!res.ok) throw new Error("Forecast unavailable");
      const data = await res.json();
      setForecast((data.list || []).filter((_, index) => index % 8 === 0).slice(0, 3));
    } catch (err) {
      console.error("Forecast error:", err);
      setForecast([]);
    }
  }, []);

  const fetchWeatherByCoords = useCallback(async (lat, lon) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/current?lat=${lat}&lon=${lon}`);
      if (!res.ok) throw new Error("Weather unavailable");
      const data = await res.json();
      setCurrentWeather(data);
      await getForecast(lat, lon);
    } catch (err) {
      console.error("Current weather error:", err);
      setError("Unable to load weather for your location.");
    } finally {
      setLoading(false);
    }
  }, [getForecast]);

  const getCurrentLocationWeather = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Location is not supported by this browser.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => fetchWeatherByCoords(coords.latitude, coords.longitude),
      () => {
        setError("Location access was denied. Search for a city below.");
        setLoading(false);
      }
    );
  }, [fetchWeatherByCoords]);

  const getCityWeather = async (event) => {
    event.preventDefault();
    const city = cityInput.trim();
    if (!city) {
      setError("Enter a city name.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/city?q=${encodeURIComponent(city)}`);
      const data = await res.json();
      if (!res.ok || data.cod !== 200) throw new Error("City not found");
      setCurrentWeather(data);
      setForecast([]);
    } catch (err) {
      console.error("City weather error:", err);
      setError("City not found. Check the spelling and try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCurrentLocationWeather();
  }, [getCurrentLocationWeather]);

  const weather = currentWeather?.weather?.[0];
  const temperature = currentWeather?.main?.temp;

  return (
    <main className="min-h-[calc(100vh-160px)] px-4 py-8 sm:py-10 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto">
        <header className="mb-6 border-l-4 border-l-accent pl-4">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">Live weather</p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">Weather Forecast</h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Current conditions and a three-day outlook.</p>
        </header>

        <section className="border bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600 shadow-sm">
          <div className="p-5 sm:p-7 border-b border-gray-200 dark:border-gray-700">
            <form onSubmit={getCityWeather} className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="city-search" className="sr-only">City name</label>
              <input
                id="city-search"
                type="search"
                value={cityInput}
                onChange={(event) => setCityInput(event.target.value)}
                placeholder="Search by city..."
                className="flex-1 px-4 py-3 border rounded-sm bg-white dark:bg-gray-800 border-gray-400 dark:border-gray-500 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-accent hover:bg-accent-dark disabled:bg-gray-400 text-white text-sm font-bold transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m1.35-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                {loading ? "Updating..." : "Search"}
              </button>
            </form>
            {error && (
              <p role="alert" className="mt-3 text-sm font-medium text-accent">{error}</p>
            )}
          </div>

          <div className="p-5 sm:p-7">
            {loading && !currentWeather ? (
              <div className="py-16 text-center" role="status">
                <span className="inline-block w-8 h-8 border-2 border-gray-300 border-t-accent rounded-full animate-spin" />
                <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">Loading weather...</p>
              </div>
            ) : currentWeather ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center">
                  <div>
                    <p className="text-sm font-semibold text-accent">{weather?.description || "Current conditions"}</p>
                    <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{currentWeather.name}</h2>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Updated for the selected location</p>
                  </div>
                  <div className="md:text-right">
                    <div className="inline-flex items-center gap-3">
                      <svg className="w-12 h-12 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.7}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 14.5V5a2 2 0 114 0v9.5a4 4 0 11-4 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v8" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5h2M14 8h2M14 11h2" />
                      </svg>
                      <p className="text-6xl sm:text-7xl font-bold tracking-tight text-gray-900 dark:text-white">
                        {Math.round(temperature)}<span className="text-3xl align-top">&deg;C</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-px border bg-gray-300 dark:bg-gray-600 border-gray-300 dark:border-gray-600">
                  <WeatherMetric
                    label="Feels like"
                    value={`${Math.round(currentWeather.main.feels_like)}°C`}
                    icon="temperature"
                  />
                  <WeatherMetric
                    label="Humidity"
                    value={`${currentWeather.main.humidity}%`}
                    icon="humidity"
                  />
                  <WeatherMetric
                    label="Wind"
                    value={`${Math.round(currentWeather.wind?.speed || 0)} m/s`}
                    icon="wind"
                  />
                  <WeatherMetric
                    label="Pressure"
                    value={`${currentWeather.main.pressure} hPa`}
                    icon="pressure"
                  />
                </div>

                {forecast.length > 0 && (
                  <div className="mt-8">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">Three-day outlook</h3>
                      <span className="text-xs text-gray-500 dark:text-gray-400">Daily forecast</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {forecast.map((item) => (
                        <article key={item.dt} className="p-4 border-l-4 border-l-accent border-y border-r border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800">
                          <p className="text-sm font-bold text-gray-900 dark:text-white">
                            {new Date(item.dt_txt).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}
                          </p>
                          <p className="mt-1 text-xs capitalize text-gray-500 dark:text-gray-400">{item.weather?.[0]?.description}</p>
                          <div className="mt-3 flex items-center gap-2">
                            <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M10 14.5V5a2 2 0 114 0v9.5a4 4 0 11-4 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v8" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5h2M14 8h2M14 11h2" />
                            </svg>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white">{Math.round(item.main.temp)}&deg;C</p>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="py-16 text-center">
                <svg className="w-12 h-12 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h10a4 4 0 004-4M7 15V7a5 5 0 0110 0v8" />
                </svg>
                <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">Search for a city to view weather.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

const WeatherMetric = ({ label, value, icon }) => {
  const icons = {
    temperature: (
      <>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 14.5V5a2 2 0 114 0v9.5a4 4 0 11-4 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v8" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5h2M14 8h2M14 11h2" />
      </>
    ),
    humidity: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.5S5.5 9.5 5.5 14a6.5 6.5 0 0013 0C18.5 9.5 12 2.5 12 2.5zM9 15a3 3 0 003 3" />
    ),
    wind: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h11a3 3 0 10-3-3M3 12h16a3 3 0 11-3 3M3 16h7" />
    ),
    pressure: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a9 9 0 100 18 9 9 0 000-18zm0 3v6l4 2" />
    ),
  };

  return (
    <div className="bg-white dark:bg-gray-900 p-4">
      <div className="flex items-center gap-2">
        <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
          {icons[icon]}
        </svg>
        <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">{label}</p>
      </div>
      <p className="mt-2 text-base font-bold text-gray-900 dark:text-white">{value}</p>
    </div>
  );
};

export default WeatherPage;

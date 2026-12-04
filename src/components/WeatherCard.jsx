function WeatherCard({ weather }) {
  if (!weather) return null;

  const { name, sys, main, weather: conditions, wind } = weather;
  const iconCode = conditions[0]?.icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="weather-card">
      {/* Left Highlight Panel (matches Reference Design) */}
      <div className="weather-left">
        <div>
          <h2>{today.split(',')[0]}</h2>
          <p className="date">{today}</p>
          <p className="location">
            {name}, {sys?.country}
          </p>
        </div>
        <div className="temp-section">
          <img src={iconUrl} alt={conditions[0]?.description} className="weather-icon" />
          <h1 className="temp">{Math.round(main.temp)}°C</h1>
          <p className="condition">{conditions[0]?.description}</p>
        </div>
      </div>

      {/* Right Details Panel */}
      <div className="weather-right">
        <div className="detail-row">
          <span>FEELS LIKE</span>
          <span>{Math.round(main.feels_like)} °C</span>
        </div>
        <div className="detail-row">
          <span>HUMIDITY</span>
          <span>{main.humidity} %</span>
        </div>
        <div className="detail-row">
          <span>WIND SPEED</span>
          <span>{wind.speed} m/s</span>
        </div>
        <div className="detail-row">
          <span>AIR PRESSURE</span>
          <span>{main.pressure} hPa</span>
        </div>
        <div className="detail-row">
          <span>MAX TEMP</span>
          <span>{Math.round(main.temp_max)} °C</span>
        </div>
        <div className="detail-row">
          <span>MIN TEMP</span>
          <span>{Math.round(main.temp_min)} °C</span>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;

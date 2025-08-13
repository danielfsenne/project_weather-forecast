import './WeatherInfo5days.css';

function WeatherInfo5days({ weather5days }) {
  if (!weather5days || !weather5days.list) {
    return <p>5days</p>;
  }

  let dailyForecast = {};

  for (let forecast of weather5days.list) {
    const date = new Date(forecast.dt * 1000).toLocaleDateString();

    if (!dailyForecast[date]) {
      dailyForecast[date] = forecast;
    }
  }

  const next5DaysForecast = Object.values(dailyForecast).slice(1, 6);

  return (
    <div className="weather-container">
      {next5DaysForecast.map((forecast) => {
        const dateObj = new Date(forecast.dt * 1000);
        const dayName = dateObj.toLocaleDateString('pt-BR', { weekday: 'long' });
        const icon = forecast.weather[0].icon;

        return (
          <div key={forecast.dt} className="weather-day">
            <p>{dayName}</p>
            <img
              src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
              alt={forecast.weather[0].description}
            />
            <p>{forecast.weather[0].description}</p>
            <p>
              {forecast.main.temp_min}° / {forecast.main.temp_max}°
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default WeatherInfo5days;

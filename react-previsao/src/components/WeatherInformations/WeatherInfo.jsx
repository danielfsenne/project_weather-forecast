import './WeatherInfo.css'
function WeatherInfo({ weather }) {
  if (!weather) {
    return <p>Carregando...</p>;
  }

  const icon = weather.weather?.[0]?.icon;
  const description = weather.weather?.[0]?.description || "Weather icon";
  const temperature = weather.main?.temp;
  const feelsLike = weather.main?.feels_like;
  const humidity = weather.main?.humidity;
  const pressure = weather.main?.pressure;

  return (
    <div className='weather-container'>
      <h2>{weather.name || "Informações do clima"}</h2>

      <div className='weather-info'>
        {icon && (
          <img
            src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
            alt={description}
          />
        )}
      </div>

      {temperature !== undefined && <p className='temperature'>{Math.round(temperature)}°C</p>}

      <div className='details'>
        {feelsLike !== undefined && (
          <p> Sensação Térmica: {Math.round(feelsLike)}°C</p>
        )}
        {humidity !== undefined && <p>Umidade: {humidity}%</p>}
        {pressure !== undefined && <p>Pressão: {pressure} hPa</p>}
      </div>
    </div>
  );
}

export default WeatherInfo;

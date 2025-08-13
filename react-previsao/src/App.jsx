import { useState , useRef} from 'react'
import Axios from 'axios'
import './App.css'
import axios from 'axios'
import WeatherInfo from './components/WeatherInformations/WeatherInfo'
import WeatherInfo5days from './components/WeatherInformations5days/WeatherInfo5days'

function App() {
  const [weather, setWeather] = useState({})
  const [weather5days, setWeather5days] = useState({})
  const inputRef = useRef()

  async function searchCity(){
    const city = inputRef.current.value
    const key = "84b0c54ea8c10b31874cc40e44c21e11"

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&lang=pt_br&units=metric`
    const urlForecast = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${key}&lang=pt_br&units=metric` 
    const apiInfo = await axios.get(url)
    const apiInfoUrlForecast = await axios.get(urlForecast)

    setWeather5days(apiInfoUrlForecast.data)
    setWeather(apiInfo.data)
  }

  return (
    <>
      <div className='container'>
        <h1>DevClube Previsão do Tempo</h1>
        <input ref={inputRef} type="text" placeholder='Digite o nome da cidade' />
        <button onClick={searchCity}>Buscar</button>
        { weather && <WeatherInfo weather={weather}/>}
        { weather5days && <WeatherInfo5days weather5days={weather5days}/>}
      </div>
    </>
  )
}

export default App

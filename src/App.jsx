import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './component/Header/Header'
import Section from './component/Search/Search'
import TodayTemp from './component/TodayTemp/TodayTemp'
import HourlyForecast from './component/HourlyForecast/HourlyForecast'
import WeatherDetails from './component/WeatherDetails/WeatherDetails'


function App() {

  return (
    <div className = "overflow-x-hidden overflow-y-hidden">
    <div className=' w-full bg-[#02012C] 
 '>
       <Header/>
 <Section/>
 <div className='flex flex-row  flex-wrap  justify-around pb-20 '>


      <div> 

<TodayTemp />
<WeatherDetails/>
 
      </div>

 <div >

  <HourlyForecast/>
 </div>
</div>
 
</div>

  

    </div>
  )
}

export default App

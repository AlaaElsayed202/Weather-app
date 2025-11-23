import DailForecast from "../DailForecast/DailyForecast";


export default function  WeatherDetails () {

    const weatherStats = [
    { label: "Feels Like", value: "18°" },
    { label: "Humidity", value: "46%" },
    { label: "Wind", value: "14 km/h" },
    { label: "Precipitation", value: "0 mm" }
  ];

  return (
    <>
    <div className=" flex  items-baseline-last gap-6 w-full mt-6  flex-wrap  text-center text-white ml-10 ">
       {weatherStats.map((item,index)=>(
         <div key={index} className=" w-[182px] h-[118px]  rounded-2xl flex flex-col justify-center items-center gap-6 bg-[#262540] ">
            <h4 className="opacity-90 font-dmSans font-medium text-[18px] leading-[120%] text-center">{item.label}</h4>
           <p className="font-dmSans font-light text-[32px] leading-[100%] text-center">{item.value}</p>

         </div>
       ))}
  
    </div>
    <DailForecast/>
 
      


    </>
  );
}
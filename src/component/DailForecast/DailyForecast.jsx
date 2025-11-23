
import tueImg from "../../assets/img-tue.png";
import wedImg from "../../assets/img-wed.png";
import thuImg from "../../assets/img-thu.png";
import friImg from "../../assets/img-fri.png";
import satImg from "../../assets/img-sat.png";
import sunImg from "../../assets/img-sun.png";
import monImg from "../../assets/img-mon.png";
 export default function  DailForecast () {
const weatherDays = [
{ day: "Tue", img: tueImg, temp1: "21°", temp2: "15°" },
    { day: "Wed", img: wedImg, temp1: "21°", temp2: "15°" },
    { day: "Thu", img: thuImg, temp1: "20°", temp2: "14°" },
    { day: "Fri", img: friImg, temp1: "20°", temp2: "14°" },
    { day: "Sat", img: satImg, temp1: "20°", temp2: "14°" },
    { day: "Sun", img: sunImg, temp1: "20°", temp2: "14°" },
    { day: "Mon", img: monImg, temp1: "20°", temp2: "14°" },
];

    return (
        <>
         <div className="text-white mt-8 ml-10 ">
      <h4 className="font-dm font-semibold text-[20px] leading-[120%] px-5 py-5">Daily Forecast</h4>

      <div className="w-full flex gap-5 flex-wrap  pb-20">
        {weatherDays.map((item, index) => (
          <div key={index} 
            className="w-[100.57px] h-[165px] flex flex-col items-center justify-center 
gap-4 rounded-xl 
py-1 px-2 bg-[#262540]">

            <h3 className="font-dmSans font-medium text-[18px] leading-[120%] text-center">{item.day}</h3>

            <img src={item.img} alt={item.day} className="w-[60px] h-[60px]" />

            <div className="flex items-center gap-2 text-sm">
              <p className="font-dmSans font-medium text-[16px] leading-[120%] text-center">{item.temp1}</p>
              <p className="opacity-80 w-[21px] h-[19px] font-dmSans font-medium text-[16px] leading-[120%] text-center">{item.temp2}</p>
            </div>

          </div>
        ))}
      </div>
    </div>

        </>
    
    );
 }
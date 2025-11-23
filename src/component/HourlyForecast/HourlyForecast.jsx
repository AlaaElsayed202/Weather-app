import { ChevronDownIcon } from "@heroicons/react/24/outline";


import thuImg from "../../assets/img-thu.png";

import friImg from "../../assets/img-fri.png";
import imgsun from '../../assets/img-sun.png'
import imgsahap from '../../assets/img-sahap.png'


import monImg from "../../assets/img-mon.png";
export default function HourlyForecast () {
  const  HourlyDetails = [
  { img: imgsahap, clock: "3 PM", temp: "20°" },
  { img: friImg, clock: "4 PM", temp: "20°" },
 { img: thuImg, clock: "5 PM", temp: "20°" },
 { img: imgsahap, clock: "6 PM", temp: "19°" },

{ img: imgsun, clock: "7 PM", temp: "18°" },

{ img: monImg, clock: "8 PM", temp: "18°" },

{ img: imgsun, clock: "9 PM", temp: "17°" },

{ img: imgsahap, clock: "10 PM", temp: "17°" }

  ]
    return(
        <>
        <div className="w-[450px] h-[720px] gap-4 rounded-[20px] bg-[#262540] mt-10  ">
            <div className="text-white flex flex-row gap-4 items-center  justify-center pt-8">
   <h3 className=" w-[149px] h-[24px] font-dm font-semibold text-[20px] leading-[120%]">Hourly forecast</h3>
   <div className="flex flex-row bg-[#3C3B5E] w-[120px] h-[37px] gap-3 rounded-lg px-4 py-2 ">
    <p className=" w-[64px] h-[21px] font-dm font-medium text-[16px] leading-[100%] text-center">Tuesday</p>
   <ChevronDownIcon className="h-7 w-8" />
   </div>
  
            </div>
    
             <div className="text-white flex flex-col justify-center items-center gap-5 pt-5">
                {HourlyDetails.map((item,index)=>(
                    <div key={index} className="w-[336px] h-[60px] rounded-[8px]  gap-2 pt-2 pr-1 pb-2 pl-[6px] flex items-center justify-between bg-[#302F4A]">
                        <div className="flex gap-1">
                            <img src={item.img} alt='img' className="w-[40px] h-[40px]"/>
                            <p className="font-dm font-medium text-[20px] leading-[120%] pt-2">{item.clock}</p>
                        </div>
                        <div>
                            <p className="font-dm font-medium text-[16px] leading-[120%] text-center">{item.temp}</p>
                        </div>

                    </div>
                ))}
             </div>
         

        </div>
        </>
    );
}
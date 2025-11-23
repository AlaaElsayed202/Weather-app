import img from '../../assets/Noise.png'
import img2 from '../../assets/sun.png'


export default function TodayTemp () {
    return (
 <>
 <div>

 
  <div className="relative text-white max-w-[800px] w-auto h-[306px]  ml-10 my-8 pe-5   ">

   
    <img src={img} alt="background" className="w-full h-full  object-contain  " />

 
    <div className="absolute top-10 left-0 right-0 
                    flex flex-col sm:flex-row 
                    justify-between items-center 
                    px-6 py-6 gap-4">

     
      <div className="flex flex-col gap-3 text-center sm:text-left pt-5 justify-center items-center">
        <h2 className="text-2xl font-semibold font[DM Sans] font-bold text-[28px] leading-[120%] ">Berlin, Germany</h2>
        <p className="text-sm opacity-70 font-medium font[DM Sans text-[18px]   ">Tuesday, Aug 2025</p>
      </div>

      
      <div className="flex items-center gap-3">
        <img src={img2} alt="sun" className="w-20 sm:w-28 " />
        <span className="font-dm font-semibold italic text-[50px] sm:text-[70px] md-text-[96px] leading-none tracking-[-0.02em] text-center pe-5">20°</span>
      </div>

    </div>

</div>
   
  </div>
  
</>

    );
}

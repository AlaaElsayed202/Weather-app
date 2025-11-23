
import icon  from '../../assets/weather-icon.png';

export default function Header () {
    return(
   <div className="Header flex items-center justify-between py-8 px-24">
        <div className='flex gap-4 text-white items-center'  >
            <img src={icon} alt='icon' className='w-[39.86px] h-10 rotate-0 '/>
            <h1 className=' font-[Bricolage_Grotesque] font-bold text-[22px] leading-[100%] '>Weather Now</h1>
        </div>
        <div>
             <button className="flex items-center gap-2 bg-[#272738] hover:bg-[#4d4d5d] text-white font-medium px-4 py-2 rounded-lg transition">
  <span className="text-xl">⚙️</span>
  <span>Units</span>
  <span className="text-lg rotate-180">^</span>
</button>

        </div>
   </div>
    );
}
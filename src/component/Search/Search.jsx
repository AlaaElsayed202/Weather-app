import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search"

export default function Section() {
    return(
            <>
               <div className=" flex flex-col justify-center items-center gap-12 pt-5">
                <h2 className="text-white font-bold text-[52px] leading-[120%] text-center font-[Bricolage_Grotesque]">How’s the sky looking today?</h2>
                
                    <div className="flex gap-5  sm:flex-row items-center  justify-center">
      <TextField
        variant="outlined"
        placeholder="Search for a place"
        InputProps={{
          startAdornment: (
            <InputAdornment position="center">
              <SearchIcon  sx={{color:'#4d4d5d'}} />
            </InputAdornment>
          ),
          style: {
            color: "white",
            backgroundColor: "#272732",
            borderRadius: "8px",
          },
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              borderColor: "#4d4d5d",
            },
            "&:hover fieldset": {
              borderColor: "#6f6f80",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#4658D9",
            },
          },
          input: { padding: "10px 14px"  },
          width: {
            xs:'90%',
            sm:'25rem',
            md:'30rem'
          },
          maxWidth:'100%'
          
        }}
      />
        <button className="bg-[#4658D9] font-medium text-[20px] leading-[120%] py-2 px-4  w-auto  text-center text-white rounded-[10px] hover:bg-blue-900 cursor-pointer  ">
  Search
</button>
    </div>


    </div>

               
            </>
    );
}
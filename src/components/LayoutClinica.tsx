import { RiArrowRightUpLine, RiStarFill } from "@remixicon/react";
import doctor1 from "../assets/doc1.png";
import doctor2 from "../assets/doc2.png";
import fondoDentista from "../assets/bg1.jpg";


const LayoutClinica = () => {
  return (
    <div className="p-4 sm:p-8 bg-white"> 
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-6">
        
        <div className="space-y-8">
           
            <div className="bg-cyan-100 p-6 sm:p-8 rounded-3xl shadow-lg min-h-[400px] sm:min-h-[600px] flex flex-col justify-between"> 
              <div>
                 <div className="bg-cyan-50 p-2 sm:p-3 rounded-3xl w-40 sm:w-48 h-6 flex items-center gap-2"> 
                   <RiStarFill size={14} className="text-cyan-700" />
                   <span className="text-xs font-light text-cyan-900">5.0 (4824 Reviews)</span>
                 </div>
                <h1 className="mt-4 sm:mt-6 text-3xl sm:text-4xl font-light mb-4 text-cyan-900"> 
                  Exceptional Dental Care, Every Step Of The Way
                </h1>
                <p className="text-cyan-900 mt-6 sm:mt-8">
                  Your smile deserves the best. Experience advanced dental solutions
                  with a gentle touch, tailored for your comfort.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mt-8 sm:mt-12"> 
                  <button className="bg-cyan-800 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl hover:bg-cyan-900">
                    Book Appointment
                  </button>
                  <button className="border border-cyan-800 text-cyan-800 px-4 sm:px-6 py-2 sm:py-3 rounded-xl hover:bg-cyan-800 hover:text-white">
                    Get Started Today
                  </button>
                </div>
            </div>

    <div className="grid sm:grid-cols-2 gap-4 mt-6">
        <div className="bg-[#e9bda0] p-4 sm:p-6 h-[100px] sm:h-[130px] rounded-3xl overflow-hidden relative"> 
            <div className="flex flex-col w-[60%] relative z-10">
              <h3 className="text-xs sm:text-sm font-normal text-amber-950"> 
                24/7 Service Available
              </h3>
              <div className="mt-2">
                <div className="w-6 sm:w-8 h-6 sm:h-8 flex items-center justify-center rounded-full bg-amber-950 text-white transition-transform transform hover:scale-110"> 
                  <RiArrowRightUpLine size={16} />
                </div>
              </div>
            </div>
            <div className="absolute right-0 bottom-0 w-[50%] h-full overflow-hidden">
              <img src={doctor1} alt="Doctor 1" className="h-full w-auto object-cover scale-125" />
            </div>
        </div>

        <div className="bg-fuchsia-100 p-4 sm:p-6 h-[100px] sm:h-[130px] rounded-3xl relative overflow-hidden"> 
            <div className="relative z-10 max-w-[55%]">
              <h3 className="text-xs sm:text-sm font-normal text-purple-950 mb-2"> 
                Find The Best Doctors
              </h3>
              <div className="mt-2">
                <div className="w-6 sm:w-8 h-6 sm:h-8 flex items-center justify-center rounded-full bg-fuchsia-900 text-white transition-transform transform hover:scale-110">
                  <RiArrowRightUpLine size={16} />
                </div>
              </div>
            </div>
            <div className="absolute right-0 bottom-0 w-[50%] h-full overflow-hidden">
              <img src={doctor2} alt="Doctor 2" className="h-full w-auto object-cover scale-125" />
            </div>
        </div>
    </div>

            
         </div>
        </div>

        <div className="space-y-6">
          <div 
            className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg min-h-[400px] sm:min-h-[600px] bg-cover bg-center flex flex-col justify-between" /* Ajuste responsivo */
            style={{ backgroundImage: `url(${fondoDentista})` }}
          >
            <div className="grid sm:grid-cols-3 gap-4 mt-auto">
              <div className="bg-white p-4 rounded-2xl shadow-md">
                <h4 className="font-semibold text-xl sm:text-2xl text-cyan-900">200+</h4> 
                <p className="font-light text-xs sm:text-sm text-cyan-900">Expert Doctors</p> 
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-md">
                <h4 className="font-semibold text-xl sm:text-2xl text-cyan-900">400+</h4> 
                <p className="font-light text-xs sm:text-sm text-cyan-900">Recover Patient</p> 
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-md">
                <h4 className="font-semibold text-xl sm:text-2xl text-cyan-900">98%</h4> 
                <p className="font-light text-xs sm:text-sm text-cyan-900">Satisfied Rate</p> 
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default LayoutClinica;
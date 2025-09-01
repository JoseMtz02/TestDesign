import { RiArrowRightLine } from "@remixicon/react";
import image1 from "../assets/model1.avif";
import image2 from "../assets/model2.webp";
import image3 from "../assets/model3.webp";

const ArrivalsComponent = () => {
    return (
        <>
            <h1 className="mt-16 mb-6 ml-26 p-4 text-3xl md:text-4xl font-extrabold text-start">NEW ARRIVALS</h1> 
            <div className="flex flex-col md:flex-row justify-center gap-6 md:gap-12 px-4"> 

                <div className="flex flex-col items-center">
                    <img src={image1} alt="Hoodies & Sweatshirt" className="w-full max-w-[300px] md:w-[300px] h-[300px] md:h-[400px] border border-gray-500 object-cover rounded-lg mt-4 transition-transform transform hover:scale-105" /> 
                    <div className="mt-6 w-full max-w-[300px] md:w-[300px] flex justify-between items-center"> 
                        <div>
                            <h2 className="text-base md:text-lg font-normal">Hoodies & Sweatshirt</h2> 
                            <p className="text-xs md:text-sm text-gray-600">Explore Now!</p> 
                        </div>
                        <RiArrowRightLine size={24} className="text-gray-800 transition-transform transform hover:scale-110" />
                    </div>
                </div>

                <div className="flex flex-col items-center">
                    <img src={image2} alt="Coats & Parkas" className="w-full max-w-[300px] md:w-[300px] h-[300px] md:h-[400px] border border-purple-900 object-cover rounded-lg mt-4 transition-transform transform hover:scale-105" />
                    <div className="mt-6 w-full max-w-[300px] md:w-[300px] flex justify-between items-center"> 
                        <div>
                            <h2 className="text-base md:text-lg font-normal">Coats & Parkas</h2> 
                            <p className="text-xs md:text-sm text-gray-600">Explore Now!</p> 
                        </div>
                        <RiArrowRightLine size={24} className="text-gray-800 transition-transform transform hover:scale-110" />
                    </div>
                </div>

                <div className="flex flex-col items-center">
                    <img src={image3} alt="Tees & T-Shirt" className="w-full max-w-[300px] md:w-[300px] h-[300px] md:h-[400px] border border-cyan-600 object-cover rounded-lg mt-4 transition-transform transform hover:scale-105" /> 
                    <div className="mt-6 w-full max-w-[300px] md:w-[300px] flex justify-between items-center"> 
                        <div>
                            <h2 className="text-base md:text-lg font-normal">Tees & T-Shirt</h2> 
                            <p className="text-xs md:text-sm text-gray-600">Explore Now!</p> 
                        </div>
                        <RiArrowRightLine size={24} className="text-gray-800 transition-transform transform hover:scale-110" />
                    </div>
                </div>
            </div>
        </>
    );
};

export default ArrivalsComponent;
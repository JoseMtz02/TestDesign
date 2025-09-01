const Works = () => {
  return (
    <div className="text-center py-10 mt-16 mb-16">
      <p className="text-4xl font-bold text-gray-400">How it <span className="text-black">works</span></p>
      <p className="text-gray-500 text-xs font-light mt-2 max-w-md mx-auto">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores, esse sit, minima delectus aut iste
        reprehenderit harum dolorum ex odio nulla ab! Incidunt eos iure, nam est laudantium aspernatur velit.
      </p>
      <div className="flex flex-col md:flex-row items-center justify-center mt-10 text-xs">
        <div className="relative flex flex-col items-center md:-mr-20"> 
          <div className="w-10 h-10 bg-[#d7ffa3] rounded-full flex items-center justify-center text-black font-bold transition-transform transform hover:scale-110">
            01
          </div>
          <br />
          <p className="text-black font-semibold text-2xl">Install Pogo Partners</p>
          <p className="p-4 text-xs text-gray-500 font-light max-w-xs text-center">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perspiciatis, culpa. Voluptatem animi enim repudiandae fuga labore! Incidunt adipisci, soluta repudiandae aperiam quo saepe necessitatibus quod natus esse voluptas blanditiis asperiores.</p>
        </div>
        <div className="h-1 w-full md:w-50 border-t-1 border-dashed border-black mt-4 md:-mt-36 py-2"></div> 
        <div className="relative flex flex-col items-center md:-ml-20 md:-mr-20"> 
          <div className="w-10 h-10 bg-[#d7ffa3] rounded-full flex items-center justify-center text-black font-bold transition-transform transform hover:scale-110">
            02
          </div>
          <br />
          <p className="text-black font-semibold text-2xl">Create your account</p>
          <p className="p-4 text-xs text-gray-500 font-light max-w-xs text-center">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perspiciatis, culpa. Voluptatem animi enim repudiandae fuga labore! Incidunt adipisci, soluta repudiandae aperiam quo saepe necessitatibus quod natus esse voluptas blanditiis asperiores.</p>

        </div>
        <div className="h-1 w-full md:w-50 border-t-1 border-dashed border-black mt-4 md:-mt-36 py-2"></div> 
        <div className="relative flex flex-col items-center md:-ml-20"> 
          <div className="w-10 h-10 bg-[#d7ffa3] rounded-full flex items-center justify-center text-black font-bold transition-transform transform hover:scale-110">
            03
          </div>
          <br />
          <p className="text-black font-semibold text-2xl">Enjoy the features</p>
          <p className="p-4 text-xs text-gray-500 font-light max-w-xs text-center ">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perspiciatis, culpa. Voluptatem animi enim repudiandae fuga labore! Incidunt adipisci, soluta repudiandae aperiam quo saepe necessitatibus quod natus esse voluptas blanditiis asperiores.</p>

        </div>
      </div>
    </div>
  );
};

export default Works;
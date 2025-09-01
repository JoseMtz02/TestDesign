import hmLogo from "../assets/logos/hm.png";
import obeyLogo from "../assets/logos/obey.png";
import shopifyLogo from "../assets/logos/shopify.png";
import lacosteLogo from "../assets/logos/lacoste.png";
import levisLogo from "../assets/logos/levis.png";
import amazonLogo from "../assets/logos/amazon.png";

const Banner = () =>{
    return(
        <div className="mt-22 mb-22 w-full h-auto bg-cyan-100 flex flex-wrap items-center justify-center gap-4 sm:gap-6 py-4">
            <img src={hmLogo} alt="HM Logo" className="h-6 sm:h-8 m-2 sm:m-4 object-contain" />
            <img src={obeyLogo} alt="Obey Logo" className="h-6 sm:h-8 m-2 sm:m-4 object-contain" />
            <img src={shopifyLogo} alt="Shopify Logo" className="h-6 sm:h-8 m-2 sm:m-4 object-contain" />
            <img src={lacosteLogo} alt="Lacoste Logo" className="h-4 sm:h-6 m-2 sm:m-4 object-contain" />
            <img src={levisLogo} alt="Levis Logo" className="h-10 sm:h-12 m-2 sm:m-4 object-contain" />
            <img src={amazonLogo} alt="Amazon Logo" className="h-6 sm:h-8 m-2 sm:m-4 object-contain" />
        </div>
    );
}

export default Banner;
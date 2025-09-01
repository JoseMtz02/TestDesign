import ArrivalsComponent from "../components/ArrivalsComponent";
import Banner from "../components/BannerComponent";
import LayoutClinica from "../components/LayoutClinica";
import Works from "../components/Works";
const Page = () => {
  return (
    <>
      <LayoutClinica />
      <Banner />
      <ArrivalsComponent />
      <Works />
    </>
  );
};

export default Page;

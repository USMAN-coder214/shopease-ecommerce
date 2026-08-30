import Navbar from "@/components/common/Navbar";
import Hero from "@/components/home/Hero";
import ServiceBenefits from "@/components/home/ServiceBenefits";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import DealsBanner from "@/components/home/DealsBanner";
import Footer from "@/components/common/Footer";

function Home() {
  return (
    <>
    <Navbar/>
    <main>
      <Hero/>
      <ServiceBenefits/>
      <FeaturedCategories/>
      <FeaturedProducts/>
       <DealsBanner />
    </main>
    <Footer/>
    </>
    
  );
}

export default Home;
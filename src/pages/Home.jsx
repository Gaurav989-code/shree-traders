import Hero from "../layouts/Hero";
import FeaturedCollection from "../products/FeaturedCollection";
import NewArrivals from "../products/NewArrivals";
import FeaturedCollection2 from "../products/featuredCollection2";
import FeatureSection from "../products/FeatureSection";
import Info from "../layouts/Info";

const Home = () => {
  return (
    <main>
      <Hero />
      <NewArrivals />
      <FeaturedCollection2 />
      <FeaturedCollection />
      
      <FeatureSection />
      <Info />
    </main>
  );
};

export default Home;

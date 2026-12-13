import HeroHeader from "../hero-section/heroHeader.jsx";
import HeroButtons from "../hero-section/heroButtons.jsx";
import HeroVisual from "../hero-section/heroVisual.jsx";

function HeroSection() {
  return (
    <section className="relative md:flex justify-between items-center px-8 py-16 overflow-hidden md:px-16">
      <div className="relative w-full lg:w-1/2 z-10">
        <HeroHeader />
        <HeroButtons />
      </div>

      <HeroVisual />
    </section>
  );
}

export default HeroSection;
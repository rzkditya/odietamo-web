import odeaBG from "../assets/Odea/Odea BG.JPG";
import productPic from "../assets/Odea/Product 1.JPG";
import OdeaPage from "./OdeaPage";
import FeedbackForm from "../components/FeedbackForm.jsx";
import OdeaAbout from "./OdeaAbout.jsx";
import coffeeVid from "../assets/Odea/Coffee-Vid.mp4";

const LandingOdea = () => {
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="h-dvh snap-y snap-mandatory overflow-y-scroll">
      <div
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${odeaBG})`,
        }}
        className="flex flex-col w-full min-h-dvh justify-center items-center px-4 bg-cover bg-center snap-start "
      >
        <div className="flex flex-col w-full md:w-1/3 h-dvh justify-center items-center md:gap-4">
          <div className="row-span-4">
            <div className="flex w-fit text-[0.55rem] text-amber-50 uppercase rounded-xl bg-gray-800/40 px-4 py-2">
              Odi Et Amo · Slow Bar & Bottled Craft
            </div>
            <h2 className="text-2xl md:text-5xl text-amber-50 font-extrabold tracking-tight italic mt-4">
              Hate to Finish It. <br />
              Love every Sip.
            </h2>
            <p className="text-xs md:text-lg text-amber-50 mt-4">
              Born in Palembang in 2026 from a journey in manual brewing since
              2018, Odi Et Amo Coffee is an artisanal coffee and tea studio
              crafting small-batch bottled drinks and slow-bar brews. Guided by
              the joy of sharing and crafted with house-made syrups, every
              recipe is dialed in to deliver bold, balanced, café-quality flavor
              in every sip.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <button
                onClick={() => scrollToSection("odea-menu")}
                className="rounded-full bg-odea-main/20 outline-1 backdrop-blur-sm outline-odea-main hover:bg-amber-600 text-amber-50 font-bold py-2 px-4"
              >
                Explore Menu
              </button>
              <button
                onClick={() => scrollToSection("odea-about")}
                className="rounded-full bg-white/20 outline-1 backdrop-blur-sm outline-white hover:bg-amber-600 text-amber-50 font-bold py-2 px-4"
              >
                Our Story
              </button>
            </div>
          </div>
          <div className="relative flex justify-center items-center w-full mt-4 md:mt-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-3/5 aspect-4/5 rounded-2xl object-cover"
            >
              <source src={coffeeVid} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="absolute flex flex-col justify-start items-start w-3/4 h-fit -bottom-8 right-0 px-4 py-2 bg-black/40 backdrop-blur-sm outline-1 outline-white/20 rounded-xl">
              <p className="text-amber-50 text-xs">
                Terimakasih odi et amooo 🙏🫡🫡 Kopi nya on point banget bang,
                sepupu ku ampe debat ada yg demen odea, ada yg demen caramel
                😌wkwkwkwk
                <br />
                <span className="font-bold mt-2 block">
                  - Review by @adrntr_
                </span>
              </p>
            </div>
          </div>
        </div>
        <OdeaAbout id="odea-about" className="snap-start " />
        <OdeaPage id="odea-menu" className="snap-start " />
      </div>
    </div>
  );
};

export default LandingOdea;

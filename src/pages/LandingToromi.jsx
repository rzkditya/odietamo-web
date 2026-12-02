import tiramisuVid from "../assets/Toromi/Tiramisu-Vid.mp4";
import toromiBG from "../assets/Toromi/Toromi BG.png";
import ToromiPage from "./ToromiPage";
import FeedbackForm from "../components/FeedbackForm.jsx";
import ToromiAbout from "./ToromiAbout.jsx";

const LandingToromi = () => {
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="h-screen snap-y snap-mandatory overflow-y-scroll">
      <div
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${toromiBG})`,
        }}
        className="flex flex-col w-full min-h-dvh justify-center items-center px-4 bg-cover bg-center snap-start"
      >
        <div className="flex flex-col w-full min-h-dvh justify-center items-center md:w-1/3 md:gap-4">
          <div className="row-span-4">
            <div className="flex w-fit text-[0.55rem] text-amber-50 uppercase rounded-xl bg-gray-800/40 px-4 py-2">
              Toromi Suitsu · Artisanal Desserts
            </div>
            <h2 className="text-2xl md:text-5xl text-amber-50 font-extrabold tracking-tight italic mt-4">
              Melt in Your Mouth, <br />
              Experience the Delight
            </h2>
            <p className="text-xs md:text-lg text-amber-50 mt-4">
              Born from a love for velvety Japanese-inspired sweets, Toromi
              Suitsu crafts authentic, 100% egg-free tiramisu in Palembang.
              Layered with real mascarpone, Italian ladyfingers, and soaked in
              Odi Et Amo’s house-blend espresso rich, balanced, and made for
              everyone to enjoy.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <button
                onClick={() => scrollToSection("toromi-menu")}
                className="rounded-full bg-toromi-main/20 backdrop-blur-sm outline-1 outline-toromi-main hover:bg-amber-600 text-amber-50 font-bold py-2 px-4"
              >
                Explore Menu
              </button>
              <button
                onClick={() => scrollToSection("toromi-about")}
                className="rounded-full bg-white/20 backdrop-blur-sm outline-1 outline-white hover:bg-amber-600 text-amber-50 font-bold py-2 px-4"
              >
                Our Story
              </button>
            </div>
          </div>
          <div className="relative flex justify-center items-center w-full  mt-4 md:mt-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-3/5 aspect-4/5 rounded-2xl object-cover"
            >
              <source src={tiramisuVid} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="absolute flex flex-col justify-center items-center w-2/4 h-fit -bottom-10 right-0 p-2 bg-black/20 backdrop-blur-sm outline-1 outline-white/20 rounded-xl gap-2">
              <div className="flex self-start">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-500 text-lg">
                    ★
                  </span>
                ))}
              </div>

              <p className="text-amber-50 text-xs">
                Yang ini oke nian, ini beneran Tiramisu.
              </p>
            </div>
          </div>
        </div>
        <ToromiAbout id="toromi-about" className="snap-start" />
        <ToromiPage id="toromi-menu" className="snap-start" />
        <FeedbackForm
          toEmail="toromi.suitsu@gmail.com"
          className="snap-start"
        />
      </div>
    </div>
  );
};

export default LandingToromi;

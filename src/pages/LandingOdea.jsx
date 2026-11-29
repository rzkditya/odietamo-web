import { useEffect } from "react";
import odeaBG from "../assets/Odea/Bar BG.JPG";
import odeaLogo from "../assets/Odea/Odea Logo.svg";
import productPic from "../assets/Odea/Product 1.JPG";
import { useNavigate } from "react-router-dom";
import OdeaPage from "./OdeaPage";
import FeedbackForm from "../components/FeedbackForm.jsx";

const LandingOdea = () => {
  {
    /*
  const navigate = useNavigate();
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/toromiMenu");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]); */
  }

  return (
    <div className="snap-y snap-mandatory overflow-y-scroll">
      <div
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${odeaBG})`,
        }}
        className="snap-start flex flex-col w-full min-h-svh justify-start items-start bg-cover bg-center p-8"
      >
        {/*
      <div className="flex flex-col items-center gap-4 hidden">
        <img src={odeaLogo} alt="Logo Odea" />
        <p className="text-main">Redirecting to menu. . .</p>
      </div>*/}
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
            the joy of sharing and crafted with house-made syrups, every recipe
            is dialed in to deliver bold, balanced, café-quality flavor in every
            sip.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <button
              onClick={() => navigate("/odeaMenu")}
              className="rounded-full bg-odea-main/50 outline-1 outline-odea-main hover:bg-amber-600 text-amber-50 font-bold py-2 px-4"
            >
              Explore Menu
            </button>
            <button
              onClick={() => navigate("/odeaAbout")}
              className="rounded-full bg-white/50 outline-1 outline-white hover:bg-amber-600 text-amber-50 font-bold py-2 px-4"
            >
              Our Story
            </button>
          </div>
        </div>
        <div className="relative flex justify-center items-center w-full h-full mt-8">
          <img
            src={productPic}
            alt="Odea"
            className="w-2/3 aspect-[4/5] object-cover rounded-xl"
          ></img>
          <div className="absolute flex flex-col justify-center items-center w-2/4 h-fit -bottom-10 right-0 p-2 bg-black/40 outline-1 outline-white/20 rounded-xl">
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
      <OdeaPage className="snap-start" />
      <FeedbackForm
        className="snap-start"
        bgImage={odeaBG}
        toEmail="odietamo.coffee@gmail.com"
      />
    </div>
  );
};

export default LandingOdea;

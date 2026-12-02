import AboutCard from "../components/AboutCard";
import about1 from "../assets/Odea/About 1.JPG";
import about2 from "../assets/Odea/About 2.JPG";

const OdeaAbout = ({ id, className }) => {
  return (
    <div
      id={id}
      className={`flex w-full min-h-dvh justify-center items-center text-main outline-main ${className}`}
    >
      <div className="flex flex-col w-full md:w-2/4 min-h-dvh justify-center items-center gap-2 md:gap-4">
        <div className="grid grid-cols-7 h-auto justify-center items-stretch gap-4">
          <AboutCard className="col-span-4">
            <h4 className="mb-1 text-[10px] md:text-lg font-bold">
              2018 — The Ritual of Dialing In
            </h4>
            <p>
              Our journey began at home in 2018, driven by a fascination with
              the craft of manual brewing and the endless ritual of dialing in
              recipes. Over the years, stepping onto competition stages
              sharpened our palate and precision—culminating in a 2nd Place
              finish at a Compulsory Brewing Competition in 2023, a milestone
              that proved consistency and balance matter most in every cup.
            </p>
          </AboutCard>
          <div className="relative min-h-full col-span-3">
            <img
              src={about1}
              loading="lazy"
              alt=""
              className="absolute w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="grid justify-center items-center gap-4">
          <AboutCard className="col-span-3">
            <h4 className="mb-1 text-[10px] md:text-lg font-bold">
              2021 — "Odi Et Amo": A Bitter- Sweet Devotion
            </h4>
            <p>
              In 2021, the name Odi Et Amo was born from a quiet dream of owning
              a coffee shop. Borrowed from classical Latin meaning "I hate and I
              love," it reflects an honest, personal paradox with coffee—loving
              its complexity and comfort, even when caffeine triggers acid
              reflux and restless nights. That tension shaped a simple rule: if
              we’re going to keep coming back to coffee, every single recipe
              must be crafted with care so it’s always worth the sip.
            </p>
          </AboutCard>
        </div>
        <div className="grid grid-cols-5 h-auto justify-center items-stretch gap-4">
          <div className="relative min-h-full col-span-2">
            <img
              src={about2}
              loading="lazy"
              alt=""
              className="absolute w-full h-full object-cover"
            />
          </div>
          <AboutCard className="col-span-3 ab">
            <h4 className="mb-1 text-[10px] md:text-lg font-bold">
              2026 — From Bottles to the Slow Bar
            </h4>
            <p>
              In May 2026, that years-long dream finally became reality in
              Palembang alongside my partner—starting small with small-batch
              bottled coffee and teas crafted with house-made syrups and
              dialed-in extraction. By August 2026, we took the next step by
              opening our slow bar, creating an intimate space to share manual
              brews, signature drinks, and artisanal desserts made from scratch.
            </p>
          </AboutCard>
        </div>
        <div className="grid justify-center items-center gap-4">
          <AboutCard>
            <h4 className="mb-1 text-[10px] md:text-lg font-bold">
              The Future — Toward Our Own Roastery & Farm
            </h4>
            <p>
              The journey doesn’t stop at the bar. Looking ahead, we dream of
              building our own micro-roastery—and eventually cultivating our own
              coffee farm—to honor the entire seed-to-cup journey and bring full
              traceability, craft, and care to every single pour.
            </p>
          </AboutCard>
        </div>
      </div>
    </div>
  );
};

export default OdeaAbout;

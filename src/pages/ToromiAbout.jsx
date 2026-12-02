import AboutCard from "../components/AboutCard.jsx";
import about1 from "../assets/Toromi/About 1.jpg";
import about2 from "../assets/Toromi/About 2.jpeg";

const ToromiAbout = ({ id, className }) => {
  return (
    <div
      id={id}
      className={`flex w-full min-h-dvh justify-center items-center text-main outline-main ${className}`}
    >
      <div className="flex flex-col w-full md:w-1/3 min-h-dvh justify-center items-center gap-2 md:gap-4">
        <div className="grid grid-cols-7 h-auto justify-center items-stretch gap-4">
          <div className="relative h-full col-span-3">
            <img
              src={about1}
              alt="Product Image"
              className="absolute w-full h-full object-cover"
            />
          </div>
          <AboutCard className="col-span-4">
            <h4 className="mb-1 text-[10px] md:text-lg font-bold">
              01. The Happy Detour
            </h4>
            <p>
              Our dessert journey actually began with a plan to launch a
              Japanese-style silky pudding. When R&D fell short of the standard
              we wanted to deliver, the project was shelved for months. Until my
              partner picked up a pack of ladyfingers on a whim, sparking the
              kitchen experiments that eventually gave birth to our signature
              tiramisu.
            </p>
          </AboutCard>
        </div>
        <div className="grid justify-center items-center gap-4">
          <AboutCard className="col-span-3">
            <h4 className="mb-1 text-[10px] md:text-lg font-bold">
              02. The Meaning Behind "Toromi Suitsu"
            </h4>
            <p>
              Born as the dessert counterpart to Odi Et Amo Coffee, Toromi
              Suitsu blends two Japanese-inspired words: “Toromi” The rich,
              velvety texture that melts effortlessly on the palate and
              “Suitsu”, meaning sweets. Every cup is crafted to feel lush,
              balanced, and deeply comforting alongside a good brew.
            </p>
          </AboutCard>
        </div>
        <div className="grid grid-cols-5 h-auto justify-center items-stretch gap-2">
          <AboutCard className="col-span-3 ab">
            <h4 className="mb-1 text-[10px] md:text-lg font-bold">
              03. Hospitality-Grade Craft, 100% Egg-Free
            </h4>
            <p>
              We set out to create an authentic, hospitality-grade tiramisu that
              anyone can enjoy with peace of mind. Completely egg-free yet rich
              in depth, each batch is layered with real mascarpone, authentic
              Italian ladyfingers, and soaked in Odi Et Amo’s own house-blend
              espresso so true coffee character shines through in every
              spoonful.
            </p>
          </AboutCard>
          <div className="relative min-h-full col-span-2">
            <img
              src={about2}
              alt="Product Image"
              className="absolute w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="grid justify-center items-center gap-4">
          <AboutCard>
            <h4 className="mb-1 text-[10px] md:text-lg font-bold">
              04. Looking Ahead: From Signature Tiramisu to Choux
            </h4>
            <p>
              Our dream is for Toromi Suitsu to be the first name that comes to
              mind whenever people crave true, memorable tiramisu—and as we
              grow, to bring that same obsession with rich, melt-in-your-mouth
              cream into new artisanal lines like choux and beyond.
            </p>
          </AboutCard>
        </div>
      </div>
    </div>
  );
};

export default ToromiAbout;

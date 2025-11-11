import { FaArrowCircleRight } from "react-icons/fa";

const MainSection = () => {
  return (
    <main className="hero-section main">
      <div className="container grid grid-two-cols">
        <div className="hero-content">
          <h1 className="heading-xl">Your Gateway to the World</h1>
          <p className="paragraph">
            Curious about a country? Learn fun facts, explore rich histories,
            and discover cultures that make our world extraordinary.
          </p>
          <button className="btn btn-darken btn-inline btn-white-box">
            Let’s Explore <FaArrowCircleRight />
          </button>
        </div>
        <div className="hero-image">
          <img src="/Images/g5.png" alt="" />
        </div>
      </div>
    </main>
  );
};

export default MainSection;

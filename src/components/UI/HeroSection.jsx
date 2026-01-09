import { FaLongArrowAltRight } from "react-icons/fa"

export const HeroSection = () => {
  return (
    <main className="hero-section main">
      <div className="container grid grid-two-cols">
        <div className="hero-content">
          <h1 className="heading-xl">
            Let’s explore the world <span>One Country</span> at a time
          </h1>

          <p className="paragraph">
            The world is composed of<span style={{ color: "blue" }}> 195 countries</span>, each a unique entity defined by its own geography, history, culture, and people. While some are vast in size and population, others are small states, yet all possess an equal voice in global forums like the <span style={{ color: "blue" }}>United Nations.</span>
          </p>
          <button className="btn btn-darken btn-inline bg-white-box">
            start Exploring<FaLongArrowAltRight />

          </button>

        </div>
        <div className="hero-image">
          <img className="banner-image" src="/images/world.jpg" alt="world is beauty" />

        </div>
      </div>
    </main>
  )
}
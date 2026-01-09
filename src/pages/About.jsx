import React from 'react'
import countryFacts from "../api/countryData.json";
const About = () => {
  return (
    <section className="section-about container">
      <h2 className="container-title">
        here are the Intersting Facts
        <br />
        we're proud of you
      </h2>
      <div className="gradient-cards ">
        {
          countryFacts.map((item)=>{
            const {id,countryName,capital,population,facts,nationalAnthem,nationalLanguage,religion} = item
            return(
              <div className="card" key={id}>
          <div className="conatiner-card bg-yellow-box">
            <p className="card-title">{countryName}</p>
            
            <p><span className="card-description">
              Capital:{capital}
            </span></p>
            <p> <span className="card-description">
              Population:{population}
            </span></p>
            <p> <span className="card-description">
              Facts:{facts}
            </span></p>
            <p> <span className="card-description">
              National Anthem:{nationalAnthem}
            </span></p>
            <p> <span className="card-description">
              National Language:{nationalLanguage}
            </span></p>
            <p><span className="card-description">
              Religion:{religion}
            </span>
            </p>
          </div>

        </div>
            )
          })
        }
        

      </div>
    </section>
  )
}

export default About

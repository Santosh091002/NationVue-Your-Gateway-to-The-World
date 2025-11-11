import CountryFacts from "../api/countryData.json";

const About = () => {
  return (
    <section className="section-about container">
      <div className="container-title headabt">
       Some Amazing Facts <br />We're Excited to Share With You!
      </div>

      <div className="gradient-cards">
        {CountryFacts.map((item) => {
          return (
            <div className="card" key={item.id}>
              <div className="container-card bg-blue-box">
                <p className="card-title">{item.countryName}</p>
                <p>
                  <span className="card-description">Capital: </span>
                  {item.capital}
                </p>
                <p>
                  <span className="card-description">Population: </span>
                  {item.population}
                </p>
                <p>
                  <span className="card-description">InterestingFact: </span>
                  {item.interestingFact}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default About;

import { NavLink } from "react-router-dom";
import { FaLongArrowAltRight } from "react-icons/fa";

const CountryCard = ({ country }) => {
  return (
    <li className="country-card card crdan">
      <div className="container-card bg-white-box cd">
        <img src={country.flags.svg} alt="" />

        <div className="countryInfo">
          <p className="card-title">{country.name.common.length >12 ? country.name.common.slice(0,10)+"...": country.name.common}</p>

          <p>
            <span className="card-description">Population: </span>
            {country.population.toLocaleString()}
          </p>

          <p>
            <span className="card-description">Region: </span>
            {country.region}
          </p>

          <p>
            <span className="card-description">Capital: </span>
            {country.capital && country.capital.length >0 ? (country.capital[0].length > 10 ? country.capital[0].slice(0,10)+"...":country.capital[0]):"N/A"}
          </p>

          <NavLink to={`/country/${country.name.common}`}><button className="cdbtn">Read more <FaLongArrowAltRight /></button></NavLink>
        </div>
      </div>
    </li>
  );
};

export default CountryCard;

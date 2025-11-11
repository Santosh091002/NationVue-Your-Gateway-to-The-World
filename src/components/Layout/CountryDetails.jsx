import React, { useEffect, useState, useTransition } from "react";
import { NavLink, useParams } from "react-router-dom";
import PostAPI from '../../api/PostAPI'
import Loader from "../UI/Loader";
import { FaArrowAltCircleLeft } from "react-icons/fa";

const CountryDetails = () => {
  const params = useParams();

  const [isPending, startTransition] = useTransition();
  const [country, setcountry] = useState();

  useEffect(() => {
    startTransition(async () => {
      let res = await PostAPI.getCountryIndData(params.id);
      console.log(res)
      if(res.status === 200){
          setcountry(res.data[0]);
      }
    });
  }, []);

  if (isPending) return <Loader />;

  console.log(params);
  return (
    <section className="card country-details-card container">
        <div className="container-card bg-white-box">
        {country && (
            <>
            <div className="country-image grid grid-two-cols">
                <img src={country.flags.svg} alt={country.flags.alt} className="flag" />

                 <div className="country-content">
                <p className="card-title crd">{country.name.official}</p>

                <div className="infoContainer">
                    <p>
                        <span className="card-description">Native Names: </span>
                        {Object.keys(country.name.nativeName).map((key)=>{
                            return country.name.nativeName[key].common}).join(",")
                        }
                    </p>

                    <p>
                        <span className="card-description">Population: </span>
                        {country.population.toLocaleString()}
                    </p>

                    
                    <p>
                        <span className="card-description">Region: </span>
                        {country.region}
                    </p>

                    
                    <p>
                        <span className="card-description">Sub Region: </span>
                        {country.subregion}
                    </p>

                    
                    <p>
                        <span className="card-description">Capital: </span>
                        {country.capital}
                    </p>

                    <p>
                        <span className="card-description">Top Level Domain: </span>
                        {country.tld[0]}
                    </p>

                    <p>
                        <span className="card-description">Currencies: </span>
                        {Object.keys(country.currencies).map((key)=>{
                            return `${country.currencies[key].name} (${country.currencies[key].symbol})`
                        }).join(',')}
                    </p>

                    <p>
                        <span className="card-description">Languages: </span>
                        {Object.keys(country.languages).map((key)=>{
                            return country.languages[key]
                        }).join(',')}
                    </p>
                </div>
            </div>
            </div>

           
            </>
        )}

        <div className="country-card-backBtn">
            <NavLink to='/country' className='backBtn'>
                <button>Go Back <FaArrowAltCircleLeft /></button>
            </NavLink>
        </div>
        </div>
    </section>
  )
};

export default CountryDetails;

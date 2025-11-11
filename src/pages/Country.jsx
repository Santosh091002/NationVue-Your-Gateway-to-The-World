import React, { useEffect, useState, useTransition } from 'react'
import PostAPI from '../api/PostAPI'
import Loader from '../components/UI/Loader'
import CountryCard from '../components/UI/CountryCard'
import SearchFilter from '../components/UI/SearchFilter'

const Country = () => {
  
  const[isPending, startTransition] = useTransition()
  const [countries, setcountries] = useState([])

  const [search, setsearch] = useState()
  const [filter, setfilter] = useState("all")

  useEffect(() => {
    startTransition(async()=>{
      let res = await PostAPI.getCountryData();
      setcountries(res.data)
    })
  }, [])
  
  if(isPending) return <Loader/>

  console.log(search,filter)

  //! Search Logic

  const SearchCountry = (country)=>{
    if(search){
      return country.name.common.toLowerCase().includes(search.toLowerCase())
    }
    return country;
  }

  //! Filter Logic

  const FilterCountry =(country)=>{
    if(filter === 'all') return country
    return country.region === filter;
  }


  const FilterCountries = countries.filter((country)=> SearchCountry(country) && FilterCountry(country))

  return (
    <div className="country-section">

      <SearchFilter search={search} filter ={filter} setsearch={setsearch} setfilter={setfilter} countries={countries} setcountries ={setcountries}/>
      <ul className='grid grid-four-cols'>
          {FilterCountries.map((curCountry,index)=>{
            return <CountryCard country={curCountry} key={index}/>
          })}
      </ul>
    </div>
  )
}

export default Country

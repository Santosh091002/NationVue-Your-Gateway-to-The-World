import React from 'react'

const SearchFilter = ({search,setsearch,filter,setfilter, countries, setcountries}) => {

    const handleSearchChange = (e)=>{
        e.preventDefault();
        setsearch(e.target.value)
    }

    const handleFilterChange = (e)=>{
        e.preventDefault();
        setfilter(e.target.value)
    }

    const sortCountries = (value)=>{
        const sortCountry = [...countries].sort((a,b)=>{
            return value ==='asc'
            ?a.name.common.localeCompare(b.name.common)
            :b.name.common.localeCompare(a.name.common)
        })
        setcountries(sortCountry);
    }

    

  return (
    <section className='section-searchFilter container'>
        <input type="text" placeholder='search' value={search} onChange={handleSearchChange} />

        <div className='orbtn'>
            <button className='order' onClick={()=>{sortCountries("asc")}}>ASC</button>
            <button className='order' onClick={()=>{sortCountries("desc")}}>DESC</button>
        </div>


        <div>
            <select className='select-section' value={filter} onChange={handleFilterChange}>
                <option value="all">All</option>
                <option value="Africa">Africa</option>
                <option value="Americas">Americas</option>
                <option value="Asia">Asia</option>
                <option value="Europe">Europe</option>
                <option value="Oceania">Oceania</option>
            </select>
        </div>
    </section>
  )
}

export default SearchFilter

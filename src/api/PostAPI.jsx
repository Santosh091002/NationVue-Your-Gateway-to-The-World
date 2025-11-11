import axios from "axios";

const api = axios.create({
    baseURL:"https://restcountries.com/v3.1"
})

// Get method for all country data
const getCountryData = ()=>{
    return api.get("/all?fields=name,capital,region,population,flags")
}

// Get method for individual counntry data

const getCountryIndData =(name)=>{
    return api.get(`/name/${name}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags`)
}

export default {getCountryData , getCountryIndData};
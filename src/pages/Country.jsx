import React, { useEffect, useState, useTransition } from 'react'
import { getCountryData } from '../api/postapi';

import CountryCard from '../components/Layout/CountryCard';
import { Loader } from '../components/UI/Loader';
import SearchFilter from '../components/UI/SearchFilter';


const Country = () => {
const [ispending, startTransition]=useTransition();
const[countries,setCountries] = useState([]);

const[search,setSearch] = useState("");
const[filter,setFilter] = useState("all");
const[sortOrder,setSortOrder] = useState(null);
  useEffect(()=>{
    startTransition(async()=>{
    const res = await getCountryData();

    setCountries(res.data);;

  });

  },[]);

 if(ispending)return<Loader/>

 const searchCountry = (country) => {
   // Check search filter
   const matchesSearch = !search || country.name.common.toLowerCase().includes(search.toLowerCase());
   
   // Check region filter
   const matchesFilter = filter === "all" || country.region === filter;
   
   return matchesSearch && matchesFilter;
 };
 
 let filterCountries = countries.filter((country) => searchCountry(country));
 
 // Apply sorting if sortOrder is set
 if (sortOrder) {
   filterCountries = [...filterCountries].sort((a, b) => {
     return sortOrder === "asc"
       ? a.name.common.localeCompare(b.name.common)
       : b.name.common.localeCompare(a.name.common);
   });
 }

   return (
   <section className="country-section">

   <SearchFilter search={search} setSearch={setSearch} filter={filter}
   setFilter={setFilter} setSortOrder={setSortOrder} />

    <ul className="grid grid-four-cols">{
      filterCountries.map((curCountry, index)=>{
        return<CountryCard country ={curCountry} key={index}/>;
      })
      }</ul>

   </section>
   )
}

export default Country

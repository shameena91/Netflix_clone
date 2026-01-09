import React, {useEffect, useRef, useState}from 'react'
import './TitleCards.css'
import { Link } from 'react-router-dom';
// import cards_data from'../../assets/cards/Cards_data'




const TitleCards=({title,category}) =>{
   console.log("Rendering:", title);
  
  const cardsRef=useRef();
  const [apiData,setApiData]=useState([])
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiYWQ4ZmM0NGJkMWY1ZGIxNjdhZTg1OTZhM2I5MDAxOSIsIm5iZiI6MTc2MzcxMzYxMC4zMTMsInN1YiI6IjY5MjAyMjRhNzdhN2MwY2MwODVkNjA0OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.HJs_brbd7Z20otbnT5PxtK1UMVxQdfEwKpq8ZSbeT1g'
  }
};





  const handleWheel=(event)=>{
    event.preventDefault();
    cardsRef.current.scrollLeft+=event.deltaY;

  }
  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res =>{setApiData(res.results);
     console.log(res.results)})
  .catch(err => console.error(err));
    const element=cardsRef.current
    element.addEventListener('wheel',handleWheel)
   return () => {
      element.removeEventListener("wheel", handleWheel);
  };
  
  },[])
  return (
    <div className='title-cards'>
      <h2>{title? title:"Popular On Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card,index)=>{

return <Link to={`/details/${card.id}`} className="card" key={index}>
  <img src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path} alt="" />
  <p>{card.original_title}</p>
</Link>

        })}
      </div>
      
    </div>
  )
}

export default TitleCards

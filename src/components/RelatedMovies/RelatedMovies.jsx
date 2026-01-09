import React, { useEffect, useRef, useState } from 'react';
import "./RelatedMovies.css";
import { Link } from 'react-router-dom';
import Footer from '../Footer/Footer';

function RelatedMovies({ movieId }) {
  const [related, setRelated] = useState([]);

  const scrollRef = useRef(null);

  const handleWheel = (event) => {
    event.preventDefault();
    scrollRef.current.scrollLeft += event.deltaY;
  };

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiYWQ4ZmM0NGJkMWY1ZGIxNjdhZTg1OTZhM2I5MDAxOSIsIm5iZiI6MTc2MzcxMzYxMC4zMTMsInN1YiI6IjY5MjAyMjRhNzdhN2MwY2MwODVkNjA0OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.HJs_brbd7Z20otbnT5PxtK1UMVxQdfEwKpq8ZSbeT1g",
    },
  };

  useEffect(() => {
    // Fetch Related Movies
    fetch(`https://api.themoviedb.org/3/movie/${movieId}/recommendations?language=en-US`, options)
      .then((res) => res.json())
      .then((res) => setRelated(res.results || []))
      .catch(() => setRelated([]));

    const slider = scrollRef.current;

    // Attach wheel scroll
    slider.addEventListener("wheel", handleWheel, { passive: false });

    // Cleanup
    return () => {
      slider.removeEventListener("wheel", handleWheel);
    };
  }, [movieId]);
  // Very important ↑ only runs when movieId changes

  const imageBaseUrl = "https://image.tmdb.org/t/p/w500";

  return (
    <div className="related-section">
      <h2 className="related-title">More Like This</h2>

      {/* use .related-slider, not .related-grid */}
      <div className="related-slider" ref={scrollRef}>
        {related.length > 0 ? (
          related.map((m) => (
            <div key={m.id} className="related-card">
                <Link 
        to={`/details/${m.id}`} 
        key={m.id}
        className="related-card"
        style={{ textDecoration: "none", color: "inherit" }}
      >
              <img
                src={`${imageBaseUrl}${m.poster_path}`}
                alt={m.title}
                className="related-img"
                onError={(e) =>
                  (e.target.src =
                    "https://via.placeholder.com/200x240?text=Movie")
                }
              />
           
              <p className="related-card-title">{m.title}</p>
              <p className="related-card-rating">
                ⭐ {m.vote_average?.toFixed(1)}
              </p>
                 </Link>
            </div>
          ))
        ) : (
          <p style={{ color: "#aaa" }}>No related movies found.</p>
        )}
      </div>
      <Footer/>
    </div>
  );
}

export default RelatedMovies;

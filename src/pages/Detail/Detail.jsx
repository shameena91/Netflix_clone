import React, { useEffect, useState } from "react";
import "./Detail.css";
import Navbar from "../../components/Navbar/Navbar";
import { Link, useParams } from "react-router-dom";
import RelatedMovies from "../../components/RelatedMovies/RelatedMovies";
import { useWatchlist } from "../../contexts/WatchlistContext.jsx";

function Detail() {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
 
   const{id}=useParams()


     const { addToWatchlist, watchlist, removeFromWatchlist } = useWatchlist();

const isSaved = movie ? watchlist.some((m) => m.id === movie.id) : false;
 

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiYWQ4ZmM0NGJkMWY1ZGIxNjdhZTg1OTZhM2I5MDAxOSIsIm5iZiI6MTc2MzcxMzYxMC4zMTMsInN1YiI6IjY5MjAyMjRhNzdhN2MwY2MwODVkNjA0OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.HJs_brbd7Z20otbnT5PxtK1UMVxQdfEwKpq8ZSbeT1g",
    },
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}?language=en-US`, options)
      .then((res) => res.json())
      .then((res) => {
        setMovie(res);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });

    
  }, [id]);

  if (loading) {
    return (
      <div className="container">
        <Navbar />
        <div style={{ color: "#fff", textAlign: "center", paddingTop: "100px" }}>
          Loading...
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="container">
        <Navbar />
        <div style={{ color: "#fff", textAlign: "center", paddingTop: "100px" }}>
          Movie not found
        </div>
      </div>
    );
  }

  const imageBaseUrl = "https://image.tmdb.org/t/p/w500";
  const genreNames = movie.genres?.map((g) => g.name).join(", ") || "N/A";
  const language = movie.spoken_languages?.[0]?.name || "N/A";

  return (
    <div className="container">
      <Navbar />

      {/* DETAIL PAGE */}
      <div className="detail-page">
        {/* LEFT CONTENT */}
        <div className="detail-left">
          <h1 className="title">{movie.title}</h1>

          <div className="sub-info">
            <span>{new Date(movie.release_date).getFullYear()}</span>
            <span>•</span>
            <span>{movie.runtime}m</span>
            <span>•</span>
            <span>{movie.adult ? "18+" : "16+"}</span>
          </div>

          <div className="rating-container">
            <span className="stars">★★★★★</span>
            <span className="rating-badge">{movie.vote_average.toFixed(1)}</span>
          </div>

          <p className="overview">{movie.overview}</p>

          <div className="info-block">
            <p className="info-paragraph">
              <strong>Genre:</strong> {genreNames}
            </p>
            <p className="info-paragraph">
              <strong>Language:</strong> {language}
            </p>
            <p className="info-paragraph">
              <strong>Country:</strong> {movie.production_countries?.[0]?.name || "N/A"}
            </p>
            <p className="info-paragraph">
              <strong>Status:</strong> {movie.status}
            </p>
          </div>

          <div className="buttons">
<Link to={`/player/${id}`} key={id} >
            <button className="play-btn">▶ Play</button>

</Link>
            <button   onClick={() =>
        isSaved ? removeFromWatchlist(movie.id) : addToWatchlist(movie)
      } className="watchlist-btn">  {isSaved ? "Remove" : "+ Add to Watchlist"}</button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="detail-right">
          <img
            src={`${imageBaseUrl}${movie.poster_path}`}
            alt={movie.title}
            className="poster-image"
            onError={(e) =>
              (e.target.src = "https://via.placeholder.com/600x700?text=No+Image")
            }
          />
        </div>
      </div>
 <RelatedMovies  movieId={id}/>
    </div>
  );
}

export default Detail;
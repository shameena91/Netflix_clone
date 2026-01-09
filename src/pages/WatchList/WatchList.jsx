import { useWatchlist } from "../../contexts/WatchlistContext.jsx";
import "./WatchList.css";
import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar.jsx";


function WatchList() {
  const { watchlist, removeFromWatchlist } = useWatchlist();

  return (
    <div>
   <Navbar/>
      <div className="watch-main">
        <h1 className="watch-heading">My List</h1>

        {watchlist.length === 0 ? (
          <div className="empty-box">
            <p className="Epty">Your watchlist is empty!</p>
            <button className="empty-btn">Add Movies</button>
          </div>
        ) : (
          <div className="watch-grid">
            {watchlist.map((m) => (
              <div key={m.id} className="watch-card">
                <img
                  src={`https://image.tmdb.org/t/p/w300${m.poster_path}`}
                  alt={m.title}
                />
                <p>{m.title}</p>
                <button onClick={() => removeFromWatchlist(m.id)}>
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default WatchList;

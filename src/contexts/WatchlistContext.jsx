import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebase"; 
import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc 
} from "firebase/firestore";

const WatchlistContext = createContext();

export const useWatchlist = () => useContext(WatchlistContext);

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState([]);

  // Fetch watchlist when user logs in
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        const ref = doc(db, "watchlist", user.uid);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setWatchlist(snap.data().movies);
        } else {
          await setDoc(ref, { movies: [] });
          setWatchlist([]);
        }
      } else {
        setWatchlist([]);
      }
    });

    return () => unsubscribe();
  }, []);

 
  const addToWatchlist = async (movie) => {
    const user = auth.currentUser;
    if (!user) return alert("Please Login");

    const ref = doc(db, "watchlist", user.uid);

    const updated = [...watchlist, movie];
    await updateDoc(ref, { movies: updated });

    setWatchlist(updated);
  };

  // Remove movie
  const removeFromWatchlist = async (id) => {
    const user = auth.currentUser;
    if (!user) return alert("Please Login");

    const ref = doc(db, "watchlist", user.uid);

    const updated = watchlist.filter((m) => m.id !== id);
    await updateDoc(ref, { movies: updated });

    setWatchlist(updated);
  };

  return (
    <WatchlistContext.Provider value={{ watchlist, addToWatchlist, removeFromWatchlist }}>
      {children}
    </WatchlistContext.Provider>
  );
}

import React, { useEffect, Suspense } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import { auth } from './firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { ToastContainer } from 'react-toastify';

// ⬇️ Lazy-loaded pages
const Home = React.lazy(() => import('./pages/Home/Home'));
const Login = React.lazy(() => import('./pages/Login/Login'));
const Player = React.lazy(() => import('./pages/Player/Player'));
const Detail = React.lazy(() => import('./pages/Detail/Detail'));
const WatchList = React.lazy(() => import('./pages/WatchList/WatchList'));

function App() {

  const navigate = useNavigate();

  useEffect(() => {
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        console.log("logged in");
        navigate('/');
      } else {
        console.log("user LoggedOut");
        navigate('/login');
      }
    });
  }, []);

  return (
    <div>
      <ToastContainer theme='dark' />

      {/* Suspense wrapping all lazy-loaded routes */}
      <Suspense fallback={<h1 style={{ color: "white", textAlign: "center", marginTop: "50px" }}>Loading...</h1>}>

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path="/details/:id" element={<Detail />} />
          <Route path='/player/:id' element={<Player />} />
          <Route path='/watchlist' element={<WatchList />} />
        </Routes>

      </Suspense>
    </div>
  );
}

export default App;

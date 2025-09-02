import React from 'react';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import ProfileCard from './components/ProfileCard/ProfileCard'
import MiNombre from './components/MiNombre/MiNombre'
import Product from './views/Product'
import { CartProvider } from './store/cartProvider'

function App() {
  const [upper, setUpper] = React.useState(true);
  const [profiles, setProfiles] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  const fetchProfiles = async () => {
    try {
      const response = await fetch('http://localhost:9000/profiles');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      
      // Simulamos una demora de 2 segundos para mostrar el loader
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setProfiles(data);
      setLoading(false);
    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  const formatUpperCase = (str) => {
    return str.toUpperCase();
  };

  const formatLowerCase = (str) => {
    return str.toLowerCase();
  };

  // On mount
  React.useEffect(() => {
    fetchProfiles();
  }, []); // Array de estado, si esta vacio es porque es para el mount. Sino le podes pasar un state y se ejecuta cada vez que ese state cambia
  
  return (
    <>
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div> */}
      <h1>UADE TEST</h1>
      
      {/* Vista de Productos */}
      <Product />
      
      {/* <div className="reactiveName">
        <MiNombre>
          <h2>Reactive test</h2>
        </MiNombre>
      </div>
      <div className="profile-cards-container">
        {loading ? (
          <p>Loading profiles...</p>
        ) : error ? (
          <p>Error: {error}</p>
        ) : profiles.length === 0 ? (
          <p>No profiles found.</p>
        ) : (
          profiles.map(profile => (
            <ProfileCard 
              key={profile.id} 
              profile={profile} 
              formatter={upper ? formatUpperCase : formatLowerCase} 
            />
          ))
        )}
      </div>
      <button onClick={() => setUpper(!upper)}> { upper ? 'UpperCase' : 'LowerCase' } </button> */}
    </>
  )
}

export default App

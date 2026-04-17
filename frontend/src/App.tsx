import { useEffect, useState } from 'react';
const API_URL = import.meta.env.VITE_API_URL;
import './App.css'

interface Post {
  role: string;
  name: string;
  message: string;
}

function App() {
  const [data, setData] = useState<Post | null>(null);
 

  useEffect(() => {
    fetch(`${API_URL}/api/profile`)
      .then(response => response.json())
      .then(json => setData(json));
  }, []);
 console.log(data)
  return (
    <>
      <section id="center">
        <h1>Atef chelaghma welcome senior developer</h1>
        {data ? (
          <div>
            <h2>{data.name}</h2>
            <p>{data.role}</p>
             <p>{data.message}</p>
          </div>
        ) : (
          <p>Loading...</p>
        )}  

       
      </section>
    </>
  )
}

export default App

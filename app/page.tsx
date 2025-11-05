'use client';
import { useState } from 'react';

export default function Home() {
  const [joke, setJoke] = useState('');

  async function getJoke() {


    try {
      const res = await fetch('/api/jokes');
      const data = await res.json();
      if (res.ok) {
        setJoke(data[0].joke);
      } else {
      }
    } catch {
    console.log("error")
    } 
  }

  return (
    <main className="flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-extrabold text-white mb-8 drop-shadow">
        Random Joke Generator
      </h1>

      <button
        onClick={getJoke}
       className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
       Give Me a Joke
      </button>
      
      {joke && (
         <div className="mt-8 bg-white text-gray-800 rounded-lg shadow-md p-4 text-center">
          <p className="text-lg italic">{joke}</p>
        </div>
      )}
    </main>
  );
}

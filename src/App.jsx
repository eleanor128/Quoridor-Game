import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import QuoridorGame from "./components/Board";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <QuoridorGame />
    </div>
  );
}

export default App;


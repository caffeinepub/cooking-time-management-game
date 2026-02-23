import React from 'react';
import { GameBoard } from './components/Game/GameBoard';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <GameBoard />
      <Footer />
    </div>
  );
}

export default App;

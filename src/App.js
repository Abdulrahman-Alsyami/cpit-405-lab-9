import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RecipeSearch from './components/RecipeSearch';
import RecipeDetail from './components/RecipeDetail';
import './App.css'; 

function App() {
  return (
    <Router>
      <div className="App">
        <header>
          <h1>🍴 Recipe Finder</h1>
        </header>
        <Routes>
          <Route path="/" element={<RecipeSearch />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
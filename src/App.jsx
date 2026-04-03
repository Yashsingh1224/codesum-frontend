import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import QuestionsList from './pages/QuestionsList';
import CodingPage from './pages/CodingPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home Route: Displays the beautiful list of questions */}
        <Route path="/" element={<QuestionsList />} />

        {/* Coding Route: The IDE, expects ?que={id} query param */}
        <Route path="/coding" element={<CodingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
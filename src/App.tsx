"use client";

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SessionContextProvider } from './components/SessionContextProvider';
import Index from './pages/Index';
import Login from './pages/Login';

function App() {
  return (
    <BrowserRouter>
      <SessionContextProvider>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          {/* Add other routes here later */}
        </Routes>
      </SessionContextProvider>
    </BrowserRouter>
  );
}

export default App;
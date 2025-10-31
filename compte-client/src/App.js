
import React from 'react';
import CompteForm from './components/CompteForm';
import CompteList from './components/CompteList';
import './App.css';

function App() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand mb-0 h1">
            Gestion des Comptes
          </span>
        </div>
      </nav>

      {/* CONTENU */}
      <main className="container py-4">
        <CompteForm />
        <CompteList />
      </main>

      {/* FOOTER */}
      <footer className="text-center text-muted py-4 small">
        ELMAJDAOUI BRAHIM
        
      </footer>
    </>
  );
}

export default App;

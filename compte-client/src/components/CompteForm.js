
import React, { useState } from 'react';
import axios from 'axios';

function CompteForm() {
  const [solde, setSolde] = useState('');
  const [dateCreation, setDateCreation] = useState('');
  const [type, setType] = useState('COURANT');
  const [submitting, setSubmitting] = useState(false);

  const resetForm = () => {
    setSolde('');
    setDateCreation('');
    setType('COURANT');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);

    const payload = {
      solde: parseFloat(solde),
      dateCreation: dateCreation ? `${dateCreation}T00:00:00` : null,
      type: type
    };

    axios
      .post('/banque/comptes', payload)
      .then((response) => {
        alert('Compte ajouté avec succès !');
        resetForm();
        
        window.dispatchEvent(new Event('compte-created'));
      })
      .catch((error) => {
        console.error("Erreur lors de l'ajout du compte :", error);
        alert("Erreur lors de l'ajout du compte");
      })
      .finally(() => {
        setSubmitting(false);
      });
  };

  return (
    <section className="mb-5">
      <h2 className="text-white mb-3">Ajouter un Compte</h2>

      <form
        onSubmit={handleSubmit}
        className="card-dark rounded p-3"
        style={{ maxWidth: '600px' }}
      >
        <div className="mb-3">
          <label className="form-label text-white">Solde</label>
          <input
            type="number"
            step="0.01"
            className="form-control"
            value={solde}
            onChange={(e) => setSolde(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-white">Date de Création</label>
          <input
            type="date"
            className="form-control"
            value={dateCreation}
            onChange={(e) => setDateCreation(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-white">Type de Compte</label>
          <select
            className="form-select"
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
          >
            <option value="COURANT">Courant</option>
            <option value="EPARGNE">Épargne</option>
          </select>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
        >
          {submitting ? 'Ajout...' : 'Ajouter'}
        </button>
      </form>
    </section>
  );
}

export default CompteForm;

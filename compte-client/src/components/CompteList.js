
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

function CompteList() {
  const [comptes, setComptes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchComptes = useCallback(() => {
    setLoading(true);
    axios
      .get('/banque/comptes')
      .then((response) => {
        setComptes(response.data);
      })
      .catch((error) => {
        console.error('Erreur lors du chargement des comptes :', error);
      })
      .finally(() => setLoading(false));
  }, []);

  
  useEffect(() => {
    fetchComptes();
  }, [fetchComptes]);

  
  useEffect(() => {
    const handler = () => {
      fetchComptes();
    };
    window.addEventListener('compte-created', handler);
    return () => {
      window.removeEventListener('compte-created', handler);
    };
  }, [fetchComptes]);

  return (
    <section className="mt-5">
      <h2 className="text-white mb-3">Liste des Comptes</h2>

      {loading ? (
        <div className="alert alert-secondary">Chargement...</div>
      ) : comptes.length === 0 ? (
        <div className="alert alert-info">Aucun compte trouvé.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-dark-custom table-bordered table-striped w-100">
            <thead>
              <tr>
                <th>ID</th>
                <th>Solde</th>
                <th>Date de Création</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {comptes.map((compte) => (
                <tr key={compte.id}>
                  <td>{compte.id}</td>
                  <td>{Number(compte.solde).toFixed(2)} DH</td>
                  <td>{String(compte.dateCreation).split('T')[0]}</td>
                  <td>{compte.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default CompteList;

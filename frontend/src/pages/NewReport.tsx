import { useState, useEffect, type FormEvent } from 'react';
import './NewReport.css';
import Header from '../components/Header';

import type { Location } from '../types/location';
import { getLocations } from '../services/locations';

// Same values as the IssueType enum in the backend (ClassificationService)
const issueTypes = [
  'Mobiliario',
  'Pantallas - Computadoras',
  'Equipo de red',
  'Electricidad',
  'Plomería',
  'Infraestructura'
];

// Reads the user saved by the login (if any)
const getSessionUser = (): { idUser: number | null; name: string } => {
  const storedUser = sessionStorage.getItem('user');
  if (!storedUser) return { idUser: null, name: '' };

  try {
    const user = JSON.parse(storedUser);
    return { idUser: user.idUser ?? null, name: user.name ?? '' };
  } catch {
    return { idUser: null, name: '' };
  }
};

function NewReport() {
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [message, setMessage] = useState<string | null>(null);

  const [locations, setLocations] = useState<Location[]>([]);
  const [locationId, setLocationId] = useState('');
  const [elementCode, setElementCode] = useState('');
  const [issueType, setIssueType] = useState('');
  const [description, setDescription] = useState('');

  const sessionUser = getSessionUser();
  const today = new Date().toLocaleDateString('es-MX');

  // TODO: the location should come from the QR code; for now it is chosen from the list
  useEffect(() => {
    const loadLocations = async () => {
      const result = await getLocations();
      if (result.success) {
        setLocations(result.data);
      } else {
        setMessage(result.message);
      }
    };

    loadLocations();
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(null);

    const formErrors: string[] = [];
    if (!locationId) formErrors.push('Ubicación: selecciona una ubicación.');
    if (!elementCode.trim()) formErrors.push('Código ítem: es obligatorio.');
    if (!issueType) formErrors.push('Tipo de problema: selecciona una opción.');
    if (!description.trim()) formErrors.push('Descripción: es obligatoria.');

    if (formErrors.length > 0) {
      setErrors(formErrors);
      setShowErrorModal(true);
      return;
    }

    // TODO: POST /reports cannot be sent yet:
    // - the reporter cannot log in, so there is no fk_idReporter
    // - the backend still asks for priority and fk_idArea (they should be set by the system)
    // - there is no endpoint to upload the evidence photos
    setMessage('El envío del reporte todavía no está disponible en el backend.');
  };

  return (
    <>
      <Header />

      <main className="main-container">
        <h2>Nuevo reporte</h2>
        <div className="accent-line"></div>

        <form className="main-form" onSubmit={handleSubmit} noValidate>
          <div className="row-three-inputs">
            <div className="input-element">
              <label htmlFor="report-id">ID</label>
              <input type="text" id="report-id" value={sessionUser.idUser ?? '—'} readOnly />
            </div>

            <div className="input-element input-double">
              <label htmlFor="user-name">Nombre</label>
              <input
                type="text"
                id="user-name"
                value={sessionUser.name || '—'}
                readOnly
              />
            </div>

            <div className="input-element">
              <label htmlFor="report-date">Fecha</label>
              <input type="text" id="report-date" value={today} readOnly />
            </div>
          </div>

          <div className="input-element">
            <label htmlFor="location">Ubicación</label>
            <select
              id="location"
              value={locationId}
              onChange={e => setLocationId(e.target.value)}
              required
            >
              <option value="" disabled>
                Selecciona una ubicación
              </option>
              {locations.map(location => (
                <option key={location.idLocation} value={location.idLocation}>
                  {location.building} — {location.classroom}
                </option>
              ))}
            </select>
          </div>

          <div className="row-two-inputs">
            <div className="input-element">
              <label htmlFor="item-code">Código ítem</label>
              <input
                type="text"
                id="item-code"
                placeholder="Código del equipo o mueble"
                maxLength={50}
                required
                value={elementCode}
                onChange={e => setElementCode(e.target.value)}
              />
            </div>

            <div className="input-element">
              <label htmlFor="issue-type">Tipo de problema</label>
              <select
                id="issue-type"
                name="issueType"
                value={issueType}
                onChange={e => setIssueType(e.target.value)}
                required
              >
                <option value="" disabled>
                  Selecciona una opción
                </option>
                {issueTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="input-element">
            <label htmlFor="description">Descripción</label>
            <textarea
              id="description"
              placeholder="Cuéntanos qué pasó"
              required
              value={description}
              onChange={e => setDescription(e.target.value)}
            ></textarea>
          </div>

          <div className="input-element">
            <label htmlFor="evidence">Añadir evidencia (1-3)</label>
            {/* TODO: there is no endpoint to upload evidence photos yet */}
            <input
              type="file"
              id="evidence"
              accept="image/*"
              multiple
            />
          </div>

          {message && <p className="error-message">{message}</p>}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-lg">
              Generar reporte
            </button>
          </div>
        </form>
      </main>

      {showErrorModal && (
        <div className="modal-backdrop" id="error-modal">
          <div className="modal-popup">
            <div className="modal-icon">!</div>
            <h2>Datos no válidos</h2>
            <div className="accent-line"></div>
            <p>
              No pudimos generar tu reporte. Corrige lo siguiente e inténtalo de
              nuevo:
            </p>
            <ul>
              {errors.map(error => (
                <li key={error}>{error}</li>
              ))}
            </ul>
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => setShowErrorModal(false)}
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default NewReport;

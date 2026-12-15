import { useState, useEffect, type FormEvent } from 'react';
import './NewReport.css';
import Header from '../components/Header';
import LogoutButton from '../components/LogoutButton';

import type { Location } from '../types/location';
import { getLocations } from '../services/locations';
import { createReport, uploadEvidence } from '../services/reports';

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
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const [locations, setLocations] = useState<Location[]>([]);
  const [locationId, setLocationId] = useState('');
  const [elementCode, setElementCode] = useState('');
  const [issueType, setIssueType] = useState('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<File[]>([]);
  const [fileInputKey, setFileInputKey] = useState(0);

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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(null);
    setSuccessMessage(null);

    const formErrors: string[] = [];
    if (!locationId) formErrors.push('Ubicación: selecciona una ubicación.');
    if (!elementCode.trim()) formErrors.push('Código ítem: es obligatorio.');
    if (!issueType) formErrors.push('Tipo de problema: selecciona una opción.');
    if (!description.trim()) formErrors.push('Descripción: es obligatoria.');
    if (photos.length > 3) formErrors.push('Evidencia: máximo 3 imágenes.');
    if (photos.some(photo => !photo.type.startsWith('image/'))) formErrors.push('Evidencia: solo se permiten imágenes.');
    if (photos.some(photo => photo.size > 5 * 1024 * 1024)) formErrors.push('Evidencia: cada imagen debe pesar máximo 5 MB.');

    if (formErrors.length > 0) {
      setErrors(formErrors);
      setShowErrorModal(true);
      return;
    }

    setSending(true);

    const result = await createReport({
      elementCode: elementCode.trim(),
      description: description.trim(),
      issueType,
      fk_idLocation: Number(locationId)
    });

    if (!result.success) {
      setMessage(result.message);
      setSending(false);
      return;
    }

    const folio = result.data.idReport;

    // The photos are sent after the report exists
    if (photos.length > 0) {
      const upload = await uploadEvidence(folio, photos);
      if (!upload.success) {
        setMessage(`El reporte #${folio} se generó, pero no se pudieron subir las evidencias: ${upload.message}`);
      }
    }

    setSuccessMessage(`Reporte #${folio} generado correctamente.`);
    setLocationId('');
    setElementCode('');
    setIssueType('');
    setDescription('');
    setPhotos([]);
    setFileInputKey(key => key + 1);
    setSending(false);
  };

  return (
    <>
      <Header />

      <main className="main-container">
        <div className="logout-row">
          <LogoutButton />
        </div>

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
            <input
              key={fileInputKey}
              type="file"
              id="evidence"
              accept="image/*"
              multiple
              onChange={e => setPhotos(Array.from(e.target.files ?? []))}
            />
          </div>

          {message && <p className="error-message">{message}</p>}
          {successMessage && <p className="success-message">{successMessage}</p>}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-lg" disabled={sending}>
              {sending ? 'Enviando...' : 'Generar reporte'}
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

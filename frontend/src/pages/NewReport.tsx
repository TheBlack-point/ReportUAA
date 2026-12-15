import { useState, type FormEvent } from 'react';
import './NewReport.css';
import Header from '../components/Header';

function NewReport() {
  const [showErrorModal, setShowErrorModal] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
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
              <input type="text" id="report-id" value="000000" readOnly />
            </div>

            <div className="input-element input-double">
              <label htmlFor="user-name">Nombre</label>
              <input
                type="text"
                id="user-name"
                value="Nombre Apellido Apellido"
                readOnly
              />
            </div>

            <div className="input-element">
              <label htmlFor="report-date">Fecha</label>
              <input type="text" id="report-date" value="09/11/2026" readOnly />
            </div>
          </div>

          <div className="row-two-inputs">
            <div className="input-element">
              <label htmlFor="building">Edificio</label>
              <input type="text" id="building" value="Edificio 1" readOnly />
            </div>

            <div className="input-element">
              <label htmlFor="classroom">Aula</label>
              <input type="text" id="classroom" value="203" readOnly />
            </div>
          </div>

          <div className="row-two-inputs">
            <div className="input-element">
              <label htmlFor="item-code">Código ítem</label>
              <input
                type="text"
                id="item-code"
                placeholder="Código del equipo o mueble"
                required
              />
            </div>

            <div className="input-element">
              <label htmlFor="issue-type">Tipo de problema</label>
              <select id="issue-type" name="issueType" defaultValue="" required>
                <option value="" disabled>
                  Selecciona una opción
                </option>
                <option value="proyector">Proyector</option>
                <option value="silla-danada">Silla dañada</option>
                <option value="aire-acondicionado">Aire acondicionado</option>
                <option value="pizarron">Pizarrón</option>
                <option value="iluminacion">Iluminación</option>
              </select>
            </div>
          </div>

          <div className="input-element">
            <label htmlFor="description">Descripción</label>
            <textarea
              id="description"
              placeholder="Cuéntanos qué pasó"
              required
            ></textarea>
          </div>

          <div className="input-element">
            <label htmlFor="evidence">Añadir evidencia (1-3)</label>
            <input
              type="file"
              id="evidence"
              accept="image/*"
              multiple
              required
            />
          </div>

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
              <li>
                <b>Código ítem:</b> no existe en el sistema.
              </li>
              <li>
                <b>Descripción:</b> es obligatoria.
              </li>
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
import './NewReport.css'
import Header from '../components/Header'

function NewReport() {
  return (
    <>
      <Header/>

      <main className="main-container">
        <h2>Nuevo reporte</h2>
        <form className="main-form">

            <div className="row-three-inputs">
                <div className="input-element">
                    <label>ID</label>
                    <input type="text" id="" readOnly/>
                </div>
                <div className="input-element">
                    <label>Nombre</label>
                    <input type="text" value="Juan Perez" readOnly/>
                </div>
                <div className="input-element">
                    <label>Fecha</label>
                    <input type="text" value="02-11-2026" readOnly/>
                </div>
            </div>

            <div className="row-two-inputs">
                <div className="input-element">
                    <label>Edificio</label>
                    <input type="text" value="54-G" readOnly/>
                </div>
                <div className="input-element">
                    <label>Aula</label>
                    <input type="text" value="Aula" readOnly/>
                </div>
            </div>

            <div className="row-two-inputs">
                <div className="input-element">
                    <label>Código Item</label>
                    <input type="text" placeholder="Código del equipo o mueble" required/>
                </div>
                <div className="input-element">
                    <label>Tipo de problema</label>
                    <select name="issueType" required>
                        <option selected disabled>Selecciona una opción</option>                        
                        <option>Eléctrico</option>
                        <option>Redes</option>
                        
                    </select>
                </div>
            </div>

            <div className="input-element">
                <label>Descripción</label>
                <input type="" placeholder="Cuéntanos qué pasó" required/>
            </div>
            <div className="input-element">
                <label>Añadir Evidencia (1-3)</label>
                <input type="file" required/>
            </div>
            <button type="submit">Generar Reporte</button>
          </form>
      </main>
    </>
  )
}

export default NewReport;

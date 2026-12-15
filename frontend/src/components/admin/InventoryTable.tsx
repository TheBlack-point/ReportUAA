function InventoryTable() {
    return (
        <section className="panel">
            <div className="panel-header simple">
                <div>
                    <h2>Inventario de mobiliario y equipo</h2>
                    <p>Catálogo institucional de bienes asignados por edificio y aula</p>
                </div>
            </div>

            <div className="table-responsive">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Código</th>
                            <th>Artículo / Mobiliario</th>
                            <th>Categoría</th>
                            <th>Ubicación</th>
                            <th>Estado</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            {/* TODO: connect when GET /inventory exists (US-012) */}
                            <td colSpan={5} className="suave">
                                Pendiente de conexión con el backend.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="panel-footer">
                <span>Control patrimonial de mobiliario y equipo UAA</span>
            </div>
        </section>
    );
}

export default InventoryTable;

interface AdminDashboardProps {
    departmentsCount: number;
    locationsCount: number;
}

function AdminDashboard({ departmentsCount, locationsCount }: AdminDashboardProps) {
    return (
        <section className="kpi-grid">

            {/* TODO: needs GET /users to count area managers (active / inactive) */}
            <div className="kpi-card">
                <strong className="exito">—</strong>
                <span>Responsables de área</span>
                <small>Pendiente de conexión con el backend</small>
            </div>

            <div className="kpi-card">
                <strong className="proceso">{departmentsCount}</strong>
                <span>Departamentos</span>
                <small>Áreas operativas UAA</small>
            </div>

            <div className="kpi-card">
                <strong className="proceso">{locationsCount}</strong>
                <span>Ubicaciones</span>
                <small>Edificios y espacios</small>
            </div>

            {/* TODO: needs an endpoint to count all reports */}
            <div className="kpi-card">
                <strong className="peligro">—</strong>
                <span>Reportes totales</span>
                <small>Pendiente de conexión con el backend</small>
            </div>

        </section>
    );
}

export default AdminDashboard;

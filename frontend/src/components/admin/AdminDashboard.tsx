interface AdminDashboardProps {
    responsiblesCount: number;
    departmentsCount: number;
    locationsCount: number;
    reportsCount: number | null;
}

function AdminDashboard({ responsiblesCount, departmentsCount, locationsCount, reportsCount }: AdminDashboardProps) {
    return (
        <section className="kpi-grid">

            <div className="kpi-card">
                <strong className="exito">{responsiblesCount}</strong>
                <span>Responsables de área</span>
                <small>Activos en el sistema</small>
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

            <div className="kpi-card">
                <strong className="peligro">{reportsCount ?? '—'}</strong>
                <span>Reportes totales</span>
                <small>Registrados en el sistema</small>
            </div>

        </section>
    );
}

export default AdminDashboard;

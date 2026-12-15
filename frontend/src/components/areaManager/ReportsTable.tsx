import type { Report } from '../../types/report';

interface ReportsTableProps {
    reports: Report[];
    isHistory?: boolean;
    onViewDetails: (report: Report) => void;
    onAssignTechnician: (report: Report) => void;
    onReassignArea: (report: Report) => void;
}

function ReportsTable({
    reports,
    isHistory = false,
    onViewDetails,
    onAssignTechnician,
    onReassignArea
}: ReportsTableProps) {

    return (
        <div className="content-card">

            <div className="card-header">
                <h2 className="card-title">
                    {isHistory
                        ? 'Historial de Reportes Resueltos'
                        : 'Reportes Activos del Área'}
                </h2>
            </div>

            <div className="table-container">

                <table className="data-table">

                    <thead>
                        <tr>
                            <th>Folio</th>
                            <th>Tipo de Incidencia</th>
                            <th>Prioridad</th>
                            <th>Técnico</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>

                        {reports.length === 0 ? (

                            <tr>
                                <td colSpan={6} className="empty-state">
                                    {isHistory
                                        ? 'No hay reportes resueltos.'
                                        : 'No hay reportes activos para esta área.'}
                                </td>
                            </tr>

                        ) : (

                            reports.map(report => (

                                <tr key={report.idReport}>

                                    <td>
                                        <div className="folio-code">
                                            {report.idReport}
                                        </div>

                                        <div className="folio-sub">
                                            {report.Location
                                                ? `${report.Location.building} — ${report.Location.classroom}`
                                                : 'Ubicación no disponible'}
                                        </div>
                                    </td>

                                    <td>
                                        <div className="issue-title">
                                            {report.issueType}
                                        </div>

                                        <div className="issue-date">
                                            {report.dateCreated}
                                        </div>
                                    </td>

                                    <td>
                                        {report.priority}
                                    </td>

                                    <td>
                                        {report.Technician?.User?.name
                                            ?? 'Sin asignar'}
                                    </td>

                                    <td>
                                        <span
                                            className={`badge ${
                                                report.status === 'Resuelto'
                                                    ? 'badge-status-resolved'
                                                    : report.status === 'En Proceso'
                                                        ? 'badge-status-progress'
                                                        : 'badge-status-unassigned'
                                            }`}
                                        >
                                            {report.status}
                                        </span>
                                    </td>

                                    <td>
                                        <div className="actions-row">

                                            {!isHistory && (
                                                <>
                                                    <button
                                                        type="button"
                                                        className="table-btn table-btn-assign"
                                                        onClick={() =>
                                                            onAssignTechnician(report)}
                                                    >
                                                        {report.fk_idTechnician === null
                                                            ? 'Asignar Técnico'
                                                            : 'Reasignar Técnico'}
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="table-btn table-btn-area"
                                                        onClick={() =>
                                                            onReassignArea(report)}
                                                    >
                                                        Reasignar Área
                                                    </button>
                                                </>
                                            )}

                                            <button
                                                type="button"
                                                className="table-btn table-btn-detail"
                                                onClick={() =>
                                                    onViewDetails(report)}
                                            >
                                                Ver Detalle
                                            </button>

                                        </div>
                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default ReportsTable;
import { useState } from 'react';

import type { Report } from '../../types/report';
import { PriorityTag, StatusBadge } from './TechnicianBadges';

interface TechnicianReportsTableProps {
    reports: Report[];
    statusFilter: string;
    onStatusFilterChange: (status: string) => void;
    onViewDetails: (report: Report) => void;
    onStartService: (report: Report) => void;
    onResolve: (report: Report) => void;
    onRegisterObservation: (report: Report) => void;
}

const tableTitles: Record<string, string> = {
    'ALL': 'Reportes Asignados',
    'Pendiente': 'Reportes Pendientes',
    'En Proceso': 'Órdenes Activas en Ejecución',
    'Resuelto': 'Reportes Resueltos'
};

function TechnicianReportsTable({
    reports,
    statusFilter,
    onStatusFilterChange,
    onViewDetails,
    onStartService,
    onResolve,
    onRegisterObservation
}: TechnicianReportsTableProps) {

    const [search, setSearch] = useState('');
    const [priorityFilter, setPriorityFilter] = useState('ALL');

    const searchTerm = search.trim().toLowerCase();

    const filteredReports = reports.filter(report => {
        const matchesSearch =
            String(report.idReport).includes(searchTerm) ||
            report.description.toLowerCase().includes(searchTerm);

        const matchesStatus = statusFilter === 'ALL' || report.status === statusFilter;
        const matchesPriority = priorityFilter === 'ALL' || String(report.priority) === priorityFilter;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    const resetFilters = () => {
        setSearch('');
        setPriorityFilter('ALL');
        onStatusFilterChange('ALL');
    };

    return (
        <section className="table-card">

            <div className="table-card-header">
                <div className="table-title-group">
                    <div className="table-title-bar"></div>
                    <div>
                        <h2 className="table-section-title">{tableTitles[statusFilter]}</h2>
                        <p className="table-section-sub">
                            Mostrando <span className="count-highlight">{filteredReports.length}</span> registros correspondientes a su asignación técnica
                        </p>
                    </div>
                </div>

                <div className="filter-bar">
                    <div className="search-box">
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Buscar por folio o descripción..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="filter-group">
                        <label htmlFor="statusFilter" className="filter-label">Estado:</label>
                        <select
                            id="statusFilter"
                            className="filter-select"
                            value={statusFilter}
                            onChange={e => onStatusFilterChange(e.target.value)}
                        >
                            <option value="ALL">Todos los estados</option>
                            <option value="Pendiente">Pendiente</option>
                            <option value="En Proceso">En Proceso</option>
                            <option value="Resuelto">Resuelto</option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <label htmlFor="priorityFilter" className="filter-label">Prioridad:</label>
                        <select
                            id="priorityFilter"
                            className="filter-select"
                            value={priorityFilter}
                            onChange={e => setPriorityFilter(e.target.value)}
                        >
                            <option value="ALL">Todas</option>
                            <option value="3">Alta</option>
                            <option value="2">Media</option>
                            <option value="1">Baja</option>
                        </select>
                    </div>
                </div>
            </div>

            {filteredReports.length === 0 ? (

                <div className="empty-state">
                    <h3 className="empty-title">No se encontraron reportes</h3>
                    <p className="empty-desc">
                        No existen reportes que coincidan con los criterios de búsqueda o filtros aplicados actualmente.
                    </p>
                    <button type="button" className="btn-primary" onClick={resetFilters}>
                        Limpiar filtros
                    </button>
                </div>

            ) : (

                <div className="table-responsive">
                    <table className="data-table">
                        <thead>
                            <tr className="table-head-row">
                                <th className="th-cell nowrap">Folio</th>
                                <th className="th-cell">Descripción</th>
                                <th className="th-cell nowrap">Prioridad</th>
                                <th className="th-cell nowrap">Estado</th>
                                <th className="th-cell nowrap text-right">Acciones</th>
                            </tr>
                        </thead>

                        <tbody className="table-body">
                            {filteredReports.map(report => (
                                <tr key={report.idReport} className="table-row">

                                    <td className="td-cell td-folio nowrap" data-label="Folio">
                                        <span className="folio-badge">#{report.idReport}</span>
                                    </td>

                                    <td className="td-cell td-location" data-label="Descripción">
                                        <div className="location-main">{report.description}</div>
                                    </td>

                                    <td className="td-cell nowrap" data-label="Prioridad">
                                        <PriorityTag priority={report.priority} />
                                    </td>

                                    <td className="td-cell nowrap" data-label="Estado">
                                        <StatusBadge status={report.status} />
                                    </td>

                                    <td className="td-cell td-actions nowrap text-right" data-label="Acciones">
                                        <div className="action-btn-group">

                                            <button type="button" className="btn-action-detail" onClick={() => onViewDetails(report)}>
                                                Ver Detalle
                                            </button>

                                            {report.status === 'Pendiente' && (
                                                <button type="button" className="btn-action-start" onClick={() => onStartService(report)}>
                                                    Iniciar Servicio
                                                </button>
                                            )}

                                            {report.status === 'En Proceso' && (
                                                <button type="button" className="btn-action-start" onClick={() => onResolve(report)}>
                                                    Marcar Resuelto
                                                </button>
                                            )}

                                            {report.status === 'Resuelto' && (
                                                <button type="button" className="btn-action-disabled" disabled>
                                                    Finalizado
                                                </button>
                                            )}

                                            <button type="button" className="btn-action-obs" onClick={() => onRegisterObservation(report)}>
                                                Registrar Observación
                                            </button>

                                        </div>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            )}

        </section>
    );
}

export default TechnicianReportsTable;
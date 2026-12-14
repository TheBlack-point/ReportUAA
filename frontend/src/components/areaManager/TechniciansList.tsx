import type { Technician } from "../../types/technician";

interface TechniciansListProps {
    technicians: Technician[];
    onAssignReport: (technician: Technician) => void;
    onAddTechnician: () => void;
    onDisableTechnician: (technician: Technician) => void;
}

function TechniciansList({
    technicians,
    onAssignReport,
    onAddTechnician,
    onDisableTechnician
}: TechniciansListProps) {

    return (
        <div className="content-card">

            <div className="card-header">

                <h2 className="card-title">
                    Plantilla Técnica del Área
                </h2>

                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={onAddTechnician}
                >
                    Agregar Técnico
                </button>

            </div>

            <div className="cards-list">

                {technicians.length === 0 ? (

                    <div className="empty-state">
                        <p>No hay técnicos registrados.</p>
                    </div>

                ) : (

                    technicians.map(technician => {

                        const name = technician.User?.name
                            ?? 'Nombre no disponible';

                        const isActive = technician.User?.isActive;

                        const initials = name === 'Nombre no disponible'
                            ? '?'
                            : name
                                .split(' ')
                                .map(word => word[0])
                                .slice(0, 2)
                                .join('')
                                .toUpperCase();

                        return (
                            <article
                                className={`tech-element ${
                                    isActive === false
                                        ? 'tech-element-disabled'
                                        : ''
                                }`}
                                key={technician.idTechnician}
                            >

                                <div className="tech-head">

                                    <div className="tech-avatar">
                                        {initials}
                                    </div>

                                    <div className="tech-meta">

                                        <h3 className="tech-name">
                                            {name}
                                        </h3>

                                        <span className="tech-spec">
                                            {technician.specialty}
                                        </span>

                                    </div>

                                </div>

                                <div className="tech-body">

                                    <div className="tech-row">

                                        <span>Estado:</span>

                                        <strong>
                                            {isActive === true
                                                ? 'Activo'
                                                : isActive === false
                                                    ? 'Inactivo'
                                                    : 'No disponible'}
                                        </strong>

                                    </div>

                                    <div className="tech-row">

                                        <span>ID del técnico:</span>

                                        <strong>
                                            {technician.idTechnician}
                                        </strong>

                                    </div>

                                </div>

                                <div className="tech-foot">

                                    <button
                                        type="button"
                                        className="btn btn-cancel btn-sm btn-grow"
                                        onClick={() =>
                                            onAssignReport(technician)}
                                        disabled={isActive !== true}
                                    >
                                        Asignar Reporte
                                    </button>

                                    <button
                                        type="button"
                                        className="btn btn-danger btn-sm"
                                        onClick={() =>
                                            onDisableTechnician(technician)}
                                        disabled={isActive !== true}
                                    >
                                        Deshabilitar
                                    </button>

                                </div>

                            </article>
                        );
                    })

                )}

            </div>

        </div>
    );
}

export default TechniciansList;
import type { Area } from '../../types/area';

interface DepartmentsListProps {
    areas: Area[];
    onAdd: () => void;
    onManage: (area: Area) => void;
}

function DepartmentsList({ areas, onAdd, onManage }: DepartmentsListProps) {
    return (
        <section className="panel">
            <div className="panel-header simple">
                <div>
                    <h2>Departamentos</h2>
                    <p>Coordinaciones técnicas de mantenimiento</p>
                </div>
                <button type="button" className="btn principal chico" onClick={onAdd}>
                    + Agregar
                </button>
            </div>

            <div className="lista">
                {areas.length === 0 && (
                    <p className="suave">No hay departamentos registrados.</p>
                )}

                {areas.map(area => (
                    <div className="item-card" key={area.idArea}>
                        <div className="item-top">
                            <div>
                                <p className="item-title">{area.name}</p>
                                <p className="item-meta">
                                    Responsable:{' '}
                                    {area.responsible ? (
                                        <b>{area.responsible.name}</b>
                                    ) : (
                                        <span className="suave">Sin responsable asignado</span>
                                    )}
                                </p>
                            </div>
                            {area.responsible ? (
                                <span className="estado exito">Activo</span>
                            ) : (
                                <span className="estado pendiente">Pendiente</span>
                            )}
                        </div>
                        <div className="item-footer">
                            {/* TODO: number of active technicians per area */}
                            <span></span>
                            <a
                                href="#"
                                onClick={e => {
                                    e.preventDefault();
                                    onManage(area);
                                }}
                            >
                                Gestionar →
                            </a>
                        </div>
                    </div>
                ))}
            </div>

            <div className="panel-footer">
                <span>Coordinaciones activas</span>
                <span>{areas.length} departamentos</span>
            </div>
        </section>
    );
}

export default DepartmentsList;

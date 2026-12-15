import type { Location } from '../../types/location';

interface LocationsListProps {
    locations: Location[];
    onAdd: () => void;
    onEdit: (location: Location) => void;
}

function LocationsList({ locations, onAdd, onEdit }: LocationsListProps) {
    return (
        <section className="panel">
            <div className="panel-header simple">
                <div>
                    <h2>Ubicaciones</h2>
                    <p>Edificios y espacios registrados</p>
                </div>
                <button type="button" className="btn principal chico" onClick={onAdd}>
                    + Nueva
                </button>
            </div>

            <div className="lista">
                {locations.length === 0 && (
                    <p className="suave">No hay ubicaciones registradas.</p>
                )}

                {locations.map(location => (
                    <div className="item-card" key={location.idLocation}>
                        <div className="item-top">
                            <div>
                                <p className="item-meta">
                                    <b>{location.building}</b>
                                    {location.type && ` · ${location.type}`}
                                </p>
                                <p className="item-title">{location.classroom}</p>
                            </div>
                        </div>
                        <div className="item-footer">
                            <span>ID: {location.idLocation}</span>
                            <a
                                href="#"
                                onClick={e => {
                                    e.preventDefault();
                                    onEdit(location);
                                }}
                            >
                                Editar →
                            </a>
                        </div>
                    </div>
                ))}
            </div>

            <div className="panel-footer">
                <span>Ciudad Universitaria y campus</span>
                <span>{locations.length} ubicaciones</span>
            </div>
        </section>
    );
}

export default LocationsList;

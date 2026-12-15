import { useState } from 'react';
import type { FormEvent } from 'react';

import type { Location, LocationInput } from '../../../types/location';

interface LocationModalProps {
    location: Location | null; // null = new location
    onClose: () => void;
    onConfirm: (location: LocationInput) => void;
}

const spaceTypes = ['Aula', 'Laboratorio', 'Auditorio', 'Oficina', 'Taller', 'Sala audiovisual'];

function LocationModal({ location, onClose, onConfirm }: LocationModalProps) {

    const [building, setBuilding] = useState(location?.building ?? '');
    const [classroom, setClassroom] = useState(location?.classroom ?? '');
    const [type, setType] = useState(location?.type ?? spaceTypes[0]);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        onConfirm({ building: building.trim(), classroom: classroom.trim(), type });
    };

    return (
        <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
            <form className="modal-box" onSubmit={handleSubmit}>
                <a href="#" className="modal-close" aria-label="Cerrar" onClick={e => { e.preventDefault(); onClose(); }}>
                    &times;
                </a>
                <h3 className="modal-title">{location ? 'Editar ubicación' : 'Nueva ubicación'}</h3>
                <div className="raya"></div>

                {/* TODO: the design has a "campus" field, but the Location table has no column for it */}

                <div className="modal-fila modal-campo">
                    <div>
                        <label htmlFor="l-edificio">Edificio</label>
                        <input
                            type="text"
                            id="l-edificio"
                            placeholder="Ej. Edificio 204"
                            required
                            maxLength={100}
                            value={building}
                            onChange={e => setBuilding(e.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="l-aula">Aula / espacio</label>
                        <input
                            type="text"
                            id="l-aula"
                            placeholder="Ej. 204D"
                            required
                            maxLength={100}
                            value={classroom}
                            onChange={e => setClassroom(e.target.value)}
                        />
                    </div>
                </div>

                <div className="modal-campo">
                    <label htmlFor="l-tipo">Tipo de espacio</label>
                    <select id="l-tipo" value={type} onChange={e => setType(e.target.value)}>
                        {spaceTypes.map(spaceType => (
                            <option key={spaceType} value={spaceType}>{spaceType}</option>
                        ))}
                    </select>
                </div>

                <div className="modal-footer">
                    <a href="#" className="btn secundario" onClick={e => { e.preventDefault(); onClose(); }}>
                        Cancelar
                    </a>
                    <button type="submit" className="btn principal">
                        Guardar ubicación
                    </button>
                </div>
            </form>
        </div>
    );
}

export default LocationModal;

import { useState } from 'react';
import type { FormEvent } from 'react';

import type { Area } from '../../../types/area';
import type { User } from '../../../types/user';

export interface DepartmentForm {
    name: string;
    responsibleId: number | null;
}

interface DepartmentModalProps {
    area: Area | null; // null = add a new department
    managers: User[];
    onClose: () => void;
    onConfirm: (form: DepartmentForm) => void;
    onDelete: (area: Area) => void;
}

function DepartmentModal({ area, managers, onClose, onConfirm, onDelete }: DepartmentModalProps) {

    const [name, setName] = useState(area?.name ?? '');
    const [responsibleId, setResponsibleId] = useState(
        area?.responsible ? String(area.responsible.idUser) : ''
    );

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        onConfirm({
            name: name.trim(),
            responsibleId: responsibleId.trim() === '' ? null : Number(responsibleId)
        });
    };

    return (
        <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
            <form className="modal-box" onSubmit={handleSubmit}>
                <a href="#" className="modal-close" aria-label="Cerrar" onClick={e => { e.preventDefault(); onClose(); }}>
                    &times;
                </a>
                <h3 className="modal-title">{area ? 'Gestionar departamento' : 'Agregar departamento'}</h3>
                <div className="raya"></div>

                <div className="modal-campo">
                    <label htmlFor="d-nombre">Nombre del departamento</label>
                    {/* TODO: renaming needs an endpoint to modify a department */}
                    <input
                        type="text"
                        id="d-nombre"
                        placeholder="Ej. Carpintería y Cancelería"
                        required
                        maxLength={100}
                        readOnly={area !== null}
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />
                </div>

                {area && (
                    <div className="modal-campo">
                        <label htmlFor="d-resp">Responsable único asignado</label>
                        <select
                            id="d-resp"
                            required
                            value={responsibleId}
                            onChange={e => setResponsibleId(e.target.value)}
                        >
                            <option value="">Selecciona un responsable</option>
                            {managers.map(manager => (
                                <option key={manager.idUser} value={manager.idUser}>
                                    {manager.name} (ID {manager.idUser})
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                <div className={`modal-footer ${area ? 'modal-footer-split' : ''}`}>
                    {area && (
                        <a href="#" className="btn secundario borde-error" onClick={e => { e.preventDefault(); onDelete(area); }}>
                            Eliminar departamento
                        </a>
                    )}
                    <div className="acciones">
                        <a href="#" className="btn secundario" onClick={e => { e.preventDefault(); onClose(); }}>
                            Cancelar
                        </a>
                        <button type="submit" className="btn principal">
                            {area ? 'Guardar responsable' : 'Registrar departamento'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default DepartmentModal;

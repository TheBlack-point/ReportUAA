import { useState } from 'react';
import type { FormEvent } from 'react';

import type { Area } from '../../../types/area';

interface DepartmentModalProps {
    area: Area | null; // null = add a new department
    onClose: () => void;
    onConfirm: (name: string) => void;
    onDelete: (area: Area) => void;
}

function DepartmentModal({ area, onClose, onConfirm, onDelete }: DepartmentModalProps) {

    const [name, setName] = useState(area?.name ?? '');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        onConfirm(name.trim());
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
                    <input
                        type="text"
                        id="d-nombre"
                        placeholder="Ej. Carpintería y Cancelería"
                        required
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />
                </div>

                {area && (
                    <div className="modal-campo">
                        <label htmlFor="d-resp">Responsable único asignado</label>
                        {/* TODO: options need GET /users (area managers) and an endpoint to assign the responsible (US-030) */}
                        <select id="d-resp" disabled>
                            <option>Pendiente de conexión con el backend</option>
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
                            {area ? 'Guardar cambios' : 'Registrar departamento'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default DepartmentModal;

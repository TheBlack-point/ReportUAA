import { useState } from 'react';
import type { FormEvent } from 'react';

import type { Technician } from '../../../types/technician';

interface DisableTechnicianModalProps {
    technician: Technician;
    onClose: () => void;
    onConfirm: (technicianId: number, reason: string) => void;
}

function DisableTechnicianModal({
    technician,
    onClose,
    onConfirm
}: DisableTechnicianModalProps) {

    const [reason, setReason] = useState('');

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!reason.trim()) {
            return;
        }

        onConfirm(technician.idTechnician, reason.trim());
    };

    return (
        <div className="modal-backdrop modal-open">

            <div
                className="modal-box"
                role="dialog"
                aria-modal="true"
                aria-labelledby="disable-technician-title"
            >

                <div className="modal-header">

                    <h2
                        className="modal-title"
                        id="disable-technician-title"
                    >
                        Deshabilitar Técnico
                    </h2>

                    <button
                        type="button"
                        className="modal-close"
                        onClick={onClose}
                        aria-label="Cerrar"
                    >
                        ×
                    </button>

                </div>

                <form onSubmit={handleSubmit}>

                    <div className="modal-body">

                        <p>
                            ¿Estás seguro de que deseas deshabilitar
                            al siguiente técnico?
                        </p>

                        <div className="technician-summary">

                            <strong>
                                {technician.User?.name
                                    ?? 'Nombre no disponible'}
                            </strong>

                            <span>
                                ID: {technician.idTechnician}
                            </span>

                            <span>
                                Especialidad: {technician.specialty}
                            </span>

                        </div>

                        <div className="input-group">

                            <label htmlFor="disable-reason">
                                Motivo de deshabilitación
                            </label>

                            <textarea
                                id="disable-reason"
                                value={reason}
                                onChange={(event) =>
                                    setReason(event.target.value)
                                }
                                rows={3}
                                placeholder="Indica el motivo"
                                required
                            />

                        </div>

                    </div>

                    <div className="modal-footer">

                        <button
                            type="button"
                            className="btn btn-cancel"
                            onClick={onClose}
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            className="btn btn-danger"
                        >
                            Confirmar Deshabilitación
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default DisableTechnicianModal;
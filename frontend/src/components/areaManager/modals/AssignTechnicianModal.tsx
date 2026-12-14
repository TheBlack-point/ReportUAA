import { useState } from 'react';
import type { FormEvent } from 'react';

import type { Report } from '../../../types/report';
import type { Technician } from '../../../types/technician';

interface AssignTechnicianModalProps {
    report: Report;
    technicians: Technician[];
    onClose: () => void;
    onConfirm: (technicianId: number) => void;
}

function AssignTechnicianModal({
    report,
    technicians,
    onClose,
    onConfirm
}: AssignTechnicianModalProps) {

    const [technicianId, setTechnicianId] = useState('');

    const isReassignment = report.fk_idTechnician !== null;

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const id = Number(technicianId);

        if (!Number.isInteger(id) || id <= 0) {
            return;
        }

        if (isReassignment && id === report.fk_idTechnician) {
            return;
        }

        onConfirm(id);
    };

    return (
        <div className="modal-backdrop modal-open">

            <div
                className="modal-box"
                role="dialog"
                aria-modal="true"
                aria-labelledby="assign-modal-title"
            >

                <div className="modal-header">

                    <h2
                        className="modal-title"
                        id="assign-modal-title"
                    >
                        {isReassignment
                            ? 'Reasignar Técnico'
                            : 'Asignar Técnico'}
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
                            <strong>Reporte:</strong> {report.idReport}
                        </p>

                        <p>
                            <strong>Incidencia:</strong> {report.issueType}
                        </p>

                        <p>
                            <strong>Técnico actual:</strong>{' '}
                            {report.fk_idTechnician === null
                                ? 'Sin asignar'
                                : report.Technician?.User?.name
                                    ?? 'Nombre no disponible'}
                        </p>

                        <div className="input-group">

                            <label htmlFor="assign-technician">
                                {isReassignment
                                    ? 'Nuevo técnico responsable'
                                    : 'Técnico responsable'}
                            </label>

                            <select
                                id="assign-technician"
                                value={technicianId}
                                onChange={(event) =>
                                    setTechnicianId(event.target.value)
                                }
                                required
                            >

                                <option value="">
                                    Seleccionar técnico
                                </option>

                                {technicians.map((technician) => (
                                    <option
                                        key={technician.idTechnician}
                                        value={technician.idTechnician}
                                        disabled={
                                            technician.idTechnician ===
                                            report.fk_idTechnician
                                        }
                                    >
                                        {technician.User?.name?? 'Nombre no disponible'}
                                    </option>
                                ))}

                            </select>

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
                            className="btn btn-primary"
                            disabled={technicians.length === 0}
                        >
                            {isReassignment
                                ? 'Confirmar Reasignación'
                                : 'Confirmar Asignación'}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default AssignTechnicianModal;
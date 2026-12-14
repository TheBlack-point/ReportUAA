import { useState } from 'react';
import type { FormEvent } from 'react';

import type { Report } from '../../../types/report';
import type { Area } from '../../../types/area';

interface ReassignAreaModalProps {
    report: Report;
    areas: Area[];
    onClose: () => void;
    onConfirm: (areaId: number) => void;
}

function ReassignAreaModal({
    report,
    areas,
    onClose,
    onConfirm
}: ReassignAreaModalProps) {

    const [areaId, setAreaId] = useState('');

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const id = Number(areaId);

        if (!Number.isInteger(id) || id <= 0) {
            return;
        }

        if (id === report.fk_idArea) {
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
                aria-labelledby="area-modal-title"
            >

                <div className="modal-header">

                    <h2
                        className="modal-title"
                        id="area-modal-title"
                    >
                        Reasignar Área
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
                            <strong>Área actual:</strong>{' '}
                            {report.Area?.name ?? 'Nombre no disponible'}
                        </p>

                        <div className="input-group">

                            <label htmlFor="new-area">
                                Nueva área responsable
                            </label>

                            <select
                                id="new-area"
                                value={areaId}
                                onChange={(event) =>
                                    setAreaId(event.target.value)
                                }
                                required
                            >

                                <option value="">
                                    Seleccionar área
                                </option>

                                {areas.map((area) => (
                                    <option
                                        key={area.idArea}
                                        value={area.idArea}
                                        disabled={
                                            area.idArea === report.fk_idArea
                                        }
                                    >
                                        {area.name}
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
                            disabled={areas.length === 0}
                        >
                            Confirmar Reasignación
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default ReassignAreaModal;
import { useState } from 'react';
import type { FormEvent } from 'react';

import type { Report } from '../../../types/report';

interface ObservationModalProps {
    report: Report;
    onClose: () => void;
    onConfirm: (notes: string) => void;
}

function ObservationModal({ report, onClose, onConfirm }: ObservationModalProps) {

    const [material, setMaterial] = useState('');
    const [text, setText] = useState('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        const note = text.trim();
        if (!note) return;

        const usedMaterial = material.trim();
        onConfirm(usedMaterial ? `${note} (Material utilizado: ${usedMaterial})` : note);
    };

    return (
        <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
            <div className="modal-panel modal-md">

                <div className="modal-header">
                    <div>
                        <span className="modal-kicker">Bitácora de Mantenimiento</span>
                        <h3 className="modal-title">Registrar Observación</h3>
                    </div>
                    <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Cerrar">
                        ✕
                    </button>
                </div>

                <form className="modal-form" onSubmit={handleSubmit}>
                    <div className="form-summary-box">
                        <div>
                            <span className="form-summary-label">Folio Seleccionado:</span>
                            <p className="form-summary-folio">#{report.idReport}</p>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="obsMaterial" className="form-label">
                            Materiales / Refacciones Utilizadas (Opcional)
                        </label>
                        <input
                            id="obsMaterial"
                            type="text"
                            className="form-input"
                            placeholder="Ej. Balastro electrónico, cinta aislante, empaque..."
                            value={material}
                            onChange={e => setMaterial(e.target.value)}
                        />
                    </div>

                    <div>
                        <label htmlFor="obsText" className="form-label">
                            Diagnóstico y Acción Realizada <span className="required-star">*</span>
                        </label>
                        <textarea
                            id="obsText"
                            rows={4}
                            required
                            className="form-textarea"
                            placeholder="Describa el diagnóstico técnico, avance de la reparación o requerimientos adicionales..."
                            value={text}
                            onChange={e => setText(e.target.value)}
                        ></textarea>
                    </div>

                    <div className="form-footer">
                        <button type="button" className="btn-secondary" onClick={onClose}>Cancelar</button>
                        <button type="submit" className="btn-primary">Guardar Observación</button>
                    </div>
                </form>

            </div>
        </div>
    );
}

export default ObservationModal;
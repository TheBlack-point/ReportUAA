import type { Report } from '../../../types/report';
import { PriorityTag, StatusBadge } from '../TechnicianBadges';
import EvidencePhotos from '../../EvidencePhotos';

interface TechnicianDetailsModalProps {
    report: Report;
    onClose: () => void;
}

function TechnicianDetailsModal({ report, onClose }: TechnicianDetailsModalProps) {

    const location = report.Location
        ? `${report.Location.building} — ${report.Location.classroom}`
        : 'Ubicación no disponible';

    return (
        <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
            <div className="modal-panel modal-lg">

                <div className="modal-header">
                    <div>
                        <span className="modal-kicker">Ficha Técnica de Servicio</span>
                        <h3 className="modal-title">Folio #{report.idReport}</h3>
                    </div>
                    <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Cerrar">
                        ✕
                    </button>
                </div>

                <div className="modal-body-scroll">
                    <div className="detail-meta-grid">
                        <div>
                            <p className="meta-label">Ubicación</p>
                            <p className="meta-value-bold">{location}</p>
                        </div>
                        <div>
                            <p className="meta-label">Estado y Prioridad</p>
                            <div className="meta-badges">
                                <StatusBadge status={report.status} />
                                <PriorityTag priority={report.priority} />
                            </div>
                        </div>
                        <div>
                            <p className="meta-label">Tipo de Incidencia</p>
                            <p className="meta-value">{report.issueType}</p>
                        </div>
                        <div>
                            <p className="meta-label">Fecha de Reporte</p>
                            <p className="meta-value">{report.dateCreated}</p>
                        </div>
                    </div>

                    <div>
                        <h4 className="section-heading-sm">Descripción de la Incidencia Reportada</h4>
                        <div className="description-box">{report.description}</div>
                    </div>

                    <div>
                        <h4 className="section-heading-sm">Evidencias</h4>
                        <EvidencePhotos photos={report.PhotoEvidences} />
                    </div>

                    <div>
                        <h4 className="section-heading-sm">Observaciones Técnicas</h4>
                        {report.notes ? (
                            <div className="obs-card">
                                <p className="obs-text">{report.notes}</p>
                            </div>
                        ) : (
                            <div className="obs-empty-box">
                                Aún no se han registrado observaciones técnicas para este reporte.
                            </div>
                        )}
                    </div>
                </div>

                <div className="modal-footer">
                    <button type="button" className="btn-secondary" onClick={onClose}>
                        Cerrar Ficha
                    </button>
                </div>

            </div>
        </div>
    );
}

export default TechnicianDetailsModal;
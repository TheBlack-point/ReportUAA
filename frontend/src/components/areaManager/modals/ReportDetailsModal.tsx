import type { Report } from '../../../types/report';
import EvidencePhotos from '../../EvidencePhotos';

interface ReportDetailsModalProps {
    report: Report;
    onClose: () => void;
}

function ReportDetailsModal({
    report,
    onClose
}: ReportDetailsModalProps) {

    return (
        <div className="modal-backdrop modal-open">

            <div
                className="modal-box modal-box-lg"
                role="dialog"
                aria-modal="true"
                aria-labelledby="details-modal-title"
            >

                <div className="modal-header">

                    <h2
                        className="modal-title"
                        id="details-modal-title"
                    >
                        Detalle del Reporte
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

                <div className="modal-body">

                    <div className="report-details">

                        <div className="detail-item">
                            <span className="detail-label">
                                Folio
                            </span>

                            <strong>{report.idReport}</strong>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">
                                Fecha de registro
                            </span>

                            <span>{report.dateCreated}</span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">
                                Código del elemento
                            </span>

                            <span>{report.elementCode}</span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">
                                Ubicación
                            </span>

                            <span>
                                {report.Location
                                    ? `${report.Location.building} — ${report.Location.classroom}`
                                    : 'Ubicación no disponible'}
                            </span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">
                                Tipo de incidencia
                            </span>

                            <span>{report.issueType}</span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">
                                Prioridad
                            </span>

                            <span>{report.priority}</span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">
                                Estado
                            </span>

                            <span>{report.status}</span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">
                                Área responsable
                            </span>

                            <span>
                                {report.Area?.name
                                    ?? 'Área no disponible'}
                            </span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">
                                Técnico asignado
                            </span>

                            <span>
                                {report.fk_idTechnician === null
                                    ? 'Sin asignar'
                                    : report.Technician?.User?.name
                                        ?? 'Nombre no disponible'}
                            </span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">
                                Visita de inspección
                            </span>

                            <span>
                                {report.inspectionVisit ? 'Sí' : 'No'}
                            </span>
                        </div>

                        <div className="detail-item detail-full">
                            <span className="detail-label">
                                Descripción
                            </span>

                            <p>{report.description}</p>
                        </div>

                        <div className="detail-item detail-full">
                            <span className="detail-label">
                                Evidencias
                            </span>

                            <EvidencePhotos photos={report.PhotoEvidences} />
                        </div>

                        <div className="detail-item detail-full">
                            <span className="detail-label">
                                Observaciones
                            </span>

                            <p>
                                {report.notes
                                    ?? 'Sin observaciones registradas'}
                            </p>
                        </div>

                    </div>

                </div>

                <div className="modal-footer">

                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={onClose}
                    >
                        Cerrar
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ReportDetailsModal;
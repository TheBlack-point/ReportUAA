import type { ItemReports } from '../../../types/item';

interface ItemReportsModalProps {
    data: ItemReports;
    onClose: () => void;
}

// US-013: reports related to an inventory item
function ItemReportsModal({ data, onClose }: ItemReportsModalProps) {
    return (
        <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
            <div className="modal-box">
                <a href="#" className="modal-close" aria-label="Cerrar" onClick={e => { e.preventDefault(); onClose(); }}>
                    &times;
                </a>
                <h3 className="modal-title">Reportes de {data.item.name}</h3>
                <div className="raya"></div>

                <p className="celda-sub">Código: {data.item.uidItem} · {data.totalReports} reportes</p>

                <div className="lista">
                    {data.reports.length === 0 && (
                        <p className="suave">Este elemento no tiene reportes.</p>
                    )}

                    {data.reports.map(report => (
                        <div className="item-card" key={report.idReport}>
                            <div className="item-top">
                                <div>
                                    <p className="item-title">Folio #{report.idReport}</p>
                                    <p className="item-meta">{report.description}</p>
                                </div>
                                <span className="estado proceso">{report.status}</span>
                            </div>
                            <div className="item-footer">
                                <span>{report.Area?.name ?? 'Sin área'}</span>
                                <span>{report.dateCreated}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="modal-footer">
                    <a href="#" className="btn secundario" onClick={e => { e.preventDefault(); onClose(); }}>
                        Cerrar
                    </a>
                </div>
            </div>
        </div>
    );
}

export default ItemReportsModal;

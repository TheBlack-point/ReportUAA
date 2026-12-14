interface TechnicianSummaryCardsProps {
    assigned: number;
    pending: number;
    inProgress: number;
    resolved: number;
    onSelectStatus: (status: string) => void;
}

function TechnicianSummaryCards({ assigned, pending, inProgress, resolved, onSelectStatus }: TechnicianSummaryCardsProps) {
    return (
        <section className="kpi-grid" aria-label="Resumen de indicadores">

            <div className="kpi-card" onClick={() => onSelectStatus('ALL')}>
                <div className="kpi-stripe kpi-stripe-blue"></div>
                <div className="kpi-top">
                    <div>
                        <p className="kpi-label">Reportes Asignados</p>
                        <p className="kpi-number">{assigned}</p>
                    </div>
                </div>
                <div className="kpi-footer">
                    <span className="kpi-footer-text">Total en cartera activa</span>
                    <span className="kpi-pill pill-amber">
                        {pending} pendiente{pending === 1 ? '' : 's'} de inicio
                    </span>
                </div>
            </div>

            <div className="kpi-card" onClick={() => onSelectStatus('En Proceso')}>
                <div className="kpi-stripe kpi-stripe-info"></div>
                <div className="kpi-top">
                    <div>
                        <p className="kpi-label">Reportes En Proceso</p>
                        <p className="kpi-number">{inProgress}</p>
                    </div>
                </div>
                <div className="kpi-footer">
                    <span className="kpi-footer-text">Intervención técnica activa</span>
                    <span className="kpi-pill pill-blue">En ejecución</span>
                </div>
            </div>

            <div className="kpi-card" onClick={() => onSelectStatus('Resuelto')}>
                <div className="kpi-stripe kpi-stripe-green"></div>
                <div className="kpi-top">
                    <div>
                        <p className="kpi-label">Reportes Resueltos</p>
                        <p className="kpi-number">{resolved}</p>
                    </div>
                </div>
                <div className="kpi-footer">
                    <span className="kpi-footer-text">Concluidos en el periodo</span>
                    <span className="kpi-pill pill-green">Validados</span>
                </div>
            </div>

        </section>
    );
}

export default TechnicianSummaryCards;
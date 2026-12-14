interface SummaryCardsProps {
    pending: number;
    unassigned: number;
    inProgress: number;
}

function SummaryCards({pending, unassigned, inProgress}: SummaryCardsProps) {
    return(
        <div className="row-three-cards">

            <article className="kpi-element">
                <div className="kpi-top">
                    <span className="kpi-label">
                        Reportes Pendientes
                    </span>
                </div>

                <div className="kpi-value">
                    {pending}
                </div>

                <div className="kpi-foot">
                    Total activo en bandeja departamental
                </div>
            </article>

            <article className="kpi-element kpi-element-alert">
                <div className="kpi-top">
                    <span className="kpi-label">
                        Sin Asignar
                    </span>
                </div>

                <div className="kpi-value kpi-value-red">
                    {unassigned}
                </div>

                <div className="kpi-foot">
                    Requieren asignación de técnico
                </div>
            </article>

            <article className="kpi-element">
                <div className="kpi-top">
                    <span className="kpi-label">
                        En Proceso
                    </span>
                </div>

                <div className="kpi-value">
                    {inProgress}
                </div>

                <div className="kpi-foot">
                    En atención activa
                </div>
            </article>

        </div>
    );
}

export default SummaryCards;
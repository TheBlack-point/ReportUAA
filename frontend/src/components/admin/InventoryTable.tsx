import type { Item } from '../../types/item';

interface InventoryTableProps {
    items: Item[];
    onViewReports: (item: Item) => void;
}

function InventoryTable({ items, onViewReports }: InventoryTableProps) {
    return (
        <section className="panel">
            <div className="panel-header simple">
                <div>
                    <h2>Inventario de mobiliario y equipo</h2>
                    <p>Catálogo institucional de bienes asignados por edificio y aula</p>
                </div>
            </div>

            <div className="table-responsive">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Código</th>
                            <th>Artículo / Mobiliario</th>
                            <th>Detalles</th>
                            <th className="text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="suave">
                                    No hay elementos registrados en el inventario.
                                </td>
                            </tr>
                        ) : (
                            items.map(item => (
                                <tr key={item.uidItem}>
                                    <td>
                                        <div className="celda-titulo">{item.uidItem}</div>
                                    </td>
                                    <td>
                                        <div className="celda-titulo">{item.name}</div>
                                    </td>
                                    <td>
                                        <div className="celda-sub">{item.details}</div>
                                    </td>
                                    <td className="text-right">
                                        <div className="acciones">
                                            <button
                                                type="button"
                                                className="btn secundario chico"
                                                onClick={() => onViewReports(item)}
                                            >
                                                Ver reportes
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div className="panel-footer">
                <span>Control patrimonial de mobiliario y equipo UAA</span>
                <span>{items.length} bienes registrados</span>
            </div>
        </section>
    );
}

export default InventoryTable;

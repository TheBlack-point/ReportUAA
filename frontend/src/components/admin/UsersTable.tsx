export interface AdminUser {
    idUser: number;
    name: string;
    email: string;
    isActive: boolean;
    areaName: string | null;
}

interface UsersTableProps {
    users: AdminUser[];
    onRegister: () => void;
    onActivate: (user: AdminUser) => void;
    onDeactivate: (user: AdminUser) => void;
}

function UsersTable({ users, onRegister, onActivate, onDeactivate }: UsersTableProps) {
    return (
        <section className="panel">
            <div className="panel-header">
                <div>
                    <h2>Responsables de área</h2>
                    <p>Gestión de responsables únicos asignados a cada departamento</p>
                </div>
                <div className="toolbar">
                    <button type="button" className="btn principal" onClick={onRegister}>
                        Registrar responsable
                    </button>
                </div>
            </div>

            <div className="table-responsive">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Correo</th>
                            <th>Departamento asignado</th>
                            <th>Estado</th>
                            <th className="text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.length === 0 ? (
                            <tr>
                                {/* TODO: list comes from GET /users (not available yet) */}
                                <td colSpan={5} className="suave">
                                    Pendiente de conexión con el backend.
                                </td>
                            </tr>
                        ) : (
                            users.map(user => (
                                <tr key={user.idUser}>
                                    <td>
                                        <div className="celda-titulo">{user.name}</div>
                                        <div className="celda-sub">ID institucional: {user.idUser}</div>
                                    </td>
                                    <td>{user.email}</td>
                                    <td>
                                        {user.areaName ? (
                                            <span className="estado rol area">{user.areaName}</span>
                                        ) : (
                                            <span className="estado suave">Sin departamento asignado</span>
                                        )}
                                    </td>
                                    <td>
                                        {user.isActive ? (
                                            <span className="estado exito">Activo</span>
                                        ) : (
                                            <span className="estado peligro">Inactivo</span>
                                        )}
                                    </td>
                                    <td className="text-right">
                                        <div className="acciones">
                                            <button
                                                type="button"
                                                className={`btn chico ${user.isActive ? 'secundario' : 'principal'}`}
                                                disabled={user.isActive}
                                                onClick={() => onActivate(user)}
                                            >
                                                Activar
                                            </button>
                                            <button
                                                type="button"
                                                className="btn secundario chico borde-error"
                                                disabled={!user.isActive}
                                                onClick={() => onDeactivate(user)}
                                            >
                                                Desactivar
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
                <span>Autenticación institucional (@edu.uaa.mx)</span>
                <span>{users.length} responsables registrados</span>
            </div>
        </section>
    );
}

export default UsersTable;

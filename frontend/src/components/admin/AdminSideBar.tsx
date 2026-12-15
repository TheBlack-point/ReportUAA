export type AdminSection = 'dashboard' | 'usuarios' | 'departamentos' | 'ubicaciones' | 'inventario';

interface AdminSideBarProps {
    activeSection: AdminSection;
    onSectionChange: (section: AdminSection) => void;
    departmentsCount: number;
    locationsCount: number;
    userName: string;
    userId: number | null;
}

const sections: { id: AdminSection; label: string }[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'usuarios', label: 'Usuarios' },
    { id: 'departamentos', label: 'Departamentos' },
    { id: 'ubicaciones', label: 'Ubicaciones' },
    { id: 'inventario', label: 'Inventario' }
];

function AdminSideBar({ activeSection, onSectionChange, departmentsCount, locationsCount, userName, userId }: AdminSideBarProps) {

    // TODO: users and inventory counts need GET /users and GET /inventory
    const counts: Partial<Record<AdminSection, number>> = {
        departamentos: departmentsCount,
        ubicaciones: locationsCount
    };

    return (
        <aside className="sidebar">
            <nav>
                <span className="sidebar-label">Administración general</span>

                {sections.map(section => (
                    <a
                        key={section.id}
                        href={`#${section.id}`}
                        className={`nav-item ${activeSection === section.id ? 'activo' : ''}`}
                        onClick={e => {
                            e.preventDefault();
                            onSectionChange(section.id);
                        }}
                    >
                        {section.label}
                        {counts[section.id] !== undefined && (
                            <span className="nav-count">{counts[section.id]}</span>
                        )}
                    </a>
                ))}
            </nav>

            <div className="sidebar-footer">
                <span className="sidebar-user-role">Administrador</span>
                <b>{userName}</b>
                {userId !== null && <span>ID: {userId}</span>}
            </div>
        </aside>
    );
}

export default AdminSideBar;

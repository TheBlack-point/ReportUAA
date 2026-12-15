import LogoutButton from '../LogoutButton';

interface AreaSideBarProps {
    activeSection: string;
    onSectionChange: (section: string) => void;
    userName: string;
}

function AreaSideBar({activeSection, onSectionChange, userName}: AreaSideBarProps) {
    return(
        <aside className="sidebar">
            <div className="sidebar-group">

                <span className="sidebar-label">
                    Gestión Operativa
                </span>

                <nav className="sidebar-nav">

                    <button
                        type="button"
                        className={`nav-element ${
                            activeSection === 'inicio' ? 'active' : ''
                        }`}
                        onClick={() => onSectionChange('inicio')}
                    >
                        Inicio
                    </button>

                    <button
                        type="button"
                        className={`nav-element ${
                            activeSection === 'tecnicos' ? 'active' : ''
                        }`}
                        onClick={() => onSectionChange('tecnicos')}
                    >
                        Técnicos
                    </button>

                    <button
                        type="button"
                        className={`nav-element ${
                            activeSection === 'historial' ? 'active' : ''
                        }`}
                        onClick={() => onSectionChange('historial')}
                    >
                        Historial
                    </button>

                </nav>
            </div>

            <div className="sidebar-footer">
                <div className="user-card">

                    <div className="user-avatar">
                        {userName
                            .split(' ')
                            .map(word => word[0])
                            .slice(0, 2)
                            .join('')
                            .toUpperCase()}
                    </div>

                    <div className="user-info">
                        <span className="user-name">
                            {userName}
                        </span>

                        <span className="user-role">
                            Responsable de Área
                        </span>
                    </div>

                </div>

                <LogoutButton variant="dark" />
            </div>
        </aside>
    );
}

export default AreaSideBar;
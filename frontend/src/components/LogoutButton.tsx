import { useNavigate } from 'react-router-dom';
import './LogoutButton.css';

interface LogoutButtonProps {
    // "dark" for the navy sidebar of the area manager
    variant?: 'light' | 'dark';
}

// Clears the session and goes back to the login of the user type
function LogoutButton({ variant = 'light' }: LogoutButtonProps) {
    const navigate = useNavigate();

    const handleLogout = () => {
        let role = '';
        try {
            role = JSON.parse(sessionStorage.getItem('user') ?? '{}').role ?? '';
        } catch {
            role = '';
        }

        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');

        navigate(role === 'reporter' ? '/reportuaa' : '/ad-reportuaa/login', { replace: true });
    };

    return (
        <button type="button" className={`logout-btn logout-btn-${variant}`} onClick={handleLogout}>
            Cerrar sesión
        </button>
    );
}

export default LogoutButton;

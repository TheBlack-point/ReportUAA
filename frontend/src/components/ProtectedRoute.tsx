import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

type Role = 'admin' | 'areaManager' | 'technician' | 'reporter';

// Page of each role after login
const homeByRole: Record<Role, string> = {
    admin: '/ad-reportuaa/admin',
    areaManager: '/ad-reportuaa/area-manager',
    technician: '/ad-reportuaa/technician',
    reporter: '/reportuaa/report/new'
};

const getSessionRole = (): Role | null => {
    const storedUser = sessionStorage.getItem('user');
    if (!storedUser || !sessionStorage.getItem('token')) return null;

    try {
        const user = JSON.parse(storedUser);
        return user.role in homeByRole ? user.role : null;
    } catch {
        return null;
    }
};

interface ProtectedRouteProps {
    roles: Role[];
    children: ReactNode;
}

// Without session goes to its login; with another role goes back to its own page
function ProtectedRoute({ roles, children }: ProtectedRouteProps) {
    const role = getSessionRole();

    if (!role) {
        return <Navigate to={roles.includes('reporter') ? '/reportuaa' : '/ad-reportuaa/login'} replace />;
    }

    if (!roles.includes(role)) {
        return <Navigate to={homeByRole[role]} replace />;
    }

    return <>{children}</>;
}

export default ProtectedRoute;

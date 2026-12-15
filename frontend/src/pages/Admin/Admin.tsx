import { useState, useEffect } from 'react';

import Header from '../../components/Header';
import AdminSideBar from '../../components/admin/AdminSideBar';
import type { AdminSection } from '../../components/admin/AdminSideBar';
import AdminDashboard from '../../components/admin/AdminDashboard';
import UsersTable from '../../components/admin/UsersTable';
import type { AdminUser } from '../../components/admin/UsersTable';
import DepartmentsList from '../../components/admin/DepartmentsList';
import LocationsList from '../../components/admin/LocationsList';
import InventoryTable from '../../components/admin/InventoryTable';

import RegisterUserModal from '../../components/admin/modals/RegisterUserModal';
import DepartmentModal from '../../components/admin/modals/DepartmentModal';
import LocationModal from '../../components/admin/modals/LocationModal';

import type { Area } from '../../types/area';
import type { Location, LocationInput } from '../../types/location';

import { getAreas } from '../../services/areas';
import { getLocations, createLocation, updateLocation } from '../../services/locations';
import { activateUser, deactivateUser } from '../../services/users';

import './Admin.css';

//Reads the admin saved by the login
const getSessionUser = (): { name: string; idUser: number | null } => {
    const storedUser = sessionStorage.getItem('user');
    if (!storedUser) return { name: 'Administrador', idUser: null };

    try {
        const user = JSON.parse(storedUser);
        return { name: user.name ?? 'Administrador', idUser: user.idUser ?? null };
    } catch {
        return { name: 'Administrador', idUser: null };
    }
};

function Admin() {

    const [activeSection, setActiveSection] = useState<AdminSection>('dashboard');

    //TODO: fill with GET /users when it exists
    const [users] = useState<AdminUser[]>([]);
    const [areas, setAreas] = useState<Area[]>([]);
    const [locations, setLocations] = useState<Location[]>([]);

    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const [activeModal, setActiveModal] = useState<string | null>(null);
    const [selectedArea, setSelectedArea] = useState<Area | null>(null);
    const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

    const sessionUser = getSessionUser();

    const loadAreas = async () => {
        const result = await getAreas();
        if (result.success) {
            setAreas(result.data);
        } else {
            setErrorMessage(result.message);
        }
    };

    const loadLocations = async () => {
        const result = await getLocations();
        if (result.success) {
            setLocations(result.data);
        } else {
            setErrorMessage(result.message);
        }
    };

    useEffect(() => {
        loadAreas();
        loadLocations();
    }, []);

    //Messages
    const showResult = (success: boolean, message: string) => {
        setErrorMessage(success ? null : message);
        setSuccessMessage(success ? message : null);
    };

    //Modals
    const closeModal = () => {
        setActiveModal(null);
        setSelectedArea(null);
        setSelectedLocation(null);
    };

    //Users
    const handleActivate = async (user: AdminUser) => {
        const result = await activateUser(user.idUser);
        showResult(result.success, result.success ? result.data : result.message);
        //TODO: reload users when GET /users exists
    };

    const handleDeactivate = async (user: AdminUser) => {
        const result = await deactivateUser(user.idUser);
        showResult(result.success, result.success ? result.data : result.message);
        //TODO: reload users when GET /users exists
    };

    const handleRegisterUser = () => {
        //TODO: connect when there is an endpoint to register an area manager
        showResult(false, 'Registrar responsable todavía no está disponible en el backend.');
        closeModal();
    };

    //Departments
    const handleSaveDepartment = () => {
        //TODO: POST /areas (US-030) to add, and an endpoint to modify a department
        showResult(false, 'Guardar departamentos todavía no está disponible en el backend.');
        closeModal();
    };

    const handleDeleteDepartment = () => {
        //TODO: connect when there is an endpoint to delete a department
        showResult(false, 'Eliminar departamentos todavía no está disponible en el backend.');
        closeModal();
    };

    //Locations (US-038, US-040)
    const handleSaveLocation = async (location: LocationInput) => {
        const result = selectedLocation
            ? await updateLocation(selectedLocation.idLocation, location)
            : await createLocation(location);

        showResult(result.success, result.success ? result.data : result.message);

        if (result.success) {
            closeModal();
            await loadLocations();
        }
    };

    return (
        <div className="admin-page">
            <Header />
            <div className="app-shell">

                <AdminSideBar
                    activeSection={activeSection}
                    onSectionChange={setActiveSection}
                    departmentsCount={areas.length}
                    locationsCount={locations.length}
                    userName={sessionUser.name}
                    userId={sessionUser.idUser}
                />

                <main className="main-content">
                    <h1>Administración del sistema</h1>
                    <div className="raya"></div>

                    {errorMessage && <p className="peligro">{errorMessage}</p>}
                    {successMessage && <p className="exito">{successMessage}</p>}

                    {activeSection === 'dashboard' && (
                        <AdminDashboard
                            departmentsCount={areas.length}
                            locationsCount={locations.length}
                        />
                    )}

                    {activeSection === 'usuarios' && (
                        <UsersTable
                            users={users}
                            onRegister={() => setActiveModal('user')}
                            onActivate={handleActivate}
                            onDeactivate={handleDeactivate}
                        />
                    )}

                    {activeSection === 'departamentos' && (
                        <DepartmentsList
                            areas={areas}
                            onAdd={() => setActiveModal('department')}
                            onManage={area => {
                                setSelectedArea(area);
                                setActiveModal('department');
                            }}
                        />
                    )}

                    {activeSection === 'ubicaciones' && (
                        <LocationsList
                            locations={locations}
                            onAdd={() => setActiveModal('location')}
                            onEdit={location => {
                                setSelectedLocation(location);
                                setActiveModal('location');
                            }}
                        />
                    )}

                    {activeSection === 'inventario' && <InventoryTable />}
                </main>
            </div>

            {activeModal === 'user' && (
                <RegisterUserModal
                    onClose={closeModal}
                    onConfirm={handleRegisterUser}
                />
            )}

            {activeModal === 'department' && (
                <DepartmentModal
                    area={selectedArea}
                    onClose={closeModal}
                    onConfirm={handleSaveDepartment}
                    onDelete={handleDeleteDepartment}
                />
            )}

            {activeModal === 'location' && (
                <LocationModal
                    location={selectedLocation}
                    onClose={closeModal}
                    onConfirm={handleSaveLocation}
                />
            )}
        </div>
    );
}

export default Admin;

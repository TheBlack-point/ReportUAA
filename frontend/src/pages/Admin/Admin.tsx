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
import ItemReportsModal from '../../components/admin/modals/ItemReportsModal';
import type { DepartmentForm } from '../../components/admin/modals/DepartmentModal';
import type { NewAreaManager } from '../../components/admin/modals/RegisterUserModal';

import type { Area } from '../../types/area';
import type { Location, LocationInput } from '../../types/location';
import type { Item, ItemReports } from '../../types/item';
import type { User } from '../../types/user';

import { getAreas, registerArea, setAreaResponsible } from '../../services/areas';
import { getInventory, getItemReports } from '../../services/inventory';
import { getLocations, createLocation, updateLocation } from '../../services/locations';
import { getUsers, registerUser, activateUser, deactivateUser } from '../../services/users';
import { getReportsCount } from '../../services/reports';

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

    const [users, setUsers] = useState<User[]>([]);
    const [reportsCount, setReportsCount] = useState<number | null>(null);
    const [areas, setAreas] = useState<Area[]>([]);
    const [locations, setLocations] = useState<Location[]>([]);
    const [items, setItems] = useState<Item[]>([]);
    const [itemReports, setItemReports] = useState<ItemReports | null>(null);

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

    const loadUsers = async () => {
        const result = await getUsers();
        if (result.success) {
            setUsers(result.data);
        } else {
            setErrorMessage(result.message);
        }
    };

    const loadReportsCount = async () => {
        const result = await getReportsCount();
        if (result.success) {
            setReportsCount(result.data);
        }
    };

    const loadInventory = async () => {
        const result = await getInventory();
        if (result.success) {
            setItems(result.data);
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
        loadUsers();
        loadReportsCount();
        loadLocations();
        loadInventory();
    }, []);

    //Only area managers are shown in the users section
    const areaManagers = users.filter(user => user.role === 'areaManager');
    const managerRows: AdminUser[] = areaManagers.map(user => ({
        idUser: user.idUser,
        name: user.name,
        email: user.email,
        isActive: user.isActive,
        areaName: user.Area?.name ?? null
    }));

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
        setItemReports(null);
    };

    //Users
    const handleActivate = async (user: AdminUser) => {
        const result = await activateUser(user.idUser);
        showResult(result.success, result.success ? result.data : result.message);
        await loadUsers();
    };

    const handleDeactivate = async (user: AdminUser) => {
        const result = await deactivateUser(user.idUser);
        showResult(result.success, result.success ? result.data : result.message);
        await loadUsers();
    };

    const handleRegisterUser = async (user: NewAreaManager) => {
        const result = await registerUser({ ...user, role: 'areaManager' });
        showResult(result.success, result.success ? result.data : result.message);
        if (result.success) {
            closeModal();
            await loadUsers();
        }
    };

    //Departments
    const handleSaveDepartment = async (form: DepartmentForm) => {
        //US-030: add a department
        if (!selectedArea) {
            const result = await registerArea(form.name);
            showResult(result.success, result.success ? `Departamento ${result.data.name} registrado` : result.message);
            if (result.success) {
                closeModal();
                await loadAreas();
            }
            return;
        }

        //US-030: assign the responsible. TODO: renaming needs an endpoint to modify a department
        if (form.responsibleId === null || !Number.isInteger(form.responsibleId) || form.responsibleId <= 0) {
            showResult(false, 'Selecciona un responsable.');
            return;
        }

        const result = await setAreaResponsible(selectedArea.idArea, form.responsibleId);
        showResult(result.success, result.success ? result.data : result.message);
        if (result.success) {
            closeModal();
            await loadAreas();
            await loadUsers();
        }
    };

    const handleDeleteDepartment = () => {
        //TODO: connect when there is an endpoint to delete a department
        showResult(false, 'Eliminar departamentos todavía no está disponible en el backend.');
        closeModal();
    };

    //Inventory (US-013): reports of an item
    const handleViewItemReports = async (item: Item) => {
        const result = await getItemReports(item.uidItem);
        if (result.success) {
            setItemReports(result.data);
            setActiveModal('itemReports');
        } else {
            showResult(false, result.message);
        }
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
                    inventoryCount={items.length}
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
                            responsiblesCount={areaManagers.filter(user => user.isActive).length}
                            departmentsCount={areas.length}
                            locationsCount={locations.length}
                            reportsCount={reportsCount}
                        />
                    )}

                    {activeSection === 'usuarios' && (
                        <UsersTable
                            users={managerRows}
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

                    {activeSection === 'inventario' && (
                        <InventoryTable items={items} onViewReports={handleViewItemReports} />
                    )}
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
                    managers={areaManagers.filter(user => user.isActive)}
                    onClose={closeModal}
                    onConfirm={handleSaveDepartment}
                    onDelete={handleDeleteDepartment}
                />
            )}

            {activeModal === 'itemReports' && itemReports && (
                <ItemReportsModal
                    data={itemReports}
                    onClose={closeModal}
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

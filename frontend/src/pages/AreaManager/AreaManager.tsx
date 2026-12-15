import { useState, useEffect } from 'react';

import AreaSideBar from '../../components/areaManager/AreaSideBar';
import SummaryCards from '../../components/areaManager/SummaryCards';
import ReportsTable from '../../components/areaManager/ReportsTable';
import TechniciansList from '../../components/areaManager/TechniciansList';

import AssignTechnicianModal from '../../components/areaManager/modals/AssignTechnicianModal';
import ReassignAreaModal from '../../components/areaManager/modals/ReassignAreaModal';
import ReportDetailsModal from '../../components/areaManager/modals/ReportDetailsModal';
import AddTechnicianModal from '../../components/areaManager/modals/AddTechnicianModal';
import DisableTechnicianModal from '../../components/areaManager/modals/DisableTechnicianModal';

import type { Report } from '../../types/report';
import type { Technician } from '../../types/technician';
import type { Area } from '../../types/area';
import type { NewUser } from '../../types/user';

import {getReportsByArea, assignTechnician, reassignTechnician, reassignArea} from '../../services/reports';
import { getTechnicians } from '../../services/technicians';
import { getAreas } from '../../services/areas';
import { deactivateUser, registerUser } from '../../services/users';

import './AreaManager.css';
import Header from '../../components/Header';

function AreaManager() {

    const [activeSection, setActiveSection] = useState('inicio');

    const [reports, setReports] = useState<Report[]>([]);
    const [technicians, setTechnicians] = useState<Technician[]>([]);
    const [areas, setAreas] = useState<Area[]>([]);

    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const [selectedReport, setSelectedReport] =
        useState<Report | null>(null);

    const [selectedTechnician, setSelectedTechnician] =
        useState<Technician | null>(null);

    const [activeModal, setActiveModal] =
        useState<string | null>(null);

    // Reports
    const activeReports = reports.filter(
        report => report.status !== 'Resuelto'
    );

    const resolvedReports = reports.filter(
        report => report.status === 'Resuelto'
    );

    const pending = reports.filter(
        report => report.status === 'Pendiente'
    ).length;

    const unassigned = activeReports.filter(
        report => report.fk_idTechnician === null
    ).length;

    const inProgress = reports.filter(
        report => report.status === 'En Proceso'
    ).length;

    // Load reports by area
    useEffect(() => {

        let active = true;

        const loadReports = async () => {

            setLoading(true);
            setErrorMessage(null);

            const storedUser = sessionStorage.getItem('user');

            if (!storedUser) {
                setErrorMessage('No se encontró una sesión activa.');
                setLoading(false);
                return;
            }

            let user;

            try {
                user = JSON.parse(storedUser);
            } catch {
                setErrorMessage('La información de la sesión no es válida.');
                setLoading(false);
                return;
            }

            if (
                user.role !== 'areaManager' ||
                !Number.isInteger(user.areaId) ||
                user.areaId <= 0
            ) {
                setErrorMessage(
                    'No se pudo identificar el área del responsable.'
                );
                setLoading(false);
                return;
            }

            const result = await getReportsByArea(user.areaId);

            if (!active) return;

            if (result.success) {
                setReports(result.data);
            } else {
                setReports([]);
                setErrorMessage(result.message);
            }

            setLoading(false);
        };

        loadReports();

        return () => {
            active = false;
        };

    }, []);

    // Load technicians
    useEffect(() => {

        const loadTechnicians = async () => {

            const result = await getTechnicians();

            if (result.success) {
                setTechnicians(result.data);
            }
        };

        loadTechnicians();

    }, []);

    // Load areas
    useEffect(() => {

        const loadAreas = async () => {

            const result = await getAreas();

            if (result.success) {
                setAreas(result.data);
            }
        };

        loadAreas();

    }, []);

    // Modals
    const openModal = (modal: string, report: Report) => {
        setSelectedReport(report);
        setActiveModal(modal);
    };

    const closeModal = () => {
        setActiveModal(null);
        setSelectedReport(null);
        setSelectedTechnician(null);
    };

    const openAddTechnicianModal = () => {
        setSelectedTechnician(null);
        setActiveModal('addTechnician');
    };

    const openDisableTechnicianModal = (technician: Technician) => {
        setSelectedTechnician(technician);
        setActiveModal('disableTechnician');
    };

    // Assign or reassign technician
    const handleAssignTechnician = async (technicianId: number) => {

        if (!selectedReport) {
            return;
        }

        setErrorMessage(null);

        const result = selectedReport.fk_idTechnician === null
            ? await assignTechnician(
                selectedReport.idReport,
                technicianId
            )
            : await reassignTechnician(
                selectedReport.idReport,
                technicianId
            );

        if (!result.success) {
            setErrorMessage(result.message);
            return;
        }

        const storedUser = sessionStorage.getItem('user');

        if (storedUser) {

            try {
                const user = JSON.parse(storedUser);

                if (
                    user.role === 'areaManager' &&
                    Number.isInteger(user.areaId) &&
                    user.areaId > 0
                ) {
                    const reportsResult =
                        await getReportsByArea(user.areaId);

                    if (reportsResult.success) {
                        setReports(reportsResult.data);
                    } else {
                        setErrorMessage(reportsResult.message);
                    }
                }

            } catch {
                setErrorMessage(
                    'No se pudo recuperar la información de la sesión.'
                );
            }
        }

        closeModal();
    };

    // Disable technician (deactivates its user)
    const handleDisableTechnician = async () => {

        if (!selectedTechnician) {
            return;
        }

        setErrorMessage(null);

        // TODO: the reason is not saved, the endpoint does not receive it
        const result = await deactivateUser(selectedTechnician.fk_idUser);

        if (!result.success) {
            setErrorMessage(result.message);
            return;
        }

        const techniciansResult = await getTechnicians();

        if (techniciansResult.success) {
            setTechnicians(techniciansResult.data);
        }

        closeModal();
    };

    // Add technician (creates its user and technician)
    const handleAddTechnician = async (technician: NewUser) => {

        setErrorMessage(null);

        const result = await registerUser(technician);

        if (!result.success) {
            setErrorMessage(result.message);
            return;
        }

        const techniciansResult = await getTechnicians();

        if (techniciansResult.success) {
            setTechnicians(techniciansResult.data);
        }

        closeModal();
    };

    // Reassign area
    const handleReassignArea = async (areaId: number) => {

        if (!selectedReport) {
            return;
        }

        setErrorMessage(null);

        const result = await reassignArea(
            selectedReport.idReport,
            areaId
        );

        if (!result.success) {
            setErrorMessage(result.message);
            return;
        }

        const storedUser = sessionStorage.getItem('user');

        if (storedUser) {

            try {
                const user = JSON.parse(storedUser);

                if (
                    user.role === 'areaManager' &&
                    Number.isInteger(user.areaId) &&
                    user.areaId > 0
                ) {
                    const reportsResult =
                        await getReportsByArea(user.areaId);

                    if (reportsResult.success) {
                        setReports(reportsResult.data);
                    } else {
                        setErrorMessage(reportsResult.message);
                    }
                }

            } catch {
                setErrorMessage(
                    'No se pudo recuperar la información de la sesión.'
                );
            }
        }

        closeModal();
    };


    return (
        <>
            <Header />
            <div className="main-layout">

                <AreaSideBar
                    activeSection={activeSection}
                    onSectionChange={setActiveSection}
                    userName="Responsable de Área"
                />


                <main className="main-container">

                    {loading && (
                        <p>Cargando reportes...</p>
                    )}

                    {errorMessage && (
                        <p className="error-message">
                            {errorMessage}
                        </p>
                    )}


                    {activeSection === 'inicio' && (
                        <>

                            <div className="section-header">

                                <div>
                                    <h1 className="section-title">
                                        Reportes del Área
                                    </h1>

                                    <div className="title-line"></div>
                                </div>

                            </div>


                            <SummaryCards
                                pending={pending}
                                unassigned={unassigned}
                                inProgress={inProgress}
                            />


                            <ReportsTable
                                reports={activeReports}
                                onViewDetails={report =>
                                    openModal('details', report)}
                                onAssignTechnician={report =>
                                    openModal('assign', report)}
                                onReassignArea={report =>
                                    openModal('area', report)}
                            />

                        </>
                    )}


                    {activeSection === 'tecnicos' && (
                        <TechniciansList
                            technicians={technicians}
                            onAssignReport={() => {
                                setActiveSection('inicio');
                            }}
                            onAddTechnician={openAddTechnicianModal}
                            onDisableTechnician={openDisableTechnicianModal}
                        />
                    )}


                    {activeSection === 'historial' && (
                        <ReportsTable
                            reports={resolvedReports}
                            isHistory
                            onViewDetails={report =>
                                openModal('details', report)}
                            onAssignTechnician={() => {}}
                            onReassignArea={() => {}}
                        />
                    )}

                </main>

            </div>

            {/* Assign or reassign technician */}
            {activeModal === 'assign' && selectedReport && (
                <AssignTechnicianModal
                    report={selectedReport}
                    technicians={technicians}
                    onClose={closeModal}
                    onConfirm={handleAssignTechnician}
                />
            )}

            {/* Reassign area */}
            {activeModal === 'area' && selectedReport && (
                <ReassignAreaModal
                    report={selectedReport}
                    areas={areas}
                    onClose={closeModal}
                    onConfirm={handleReassignArea}
                />
            )}

            {/* Report details */}
            {activeModal === 'details' && selectedReport && (
                <ReportDetailsModal
                    report={selectedReport}
                    onClose={closeModal}
                />
            )}

            {/* Add technician */}
            {activeModal === 'addTechnician' && (
                <AddTechnicianModal
                    onClose={closeModal}
                    onConfirm={handleAddTechnician}
                />
            )}

            {/* Disable technician */}
            {activeModal === 'disableTechnician' && selectedTechnician && (
                <DisableTechnicianModal
                    technician={selectedTechnician}
                    onClose={closeModal}
                    onConfirm={handleDisableTechnician}
                />
            )}

        </>
    );
}

export default AreaManager;
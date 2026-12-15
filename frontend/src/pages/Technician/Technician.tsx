import { useState, useEffect } from 'react';

import Header from '../../components/Header';
import LogoutButton from '../../components/LogoutButton';
import TechnicianSummaryCards from '../../components/technician/TechnicianSummaryCards';
import TechnicianReportsTable from '../../components/technician/TechnicianReportsTable';
import TechnicianDetailsModal from '../../components/technician/modals/TechnicianDetailsModal';
import ObservationModal from '../../components/technician/modals/ObservationModal';

import type { Report } from '../../types/report';

import { getAssignedReports } from '../../services/technicians';
import { startService, resolveReport, registerObservation, getReportDetails } from '../../services/reports';

import './Technician.css';

// Reads the technician id saved by the login
const getTechnicianId = (): number | null => {
    const storedUser = sessionStorage.getItem('user');
    if (!storedUser) return null;

    try {
        const user = JSON.parse(storedUser);
        if (user.role !== 'technician' || !Number.isInteger(user.technicianId)) {
            return null;
        }
        return user.technicianId;
    } catch {
        return null;
    }
};

function Technician() {

    const [reports, setReports] = useState<Report[]>([]);
    const [statusFilter, setStatusFilter] = useState('ALL');

    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const [selectedReport, setSelectedReport] = useState<Report | null>(null);
    const [activeModal, setActiveModal] = useState<string | null>(null);

    // Summary
    const pending = reports.filter(report => report.status === 'Pendiente').length;
    const inProgress = reports.filter(report => report.status === 'En Proceso').length;
    const resolved = reports.filter(report => report.status === 'Resuelto').length;

    const loadReports = async () => {
        const technicianId = getTechnicianId();

        if (technicianId === null) {
            setErrorMessage('No se pudo identificar al técnico de la sesión.');
            setLoading(false);
            return;
        }

        const result = await getAssignedReports(technicianId);

        if (result.success) {
            setReports(result.data);
        } else {
            setReports([]);
            setErrorMessage(result.message);
        }

        setLoading(false);
    };

    useEffect(() => {
        loadReports();
    }, []);

    // Modals
    const closeModal = () => {
        setActiveModal(null);
        setSelectedReport(null);
    };

    const openDetails = async (report: Report) => {
        setErrorMessage(null);

        const result = await getReportDetails(report.idReport);

        if (!result.success) {
            setErrorMessage(result.message);
            return;
        }

        setSelectedReport(result.data);
        setActiveModal('details');
    };

    const openObservation = (report: Report) => {
        setSelectedReport(report);
        setActiveModal('observation');
    };

    // Actions
    const handleStartService = async (report: Report) => {
        setErrorMessage(null);
        setSuccessMessage(null);

        const result = await startService(report.idReport);

        if (!result.success) {
            setErrorMessage(result.message);
            return;
        }

        setSuccessMessage(`Servicio iniciado para el folio #${report.idReport}.`);
        await loadReports();
    };

    const handleResolve = async (report: Report) => {
        setErrorMessage(null);
        setSuccessMessage(null);

        const result = await resolveReport(report.idReport);

        if (!result.success) {
            setErrorMessage(result.message);
            return;
        }

        setSuccessMessage(`Folio #${report.idReport} marcado como resuelto.`);
        await loadReports();
    };

    const handleRegisterObservation = async (notes: string) => {
        if (!selectedReport) return;

        setErrorMessage(null);
        setSuccessMessage(null);

        const result = await registerObservation(selectedReport.idReport, notes);

        if (!result.success) {
            setErrorMessage(result.message);
            return;
        }

        setSuccessMessage(`Observación guardada en el folio #${selectedReport.idReport}.`);
        closeModal();
        await loadReports();
    };

    return (
        <div className="technician-page">

            <Header />

            <main className="main-container">

                <div className="page-header">
                    <div>
                        <h1 className="page-title">Mis Reportes</h1>
                        <div className="accent-line"></div>
                        <p className="page-subtitle">
                            Gestión y seguimiento operativo de órdenes de servicio asignadas al personal técnico.
                        </p>
                    </div>

                    <LogoutButton />
                </div>

                {loading && <p>Cargando reportes...</p>}
                {errorMessage && <p className="error-message">{errorMessage}</p>}
                {successMessage && <p className="success-message">{successMessage}</p>}

                <TechnicianSummaryCards
                    assigned={reports.length}
                    pending={pending}
                    inProgress={inProgress}
                    resolved={resolved}
                    onSelectStatus={setStatusFilter}
                />

                <TechnicianReportsTable
                    reports={reports}
                    statusFilter={statusFilter}
                    onStatusFilterChange={setStatusFilter}
                    onViewDetails={openDetails}
                    onStartService={handleStartService}
                    onResolve={handleResolve}
                    onRegisterObservation={openObservation}
                />

            </main>

            {activeModal === 'details' && selectedReport && (
                <TechnicianDetailsModal
                    report={selectedReport}
                    onClose={closeModal}
                />
            )}

            {activeModal === 'observation' && selectedReport && (
                <ObservationModal
                    report={selectedReport}
                    onClose={closeModal}
                    onConfirm={handleRegisterObservation}
                />
            )}

        </div>
    );
}

export default Technician;
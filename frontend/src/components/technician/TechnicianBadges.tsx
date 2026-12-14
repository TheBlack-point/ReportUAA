import type { Report } from '../../types/report';

//3 = Alta, 2 = Media, 1 = Baja (same scale as PriorityService)
export function PriorityTag({ priority }: { priority: number }) {
    if (priority === 3) {
        return (
            <span className="priority-tag priority-high">
                <span className="priority-square square-high"></span>Alta
            </span>
        );
    }

    if (priority === 2) {
        return (
            <span className="priority-tag priority-medium">
                <span className="priority-square square-medium"></span>Media
            </span>
        );
    }

    return (
        <span className="priority-tag priority-low">
            <span className="priority-square square-low"></span>Baja
        </span>
    );
}

export function StatusBadge({ status }: { status: Report['status'] }) {
    if (status === 'Resuelto') {
        return (
            <span className="status-badge badge-resolved">
                <span className="status-dot dot-resolved"></span>Resuelto
            </span>
        );
    }

    if (status === 'En Proceso') {
        return (
            <span className="status-badge badge-progress">
                <span className="status-dot dot-progress"></span>En Proceso
            </span>
        );
    }

    return (
        <span className="status-badge badge-pending">
            <span className="status-dot dot-pending"></span>Pendiente
        </span>
    );
}
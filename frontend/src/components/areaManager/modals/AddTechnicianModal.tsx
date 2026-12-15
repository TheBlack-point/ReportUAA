import { useState } from 'react';
import type { FormEvent } from 'react';

import type { NewUser } from '../../../types/user';

interface AddTechnicianModalProps {
    onClose: () => void;
    onConfirm: (technician: NewUser) => void;
}

function AddTechnicianModal({ onClose, onConfirm }: AddTechnicianModalProps) {

    const [technicianId, setTechnicianId] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [specialty, setSpecialty] = useState('');

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const id = Number(technicianId);

        if (!Number.isInteger(id) || id <= 0) return;
        if (!name.trim() || !email.trim() || !specialty.trim()) return;
        if (password.length < 8) return;

        onConfirm({
            idUser: id,
            name: name.trim(),
            email: email.trim(),
            password,
            role: 'technician',
            specialty: specialty.trim()
        });
    };

    return (
        <div className="modal-backdrop modal-open">
            <div
                className="modal-box"
                role="dialog"
                aria-modal="true"
                aria-labelledby="add-technician-title"
            >
                <div className="modal-header">
                    <h2
                        className="modal-title"
                        id="add-technician-title"
                    >
                        Agregar Técnico
                    </h2>

                    <button
                        type="button"
                        className="modal-close"
                        onClick={onClose}
                        aria-label="Cerrar"
                    >
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">

                        <div className="input-group">
                            <label htmlFor="new-technician-id">
                                ID del Técnico
                            </label>

                            <input
                                id="new-technician-id"
                                type="number"
                                min="1"
                                step="1"
                                value={technicianId}
                                onChange={(event) =>
                                    setTechnicianId(event.target.value)
                                }
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="new-technician-name">
                                Nombre completo
                            </label>

                            <input
                                id="new-technician-name"
                                type="text"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                maxLength={100}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="new-technician-email">
                                Correo
                            </label>

                            <input
                                id="new-technician-email"
                                type="email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                maxLength={150}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="new-technician-password">
                                Contraseña inicial (mínimo 8 caracteres)
                            </label>

                            <input
                                id="new-technician-password"
                                type="password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                minLength={8}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="new-technician-specialty">
                                Especialidad
                            </label>

                            <input
                                id="new-technician-specialty"
                                type="text"
                                value={specialty}
                                onChange={(event) =>
                                    setSpecialty(event.target.value)
                                }
                                placeholder="Especialidad del técnico"
                                maxLength={100}
                                required
                            />
                        </div>

                    </div>

                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-cancel"
                            onClick={onClose}
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            className="btn btn-primary"
                        >
                            Guardar Técnico
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddTechnicianModal;
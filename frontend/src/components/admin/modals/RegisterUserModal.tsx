import { useState } from 'react';
import type { FormEvent } from 'react';

export interface NewAreaManager {
    name: string;
    idUser: number;
    email: string;
    password: string;
}

interface RegisterUserModalProps {
    onClose: () => void;
    onConfirm: (user: NewAreaManager) => void;
}

function RegisterUserModal({ onClose, onConfirm }: RegisterUserModalProps) {

    const [name, setName] = useState('');
    const [idUser, setIdUser] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        onConfirm({ name: name.trim(), idUser: Number(idUser), email: email.trim(), password });
    };

    return (
        <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
            <form className="modal-box" onSubmit={handleSubmit}>
                <a href="#" className="modal-close" aria-label="Cerrar" onClick={e => { e.preventDefault(); onClose(); }}>
                    &times;
                </a>
                <h3 className="modal-title">Registrar responsable de área</h3>
                <div className="raya"></div>

                <div className="modal-campo">
                    <label htmlFor="u-nombre">Nombre completo y grado</label>
                    <input
                        type="text"
                        id="u-nombre"
                        placeholder="Ej. Ing. Héctor Daniel Esparza"
                        required
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />
                </div>
                <div className="modal-campo">
                    <label htmlFor="u-id">ID empleado (6 dígitos)</label>
                    <input
                        type="number"
                        id="u-id"
                        min="100000"
                        max="999999"
                        placeholder="Ej. 489210"
                        required
                        value={idUser}
                        onChange={e => setIdUser(e.target.value)}
                    />
                </div>
                <div className="modal-campo">
                    <label htmlFor="u-correo">Correo institucional (@edu.uaa.mx)</label>
                    <input
                        type="email"
                        id="u-correo"
                        placeholder="usuario.apellido@edu.uaa.mx"
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                </div>

                <div className="modal-campo">
                    <label htmlFor="u-password">Contraseña inicial (mínimo 8 caracteres)</label>
                    <input
                        type="password"
                        id="u-password"
                        required
                        minLength={8}
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                </div>

                <div className="modal-footer">
                    <a href="#" className="btn secundario" onClick={e => { e.preventDefault(); onClose(); }}>
                        Cancelar
                    </a>
                    <button type="submit" className="btn principal">
                        Guardar y activar responsable
                    </button>
                </div>
            </form>
        </div>
    );
}

export default RegisterUserModal;

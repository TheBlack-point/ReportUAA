import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { reporterLogin } from '../services/auth';
import Header from '../components/Header'
import './Login.css'

// Entry for students and teachers: only the ID, inside the university network
function ReporterAccess() {
    const navigate = useNavigate();
    const [idUser, setIdUser] = useState('');
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setErrorMessage(null);

        const id = Number(idUser);

        if (!Number.isInteger(id) || id <= 0) {
            setErrorMessage('Ingresa un ID válido.');
            return;
        }

        const result = await reporterLogin(id);

        if (!result.success) {
            setErrorMessage(result.message);
            return;
        }

        sessionStorage.setItem('token', result.data.token);
        sessionStorage.setItem('user', JSON.stringify(result.data.user));

        navigate('/reportuaa/report/new');
    };

    return (
        <>
            <Header/>

            <div className="login-container">
                <div className="login-header">
                    <h2>Reportar una falla</h2>
                    <p>Ingresa tu ID de estudiante o docente</p>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="reporter-id">ID</label>
                        <input
                            type="text"
                            id="reporter-id"
                            placeholder="Ingresa tu ID"
                            required
                            value={idUser}
                            onChange={e => setIdUser(e.target.value)}
                        />
                    </div>

                    {errorMessage && (
                        <p className="error-message">{errorMessage}</p>
                    )}

                    <button type="submit" className="btn-login">Continuar</button>
                </form>
            </div>
        </>
    )
}

export default ReporterAccess;

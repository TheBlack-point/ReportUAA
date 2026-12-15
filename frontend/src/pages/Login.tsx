import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/auth';
import Header from '../components/Header'
import './Login.css'

function Login() {
    const navigate = useNavigate();
    const [idUser, setIdUser] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setErrorMessage(null);

        const id = Number(idUser);

        if (!Number.isInteger(id) || id <= 0 || !password) {
            setErrorMessage('Ingresa un ID y contraseña válidos.');
            return;
        }

        const result = await login({
            idUser: id,
            password
        });

        if (!result.success) {
            setErrorMessage(result.message);
            return;
        }

        const { token, user } = result.data;

        sessionStorage.setItem('token', token);
        sessionStorage.setItem('user', JSON.stringify(user));

        switch (user.role) {

            case 'areaManager':
                navigate('/ad-reportuaa/area-manager');
                break;

            case 'technician':
                navigate('/ad-reportuaa/technician');
                break;

            case 'admin':
                navigate('/ad-reportuaa/admin');
                break;

            default:
                sessionStorage.removeItem('token');
                setErrorMessage('Este usuario no tiene acceso administrativo.');
        }
    };
    return (
        <>
            <Header/>

            <div className="login-container">
                <div className="login-header">
                    <h2>Sistema de Gestión de Reportes</h2>
                    <p>Acceso administrativo</p>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="identifier">ID</label>
                        <input 
                            type="text" 
                            id="identifier" 
                            name="identifier" 
                            placeholder="Ingresa tu ID" 
                            required
                            value={idUser}
                            onChange={e => setIdUser(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Contraseña</label>
                        <input 
                            type="password" 
                            id="password" 
                            name="password" 
                            placeholder="********" 
                            required
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                        />
                    </div>

                    {errorMessage && (
                        <p className="error-message">{errorMessage}</p>
                    )}

                    <button type="submit" className="btn-login">Iniciar sesión</button>
                </form>
            </div>
        </>
    )
}

export default Login;

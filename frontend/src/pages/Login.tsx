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
                navigate('/area-manager');
                break;

            case 'technician':
                navigate('/technician');
                break;

            case 'admin':
                navigate('/admin');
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
                    {/* <!-- Logo institucional --> */}
                    <img src="img/logo.png" alt="Logo institucional" className="logo"/>
                    <h2>Sistema de Gestión de Reportes</h2>
                    <p>Acceso administrativo</p>
                </div>

                <form className="login-form">
                    <div className="input-group">
                        <label htmlFor="identifier">ID</label>
                        <input 
                            type="text" 
                            id="identifier" 
                            name="identifier" 
                            placeholder="Ingresa tu ID" 
                            required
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
                        />
                    </div>

                    <button type="submit" className="btn-login">Iniciar sesión</button>
                </form>
            </div>
        </>
    )
}

export default Login;

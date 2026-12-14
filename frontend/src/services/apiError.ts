import axios from 'axios';

export const getApiErrorMessage = (err: unknown): string => {

    if (axios.isAxiosError(err)) {

        if (err.code === 'ECONNABORTED') {
            return 'El servidor tardó demasiado en responder.';
        }

        if (!err.response) {
            return 'No fue posible conectar con el servidor.';
        }

        switch (err.response.status) {

            case 400:
                return 'Datos inválidos.';

            case 401:
                return 'Inicie sesión para continuar.';

            case 403:
                return 'No tiene los permisos necesarios.';

            case 404:
                return 'No se encontró el recurso solicitado.';
                
            case 500:
                return 'Error interno del servidor.';

            default:
                return 'No fue posible completar la solicitud.';
        }
    }

    return 'Ocurrió un error inesperado.';
};
import { useEffect } from 'react';
import { useMsal } from '@azure/msal-react';
import { loginRequest } from '../authConfig';

export const LoginRedirect = () => {
    const { instance } = useMsal();

    useEffect(() => {
        instance.loginRedirect(loginRequest).catch((error) => console.log(error));
    }, [instance]);

    return null;
};

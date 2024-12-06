import { MsalAuthenticationTemplate } from '@azure/msal-react';
import { InteractionType } from '@azure/msal-browser';
import { Outlet } from 'react-router-dom';

export default function AuthWrapper() {
    return (
        <MsalAuthenticationTemplate interactionType={InteractionType.Redirect}>
            <Outlet />
        </MsalAuthenticationTemplate>
    );
}
import { MsalProvider } from '@azure/msal-react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';
import Pages from './pages/Pages';
import { PublicClientApplication } from '@azure/msal-browser';
import { msalConfig } from './authConfig';
import { BrowserRouter } from 'react-router-dom';
import { NotificationProvider } from './context/NotificationContext';

const App = () => {

    const msalInstance = new PublicClientApplication(msalConfig);
    return (
        <NotificationProvider>
            <MsalProvider instance={msalInstance}>
                <ThemeProvider theme={theme}>
                    <CssBaseline />
                    <BrowserRouter>
                        <Pages />
                    </BrowserRouter>
                </ThemeProvider>
            </MsalProvider>
        </NotificationProvider>
    );
};

export default App;
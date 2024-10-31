import { MsalProvider } from '@azure/msal-react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';
import { PageLayout } from './components/PageLayout';
import Pages from './pages/Pages';
import { PublicClientApplication } from '@azure/msal-browser';
import { msalConfig } from './authConfig';
import { MsalAuthenticationTemplate } from '@azure/msal-react';
import { InteractionType } from '@azure/msal-browser';
import { BrowserRouter } from 'react-router-dom';

const App = () => {

    const msalInstance = new PublicClientApplication(msalConfig);
    return (
        <MsalProvider instance={msalInstance}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <MsalAuthenticationTemplate interactionType={InteractionType.Redirect}>
                    <BrowserRouter>
                        <PageLayout>
                            <Pages />
                        </PageLayout>
                    </BrowserRouter>
                </MsalAuthenticationTemplate>
            </ThemeProvider>
        </MsalProvider>
    );
};

export default App;
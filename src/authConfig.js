export const b2cPolicies = {
    names: {
        signUpSignIn: 'B2C_1_susi',
        forgotPassword: 'B2C_1_reset_v3',
        editProfile: 'B2C_1_edit_profile_v2',
    },
    authorities: {
        signUpSignIn: {
            authority: 'https://consultoriogoo.b2clogin.com/consultoriogoo.onmicrosoft.com/B2C_1_susi',
        },
        forgotPassword: {
            authority: 'https://consultoriogoo.b2clogin.com/consultoriogoo.onmicrosoft.com/B2C_1_reset_v3',
        },
        editProfile: {
            authority: 'https://consultoriogoo.b2clogin.com/consultoriogoo.onmicrosoft.com/b2c_1_edit_profile_v2',
        },
    },
    authorityDomain: 'consultoriogoo.b2clogin.com',
};

export const msalConfig = {
    auth: {
        clientId: '90804e4f-7d84-4848-8cf0-4a26185f20d1', // This is the ONLY mandatory field that you need to supply.
        authority: b2cPolicies.authorities.signUpSignIn.authority, // Choose SUSI as your default authority.
        knownAuthorities: [b2cPolicies.authorityDomain], // Mark your B2C tenant's domain as trusted.
        redirectUri: '/', // You must register this URI on Azure Portal/App Registration. Defaults to window.location.origin
        postLogoutRedirectUri: '/', // Indicates the page to navigate after logout.
        navigateToLoginRequestUrl: true, // If "true", will navigate back to the original request location before processing the auth code response.
    },
    cache: {
        cacheLocation: 'sessionStorage', // Configures cache location. "sessionStorage" is more secure, but "localStorage" gives you SSO between tabs.
        storeAuthStateInCookie: false, // Set this to "true" if you are having issues on IE11 or Edge
    }
};

/**
 * Add here the endpoints and scopes when obtaining an access token for protected web APIs. For more information, see:
 * https://github.com/AzureAD/microsoft-authentication-library-for-js/blob/dev/lib/msal-browser/docs/resources-and-scopes.md
 */
export const protectedResources = {
    consultorioApi: {
        endpoint: 'https://localhost:7264/Consultorio/',
        scopes: {
            read: ['https://consultoriogoo.onmicrosoft.com/api/tasks.read'],
            write: ['https://consultoriogoo.onmicrosoft.com/api/tasks.write'],
        },
    },
};

/**
 * Scopes you add here will be prompted for user consent during sign-in.
 * By default, MSAL.js will add OIDC scopes (openid, profile, email) to any login request.
 * For more information about OIDC scopes, visit: 
 * https://docs.microsoft.com/en-us/azure/active-directory/develop/v2-permissions-and-consent#openid-connect-scopes
 */
export const loginRequest = {
    scopes: [...protectedResources.consultorioApi.scopes.read, ...protectedResources.consultorioApi.scopes.write],
};

const env = import.meta.env;

export const b2cPolicies = {
    names: {
        signUpSignIn: env.VITE_B2C_SIGN_UP_SIGN_IN_POLICY,
        forgotPassword: env.VITE_B2C_RESET_PASSWORD_POLICY,
        editProfile: env.VITE_B2C_EDIT_PROFILE_POLICY,
    },
    authorities: {
        signUpSignIn: {
            authority: `https://${env.VITE_B2C_AUTHORITY_DOMAIN}/${env.VITE_B2C_TENANT_NAME}/${env.VITE_B2C_SIGN_UP_SIGN_IN_POLICY}`,
        },
        forgotPassword: {
            authority: `https://${env.VITE_B2C_AUTHORITY_DOMAIN}/${env.VITE_B2C_TENANT_NAME}/${env.VITE_B2C_RESET_PASSWORD_POLICY}`,
        },
        editProfile: {
            authority: `https://${env.VITE_B2C_AUTHORITY_DOMAIN}/${env.VITE_B2C_TENANT_NAME}/${env.VITE_B2C_EDIT_PROFILE_POLICY}`,
        },
    },
    authorityDomain: env.VITE_B2C_AUTHORITY_DOMAIN,
};

export const msalConfig = {
    auth: {
        clientId: env.VITE_B2C_CLIENT_ID,
        authority: b2cPolicies.authorities.signUpSignIn.authority,
        knownAuthorities: [b2cPolicies.authorityDomain],
        redirectUri: env.VITE_REDIRECT_URI,
        postLogoutRedirectUri: env.VITE_POST_LOGOUT_REDIRECT_URI,
        navigateToLoginRequestUrl: true,
    },
    cache: {
        cacheLocation: 'sessionStorage',
        storeAuthStateInCookie: false,
    }
};

/**
 * Add here the endpoints and scopes when obtaining an access token for protected web APIs. For more information, see:
 * https://github.com/AzureAD/microsoft-authentication-library-for-js/blob/dev/lib/msal-browser/docs/resources-and-scopes.md
 */
export const protectedResources = {
    consultorioApi: {
        endpoint: env.VITE_CONSULTORIO_API_URL,
        scopes: {
            read: [env.VITE_API_SCOPE_READ],
            write: [env.VITE_API_SCOPE_WRITE],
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

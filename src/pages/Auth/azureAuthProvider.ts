// authProvider.ts
import { LoginType, MsalAuthProvider } from "react-aad-msal";

/**
 * @function
 * @returns {MsalAuthProvider} - an instance of MsalAuthProvider
 * @description getAuthProvider is a function that returns a new instance of the MsalAuthProvider class from the "react-aad-msal" library.
 *  The MsalAuthProvider class is used to handle authentication with Azure Active Directory (AAD)
 *  This function takes the environment variables of `AZURE_AD_TENANT_ID` and `AZURE_AD_CLIENT_ID` and uses it to configure the MSAL library
 *  The function also sets up the Authentication parameters and options
 */
export const getAuthProvider = () => {
  // Msal Configurations
  const config = {
    auth: {
      authority: `https://login.microsoftonline.com/3b039a3e-0b01-4b1c-955e-1ddc0c11a314`,
      clientId: `50dd421a-4297-43fc-85df-8edee3b266a7`,
      redirectUri: `${window.location.origin}/auth/aad-redirect`,
      navigateToLoginRequestUrl: false,
    },
    cache: {
      cacheLocation: "sessionStorage" as const,
      storeAuthStateInCookie: false,
    },
  };

  // Authentication Parameters
  const authenticationParameters = {
    scopes: ["User.Read", "User.ReadBasic.All", "profile"],
    forceRefresh: false,
  };

  // Options
  const options = {
    loginType: LoginType.Popup,
    // tokenRefreshUri: window.location.origin + '/auth.html',
  };

  return new MsalAuthProvider(config, authenticationParameters, options);
};

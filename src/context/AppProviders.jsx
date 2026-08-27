import { AuthContextProvider } from "./AuthContext";
import { PermissionsContextProvider } from "./PermissionsContext";
import { ProgressBarContextProvider } from "./ProgressBarContext";
import { SnackbarContextProvider } from "./SnackbarContext";
import { SettingsContextProvider } from "./SettingsContext";

const AppProviders = ({ children }) => {
  return (
      <ProgressBarContextProvider>
        <SnackbarContextProvider>
          <AuthContextProvider>
            <PermissionsContextProvider>
              <SettingsContextProvider>
                {children}
              </SettingsContextProvider>
            </PermissionsContextProvider>
          </AuthContextProvider>
        </SnackbarContextProvider>
      </ProgressBarContextProvider>
  );
};

export default AppProviders;

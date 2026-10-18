import { AuthContextProvider } from "./AuthContext";
import { PermissionsContextProvider } from "./PermissionsContext";
import { ProgressBarContextProvider } from "./ProgressBarContext";
import { SnackbarContextProvider } from "./SnackbarContext";
import { SettingsContextProvider } from "./SettingsContext";
import { AutomationsContextProvider } from "./AutomationsContext";
import { CommentsContextProvider } from "./CommentsContext";

const AppProviders = ({ children }) => {
  return (
    <ProgressBarContextProvider>
      <SnackbarContextProvider>
        <AuthContextProvider>
          <PermissionsContextProvider>
            <SettingsContextProvider>
              <AutomationsContextProvider>
                <CommentsContextProvider>
                  {children}
                </CommentsContextProvider>
              </AutomationsContextProvider>
            </SettingsContextProvider>
          </PermissionsContextProvider>
        </AuthContextProvider>
      </SnackbarContextProvider>
    </ProgressBarContextProvider>
  );
};

export default AppProviders;

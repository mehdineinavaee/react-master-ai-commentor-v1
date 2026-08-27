import { RolesContextProvider } from "./RolesContext";
import { UsersContextProvider } from "./UsersContext";
import { DialogContextProvider } from "./DialogContext";
import { CartContextProvider } from "./CartContext";
import { FaqsContextProvider } from "./FaqsContext";
import { PrivacyContextProvider } from "./PrivacyContext";
import { ContactContextProvider } from "./ContactContext";
import { MenuContextProvider } from "./MenuContext";
import { NotificationsContextProvider } from "./NotificationsContext";

const ContextProviderWrapper = ({ children }) => (
  <>
    <NotificationsContextProvider>
      <DialogContextProvider>
        <RolesContextProvider>
          <UsersContextProvider>
            <CartContextProvider>
              <FaqsContextProvider>
                <PrivacyContextProvider>
                  <ContactContextProvider>
                    <MenuContextProvider>{children}</MenuContextProvider>
                  </ContactContextProvider>
                </PrivacyContextProvider>
              </FaqsContextProvider>
            </CartContextProvider>
          </UsersContextProvider>
        </RolesContextProvider>
      </DialogContextProvider>
    </NotificationsContextProvider>
  </>
);

export default ContextProviderWrapper;

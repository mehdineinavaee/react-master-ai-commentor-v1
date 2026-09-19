import { RolesContextProvider } from "./RolesContext";
import { UsersContextProvider } from "./UsersContext";
import { DialogContextProvider } from "./DialogContext";
import { CartContextProvider } from "./CartContext";
import { FaqsContextProvider } from "./FaqsContext";
import { PrivacyContextProvider } from "./PrivacyContext";
import { ContactContextProvider } from "./ContactContext";
import { MenuContextProvider } from "./MenuContext";
import { ProvinceContextProvider } from "./ProvinceContext";

const ContextProviderWrapper = ({ children }) => (
  <>
    <DialogContextProvider>
      <RolesContextProvider>
        <UsersContextProvider>
          <CartContextProvider>
            <ProvinceContextProvider>
              <FaqsContextProvider>
                <PrivacyContextProvider>
                  <ContactContextProvider>
                    <MenuContextProvider>{children}</MenuContextProvider>
                  </ContactContextProvider>
                </PrivacyContextProvider>
              </FaqsContextProvider>
            </ProvinceContextProvider>
          </CartContextProvider>
        </UsersContextProvider>
      </RolesContextProvider>
    </DialogContextProvider>
  </>
);

export default ContextProviderWrapper;

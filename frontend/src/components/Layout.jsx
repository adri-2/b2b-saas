import { Outlet, Link } from "react-router-dom";
import {
  Show,
  SignOutButton,
  UserButton,
  OrganizationSwitcher,
  useOrganization,
} from "@clerk/react";

function Layout() {
  const { organization } = useOrganization();

  return (
    <div className={"layout"}>
      <div className={"nav"}>
        <div className={"nav-container"}>
          <Link to={"/"} className={"nav-logo"}>
            TaskBoard
          </Link>

          <div className={"nav-links"}>
            <div className={"nav-link"}>
              <Link to={"/pricing"} className={"nav-link"}>
                Pricing
              </Link>
            </div>
            <Show when="signed-out">
              <Link to={"/sign-in"} className={"nav-link"}>
                Sign In
              </Link>
              <Link to={"/sign-up"} className={"btn btn-primary nav-link"}>
                Sign Up
              </Link>
            </Show>

            <Show when="signed-in">
              <OrganizationSwitcher
                hidePersonal
                afterCreateOrganizationUrl={"dashboard"}
                afterSelectOrganizationUrl={"dashboard"}
                createOrganizationMode={"modal"}
                appearance={{
                  elements: {
                    userPreviewMainIdentifierText__personalWorkspace: {
                      color: "white",
                    },
                    organizationPreviewMainIdentifier__organizationSwitcherTrigger:
                      {
                        color: "white",
                      },
                  },
                }}
              />

              {organization && (
                <Link to={"/dashboard"} className={"nav-link"}>
                  Dashboard
                </Link>
              )}
              {/* <SignOutButton>
                <button type="button" className={"nav-link"}>
                  Sign Out
                </button>
              </SignOutButton> */}
              <UserButton />
            </Show>
          </div>
        </div>
      </div>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;

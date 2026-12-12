import { Button, CircularProgress } from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import "./NavBar.scss";
import Text from "../components/Text";
import { LoginModal } from "../views/loginModal/LoginModal";
import { useState } from "react";
import { useAuthUser, useLogoutMutation } from "../hooks/useAuth";
import carStatusLogo from "../assets/logoCarStatus.svg";

const BUTTON_SX = {
  minHeight: 42,
  px: 2.5,
  borderRadius: "12px",
  textTransform: "none",
  fontSize: 16,
  fontWeight: 700,
} as const;

const NavBar = () => {
  const [openLoginModal, setOpenLoginModal] = useState(false);
  const { data: authData, isLoading } = useAuthUser();
  const logoutMutation = useLogoutMutation();
  const isAuthenticated = authData?.authenticated;

  const handleOpenLoginModal = () => {
    setOpenLoginModal(true);
  };

  const handleCloseLoginModal = () => {
    setOpenLoginModal(false);
  };

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        window.location.reload();
      },
    });
  };

  return (
    <nav className="nav-bar">
      <div className="container nav-bar__inner d-flex justify-content-between align-items-center">
        <a href="/" className="nav-bar__brand">
          <img src={carStatusLogo} alt="" className="nav-bar__logo" />
          <Text as="span" className="nav-bar__name">
            Car status
          </Text>
        </a>
        <div>
          {isLoading ? (
            <CircularProgress size={24} />
          ) : isAuthenticated ? (
            <Button
              variant="outlined"
              color="inherit"
              onClick={handleLogout}
              disabled={logoutMutation.isPending}
              startIcon={<LogoutIcon />}
              sx={{
                ...BUTTON_SX,
                color: "#16172b",
                borderColor: "rgba(22, 23, 43, 0.15)",
                "&:hover": {
                  borderColor: "rgba(22, 23, 43, 0.3)",
                  backgroundColor: "rgba(22, 23, 43, 0.04)",
                },
              }}
            >
              Wyloguj
            </Button>
          ) : (
            <Button
              variant="contained"
              color="primary"
              onClick={handleOpenLoginModal}
              startIcon={<LoginIcon />}
              sx={{
                ...BUTTON_SX,
                boxShadow: "0 8px 20px -8px rgba(217, 109, 55, 0.6)",
                "&:hover": {
                  boxShadow: "0 10px 24px -8px rgba(217, 109, 55, 0.7)",
                },
              }}
            >
              Zaloguj
            </Button>
          )}
        </div>
        <LoginModal isOpen={openLoginModal} close={handleCloseLoginModal} />
      </div>
    </nav>
  );
};

export default NavBar;

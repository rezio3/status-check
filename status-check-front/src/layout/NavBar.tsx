import { Button, CircularProgress } from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import "./NavBar.scss";
import Text from "../components/Text";
import { LoginModal } from "../views/loginModal/LoginModal";
import { useState } from "react";
import { useAuthUser, useLogoutMutation } from "../hooks/useAuth";
import carStatusLogo from "../assets/logoCarStatusLight.svg";

const BUTTON_SX = {
  minHeight: 42,
  px: 2.5,
  borderRadius: "12px",
  textTransform: "none",
  fontSize: 15,
  fontWeight: 600,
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
          <span className="nav-bar__signal" aria-hidden="true">
            <span className="nav-bar__signal-dot" />
            online
          </span>
        </a>
        <div>
          {isLoading ? (
            <CircularProgress size={24} sx={{ color: "#4de1ff" }} />
          ) : isAuthenticated ? (
            <Button
              variant="outlined"
              color="inherit"
              onClick={handleLogout}
              disabled={logoutMutation.isPending}
              startIcon={<LogoutIcon />}
              sx={{
                ...BUTTON_SX,
                color: "#e9ecff",
                borderColor: "rgba(165, 159, 255, 0.3)",
                backgroundColor: "rgba(14, 17, 42, 0.5)",
                backdropFilter: "blur(8px)",
                "&:hover": {
                  borderColor: "#4de1ff",
                  backgroundColor: "rgba(77, 225, 255, 0.08)",
                  boxShadow: "0 0 22px -6px rgba(77, 225, 255, 0.8)",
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
              sx={BUTTON_SX}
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

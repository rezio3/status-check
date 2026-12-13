import { Button } from "@mui/material";

const SidebarButton = ({ label }: { label: string }) => {
  return (
    <Button
      sx={{
        display: "flex",
        justifyContent: "flex-start",
        color: "#c9cdf0",
        fontSize: 14,
        fontWeight: 500,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        borderRadius: "10px",
        borderLeft: "2px solid transparent",
        px: 1.5,
        "&:hover": {
          color: "#4de1ff",
          borderLeftColor: "#4de1ff",
          backgroundColor: "rgba(77, 225, 255, 0.08)",
          textShadow: "0 0 10px rgba(77, 225, 255, 0.6)",
        },
      }}
    >
      {label}
    </Button>
  );
};

export default SidebarButton;

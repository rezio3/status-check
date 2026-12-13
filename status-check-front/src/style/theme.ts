import { alpha, createTheme } from "@mui/material/styles";

export const space = {
  primary: "#d96d37",
  primaryLight: "#ff9a5c",
  primaryDark: "#b8522a",
  secondary: "#6c63ff",
  secondaryLight: "#a59fff",
  secondaryDark: "#5148e0",
  accent: "#4de1ff",
  pink: "#ff4fa3",
  bg: "#03040b",
  surface: "#0b0e24",
  text: "#e9ecff",
  muted: "#9aa0c8",
  border: "rgba(165, 159, 255, 0.16)",
  borderStrong: "rgba(165, 159, 255, 0.32)",
  fontDisplay: '"Chakra Petch", "Exo 2", sans-serif',
  fontBody: '"Exo 2", "Montserrat", sans-serif',
} as const;

const autofillFix = {
  WebkitBoxShadow: `0 0 0 1000px ${space.surface} inset !important`,
  WebkitTextFillColor: `${space.text} !important`,
  caretColor: space.text,
  transition: "background-color 5000s ease-in-out 0s",
};

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      light: space.primaryLight,
      main: space.primary,
      dark: space.primaryDark,
      contrastText: "#fff",
    },
    secondary: {
      light: space.secondaryLight,
      main: space.secondary,
      dark: space.secondaryDark,
      contrastText: "#fff",
    },
    info: { main: space.accent },
    background: {
      default: space.bg,
      paper: space.surface,
    },
    text: {
      primary: space.text,
      secondary: space.muted,
    },
    divider: space.border,
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: space.fontBody,
    h1: { fontFamily: space.fontDisplay },
    h2: { fontFamily: space.fontDisplay },
    h3: { fontFamily: space.fontDisplay },
    h4: { fontFamily: space.fontDisplay },
    h5: { fontFamily: space.fontDisplay },
    h6: { fontFamily: space.fontDisplay },
    button: {
      fontFamily: space.fontDisplay,
      fontWeight: 600,
      letterSpacing: "0.04em",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: { body: { backgroundColor: space.bg } },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          transition:
            "box-shadow .25s ease, transform .2s ease, background-position .4s ease, border-color .25s ease, background-color .25s ease",
          "&:active": { transform: "translateY(1px)" },
          variants: [
            {
              props: { variant: "contained", color: "primary" },
              style: {
                backgroundImage: `linear-gradient(120deg, ${space.primaryLight} 0%, ${space.primary} 45%, ${space.pink} 120%)`,
                backgroundSize: "180% 100%",
                backgroundPosition: "0% 50%",
                boxShadow: `0 0 0 1px ${alpha(space.primaryLight, 0.35)} inset, 0 10px 28px -10px ${alpha(space.primary, 0.85)}`,
                "&:hover": {
                  backgroundPosition: "100% 50%",
                  boxShadow: `0 0 0 1px ${alpha(space.primaryLight, 0.55)} inset, 0 12px 34px -8px ${alpha(space.primary, 1)}, 0 0 24px -4px ${alpha(space.pink, 0.55)}`,
                },
              },
            },
            {
              props: { variant: "contained", color: "secondary" },
              style: {
                backgroundImage: `linear-gradient(120deg, ${space.secondaryLight} 0%, ${space.secondary} 50%, ${space.accent} 130%)`,
                backgroundSize: "180% 100%",
                boxShadow: `0 10px 28px -10px ${alpha(space.secondary, 0.9)}`,
                "&:hover": {
                  backgroundPosition: "100% 50%",
                  boxShadow: `0 12px 34px -8px ${alpha(space.secondary, 1)}`,
                },
              },
            },
            {
              props: { variant: "contained" },
              style: {
                "&.Mui-disabled": {
                  backgroundImage: "none",
                  backgroundColor: alpha(space.secondaryLight, 0.12),
                  color: alpha(space.text, 0.4),
                  boxShadow: "none",
                },
              },
            },
            {
              props: { variant: "outlined", color: "secondary" },
              style: {
                color: space.secondaryLight,
                borderColor: alpha(space.secondaryLight, 0.45),
                backgroundColor: alpha(space.secondary, 0.08),
                backdropFilter: "blur(8px)",
                "&:hover": {
                  borderColor: space.secondaryLight,
                  backgroundColor: alpha(space.secondary, 0.18),
                  boxShadow: `0 0 22px -6px ${alpha(space.secondary, 0.9)}`,
                },
              },
            },
            {
              props: { variant: "outlined", color: "primary" },
              style: {
                borderColor: alpha(space.primaryLight, 0.45),
                "&:hover": {
                  boxShadow: `0 0 22px -6px ${alpha(space.primary, 0.9)}`,
                },
              },
            },
            {
              props: { variant: "text" },
              style: { color: space.secondaryLight },
            },
          ],
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          transition: "box-shadow .25s ease, background-color .25s ease, transform .2s ease",
          variants: [
            {
              props: { color: "secondary" },
              style: {
                color: space.secondaryLight,
                "&:hover": {
                  backgroundColor: alpha(space.secondary, 0.16),
                  boxShadow: `0 0 18px -4px ${alpha(space.secondary, 0.9)}`,
                },
              },
            },
            {
              props: { color: "primary" },
              style: {
                color: space.primaryLight,
                "&:hover": {
                  backgroundColor: alpha(space.primary, 0.16),
                  boxShadow: `0 0 18px -4px ${alpha(space.primary, 0.9)}`,
                },
              },
            },
          ],
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: alpha("#0e112a", 0.6),
          transition: "box-shadow .25s ease, background-color .25s ease",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: space.border,
            transition: "border-color .25s ease",
          },
          "&:hover:not(.Mui-disabled):not(.Mui-error) .MuiOutlinedInput-notchedOutline":
            {
              borderColor: alpha(space.secondaryLight, 0.55),
            },
          "&.Mui-focused": {
            backgroundColor: alpha("#0e112a", 0.85),
            boxShadow: `0 0 0 4px ${alpha(space.accent, 0.1)}, 0 0 24px -6px ${alpha(space.accent, 0.55)}`,
          },
          "&.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline": {
            borderColor: space.accent,
          },
        },
        input: {
          "&:-webkit-autofill": autofillFix,
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: space.muted,
          "&.Mui-focused:not(.Mui-error)": { color: space.accent },
        },
      },
    },
    MuiBackdrop: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { invisible: false },
              style: {
                backgroundColor: alpha("#02030a", 0.7),
                backdropFilter: "blur(6px)",
              },
            },
          ],
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          position: "relative",
          borderRadius: 20,
          border: `1px solid ${space.borderStrong}`,
          backgroundColor: alpha("#0b0e24", 0.88),
          backgroundImage: `radial-gradient(circle at 0% 0%, ${alpha(space.secondary, 0.28)}, transparent 50%), radial-gradient(circle at 100% 100%, ${alpha(space.primary, 0.18)}, transparent 50%)`,
          backdropFilter: "blur(20px) saturate(150%)",
          boxShadow: `0 0 0 1px ${alpha(space.accent, 0.08)}, 0 30px 80px -20px ${alpha(space.secondary, 0.6)}`,
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: "10%",
            right: "10%",
            height: 1,
            background: `linear-gradient(90deg, transparent, ${space.accent}, transparent)`,
          },
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontFamily: space.fontDisplay,
          fontWeight: 700,
          fontSize: "1.375rem",
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          color: space.text,
          textShadow: `0 0 18px ${alpha(space.secondary, 0.8)}`,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          fontFamily: space.fontBody,
          fontWeight: 500,
          borderRadius: 14,
          backdropFilter: "blur(12px)",
          variants: [
            {
              props: { variant: "filled", severity: "success" },
              style: {
                color: "#eafff6",
                backgroundColor: alpha("#0b3b33", 0.9),
                border: `1px solid ${alpha("#3dffc0", 0.45)}`,
                boxShadow: `0 0 30px -8px ${alpha("#3dffc0", 0.6)}`,
              },
            },
            {
              props: { variant: "filled", severity: "error" },
              style: {
                color: "#ffecef",
                backgroundColor: alpha("#43101f", 0.92),
                border: `1px solid ${alpha("#ff5c7a", 0.5)}`,
                boxShadow: `0 0 30px -8px ${alpha("#ff5c7a", 0.6)}`,
              },
            },
          ],
        },
      },
    },
    MuiCircularProgress: {
      defaultProps: { color: "inherit" },
      styleOverrides: {
        root: { filter: `drop-shadow(0 0 4px ${alpha(space.accent, 0.8)})` },
      },
    },
  },
});

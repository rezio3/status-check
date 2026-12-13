import NavBar from "./layout/NavBar";
import "./style/global.scss";
import { ThemeProvider } from "@mui/material/styles";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Page from "./layout/Page";
import Footer from "./layout/Footer";
import CosmicBackground from "./layout/CosmicBackground";
import { NotificationProvider } from "./providers/NotificationProvider";
import { theme } from "./style/theme";

const queryClient = new QueryClient();

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <NotificationProvider>
            <div className="page-wrapper">
              <CosmicBackground />
              <NavBar />
              <Page />
              <Footer />
            </div>
          </NotificationProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </>
  );
}

export default App;

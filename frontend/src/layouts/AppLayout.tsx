import { Outlet, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Container,
  Paper,
  Stack,
  Button,
  Chip,
} from "@mui/material";

function TopLink(props: { to: string; label: string }) {
  return (
    <Button
      component={NavLink}
      to={props.to}
      sx={{
        color: "inherit",
        opacity: 0.9,
        "&.active": {
          opacity: 1,
          backgroundColor: "rgba(255,255,255,0.14)",
        },
      }}
    >
      {props.label}
    </Button>
  );
}

export function AppLayout() {
  const location = useLocation();

  // ✅ Hook вътре в компонента
  const navigate = useNavigate();

  // ✅ функцията също вътре (или може и извън, но navigate идва от hook-а)
  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/"); // връщаме към login
  }

  const pageName =
    location.pathname.startsWith("/users")
      ? "Users"
      : location.pathname.startsWith("/projects")
      ? "Projects"
      : "Timesheets";

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{ borderBottom: "1px solid rgba(255,255,255,0.12)" }}
      >
        <Toolbar sx={{ gap: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 900, letterSpacing: 0.2 }}>
            Mini Timesheets
          </Typography>

          <Chip
            label={pageName}
            size="small"
            sx={{ ml: 1, bgcolor: "rgba(255,255,255,0.16)", color: "white" }}
          />

          <Box sx={{ flex: 1 }} />

          <Stack direction="row" spacing={1} alignItems="center">
            <TopLink to="/timesheets" label="Timesheets" />
            <TopLink to="/users" label="Users" />
            <TopLink to="/projects" label="Projects" />

            <Button
              variant="outlined"
              color="inherit"
              size="small"
              onClick={handleLogout}
              sx={{ ml: 2 }}
            >
              Logout
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Paper sx={{ p: { xs: 2, md: 3 } }}>
          <Outlet />
        </Paper>
      </Container>
    </Box>
  );
}

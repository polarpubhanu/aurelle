import React from "react";
import { BrowserRouter } from "react-router-dom";
import { Snackbar, Alert } from "@mui/material";

import Navbar from "./Components/Navbar";
import AppRoutes from "./Routers/AppRoutes";
import { ShopProvider, useShop } from "./Context/ShopContext";

function GlobalToast() {
  const { notification, clearNotification } = useShop();

  return (
    <Snackbar
      open={Boolean(notification)}
      autoHideDuration={3200}
      onClose={clearNotification}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      {notification ? (
        <Alert
          onClose={clearNotification}
          severity={notification.severity || "success"}
          variant="filled"
          sx={{
            backgroundColor:
              notification.severity === "info"
                ? "#202C39"
                : notification.severity === "error"
                ? "#C0392B"
                : "#71877B",
            color: "#FFFFFF",
            fontWeight: "bold",
            borderRadius: 2
          }}
        >
          {notification.message}
        </Alert>
      ) : undefined}
    </Snackbar>
  );
}

function App() {
  return (
    <ShopProvider>
      <BrowserRouter>
        <Navbar />
        <AppRoutes />
        <GlobalToast />
      </BrowserRouter>
    </ShopProvider>
  );
}

export default App;

import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { Link, useLocation } from "react-router-dom";

const tabsConfig = [
  { label: "Table Page", path: "/tablePage" },
  { label: "Cart Page", path: "/cartPage" },
  
];

const Navbar = () => {
  const location = useLocation();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ mr: 4 }}>
          My App
        </Typography>

        <Box sx={{ flexGrow: 1 }}>
          <Tabs
            value={location.pathname}
            textColor="inherit"
            indicatorColor="secondary"
          >
            {tabsConfig.map((tab) => (
              <Tab
                key={tab.path}
                label={tab.label}
                value={tab.path}
                component={Link}
                to={tab.path}
              />
            ))}
          </Tabs>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;

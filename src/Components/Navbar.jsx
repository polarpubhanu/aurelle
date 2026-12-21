
import * as React from "react";

import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  IconButton,
  InputBase,
  Menu,
  MenuItem,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Badge,
  useMediaQuery
} from "@mui/material";

import { useTheme, alpha } from "@mui/material/styles";

import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

import { Link, useLocation } from "react-router-dom";
import { useShop } from "../Context/ShopContext";

const navigationItems = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/product" },
  { name: "Customize", path: "/customize" },
  { name: "About Us", path: "/about" },
  { name: "Contact", path: "/contact" },
  { name: "Cart", path: "/cart" },
  { name: "Favourites", path: "/favourites" },
  { name: "Login", path: "/login" },
  { name: "Profile", path: "/profile" }
];

export default function Navbar() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));
  const { totalCartItems, favourites } = useShop();

  const location = useLocation();

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [accountAnchor, setAccountAnchor] = React.useState(null);
  const [searchValue, setSearchValue] = React.useState("");

  const handleDrawerOpen = () => {
    setMobileOpen(true);
  };

  const handleDrawerClose = () => {
    setMobileOpen(false);
  };

  const handleAccountOpen = (event) => {
    setAccountAnchor(event.currentTarget);
  };

  const handleAccountClose = () => {
    setAccountAnchor(null);
  };

  const handleSearch = (event) => {
    event.preventDefault();

    if (searchValue.trim() !== "") {
      window.location.href =
        "/product?search=" + encodeURIComponent(searchValue.trim());
    }
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const drawerContent = (
    <Box
      sx={{
        width: 270,
        height: "100%",
        backgroundColor: "#F5F3ED",
        color: "#202C39"
      }}
    >
      <Box sx={{ textAlign: "center", py: 3 }}>
        <Typography
          variant="h5"
          sx={{
            fontFamily: "Georgia",
            fontWeight: "bold",
            letterSpacing: 4,
            color: "#202C39"
          }}
        >
          AURELLE
        </Typography>

        <Typography
          variant="caption"
          sx={{ color: "#71877B", letterSpacing: 2 }}
        >
          BEAUTY THAT FEELS LIKE YOU
        </Typography>
      </Box>

      <List>
        {navigationItems.map((item) => (
          <ListItem key={item.path} disablePadding>
            <ListItemButton
              component={Link}
              to={item.path}
              onClick={handleDrawerClose}
              sx={{
                px: 3,
                py: 1.5,
                backgroundColor: isActive(item.path)
                  ? "#D1DAD5"
                  : "transparent",
                "&:hover": {
                  backgroundColor: "#E2E9E2"
                }
              }}
            >
              <ListItemText
                primary={item.name}
                primaryTypographyProps={{
                  fontWeight: isActive(item.path) ? "bold" : "normal",
                  fontFamily: "Georgia"
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <AppBar
      position="sticky"
      elevation={3}
      sx={{
        backgroundColor: "#202C39",
        color: "#FFFFFF",
        width: "100%",
        zIndex: theme.zIndex.appBar
      }}
    >
      <Toolbar
        sx={{
          minHeight: { xs: 75, md: 85 },
          px: { xs: 2, md: 4 },
          gap: 2
        }}
      >
        {/* MOBILE MENU BUTTON */}

        {isMobile && (
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerOpen}
            aria-label="open navigation menu"
          >
            <MenuIcon />
          </IconButton>
        )}

        {/* BRAND NAME */}

        <Box
          component={Link}
          to="/"
          sx={{
            textDecoration: "none",
            color: "inherit",
            minWidth: { xs: "auto", md: 145 }
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontFamily: "Georgia",
              fontWeight: "bold",
              letterSpacing: { xs: 2, md: 4 },
              whiteSpace: "nowrap"
            }}
          >
            AURELLE
          </Typography>

          {!isMobile && (
            <Typography
              variant="caption"
              sx={{
                color: "#D1DAD5",
                letterSpacing: 1.5,
                fontSize: 9
              }}
            >
              BEAUTY THAT FEELS LIKE YOU
            </Typography>
          )}
        </Box>

        {/* DESKTOP NAVIGATION LINKS */}

        {!isMobile && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexGrow: 1,
              gap: { md: 0.3, lg: 0.8 }
            }}
          >
            {navigationItems.map((item) => (
              <Button
                key={item.path}
                component={Link}
                to={item.path}
                sx={{
                  color: "#FFFFFF",
                  fontFamily: "Georgia",
                  fontSize: { md: 12, lg: 14 },
                  textTransform: "none",
                  px: { md: 1, lg: 1.4 },
                  py: 1,
                  borderRadius: 1,
                  borderBottom: isActive(item.path)
                    ? "2px solid #C47A5A"
                    : "2px solid transparent",
                  "&:hover": {
                    backgroundColor: alpha("#FFFFFF", 0.12),
                    color: "#D1DAD5"
                  }
                }}
              >
                {item.name}
              </Button>
            ))}
          </Box>
        )}

        {/* SEARCH BAR */}

        <Box
          component="form"
          onSubmit={handleSearch}
          sx={{
            display: { xs: "none", sm: "flex" },
            alignItems: "center",
            backgroundColor: alpha("#FFFFFF", 0.12),
            border: "1px solid",
            borderColor: alpha("#FFFFFF", 0.25),
            borderRadius: 5,
            px: 1.5,
            py: 0.4,
            width: { sm: 150, md: 180, lg: 200 },
            "&:focus-within": {
              backgroundColor: alpha("#FFFFFF", 0.2),
              borderColor: "#D1DAD5"
            }
          }}
        >
          <SearchIcon sx={{ color: "#D1DAD5", mr: 1 }} />

          <InputBase
            placeholder="Search..."
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            sx={{
              color: "#FFFFFF",
              width: "100%",
              fontSize: 13,
              "& input::placeholder": {
                color: "#D1DAD5",
                opacity: 1
              }
            }}
          />
        </Box>

        {/* CART ICON */}

        {!isMobile && (
          <IconButton
            component={Link}
            to="/cart"
            color="inherit"
            aria-label="shopping cart"
          >
            <Badge
              badgeContent={totalCartItems}
              sx={{
                "& .MuiBadge-badge": {
                  backgroundColor: "#C47A5A",
                  color: "#FFFFFF"
                }
              }}
            >
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        )}

        {/* FAVOURITES ICON */}

        {!isMobile && (
          <IconButton
            component={Link}
            to="/favourites"
            color="inherit"
            aria-label="favourites"
          >
            <Badge
              badgeContent={favourites.length}
              sx={{
                "& .MuiBadge-badge": {
                  backgroundColor: "#71877B",
                  color: "#FFFFFF"
                }
              }}
            >
              <FavoriteIcon />
            </Badge>
          </IconButton>
        )}

        {/* ACCOUNT MENU */}

        {!isMobile && (
          <>
            <IconButton
              color="inherit"
              onClick={handleAccountOpen}
              aria-label="account menu"
            >
              <AccountCircleIcon />
            </IconButton>

            <Menu
              anchorEl={accountAnchor}
              open={Boolean(accountAnchor)}
              onClose={handleAccountClose}
            >
              <MenuItem
                component={Link}
                to="/profile"
                onClick={handleAccountClose}
              >
                My Profile
              </MenuItem>

              <MenuItem
                component={Link}
                to="/login"
                onClick={handleAccountClose}
              >
                Login
              </MenuItem>
            </Menu>
          </>
        )}
      </Toolbar>

      {/* MOBILE DRAWER */}

      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerClose}
      >
        {drawerContent}
      </Drawer>
    </AppBar>
  );
}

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
  Paper,
  Chip,
  Stack,
  ClickAwayListener,
  Tooltip,
  useMediaQuery
} from "@mui/material";

import { useTheme, alpha } from "@mui/material/styles";

import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

import { Link, useLocation, useNavigate } from "react-router-dom";
import { useShop } from "../Context/ShopContext";
import {
  CATALOG_PRODUCTS,
  POPULAR_SEARCHES,
  getAsset,
  searchCatalogProducts
} from "../data/customization";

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
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [accountAnchor, setAccountAnchor] = React.useState(null);
  const [searchValue, setSearchValue] = React.useState("");
  const [showSuggestions, setShowSuggestions] = React.useState(false);

  // Keep search input synced when arriving on /product?search=...
  React.useEffect(() => {
    if (location.pathname === "/product") {
      const params = new URLSearchParams(location.search);
      const q = params.get("search");
      if (q !== null) {
        setSearchValue(q);
      }
    }
  }, [location.pathname, location.search]);

  const suggestions = React.useMemo(
    () => searchCatalogProducts(searchValue, CATALOG_PRODUCTS).slice(0, 6),
    [searchValue]
  );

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

  const goToSearch = (queryText) => {
    const trimmed = (queryText || "").trim();
    setShowSuggestions(false);
    setMobileOpen(false);

    if (trimmed) {
      navigate("/product?search=" + encodeURIComponent(trimmed));
    } else {
      navigate("/product");
    }
  };

  const handleSearch = (event) => {
    event.preventDefault();
    goToSearch(searchValue);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const renderSearchSuggestions = (isDrawer = false) => {
    if (!showSuggestions && !isDrawer) return null;
    const trimmed = searchValue.trim();

    return (
      <Paper
        elevation={8}
        sx={{
          position: isDrawer ? "relative" : "absolute",
          top: isDrawer ? 0 : "calc(100% + 8px)",
          right: isDrawer ? "auto" : 0,
          width: isDrawer ? "100%" : { sm: 320, md: 360 },
          maxHeight: isDrawer ? 280 : 410,
          overflowY: "auto",
          borderRadius: 2.5,
          backgroundColor: "#FFFFFF",
          color: "#202C39",
          border: "1px solid #D1DAD5",
          zIndex: 1500,
          p: 1.2
        }}
      >
        {!trimmed ? (
          <Box>
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: "bold",
                color: "#71877B",
                letterSpacing: 0.8,
                textTransform: "uppercase",
                px: 0.8,
                mb: 0.8
              }}
            >
              Popular Searches
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                flexWrap: "wrap",
                gap: 0.9
              }}
            >
              {POPULAR_SEARCHES.map((term) => (
                <Chip
                  key={term}
                  size="small"
                  label={term}
                  onClick={() => {
                    setSearchValue(term);
                    goToSearch(term);
                  }}
                  sx={{
                    cursor: "pointer",
                    backgroundColor: "#F5F3ED",
                    color: "#202C39",
                    fontSize: 12,
                    border: "1px solid #D1DAD5",
                    "&:hover": {
                      backgroundColor: "#C47A5A",
                      color: "#FFFFFF",
                      borderColor: "#C47A5A"
                    }
                  }}
                />
              ))}
            </Box>
          </Box>
        ) : suggestions.length > 0 ? (
          <Box>
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: "bold",
                color: "#71877B",
                letterSpacing: 0.8,
                textTransform: "uppercase",
                px: 0.8,
                mb: 0.6
              }}
            >
              Product Suggestions ({suggestions.length})
            </Typography>

            {suggestions.map((item) => (
              <Box
                key={item.id}
                onClick={() => {
                  setSearchValue(item.name);
                  goToSearch(item.name);
                }}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                  p: 0.8,
                  borderRadius: 1.5,
                  cursor: "pointer",
                  transition: "0.18s",
                  "&:hover": { backgroundColor: "#F5F3ED" }
                }}
              >
                <Box
                  component="img"
                  src={getAsset(item.image)}
                  alt={item.name}
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 1.2,
                    objectFit: "cover",
                    border: "1px solid #E2E9E2",
                    flexShrink: 0
                  }}
                />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontFamily: "Georgia, serif",
                      fontSize: 13.5,
                      fontWeight: "bold",
                      color: "#202C39",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap"
                    }}
                  >
                    {item.name}
                  </Typography>
                  <Typography sx={{ fontSize: 11.5, color: "#71877B" }}>
                    {item.category} •{" "}
                    <Box
                      component="span"
                      sx={{ color: "#C47A5A", fontWeight: "bold" }}
                    >
                      ₹{item.price}
                    </Box>
                  </Typography>
                </Box>
                <Tooltip title="Customize this product">
                  <Button
                    size="small"
                    onClick={(event) => {
                      event.stopPropagation();
                      setShowSuggestions(false);
                      setMobileOpen(false);
                      navigate(
                        "/customize?product=" + encodeURIComponent(item.name)
                      );
                    }}
                    sx={{
                      minWidth: "auto",
                      px: 1,
                      py: 0.3,
                      fontSize: 11,
                      textTransform: "none",
                      color: "#C47A5A",
                      border: "1px solid #C47A5A",
                      "&:hover": { backgroundColor: "#FDF2EC" }
                    }}
                  >
                    Customize
                  </Button>
                </Tooltip>
              </Box>
            ))}

            <Button
              fullWidth
              size="small"
              onClick={() => goToSearch(trimmed)}
              sx={{
                mt: 0.8,
                backgroundColor: "#202C39",
                color: "#FFFFFF",
                fontWeight: "bold",
                fontSize: 12,
                textTransform: "none",
                "&:hover": { backgroundColor: "#C47A5A" }
              }}
            >
              See all results for &ldquo;{trimmed}&rdquo; →
            </Button>
          </Box>
        ) : (
          <Box sx={{ textAlign: "center", py: 1.5, px: 1 }}>
            <Typography
              sx={{ fontSize: 13, fontWeight: "bold", color: "#202C39" }}
            >
              No exact match for &ldquo;{trimmed}&rdquo;
            </Typography>
            <Typography sx={{ fontSize: 12, color: "#71877B", my: 0.6 }}>
              Try searching &ldquo;Facewash&rdquo;, &ldquo;Toner&rdquo;,
              &ldquo;Hair Serum&rdquo;, or &ldquo;Perfume&rdquo;.
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 1.2,
                justifyContent: "center",
                mt: 1.2
              }}
            >
              <Button
                size="small"
                variant="outlined"
                onClick={() => {
                  setSearchValue("");
                  goToSearch("");
                }}
                sx={{
                  fontSize: 11,
                  borderColor: "#71877B",
                  color: "#202C39"
                }}
              >
                All Products
              </Button>
              <Button
                size="small"
                variant="contained"
                onClick={() => {
                  setShowSuggestions(false);
                  navigate("/customize");
                }}
                sx={{
                  fontSize: 11,
                  backgroundColor: "#C47A5A",
                  "&:hover": { backgroundColor: "#202C39" }
                }}
              >
                Customize
              </Button>
            </Box>
          </Box>
        )}
      </Paper>
    );
  };

  const drawerContent = (
    <Box
      sx={{
        width: 280,
        height: "100%",
        backgroundColor: "#F5F3ED",
        color: "#202C39",
        display: "flex",
        flexDirection: "column"
      }}
    >
      <Box sx={{ textAlign: "center", pt: 3, pb: 1.5 }}>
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

      {/* Mobile Search Box + Suggestions */}
      <Box sx={{ px: 2, pb: 1.5 }}>
        <Box
          component="form"
          onSubmit={handleSearch}
          sx={{
            display: "flex",
            alignItems: "center",
            backgroundColor: "#FFFFFF",
            border: "1px solid #D1DAD5",
            borderRadius: 5,
            px: 1.5,
            py: 0.5,
            mb: 1
          }}
        >
          <SearchIcon sx={{ color: "#71877B", mr: 0.8, fontSize: 19 }} />
          <InputBase
            placeholder="Search products..."
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            sx={{ color: "#202C39", width: "100%", fontSize: 13 }}
          />
          {searchValue && (
            <IconButton
              size="small"
              onClick={() => setSearchValue("")}
              sx={{ p: 0.3 }}
            >
              <CloseIcon sx={{ fontSize: 16 }} />
            </IconButton>
          )}
        </Box>
        {searchValue.trim() && renderSearchSuggestions(true)}
      </Box>

      <List sx={{ flexGrow: 1 }}>
        {navigationItems.map((item) => (
          <ListItem key={item.path} disablePadding>
            <ListItemButton
              component={Link}
              to={item.path}
              onClick={handleDrawerClose}
              sx={{
                px: 3,
                py: 1.4,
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

        {/* SEARCH BAR WITH LIVE SUGGESTIONS */}

        <ClickAwayListener onClickAway={() => setShowSuggestions(false)}>
          <Box
            sx={{
              position: "relative",
              display: { xs: "none", sm: "block" }
            }}
          >
            <Box
              component="form"
              onSubmit={handleSearch}
              sx={{
                display: "flex",
                alignItems: "center",
                backgroundColor: alpha("#FFFFFF", 0.12),
                border: "1px solid",
                borderColor: showSuggestions
                  ? "#C47A5A"
                  : alpha("#FFFFFF", 0.25),
                borderRadius: 5,
                px: 1.5,
                py: 0.4,
                width: { sm: 170, md: 205, lg: 225 },
                "&:focus-within": {
                  backgroundColor: alpha("#FFFFFF", 0.2),
                  borderColor: "#D1DAD5"
                }
              }}
            >
              <SearchIcon sx={{ color: "#D1DAD5", mr: 1, fontSize: 19 }} />

              <InputBase
                placeholder="Search products..."
                value={searchValue}
                onFocus={() => setShowSuggestions(true)}
                onChange={(event) => {
                  setSearchValue(event.target.value);
                  setShowSuggestions(true);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setShowSuggestions(false);
                  }
                }}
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

              {searchValue && (
                <IconButton
                  size="small"
                  onClick={() => {
                    setSearchValue("");
                    if (location.pathname === "/product" && location.search) {
                      navigate("/product");
                    }
                  }}
                  sx={{ color: "#D1DAD5", p: 0.2 }}
                  aria-label="clear search"
                >
                  <CloseIcon sx={{ fontSize: 16 }} />
                </IconButton>
              )}
            </Box>

            {renderSearchSuggestions(false)}
          </Box>
        </ClickAwayListener>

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

      <Drawer anchor="left" open={mobileOpen} onClose={handleDrawerClose}>
        {drawerContent}
      </Drawer>
    </AppBar>
  );
}

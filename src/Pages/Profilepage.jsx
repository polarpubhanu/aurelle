
import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  Card,
  CardContent,
  CardMedia,
  Divider,
  Link as MuiLink
} from "@mui/material";
import { Link } from "react-router-dom";
import { useShop } from "../Context/ShopContext";

// IMAGE ASSETS
const assets = require.context(
  "../Assets",
  true,
  /\.(png|jpg|jpeg|webp)$/i
);

function getAsset(fileName) {
  const imagePath = assets.keys().find((path) =>
    path.toLowerCase().endsWith("/" + fileName.toLowerCase())
  );

  return imagePath ? assets(imagePath) : "";
}

function Profile() {
  const { totalCartItems, customRequests } = useShop();
  // PERSONAL INFORMATION
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  const [errors, setErrors] = useState({});
  const [showRequirements, setShowRequirements] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  // INPUT CHANGE
  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) =>
      previous[name] ? { ...previous, [name]: "" } : previous
    );

    setSuccessMessage("");
  };

  // SHOW / HIDE REQUIREMENTS
  const toggleRequirements = (field) => {
    setShowRequirements((previous) => ({
      ...previous,
      [field]: !previous[field]
    }));
  };

  // SAVE PROFILE AND VALIDATE
  const saveProfile = (event) => {
    event.preventDefault();

    const namePattern = /^[A-Za-z ]{3,}$/;
    const emailPattern =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const phonePattern = /^[0-9]{10}$/;
    const addressPattern = /^.{5,}$/;

    const newErrors = {};
    const trimmedName = profile.name.trim();
    const trimmedEmail = profile.email.trim();
    const trimmedPhone = profile.phone.trim();
    const trimmedAddress = profile.address.trim();

    if (!trimmedName) {
      newErrors.name = "Full Name is required.";
    } else if (!namePattern.test(trimmedName)) {
      newErrors.name =
        "Please enter a valid full name using letters only (min 3 characters).";
    }

    if (!trimmedEmail) {
      newErrors.email = "Email address is required.";
    } else if (!emailPattern.test(trimmedEmail)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!trimmedPhone) {
      newErrors.phone = "Phone number is required.";
    } else if (!phonePattern.test(trimmedPhone)) {
      newErrors.phone =
        "Please enter a valid 10-digit mobile number.";
    }

    if (!trimmedAddress) {
      newErrors.address = "Address is required.";
    } else if (!addressPattern.test(trimmedAddress)) {
      newErrors.address =
        "Please enter a valid address (at least 5 characters).";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccessMessage(
        "Profile details validated for " +
          trimmedName +
          "! (Demo only — no backend server is connected.)"
      );
      console.log("Profile details validated successfully.");
    } else {
      setSuccessMessage("");
    }
  };

  // CHANGE PASSWORD
  const changePasswordPrompt = () => {
    const newPass = window.prompt("Enter your new password:");

    const passwordPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}$/;

    if (newPass === null) {
      return;
    }

    if (!passwordPattern.test(newPass)) {
      window.alert(
        "Password must be at least 8 characters with one uppercase letter, one lowercase letter, and one number."
      );
    } else {
      console.log("Password change validated (demo only).");
      window.alert(
        "New password passed validation (Demo only — no backend account is connected)."
      );
    }
  };

  // REORDER PRODUCT
  const reorderProduct = (productName) => {
    console.log("Reorder clicked: " + productName);

    window.alert(
      "Opening Products page to reorder " + productName + "."
    );
  };

  // TRACK ORDER
  const trackOrder = (orderId) => {
    console.log("Tracking order: " + orderId);

    window.alert(
      "Order " +
        orderId +
        " is currently Processing and will ship soon (Demo)."
    );
  };

  // LOGOUT
  const logoutAccount = () => {
    console.log("User logged out.");
    window.alert("You have been logged out of AURELLE (Demo).");
  };

  // FORM FIELD COMPONENT
  const renderProfileField = (
    label,
    name,
    placeholder,
    requirement,
    multiline = false
  ) => (
    <Box sx={{ mb: 2.5 }}>
      <Typography
        sx={{
          color: "#202C39",
          fontWeight: "bold",
          fontSize: 15,
          mb: 0.8
        }}
      >
        {label}
      </Typography>

      <Box sx={{ position: "relative" }}>
        <TextField
          fullWidth
          name={name}
          value={profile[name]}
          onChange={handleChange}
          placeholder={placeholder}
          multiline={multiline}
          rows={multiline ? 4 : 1}
          error={Boolean(errors[name])}
          helperText={errors[name] || ""}
          sx={{
            "& .MuiOutlinedInput-root": {
              backgroundColor: "#F5F3ED",
              borderRadius: 1.5,
              "&.Mui-focused fieldset": {
                borderColor: "#71877B"
              }
            },
            "& .MuiFormHelperText-root": {
              marginLeft: 0,
              fontSize: 12
            }
          }}
        />

        <Button
          type="button"
          onClick={() => toggleRequirements(name)}
          sx={{
            color: "#C47A5A",
            textTransform: "none",
            fontSize: 12,
            px: 0,
            mt: 0.5
          }}
        >
          <span style={{ marginRight: 6, fontWeight: "bold" }}>
            ⓘ
          </span>
          {showRequirements[name]
            ? "Hide requirements"
            : "View requirements"}
        </Button>
      </Box>

      {showRequirements[name] && (
        <Box
          sx={{
            backgroundColor: "#F5F3ED",
            borderLeft: "3px solid #C47A5A",
            borderRadius: 1,
            p: 1.5,
            mt: 0.5
          }}
        >
          <Typography
            sx={{
              color: "#202C39",
              fontSize: 12,
              lineHeight: 1.6
            }}
          >
            {requirement}
          </Typography>
        </Box>
      )}
    </Box>
  );

  // ORDER DETAILS
  const orders = [
    {
      id: "ORD001",
      name: "Facewash",
      image: "facewash.png",
      amount: 199,
      status: "Delivered",
      delivered: true
    },
    {
      id: "ORD002",
      name: "Plix Shampoo",
      image: "shampoo.png",
      amount: 600,
      status: "Processing",
      delivered: false
    }
  ];

  return (
    <Box
      sx={{
        width: "100%",
        backgroundColor: "#F5F3ED",
        color: "#46515A",
        overflow: "hidden"
      }}
    >
      {/* MAIN HEADING */}

      <Box
        sx={{
          position: "relative",
          width: "100%",
          minHeight: { xs: 90, md: 120 },
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          px: 2
        }}
      >
        <Box
          component="img"
          src={getAsset("logo.png")}
          alt="AURELLE Logo"
          sx={{
            width: { xs: 55, md: 150 },
            height: { xs: 55, md: 100 },
            objectFit: "contain",
            position: "absolute",
            left: { xs: 10, md: 10 },
            mixBlendMode: "multiply",
            animation: "logoAppear 1.5s ease"
          }}
        />

        <Box sx={{ textAlign: "center" }}>
          <Typography
            sx={{
              color: "#202C39",
              fontFamily: "Georgia, serif",
              fontSize: { xs: 16, sm: 20, md: 25 },
              fontWeight: 600,
              animation: "fadeIn 1.5s ease"
            }}
          >
            Where Beauty Meets Elegance
          </Typography>

          <Typography
            sx={{
              color: "#71877B",
              mt: 0.8,
              fontSize: { xs: 11, md: 14 },
              animation: "fadeIn 1.5s ease"
            }}
          >
            Beauty That Feels Like You
          </Typography>
        </Box>

        <style>
          {`
            @keyframes logoAppear {
              from {
                opacity: 0;
                transform: translateY(25px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }

            @keyframes fadeIn {
              from {
                opacity: 0;
                transform: translateY(20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}
        </style>
      </Box>

      {/* ACCOUNT OVERVIEW */}

      <Box
        sx={{
          backgroundColor: "#202C39",
          px: { xs: 2, md: 4 },
          py: 3
        }}
      >
        <Card
          sx={{
            maxWidth: 1050,
            mx: "auto",
            p: { xs: 2, md: 3 },
            borderRadius: 3,
            backgroundColor: "#F5F3ED"
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 3,
              flexWrap: "wrap"
            }}
          >
            <Box
              sx={{
                width: 112,
                height: 112,
                borderRadius: "50%",
                overflow: "hidden",
                backgroundColor: "#F7EDE6",
                border: "2px solid #71877B",
                boxShadow: "0 2px 10px rgba(32, 44, 57, 0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0
              }}
            >
              <Box
                component="img"
                src={getAsset("logo.png")}
                alt="Member Profile"
                sx={{
                  width: "90%",
                  height: "auto",
                  objectFit: "contain",
                  display: "block"
                }}
              />
            </Box>

            <Box sx={{ flex: 1, minWidth: 220 }}>
              <Typography
                sx={{
                  color: "#202C39",
                  fontFamily: "Georgia, serif",
                  fontSize: { xs: 23, md: 28 },
                  fontWeight: 600,
                  mb: 1
                }}
              >
                MY ACCOUNT & PROFILE
              </Typography>

              <Typography sx={{ fontSize: 15, mb: 2 }}>
                Manage your personal details, track active orders and
                update your beauty preferences.
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  gap: 1.5,
                  flexWrap: "wrap"
                }}
              >
                {[
                  { text: `View Cart (${totalCartItems})`, path: "/cart" },
                  { text: "Saved Favourites", path: "/favourites" },
                  { text: "Browse Products", path: "/product" },
                  {
                    text:
                      customRequests.length > 0
                        ? `Custom Studio (${customRequests.length})`
                        : "Custom Studio",
                    path: "/customize"
                  }
                ].map((item) => (
                  <Button
                    key={item.text}
                    component={Link}
                    to={item.path}
                    variant="contained"
                    size="small"
                    sx={{
                      backgroundColor: "#71877B",
                      color: "#FFFFFF",
                      fontWeight: "bold",
                      "&:hover": {
                        backgroundColor: "#C47A5A"
                      }
                    }}
                  >
                    {item.text}
                  </Button>
                ))}
              </Box>
            </Box>
          </Box>
        </Card>
      </Box>

      <Divider sx={{ borderColor: "#E2E9E2" }} />

      {/* PERSONAL INFORMATION AND ACCOUNT SETTINGS */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "1.3fr 1fr"
          },
          gap: 3,
          p: { xs: 2, md: 3 },
          backgroundColor: "#E2E9E2",
          alignItems: "start"
        }}
      >
        {/* PERSONAL INFORMATION */}

        <Card
          sx={{
            backgroundColor: "#FFFFFF",
            borderRadius: 3,
            p: { xs: 2, md: 3 },
            boxShadow: "0 4px 12px rgba(32,44,57,0.08)"
          }}
        >
          <CardContent sx={{ p: 0 }}>
            <Typography
              sx={{
                color: "#202C39",
                fontFamily: "Georgia, serif",
                fontSize: 20,
                fontWeight: 600,
                borderBottom: "2px solid #E2E9E2",
                pb: 1.5,
                mb: 3
              }}
            >
              PERSONAL INFORMATION
            </Typography>

            <Box component="form" onSubmit={saveProfile} noValidate>
              {renderProfileField(
                "Full Name:",
                "name",
                "Enter your full name",
                "Name Requirements: Only letters and spaces, at least 3 characters (Example: Bhanu)."
              )}

              {renderProfileField(
                "Email Address:",
                "email",
                "Enter your email",
                "Email Requirements: Enter a valid email format with @ and domain (Example: bhanu@gmail.com)."
              )}

              {renderProfileField(
                "Phone Number:",
                "phone",
                "Enter your phone number",
                "Phone Requirements: Exactly 10 digits with numbers only (Example: 9876543210)."
              )}

              {renderProfileField(
                "Address:",
                "address",
                "Enter your address",
                "Address Requirements: Must contain at least 5 characters.",
                true
              )}

              <Button
                type="submit"
                variant="contained"
                sx={{
                  backgroundColor: "#C47A5A",
                  color: "#FFFFFF",
                  px: 3,
                  py: 1.2,
                  fontWeight: "bold",
                  "&:hover": {
                    backgroundColor: "#71877B"
                  }
                }}
              >
                SAVE CHANGES
              </Button>

              {successMessage && (
                <Typography
                  sx={{
                    color: "#71877B",
                    fontWeight: "bold",
                    fontSize: 14,
                    mt: 2
                  }}
                >
                  {successMessage}
                </Typography>
              )}
            </Box>
          </CardContent>
        </Card>

        {/* RIGHT SIDE */}

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2.5
          }}
        >
          {/* ACCOUNT SETTINGS */}

          <Card
            sx={{
              backgroundColor: "#FFFFFF",
              borderRadius: 3,
              p: { xs: 2, md: 3 },
              boxShadow: "0 4px 12px rgba(32,44,57,0.08)"
            }}
          >
            <Typography
              sx={{
                color: "#202C39",
                fontFamily: "Georgia, serif",
                fontSize: 20,
                fontWeight: 600,
                borderBottom: "2px solid #E2E9E2",
                pb: 1.5,
                mb: 2
              }}
            >
              ACCOUNT SETTINGS
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Button
                onClick={changePasswordPrompt}
                sx={{
                  justifyContent: "flex-start",
                  color: "#202C39",
                  borderBottom: "1px solid #E2E9E2",
                  py: 1.5
                }}
              >
                Change Password
              </Button>

              <Button
                component={Link}
                to="/favourites"
                sx={{
                  justifyContent: "flex-start",
                  color: "#202C39",
                  borderBottom: "1px solid #E2E9E2",
                  py: 1.5
                }}
              >
                Manage Favourites
              </Button>

              <Button
                component={Link}
                to="/return-policy"
                sx={{
                  justifyContent: "flex-start",
                  color: "#202C39",
                  borderBottom: "1px solid #E2E9E2",
                  py: 1.5
                }}
              >
                Returns & Cancellations
              </Button>

              <Button
                component={Link}
                to="/contact"
                sx={{
                  justifyContent: "flex-start",
                  color: "#202C39",
                  borderBottom: "1px solid #E2E9E2",
                  py: 1.5
                }}
              >
                Customer Support
              </Button>

              <Button
                onClick={logoutAccount}
                component={Link}
                to="/"
                sx={{
                  justifyContent: "flex-start",
                  color: "#C47A5A",
                  py: 1.5
                }}
              >
                Logout
              </Button>
            </Box>
          </Card>

          {/* BEAUTY PREFERENCES */}

          <Card
            sx={{
              backgroundColor: "#FFFFFF",
              borderRadius: 3,
              p: { xs: 2, md: 3 },
              boxShadow: "0 4px 12px rgba(32,44,57,0.08)"
            }}
          >
            <Typography
              sx={{
                color: "#202C39",
                fontFamily: "Georgia, serif",
                fontSize: 20,
                fontWeight: 600,
                borderBottom: "2px solid #E2E9E2",
                pb: 1.5,
                mb: 2
              }}
            >
              BEAUTY PREFERENCES
            </Typography>

            <Typography sx={{ fontSize: 14, lineHeight: 1.8, mb: 1 }}>
              <strong>Skin Focus:</strong> Hydration & Daily Sun Protection
            </Typography>

            <Typography sx={{ fontSize: 14, lineHeight: 1.8, mb: 1 }}>
              <strong>Hair Focus:</strong> Smooth & Nourishing Care
            </Typography>

            <Typography sx={{ fontSize: 14, lineHeight: 1.8 }}>
              <strong>Favourite Picks:</strong> Facewash, Plix Shampoo,
              Rose Lip Balm
            </Typography>
          </Card>
        </Box>
      </Box>

      <Divider sx={{ borderColor: "#E2E9E2" }} />

      {/* MY ORDERS */}

      <Box sx={{ py: 3 }}>
        <Typography
          sx={{
            color: "#202C39",
            fontFamily: "Georgia, serif",
            textAlign: "center",
            fontSize: 27,
            fontWeight: 600,
            mb: 3
          }}
        >
          MY ORDERS
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2, minmax(0, 1fr))"
            },
            gap: 3,
            p: { xs: 2, md: 3 },
            backgroundColor: "#202C39"
          }}
        >
          {orders.map((order) => (
            <Card
              key={order.id}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                p: 2,
                borderRadius: 3,
                backgroundColor: "#F5F3ED",
                flexWrap: "wrap"
              }}
            >
              <CardMedia
                component="img"
                image={getAsset(order.image)}
                alt={order.name}
                sx={{
                  width: 95,
                  height: 95,
                  objectFit: "cover",
                  borderRadius: 2,
                  backgroundColor: "#FFFFFF"
                }}
              />

              <Box sx={{ flex: 1, minWidth: 130 }}>
                <Typography
                  sx={{
                    color: "#71877B",
                    fontSize: 12,
                    fontWeight: "bold",
                    mb: 0.5
                  }}
                >
                  ORDER ID: {order.id}
                </Typography>

                <Typography
                  sx={{
                    color: "#202C39",
                    fontFamily: "Georgia, serif",
                    fontSize: 20,
                    fontWeight: 600
                  }}
                >
                  {order.name}
                </Typography>

                <Typography sx={{ fontSize: 14, mt: 0.5 }}>
                  Amount: ₹{order.amount}
                </Typography>

                <Typography
                  sx={{
                    color: order.delivered ? "#71877B" : "#C47A5A",
                    fontWeight: "bold",
                    fontSize: 14,
                    mt: 0.5
                  }}
                >
                  Status: {order.status}
                </Typography>
              </Box>

              {order.delivered ? (
                <Button
                  component={Link}
                  to="/product"
                  onClick={() => reorderProduct(order.name)}
                  variant="contained"
                  sx={{
                    backgroundColor: "#71877B",
                    color: "#FFFFFF",
                    "&:hover": {
                      backgroundColor: "#C47A5A"
                    }
                  }}
                >
                  ORDER AGAIN
                </Button>
              ) : (
                <Button
                  onClick={() => trackOrder(order.id)}
                  variant="contained"
                  sx={{
                    backgroundColor: "#71877B",
                    color: "#FFFFFF",
                    "&:hover": {
                      backgroundColor: "#C47A5A"
                    }
                  }}
                >
                  TRACK / HELP
                </Button>
              )}
            </Card>
          ))}
        </Box>
      </Box>

      <Divider sx={{ borderColor: "#E2E9E2" }} />

      {/* FOOTER */}

      <Box
        sx={{
          backgroundColor: "#202C39",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)"
          },
          gap: 4,
          px: { xs: 3, md: "5%" },
          py: 5
        }}
      >
        <Box>
          <Typography
            sx={{
              color: "#E2E9E2",
              fontSize: 16,
              fontWeight: "bold",
              mb: 2
            }}
          >
            AURELLE
          </Typography>

          {[
            ["About Us", "/about"],
            ["Our Team", "/team"],
            ["Careers", "/careers"],
            ["Press", "/press"],
            ["Sitemap", "/sitemap"],
            ["Investor Relations", "/investor-relations"],
            ["Magazine", "/magazine"]
          ].map(([label, path]) => (
            <MuiLink
              key={label}
              component={Link}
              to={path}
              underline="none"
              sx={{
                display: "block",
                color: "#D1DAD5",
                fontSize: 14,
                mb: 1.5,
                "&:hover": {
                  color: "#C47A5A",
                  pl: 0.5
                }
              }}
            >
              {label}
            </MuiLink>
          ))}
        </Box>

        <Box>
          <Typography
            sx={{
              color: "#E2E9E2",
              fontSize: 16,
              fontWeight: "bold",
              mb: 2
            }}
          >
            PRIVACY INFO
          </Typography>

          {[
            ["Privacy Policy", "/privacy-policy"],
            ["Terms of Use", "/terms"],
            ["Return & Cancellation Policy", "/return-policy"]
          ].map(([label, path]) => (
            <MuiLink
              key={label}
              component={Link}
              to={path}
              underline="none"
              sx={{
                display: "block",
                color: "#D1DAD5",
                fontSize: 14,
                mb: 1.5,
                "&:hover": {
                  color: "#C47A5A",
                  pl: 0.5
                }
              }}
            >
              {label}
            </MuiLink>
          ))}
        </Box>

        <Box>
          <Typography
            sx={{
              color: "#E2E9E2",
              fontSize: 16,
              fontWeight: "bold",
              mb: 2
            }}
          >
            NEED HELP?
          </Typography>

          {[
            ["FAQ's", "/faq"],
            ["Contact Us", "/contact"]
          ].map(([label, path]) => (
            <MuiLink
              key={label}
              component={Link}
              to={path}
              underline="none"
              sx={{
                display: "block",
                color: "#D1DAD5",
                fontSize: 14,
                mb: 1.5,
                "&:hover": {
                  color: "#C47A5A",
                  pl: 0.5
                }
              }}
            >
              {label}
            </MuiLink>
          ))}
        </Box>
      </Box>

      {/* COPYRIGHT */}

      <Box
        sx={{
          backgroundColor: "#71877B",
          color: "#FFFFFF",
          textAlign: "center",
          py: 2,
          transition: "0.4s",
          "&:hover": {
            backgroundColor: "#C47A5A"
          }
        }}
      >
        <Typography sx={{ fontSize: 14 }}>
          © 2026 AURELLE. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
}

export default Profile;

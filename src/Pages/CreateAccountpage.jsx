
import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  Card,
  CardMedia,
  CardContent,
  Divider
} from "@mui/material";
import { Link } from "react-router-dom";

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

function CreateAccountpage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [showRequirements, setShowRequirements] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  const namePattern = /^[A-Za-z ]{3,}$/;
  const emailPattern =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const phonePattern = /^[0-9]{10}$/;
  const passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}$/;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => {
      if (!previous[name] && !(name === "password" && previous.confirmPassword)) {
        return previous;
      }

      const updated = { ...previous, [name]: "" };
      if (name === "password" && updated.confirmPassword) {
        updated.confirmPassword = "";
      }
      return updated;
    });

    setShowRequirements((previous) =>
      previous[name] ? { ...previous, [name]: false } : previous
    );

    setSuccessMessage("");
  };

  const toggleRequirements = (field) => {
    setShowRequirements((previous) => ({
      ...previous,
      [field]: !previous[field]
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    const trimmedName = formData.fullName.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();

    if (!trimmedName) {
      newErrors.fullName = "Full Name is required.";
    } else if (!namePattern.test(trimmedName)) {
      newErrors.fullName =
        "Enter a name with at least 3 letters. Only letters and spaces are allowed.";
    }

    if (!trimmedEmail) {
      newErrors.email = "Email address is required.";
    } else if (!emailPattern.test(trimmedEmail)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!trimmedPhone) {
      newErrors.phone = "Phone number is required.";
    } else if (!phonePattern.test(trimmedPhone)) {
      newErrors.phone = "Phone number must contain exactly 10 digits.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (!passwordPattern.test(formData.password)) {
      newErrors.password =
        "Password must have at least 8 characters, one uppercase letter, one lowercase letter and one number.";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const createAccount = (event) => {
    event.preventDefault();

    if (validateForm()) {
      setSuccessMessage(
        "Welcome to AURELLE, " +
          formData.fullName.trim() +
          "! Your account details have been saved."
      );

      setErrors({});
    } else {
      setSuccessMessage("");
    }
  };

  const renderInput = (
    label,
    name,
    placeholder,
    requirement,
    type = "text"
  ) => (
    <Box sx={{ mb: 2 }}>
      <Typography
        sx={{
          color: "#202C39",
          fontWeight: 600,
          mb: 0.8
        }}
      >
        {label}
      </Typography>

      <TextField
        fullWidth
        name={name}
        type={type}
        value={formData[name]}
        onChange={handleChange}
        placeholder={placeholder}
        error={Boolean(errors[name])}
        helperText={errors[name] || ""}
        size="medium"
        sx={{
          "& .MuiOutlinedInput-root": {
            backgroundColor: "#FFFFFF",
            borderRadius: 2,
            "&.Mui-focused fieldset": {
              borderColor: "#71877B"
            }
          }
        }}
      />

      {errors[name] && (
        <Button
          onClick={() => toggleRequirements(name)}
          size="small"
          sx={{
            color: "#C47A5A",
            textTransform: "none",
            mt: 0.5,
            px: 0
          }}
        >
          <span style={{ marginRight: "7px", fontWeight: "bold" }}>ⓘ</span>
          {showRequirements[name]
            ? "Hide requirements"
            : "View requirements"}
        </Button>
      )}

      {errors[name] && showRequirements[name] && (
        <Box
          sx={{
            backgroundColor: "#E2E9E2",
            borderRadius: 2,
            p: 1.5,
            mt: 0.5
          }}
        >
          <Typography
            sx={{
              color: "#46515A",
              fontSize: "13px"
            }}
          >
            {requirement}
          </Typography>
        </Box>
      )}
    </Box>
  );

  const benefits = [
    {
      image: "faceserum'.png",
      title: "Faster Checkout",
      description:
        "Save your delivery details for quick and smooth ordering anytime."
    },
    {
      image: "lipbalm.png",
      title: "Wishlist & Favourites",
      description:
        "Keep all your favourite skincare, makeup and fragrance picks in one place."
    },
    {
      image: "sale.png",
      title: "Member Offers",
      description:
        "Stay updated on seasonal savings up to 30% off and new arrivals."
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
          minHeight: { xs: 100, md: 130 },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          px: 2,
          backgroundColor: "#F5F3ED"
        }}
      >
        <Box
          component="img"
          src={getAsset("logo.png")}
          alt="AURELLE Logo"
          sx={{
            width: { xs: 65, md: 100 },
            height: { xs: 65, md: 100 },
            objectFit: "contain",
            position: "absolute",
            left: { xs: 12, md: 35 }
          }}
        />

        <Box sx={{ textAlign: "center" }}>
          <Typography
            sx={{
              fontFamily: "Georgia, serif",
              fontSize: { xs: 23, md: 36 },
              fontWeight: 600,
              color: "#202C39",
              letterSpacing: 4
            }}
          >
            AURELLE
          </Typography>

          <Typography
            sx={{
              color: "#71877B",
              fontSize: { xs: 10, md: 14 },
              letterSpacing: 1
            }}
          >
            Where Beauty Meets Elegance
          </Typography>

          <Typography
            sx={{
              color: "#C47A5A",
              fontSize: { xs: 10, md: 13 },
              mt: 0.5
            }}
          >
            Beauty That Feels Like You
          </Typography>
        </Box>
      </Box>

      {/* PAGE INTRODUCTION */}

      <Box
        sx={{
          textAlign: "center",
          py: { xs: 4, md: 6 },
          px: 2,
          backgroundColor: "#E2E9E2"
        }}
      >
        <Typography
          sx={{
            color: "#202C39",
            fontFamily: "Georgia, serif",
            fontSize: { xs: 28, md: 38 },
            fontWeight: 600,
            mb: 1
          }}
        >
          JOIN AURELLE
        </Typography>

        <Typography sx={{ fontSize: { xs: 14, md: 16 } }}>
          Create your personal account to start your everyday beauty and
          self-care journey.
        </Typography>
      </Box>

      {/* REGISTRATION FORM AND MEMBER CARD */}

      <Box
        sx={{
          width: "100%",
          maxWidth: 1200,
          mx: "auto",
          boxSizing: "border-box",
          px: { xs: 2, md: 4 },
          py: { xs: 4, md: 7 },
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "minmax(0, 1.3fr) minmax(0, 0.7fr)"
          },
          gap: { xs: 3, md: 4 },
          alignItems: "start"
        }}
      >
        {/* CREATE ACCOUNT FORM */}

        <Card
          elevation={3}
          sx={{
            width: "100%",
            minWidth: 0,
            boxSizing: "border-box",
            borderRadius: 3,
            p: { xs: 2, md: 4 },
            backgroundColor: "#FFFFFF"
          }}
        >
          <Typography
            sx={{
              color: "#202C39",
              fontFamily: "Georgia, serif",
              fontSize: 27,
              fontWeight: 600,
              mb: 1
            }}
          >
            CREATE ACCOUNT
          </Typography>

          <Typography sx={{ color: "#71877B", mb: 3 }}>
            Create an account to enjoy your beauty shopping experience.
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <Box component="form" onSubmit={createAccount} noValidate>
            {renderInput(
              "Full Name",
              "fullName",
              "Enter your full name",
              "Name Requirements: Only letters and spaces, at least 3 characters (Example: Bhanu)."
            )}

            {renderInput(
              "Email Address",
              "email",
              "Enter your email",
              "Email Requirements: Enter a valid email format with @ and domain (Example: bhanu@gmail.com).",
              "email"
            )}

            {renderInput(
              "Phone Number",
              "phone",
              "Enter your 10-digit phone number",
              "Phone Requirements: Exactly 10 digits with numbers only (Example: 9876543210).",
              "tel"
            )}

            {renderInput(
              "Create Password",
              "password",
              "Create a password",
              "Password Requirements: Minimum 8 characters, at least 1 uppercase letter, 1 lowercase letter, and 1 number (Example: Bhanu123).",
              "password"
            )}

            {renderInput(
              "Confirm Password",
              "confirmPassword",
              "Re-enter your password",
              "Confirm Password Requirements: Must match the password entered above.",
              "password"
            )}

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 2,
                py: 1.5,
                backgroundColor: "#202C39",
                color: "#FFFFFF",
                fontWeight: 600,
                borderRadius: 2,
                "&:hover": {
                  backgroundColor: "#71877B"
                }
              }}
            >
              CREATE ACCOUNT
            </Button>

            {successMessage && (
              <Typography
                sx={{
                  color: "#71877B",
                  fontWeight: 600,
                  mt: 2,
                  textAlign: "center"
                }}
              >
                {successMessage}
              </Typography>
            )}
          </Box>

          <Divider sx={{ my: 3 }} />

          <Typography textAlign="center">
            Already have an account?{" "}
            <Link
              to="/login"
              style={{
                color: "#C47A5A",
                fontWeight: "bold",
                textDecoration: "none"
              }}
            >
              Login Here
            </Link>
          </Typography>
        </Card>

        {/* ALREADY A MEMBER */}

        <Card
          elevation={3}
          sx={{
            width: "100%",
            minWidth: 0,
            boxSizing: "border-box",
            borderRadius: 3,
            overflow: "hidden",
            backgroundColor: "#E2E9E2",
            display: "flex",
            flexDirection: "column"
          }}
        >
          <Box
            sx={{
              width: "100%",
              backgroundColor: "#F5F3ED",
              borderBottom: "3px solid #71877B",
              overflow: "hidden"
            }}
          >
            <CardMedia
              component="img"
              image={getAsset("fragrance.png")}
              alt="AURELLE Fragrance"
              sx={{
                width: "100%",
                height: { xs: 230, sm: 260, md: 280 },
                objectFit: "cover",
                objectPosition: "center",
                display: "block"
              }}
            />
          </Box>

          <CardContent
            sx={{
              p: { xs: 3, md: 3.5 },
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <Typography
              sx={{
                color: "#202C39",
                fontFamily: "Georgia, serif",
                fontSize: 25,
                fontWeight: 600,
                mb: 2
              }}
            >
              Already a Member?
            </Typography>

            <Typography sx={{ lineHeight: 1.8, mb: 3 }}>
              Sign in to view your saved beauty picks, check active orders and
              continue checkout smoothly.
            </Typography>

            <Button
              component={Link}
              to="/login"
              variant="contained"
              sx={{
                backgroundColor: "#202C39",
                color: "#FFFFFF",
                px: 3,
                py: 1.2,
                "&:hover": {
                  backgroundColor: "#71877B"
                }
              }}
            >
              ← BACK TO LOGIN
            </Button>
          </CardContent>
        </Card>
      </Box>

      {/* WHY CREATE AN ACCOUNT */}

      <Box
        sx={{
          backgroundColor: "#202C39",
          py: { xs: 4, md: 6 },
          px: { xs: 2, md: 5 }
        }}
      >
        <Typography
          sx={{
            color: "#FFFFFF",
            fontFamily: "Georgia, serif",
            fontSize: { xs: 25, md: 34 },
            textAlign: "center",
            mb: 4
          }}
        >
          WHY CREATE AN ACCOUNT?
        </Typography>

        <Box
          sx={{
            maxWidth: 1200,
            mx: "auto",
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)"
            },
            gap: 3
          }}
        >
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              sx={{
                borderRadius: 3,
                overflow: "hidden",
                backgroundColor: "#FFFFFF",
                textAlign: "center",
                height: "100%"
              }}
            >
              <CardMedia
                component="img"
                image={getAsset(benefit.image)}
                alt={benefit.title}
                sx={{
                  height: 190,
                  objectFit: "cover"
                }}
              />

              <CardContent sx={{ p: 3 }}>
                <Typography
                  sx={{
                    color: "#202C39",
                    fontSize: 20,
                    fontWeight: 600,
                    mb: 1.5
                  }}
                >
                  {benefit.title}
                </Typography>

                <Typography sx={{ color: "#46515A", lineHeight: 1.7 }}>
                  {benefit.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>

      {/* FOOTER */}

      <Box
        sx={{
          backgroundColor: "#E2E9E2",
          px: { xs: 3, md: 7 },
          pt: 5,
          pb: 2
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)"
            },
            gap: 4,
            maxWidth: 1200,
            mx: "auto"
          }}
        >
          <Box>
            <Typography
              sx={{
                color: "#202C39",
                fontSize: 20,
                fontWeight: 700,
                mb: 2
              }}
            >
              AURELLE
            </Typography>

            {[
              "About Us",
              "Our Team",
              "Careers",
              "Press",
              "Sitemap",
              "Investor Relations",
              "Magazine"
            ].map((item) => (
              <Typography key={item} sx={{ mb: 1, fontSize: 14 }}>
                {item}
              </Typography>
            ))}
          </Box>

          <Box>
            <Typography
              sx={{
                color: "#202C39",
                fontSize: 18,
                fontWeight: 700,
                mb: 2
              }}
            >
              PRIVACY INFO
            </Typography>

            {[
              "Privacy Policy",
              "Terms of Use",
              "Return & Cancellation Policy"
            ].map((item) => (
              <Typography key={item} sx={{ mb: 1, fontSize: 14 }}>
                {item}
              </Typography>
            ))}
          </Box>

          <Box>
            <Typography
              sx={{
                color: "#202C39",
                fontSize: 18,
                fontWeight: 700,
                mb: 2
              }}
            >
              NEED HELP?
            </Typography>

            {["FAQ's", "Contact Us"].map((item) => (
              <Typography key={item} sx={{ mb: 1, fontSize: 14 }}>
                {item}
              </Typography>
            ))}
          </Box>
        </Box>

        <Divider sx={{ my: 3, borderColor: "#71877B" }} />

        <Typography
          sx={{
            textAlign: "center",
            color: "#46515A",
            fontSize: 13
          }}
        >
          © 2026 AURELLE. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
}

export default CreateAccountpage;

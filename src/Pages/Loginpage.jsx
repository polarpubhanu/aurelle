
import React, { useState } from "react";

import {
  Box,
  Typography,
  Button,
  TextField,
  Card,
  CardMedia,
  CardContent,
  Paper,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Divider,
  Alert,
  Tooltip
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

import { Link } from "react-router-dom";

// IMAGE IMPORT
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

function Login() {

  // IMAGES
  const logo = getAsset("logo.png");
  const skincareImage = getAsset("skin care.png");
  const moisturizerImage = getAsset("moisture.png");
  const lipbalmImage = getAsset("lipbalm.png");
  const saleImage = getAsset("sale.png");

  // LOGIN FORM STATES
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // ERROR STATES
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // REQUIREMENT BOX STATES
  const [showEmailRequirements, setShowEmailRequirements] = useState(false);
  const [showPasswordRequirements, setShowPasswordRequirements] = useState(false);

  // SUCCESS MESSAGE
  const [successMessage, setSuccessMessage] = useState("");

  // REGULAR EXPRESSIONS
  const emailPattern =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}$/;


  // LOGIN FUNCTION
  function loginUser(event) {
    if (event) {
      event.preventDefault();
    }

    let isValid = true;
    const trimmedEmail = email.trim();

    setSuccessMessage("");

    // EMAIL VALIDATION
    if (!trimmedEmail) {
      setEmailError("Email address is required.");
      setShowEmailRequirements(true);
      isValid = false;
    } else if (!emailPattern.test(trimmedEmail)) {
      setEmailError("Please enter a valid email address.");
      setShowEmailRequirements(true);
      isValid = false;
    } else {
      setEmailError("");
      setShowEmailRequirements(false);
    }

    // PASSWORD VALIDATION
    if (!password.trim()) {
      setPasswordError("Password is required.");
      setShowPasswordRequirements(true);
      isValid = false;
    } else if (!passwordPattern.test(password)) {
      setPasswordError(
        "Password must be at least 8 characters with uppercase, lowercase and a number."
      );
      setShowPasswordRequirements(true);
      isValid = false;
    } else {
      setPasswordError("");
      setShowPasswordRequirements(false);
    }

    // SUCCESS MESSAGE
    if (isValid) {
      setSuccessMessage(
        "Login details validated for " +
          trimmedEmail +
          ". (Demo only — no backend authentication is connected.)"
      );

      console.log("Login form validated. Remember Me:", rememberMe);
    }
  }


  // FORGOT PASSWORD FUNCTION
  function forgotPasswordPrompt() {

    const resetEmail = window.prompt(
      "Enter your registered email address for password help:"
    );

    if (resetEmail === null) {
      return;
    }

    const trimmedResetEmail = resetEmail.trim();

    if (!trimmedResetEmail) {
      setEmailError("Email address is required for password help.");
      setSuccessMessage("");
    } else if (!emailPattern.test(trimmedResetEmail)) {
      setEmailError("Please enter a valid email address.");
      setSuccessMessage("");
    } else {
      console.log("Password reset prompt validated.");

      setSuccessMessage(
        "Reset email validated for " +
          trimmedResetEmail +
          ". (Demo only — no backend email service is connected.)"
      );

      setEmailError("");
    }
  }


  // TOGGLE PASSWORD VISIBILITY
  function handlePasswordVisibility() {

    setShowPassword(!showPassword);

  }


  // COMMON STYLES
  const footerLinkStyle = {
    color: "#D1DAD5",
    textDecoration: "none",
    fontSize: 14,
    display: "block",
    mb: 1.5,
    transition: "0.3s",
    "&:hover": {
      color: "#C47A5A",
      pl: 0.5
    }
  };

  const textFieldStyle = {
    "& .MuiOutlinedInput-root": {
      backgroundColor: "#F5F3ED",
      borderRadius: 1,

      "& fieldset": {
        borderColor: "#D1DAD5"
      },

      "&:hover fieldset": {
        borderColor: "#71877B"
      },

      "&.Mui-focused fieldset": {
        borderColor: "#71877B",
        borderWidth: 2
      }
    }
  };


  return (

    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#F5F3ED",
        color: "#46515A",
        overflowX: "hidden",
        boxSizing: "border-box",

        "@keyframes logoAppear": {
          from: {
            opacity: 0,
            transform: "translateY(25px)"
          },
          to: {
            opacity: 1,
            transform: "translateY(0)"
          }
        },

        "@keyframes fadeIn": {
          from: {
            opacity: 0,
            transform: "translateY(20px)"
          },
          to: {
            opacity: 1,
            transform: "translateY(0)"
          }
        }
      }}
    >

      {/* MAIN HEADING AND LOGO */}

      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: 90, sm: 120 },
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#F5F3ED"
        }}
      >

        {logo && (
          <Box
            component="img"
            src={logo}
            alt="AURELLE Logo"
            sx={{
              width: { xs: 55, sm: 150 },
              height: { xs: 55, sm: 100 },
              objectFit: "contain",
              position: "absolute",
              left: 10,
              top: { xs: 17, sm: 10 },
              animation: "logoAppear 1.5s ease"
            }}
          />
        )}

        <Box sx={{
          textAlign: "center",
          px: { xs: 6, sm: 2 }
        }}>

          <Typography
            sx={{
              color: "#202C39",
              fontFamily: "Georgia, serif",
              fontSize: { xs: 15, sm: 25 },
              animation: "fadeIn 1.5s ease"
            }}
          >
            Where Beauty Meets Elegance
          </Typography>

          <Typography
            sx={{
              color: "#71877B",
              mt: 0.5,
              fontSize: { xs: 11, sm: 16 },
              animation: "fadeIn 1.5s ease"
            }}
          >
            Beauty That Feels Like You
          </Typography>

        </Box>

      </Box>


      {/* PAGE HEADER */}

      <Box sx={{
        width: "100%",
        textAlign: "center",
        px: 2,
        py: 3
      }}>

        <Typography
          variant="h4"
          sx={{
            color: "#202C39",
            fontFamily: "Georgia, serif",
            fontWeight: "bold",
            fontSize: { xs: 23, sm: 32 },
            mb: 1
          }}
        >
          WELCOME BACK TO AURELLE
        </Typography>

        <Typography sx={{
          color: "#46515A",
          fontSize: { xs: 13, sm: 16 }
        }}>
          Sign in to access your beauty bag, saved favourites and order updates.
        </Typography>

      </Box>


      {/* LOGIN LAYOUT */}

      <Box
        sx={{
          width: "100%",
          maxWidth: 1200,
          mx: "auto",
          boxSizing: "border-box",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "minmax(0, 1fr) minmax(0, 1.1fr)"
          },
          gap: { xs: 3, md: 4 },
          px: { xs: 2, sm: 4 },
          py: 3,
          alignItems: "stretch"
        }}
      >

        {/* LEFT VISUAL CARD */}

        <Card
          sx={{
            width: "100%",
            minWidth: 0,
            boxSizing: "border-box",
            backgroundColor: "#202C39",
            color: "#FFFFFF",
            borderRadius: 3,
            overflow: "hidden",
            boxShadow: "0 6px 18px rgba(32,44,57,0.14)",
            display: "flex",
            flexDirection: "column",
            transition: "0.4s",

            "&:hover": {
              transform: "translateY(-4px)"
            }
          }}
        >

          {skincareImage && (
            <Box
              sx={{
                width: "100%",
                backgroundColor: "#F5F3ED",
                borderBottom: "3px solid #71877B",
                overflow: "hidden",
                flexShrink: 0
              }}
            >
              <CardMedia
                component="img"
                image={skincareImage}
                alt="AURELLE Beauty Experience"
                sx={{
                  width: "100%",
                  height: { xs: 220, sm: 260, md: 270 },
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block"
                }}
              />
            </Box>
          )}

          <CardContent sx={{
            p: { xs: 3, sm: 4 },
            textAlign: "center",
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center"
          }}>

            <Typography variant="h5" sx={{
              color: "#E2E9E2",
              fontFamily: "Georgia, serif",
              fontWeight: "bold",
              mb: 2
            }}>
              New to AURELLE?
            </Typography>

            <Typography sx={{
              color: "#D1DAD5",
              fontSize: 14,
              lineHeight: 1.8,
              maxWidth: 420,
              mb: 3
            }}>
              Create your free AURELLE account to save your favourite products,
              track orders easily and enjoy exclusive seasonal beauty deals.
            </Typography>

            <Button
              component={Link}
              to="/create-account"
              sx={{
                backgroundColor: "#71877B",
                color: "#FFFFFF",
                px: 3,
                py: 1.5,
                fontWeight: "bold",
                "&:hover": {
                  backgroundColor: "#C47A5A",
                  transform: "scale(1.04)"
                }
              }}
            >
              CREATE ACCOUNT →
            </Button>

          </CardContent>

        </Card>


        {/* LOGIN FORM CARD */}

        <Paper
          component="form"
          onSubmit={loginUser}
          noValidate
          elevation={3}
          sx={{
            width: "100%",
            minWidth: 0,
            boxSizing: "border-box",
            backgroundColor: "#FFFFFF",
            p: { xs: 2.5, sm: 4 },
            borderRadius: 3,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            transition: "0.4s",

            "&:hover": {
              transform: "translateY(-4px)"
            }
          }}
        >

          <Typography
            variant="h5"
            sx={{
              color: "#202C39",
              fontFamily: "Georgia, serif",
              fontWeight: "bold",
              textAlign: "center",
              mb: 1
            }}
          >
            LOGIN TO YOUR ACCOUNT
          </Typography>

          <Typography sx={{
            color: "#71877B",
            fontSize: 14,
            textAlign: "center",
            mb: 3
          }}>
            Welcome back to your beauty journey.
          </Typography>


          {/* EMAIL FIELD */}

          <Typography sx={{
            color: "#202C39",
            fontWeight: "bold",
            mb: 1
          }}>
            Email Address:
          </Typography>

          <TextField
            fullWidth
            id="login-email"
            type="text"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailError("");
              setSuccessMessage("");
            }}
            error={Boolean(emailError)}
            sx={textFieldStyle}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <Tooltip title="Click to view email requirements">
                      <IconButton
                        onClick={() =>
                          setShowEmailRequirements(!showEmailRequirements)
                        }
                        sx={{ color: "#C0392B" }}
                      >
                        <InfoOutlinedIcon />
                      </IconButton>
                    </Tooltip>
                  </InputAdornment>
                )
              }
            }}
          />

          {emailError && (
            <Typography sx={{
              color: "#C0392B",
              fontSize: 13,
              mt: 1
            }}>
              {emailError}
            </Typography>
          )}

          {showEmailRequirements && (
            <Alert
              severity="info"
              sx={{
                mt: 1,
                mb: 2,
                backgroundColor: "#F5F3ED",
                color: "#202C39",
                borderLeft: "3px solid #C47A5A",
                fontSize: 12
              }}
            >
              Email Requirements: Enter a valid email format with @ and
              domain (Example: bhanu@gmail.com).
            </Alert>
          )}

          <Box sx={{ mb: 2 }} />


          {/* PASSWORD FIELD */}

          <Typography sx={{
            color: "#202C39",
            fontWeight: "bold",
            mb: 1
          }}>
            Password:
          </Typography>

          <TextField
            fullWidth
            id="login-password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setPasswordError("");
              setSuccessMessage("");
            }}
            error={Boolean(passwordError)}
            sx={textFieldStyle}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">

                    <IconButton
                      onClick={handlePasswordVisibility}
                      edge="end"
                      sx={{ color: "#71877B" }}
                    >
                      {showPassword ? (
                        <VisibilityOffIcon />
                      ) : (
                        <VisibilityIcon />
                      )}
                    </IconButton>

                    <Tooltip title="Click to view password requirements">
                      <IconButton
                        onClick={() =>
                          setShowPasswordRequirements(!showPasswordRequirements)
                        }
                        sx={{ color: "#C0392B" }}
                      >
                        <InfoOutlinedIcon />
                      </IconButton>
                    </Tooltip>

                  </InputAdornment>
                )
              }
            }}
          />

          {passwordError && (
            <Typography sx={{
              color: "#C0392B",
              fontSize: 13,
              mt: 1
            }}>
              {passwordError}
            </Typography>
          )}

          {showPasswordRequirements && (
            <Alert
              severity="info"
              sx={{
                mt: 1,
                mb: 2,
                backgroundColor: "#F5F3ED",
                color: "#202C39",
                borderLeft: "3px solid #C47A5A",
                fontSize: 12
              }}
            >
              Password Requirements: Minimum 8 characters, at least
              1 uppercase letter, 1 lowercase letter, and 1 number
              (Example: Bhanu123).
            </Alert>
          )}

          <Box sx={{ mb: 2 }} />


          {/* REMEMBER ME AND FORGOT PASSWORD */}

          <Box sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1,
            mb: 2
          }}>

            <FormControlLabel
              control={
                <Checkbox
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  sx={{
                    color: "#71877B",
                    "&.Mui-checked": {
                      color: "#71877B"
                    }
                  }}
                />
              }
              label="Remember Me"
              sx={{
                color: "#202C39",
                "& .MuiFormControlLabel-label": {
                  fontSize: 14
                }
              }}
            />

            <Button
              onClick={forgotPasswordPrompt}
              sx={{
                color: "#C47A5A",
                fontWeight: "bold",
                textTransform: "none",
                fontSize: 14,
                "&:hover": {
                  color: "#71877B",
                  textDecoration: "underline"
                }
              }}
            >
              Forgot Password?
            </Button>

          </Box>


          {/* LOGIN BUTTON */}

          <Button
            type="submit"
            fullWidth
            sx={{
              backgroundColor: "#C47A5A",
              color: "#FFFFFF",
              py: 1.5,
              fontWeight: "bold",
              fontSize: 15,
              "&:hover": {
                backgroundColor: "#71877B",
                transform: "scale(1.02)"
              }
            }}
          >
            LOGIN
          </Button>


          {/* SUCCESS MESSAGE */}

          {successMessage && (
            <Alert
              severity="success"
              sx={{ mt: 2 }}
            >
              {successMessage}
            </Alert>
          )}


          {/* CREATE ACCOUNT LINK */}

          <Box sx={{
            textAlign: "center",
            mt: 3,
            pt: 2,
            borderTop: "1px solid #E2E9E2"
          }}>

            <Typography sx={{ fontSize: 14 }}>
              Don't have an account yet?{" "}
              <Box
                component={Link}
                to="/create-account"
                sx={{
                  color: "#C47A5A",
                  fontWeight: "bold",
                  textDecoration: "none",
                  "&:hover": {
                    color: "#71877B",
                    textDecoration: "underline"
                  }
                }}
              >
                Create Account
              </Box>
            </Typography>

          </Box>

        </Paper>

      </Box>


      <Divider sx={{ my: 3 }} />


      {/* MEMBER BENEFITS */}

      <Box sx={{
        width: "100%",
        backgroundColor: "#202C39",
        py: 4,
        px: { xs: 2, sm: 3 }
      }}>

        <Typography variant="h5" sx={{
          color: "#FFFFFF",
          textAlign: "center",
          fontFamily: "Georgia, serif",
          fontWeight: "bold",
          mb: 3
        }}>
          MEMBER BENEFITS
        </Typography>

        <Box sx={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(3, minmax(0, 1fr))"
          },
          gap: 3
        }}>

          {/* BENEFIT 1 */}

          <Card sx={{
            width: "100%",
            backgroundColor: "#F5F3ED",
            p: 2,
            borderRadius: 2,
            textAlign: "center",
            transition: "0.4s",
            "&:hover": {
              transform: "translateY(-6px)",
              boxShadow: "0 8px 18px rgba(255,255,255,0.15)"
            }
          }}>

            {moisturizerImage && (
              <CardMedia
                component="img"
                image={moisturizerImage}
                alt="Track Orders"
                sx={{
                  height: 170,
                  width: "100%",
                  objectFit: "cover",
                  borderRadius: 1
                }}
              />
            )}

            <CardContent>

              <Typography variant="h6" sx={{
                color: "#202C39",
                fontFamily: "Georgia, serif",
                fontWeight: "bold",
                mb: 1
              }}>
                Track Orders Easily
              </Typography>

              <Typography sx={{
                color: "#46515A",
                fontSize: 14,
                lineHeight: 1.6
              }}>
                View your order status, shipping progress and past purchases anytime.
              </Typography>

            </CardContent>

          </Card>


          {/* BENEFIT 2 */}

          <Card sx={{
            width: "100%",
            backgroundColor: "#F5F3ED",
            p: 2,
            borderRadius: 2,
            textAlign: "center",
            transition: "0.4s",
            "&:hover": {
              transform: "translateY(-6px)",
              boxShadow: "0 8px 18px rgba(255,255,255,0.15)"
            }
          }}>

            {lipbalmImage && (
              <CardMedia
                component="img"
                image={lipbalmImage}
                alt="Save Favourites"
                sx={{
                  height: 170,
                  width: "100%",
                  objectFit: "cover",
                  borderRadius: 1
                }}
              />
            )}

            <CardContent>

              <Typography variant="h6" sx={{
                color: "#202C39",
                fontFamily: "Georgia, serif",
                fontWeight: "bold",
                mb: 1
              }}>
                Save Your Favourites
              </Typography>

              <Typography sx={{
                color: "#46515A",
                fontSize: 14,
                lineHeight: 1.6
              }}>
                Bookmark your favourite skincare, makeup and fragrance picks.
              </Typography>

            </CardContent>

          </Card>


          {/* BENEFIT 3 */}

          <Card sx={{
            width: "100%",
            backgroundColor: "#F5F3ED",
            p: 2,
            borderRadius: 2,
            textAlign: "center",
            transition: "0.4s",
            "&:hover": {
              transform: "translateY(-6px)",
              boxShadow: "0 8px 18px rgba(255,255,255,0.15)"
            }
          }}>

            {saleImage && (
              <CardMedia
                component="img"
                image={saleImage}
                alt="Exclusive Deals"
                sx={{
                  height: 170,
                  width: "100%",
                  objectFit: "cover",
                  borderRadius: 1
                }}
              />
            )}

            <CardContent>

              <Typography variant="h6" sx={{
                color: "#202C39",
                fontFamily: "Georgia, serif",
                fontWeight: "bold",
                mb: 1
              }}>
                Exclusive Beauty Deals
              </Typography>

              <Typography sx={{
                color: "#46515A",
                fontSize: 14,
                lineHeight: 1.6
              }}>
                Enjoy early access to seasonal savings up to 30% off.
              </Typography>

            </CardContent>

          </Card>

        </Box>

      </Box>


      <Divider />


      {/* FOOTER */}

      <Box
        component="footer"
        sx={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(3, minmax(0, 1fr))"
          },
          gap: 4,
          px: "5%",
          py: 5,
          backgroundColor: "#202C39"
        }}
      >

        {/* AURELLE */}

        <Box>

          <Typography variant="h6" sx={{
            color: "#E2E9E2",
            mb: 2,
            fontWeight: "bold"
          }}>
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
          ].map(([name, path]) => (

            <Typography
              key={name}
              component={Link}
              to={path}
              sx={footerLinkStyle}
            >
              {name}
            </Typography>

          ))}

        </Box>


        {/* PRIVACY INFO */}

        <Box>

          <Typography variant="h6" sx={{
            color: "#E2E9E2",
            mb: 2,
            fontWeight: "bold"
          }}>
            PRIVACY INFO
          </Typography>

          {[
            ["Privacy Policy", "/privacy-policy"],
            ["Terms of Use", "/terms"],
            ["Return & Cancellation Policy", "/return-policy"]
          ].map(([name, path]) => (

            <Typography
              key={name}
              component={Link}
              to={path}
              sx={footerLinkStyle}
            >
              {name}
            </Typography>

          ))}

        </Box>


        {/* NEED HELP */}

        <Box>

          <Typography variant="h6" sx={{
            color: "#E2E9E2",
            mb: 2,
            fontWeight: "bold"
          }}>
            NEED HELP?
          </Typography>

          {[
            ["FAQ's", "/faq"],
            ["Contact Us", "/contact"]
          ].map(([name, path]) => (

            <Typography
              key={name}
              component={Link}
              to={path}
              sx={footerLinkStyle}
            >
              {name}
            </Typography>

          ))}

        </Box>

      </Box>


      {/* COPYRIGHT */}

      <Box sx={{
        width: "100%",
        color: "#FFFFFF",
        textAlign: "center",
        backgroundColor: "#71877B",
        py: 2,
        transition: "0.4s",
        "&:hover": {
          backgroundColor: "#C47A5A"
        }
      }}>

        <Typography sx={{ fontSize: 14 }}>
          © 2026 AURELLE. All Rights Reserved.
        </Typography>

      </Box>

    </Box>

  );

}

export default Login;

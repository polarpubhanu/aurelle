
import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardMedia,
  TextField,
  Stack,
  Divider
} from "@mui/material";
import { Link } from "react-router-dom";

// IMAGE ASSETS
const assets = require.context("../Assets", true, /\.(png|jpg|jpeg|webp)$/i);

function getAsset(fileName) {
  const imagePath = assets.keys().find((path) =>
    path.toLowerCase().endsWith("/" + fileName.toLowerCase())
  );

  return imagePath ? assets(imagePath) : "";
}

function Contactpage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({});
  const [showRequirements, setShowRequirements] = useState({});
  const [success, setSuccess] = useState("");

  const toggleRequirements = (field) => {
    setShowRequirements((previous) => ({
      ...previous,
      [field]: !previous[field]
    }));
  };

  const submitContactForm = (event) => {
    if (event) {
      event.preventDefault();
    }

    const namePattern = /^[A-Za-z ]{3,}$/;
    const emailPattern =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const messagePattern = /^.{10,}$/;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    let newErrors = {};

    if (!trimmedName) {
      newErrors.name = "Full Name is required.";
    } else if (!namePattern.test(trimmedName)) {
      newErrors.name =
        "Please enter a valid name using letters only (min 3 characters).";
    }

    if (!trimmedEmail) {
      newErrors.email = "Email address is required.";
    } else if (!emailPattern.test(trimmedEmail)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!trimmedMessage) {
      newErrors.message = "Message is required.";
    } else if (!messagePattern.test(trimmedMessage)) {
      newErrors.message =
        "Please enter a message of at least 10 characters.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccess(
        "Thank you, " +
          trimmedName +
          "! Your message has been received by our beauty support team."
      );
    } else {
      setSuccess("");
    }
  };

  const contactField = (
    label,
    value,
    setValue,
    placeholder,
    error,
    field,
    requirement,
    multiline = false
  ) => (
    <Box sx={{ mb: 2 }}>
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

      <Stack direction="row" spacing={1} alignItems="flex-start">
        <TextField
          fullWidth
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            if (error) {
              setErrors((previous) => ({ ...previous, [field]: "" }));
              setShowRequirements((previous) => ({
                ...previous,
                [field]: false
              }));
            }
            setSuccess("");
          }}
          placeholder={placeholder}
          multiline={multiline}
          minRows={multiline ? 5 : 1}
          error={Boolean(error)}
          sx={{
            "& .MuiOutlinedInput-root": {
              backgroundColor: "#F5F3ED",
              borderRadius: "6px",
              fontSize: 14,
              "& fieldset": {
                borderColor: error ? "#C0392B" : "#D1DAD5"
              },
              "&:hover fieldset": {
                borderColor: "#71877B"
              },
              "&.Mui-focused fieldset": {
                borderColor: "#71877B"
              }
            }
          }}
        />

        {requirement && error && (
          <Button
            onClick={() => toggleRequirements(field)}
            sx={{
              minWidth: 32,
              width: 32,
              height: 32,
              mt: 1,
              border: "1.5px solid #C0392B",
              borderRadius: "50%",
              color: "#C0392B",
              fontWeight: "bold",
              fontSize: 15,
              p: 0,
              "&:hover": {
                backgroundColor: "#C0392B",
                color: "#FFFFFF"
              }
            }}
            title="Click to view requirements"
          >
            !
          </Button>
        )}
      </Stack>

      {error && (
        <Typography
          sx={{
            color: "#C0392B",
            fontSize: 13,
            mt: 0.5
          }}
        >
          {error}
        </Typography>
      )}

      {requirement && error && showRequirements[field] && (
        <Box
          sx={{
            backgroundColor: "#F5F3ED",
            borderLeft: "3px solid #C47A5A",
            color: "#202C39",
            fontSize: 12,
            p: 1.5,
            mt: 1,
            borderRadius: "4px",
            lineHeight: 1.5
          }}
        >
          {requirement}
        </Box>
      )}
    </Box>
  );

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#F5F3ED",
        color: "#46515A",
        fontFamily: "Arial, sans-serif",
        overflowX: "hidden"
      }}
    >
      {/* MAIN HEADING */}

      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: 90, md: 120 },
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#F5F3ED",
          overflow: "hidden"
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
            left: { xs: 5, md: 10 },
            top: { xs: 17, md: 10 },
            animation: "logoAppear 1.5s ease"
          }}
        />

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            px: { xs: 7, md: 2 }
          }}
        >
          <Typography
            component="h2"
            sx={{
              color: "#202C39",
              fontFamily: "Georgia, serif",
              fontSize: { xs: 15, sm: 20, md: 25 },
              fontWeight: "bold",
              m: 0,
              animation: "fadeIn 1.5s ease"
            }}
          >
            Where Beauty Meets Elegance
          </Typography>

          <Typography
            component="p"
            sx={{
              color: "#71877B",
              mt: 0.5,
              mb: 0,
              fontSize: { xs: 11, md: 14 },
              animation: "fadeIn 1.5s ease"
            }}
          >
            Beauty That Feels Like You
          </Typography>
        </Box>
      </Box>

      {/* CONTACT BANNER */}

      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: 230, sm: 260, md: 300 },
          overflow: "hidden"
        }}
      >
        <Box
          component="img"
          src={getAsset("skin care.png")}
          alt="AURELLE Customer Support"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block"
          }}
        />

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(32, 44, 57, 0.5)"
          }}
        />

        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            width: "85%",
            color: "#FFFFFF",
            textShadow: "2px 2px 6px #202C39"
          }}
        >
          <Typography
            component="h1"
            sx={{
              color: "#FFFFFF",
              fontFamily: "Georgia, serif",
              fontSize: { xs: 26, sm: 32, md: 38 },
              fontWeight: "bold",
              mb: 1
            }}
          >
            CONTACT US
          </Typography>

          <Typography
            component="p"
            sx={{
              color: "#FFFFFF",
              fontSize: { xs: 13, md: 17 }
            }}
          >
            Have a question about our products or your order? We would love to hear from you.
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ borderColor: "#E2E9E2", my: 2 }} />

      {/* CONTACT GRID */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "minmax(0, 1fr) minmax(0, 1.2fr)"
          },
          gap: { xs: 2, md: 3 },
          p: { xs: 2, md: 3 },
          backgroundColor: "#E2E9E2",
          alignItems: "start",
          width: "100%",
          boxSizing: "border-box"
        }}
      >
        {/* LEFT CONTACT INFORMATION */}

        <Box>
          <Card
            sx={{
              backgroundColor: "#FFFFFF",
              p: { xs: 2, md: 2.5 },
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(32,44,57,0.08)",
              mb: 2.5
            }}
          >
            <CardMedia
              component="img"
              image={getAsset("fragrance.png")}
              alt="AURELLE Studio"
              sx={{
                width: "100%",
                height: { xs: 180, md: 210 },
                objectFit: "cover",
                borderRadius: "8px",
                mb: 2
              }}
            />

            <Typography
              component="h3"
              sx={{
                color: "#202C39",
                fontFamily: "Georgia, serif",
                fontSize: 22,
                fontWeight: "bold",
                mb: 1.5
              }}
            >
              GET IN TOUCH
            </Typography>

            <Typography sx={{ fontSize: 15, lineHeight: 1.7, mb: 1 }}>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:support@aurelle.com"
                style={{ color: "#71877B" }}
              >
                support@aurelle.com
              </a>
            </Typography>

            <Typography sx={{ fontSize: 15, lineHeight: 1.7, mb: 1 }}>
              <strong>Customer Support:</strong> Monday to Saturday, 9:00 AM - 8:00 PM (IST)
            </Typography>

            <Typography sx={{ fontSize: 15, lineHeight: 1.7 }}>
              <strong>Studio Address:</strong> AURELLE Beauty House, Bengaluru, India
            </Typography>
          </Card>

          {/* MINI INFORMATION CARDS */}

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))"
              },
              gap: 2
            }}
          >
            <Card
              sx={{
                backgroundColor: "#202C39",
                color: "#FFFFFF",
                p: 2.5,
                borderRadius: "10px"
              }}
            >
              <Typography
                component="h4"
                sx={{
                  color: "#E2E9E2",
                  fontFamily: "Georgia, serif",
                  fontSize: 17,
                  fontWeight: "bold",
                  mb: 1
                }}
              >
                Order Help
              </Typography>

              <Typography
                sx={{
                  color: "#D1DAD5",
                  fontSize: 13,
                  lineHeight: 1.5,
                  mb: 2
                }}
              >
                Need help tracking an order or managing a return?
              </Typography>

              <Typography
                component={Link}
                to="/return-policy"
                sx={{
                  color: "#C47A5A",
                  textDecoration: "none",
                  fontWeight: "bold",
                  fontSize: 13,
                  "&:hover": {
                    color: "#FFFFFF",
                    textDecoration: "underline"
                  }
                }}
              >
                View Return Policy →
              </Typography>
            </Card>

            <Card
              sx={{
                backgroundColor: "#202C39",
                color: "#FFFFFF",
                p: 2.5,
                borderRadius: "10px"
              }}
            >
              <Typography
                component="h4"
                sx={{
                  color: "#E2E9E2",
                  fontFamily: "Georgia, serif",
                  fontSize: 17,
                  fontWeight: "bold",
                  mb: 1
                }}
              >
                Quick Answers
              </Typography>

              <Typography
                sx={{
                  color: "#D1DAD5",
                  fontSize: 13,
                  lineHeight: 1.5,
                  mb: 2
                }}
              >
                Browse answers to common shopping questions.
              </Typography>

              <Typography
                component={Link}
                to="/faq"
                sx={{
                  color: "#C47A5A",
                  textDecoration: "none",
                  fontWeight: "bold",
                  fontSize: 13,
                  "&:hover": {
                    color: "#FFFFFF",
                    textDecoration: "underline"
                  }
                }}
              >
                Visit FAQ's →
              </Typography>
            </Card>
          </Box>

          <Card
            sx={{
              backgroundColor: "#202C39",
              color: "#FFFFFF",
              p: 2.5,
              mt: 2,
              borderRadius: "10px",
              borderLeft: "4px solid #C47A5A"
            }}
          >
            <Typography
              component="h4"
              sx={{
                color: "#E2E9E2",
                fontFamily: "Georgia, serif",
                fontSize: 17,
                fontWeight: "bold",
                mb: 0.8
              }}
            >
              Custom Colours, Photos &amp; Gift Add-Ons
            </Typography>
            <Typography
              sx={{
                color: "#D1DAD5",
                fontSize: 13,
                lineHeight: 1.5,
                mb: 1.5
              }}
            >
              Want an unlisted shade, photo printed on product parts, or extra
              add-ons? Design it live in our Custom Studio.
            </Typography>
            <Typography
              component={Link}
              to="/customize"
              sx={{
                color: "#C47A5A",
                textDecoration: "none",
                fontWeight: "bold",
                fontSize: 13,
                "&:hover": {
                  color: "#FFFFFF",
                  textDecoration: "underline"
                }
              }}
            >
              Open Custom Studio →
            </Typography>
          </Card>
        </Box>

        {/* RIGHT CONTACT FORM */}

        <Card
          component="form"
          onSubmit={submitContactForm}
          noValidate
          sx={{
            backgroundColor: "#FFFFFF",
            p: { xs: 2, sm: 3.5 },
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(32,44,57,0.1)",
            width: "100%",
            boxSizing: "border-box"
          }}
        >
          <Typography
            component="h2"
            sx={{
              color: "#202C39",
              fontFamily: "Georgia, serif",
              fontSize: { xs: 21, md: 24 },
              fontWeight: "bold",
              mb: 1
            }}
          >
            SEND US A MESSAGE
          </Typography>

          <Typography
            sx={{
              color: "#71877B",
              fontSize: 14,
              mb: 3
            }}
          >
            Fill out the details below and our beauty support team will reply soon.
          </Typography>

          {contactField(
            "Full Name:",
            name,
            setName,
            "Enter your name",
            errors.name,
            "name",
            "Name Requirements: Only letters and spaces, at least 3 characters (Example: Bhanu)."
          )}

          {contactField(
            "Email Address:",
            email,
            setEmail,
            "Enter your email",
            errors.email,
            "email",
            "Email Requirements: Enter a valid email format with @ and domain (Example: bhanu@gmail.com)."
          )}

          <Box sx={{ mb: 2 }}>
            <Typography
              sx={{
                color: "#202C39",
                fontWeight: "bold",
                fontSize: 15,
                mb: 0.8
              }}
            >
              Subject:
            </Typography>

            <TextField
              fullWidth
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              placeholder="Enter subject"
              sx={{
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "#F5F3ED",
                  borderRadius: "6px",
                  fontSize: 14,
                  "& fieldset": {
                    borderColor: "#D1DAD5"
                  },
                  "&:hover fieldset": {
                    borderColor: "#71877B"
                  }
                }
              }}
            />
          </Box>

          {contactField(
            "Your Message:",
            message,
            setMessage,
            "Write your message",
            errors.message,
            "message",
            "Message Requirements: Must contain at least 10 characters.",
            true
          )}

          <Button
            type="submit"
            variant="contained"
            sx={{
              backgroundColor: "#C47A5A",
              color: "#FFFFFF",
              px: 3.5,
              py: 1.5,
              fontSize: 15,
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: "#71877B",
                transform: "scale(1.03)"
              }
            }}
          >
            Send Message
          </Button>

          {success && (
            <Typography
              sx={{
                color: "#71877B",
                fontSize: 14,
                fontWeight: "bold",
                textAlign: "center",
                mt: 2
              }}
            >
              {success}
            </Typography>
          )}
        </Card>
      </Box>

      <Divider sx={{ borderColor: "#E2E9E2", my: 2 }} />

      {/* FOOTER */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(3, minmax(0, 1fr))"
          },
          gap: 4,
          px: { xs: 3, md: "5%" },
          py: 5,
          backgroundColor: "#202C39"
        }}
      >
        <Box>
          <Typography
            component="h3"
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
            <Typography
              key={label}
              component={Link}
              to={path}
              sx={{
                display: "block",
                color: "#D1DAD5",
                textDecoration: "none",
                fontSize: 14,
                mb: 1.5,
                "&:hover": {
                  color: "#C47A5A",
                  pl: 0.5
                }
              }}
            >
              {label}
            </Typography>
          ))}
        </Box>

        <Box>
          <Typography
            component="h3"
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
            <Typography
              key={label}
              component={Link}
              to={path}
              sx={{
                display: "block",
                color: "#D1DAD5",
                textDecoration: "none",
                fontSize: 14,
                mb: 1.5,
                "&:hover": {
                  color: "#C47A5A"
                }
              }}
            >
              {label}
            </Typography>
          ))}
        </Box>

        <Box>
          <Typography
            component="h3"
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
            <Typography
              key={label}
              component={Link}
              to={path}
              sx={{
                display: "block",
                color: "#D1DAD5",
                textDecoration: "none",
                fontSize: 14,
                mb: 1.5,
                "&:hover": {
                  color: "#C47A5A"
                }
              }}
            >
              {label}
            </Typography>
          ))}
        </Box>
      </Box>

      {/* COPYRIGHT */}

      <Box
        sx={{
          backgroundColor: "#71877B",
          color: "#FFFFFF",
          textAlign: "center",
          p: 2,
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

      {/* ANIMATIONS */}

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
  );
}

export default Contactpage;

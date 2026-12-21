import React, { useMemo, useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  Card,
  Stack,
  Divider,
  Alert,
  InputAdornment,
  IconButton,
  LinearProgress
} from "@mui/material";
import LockResetIcon from "@mui/icons-material/LockReset";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ScheduleIcon from "@mui/icons-material/Schedule";
import { Link, useLocation } from "react-router-dom";
import Footer from "../Components/Footer";

const COOLDOWN_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

export default function ChangePasswordpage() {
  const location = useLocation();
  const isForgotMode = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return params.get("mode") === "forgot";
  }, [location.search]);

  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [changedAt, setChangedAt] = useState(null);

  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const passwordRules = useMemo(() => {
    const sameAsCurrent =
      !isForgotMode &&
      currentPassword.length > 0 &&
      newPassword.length > 0 &&
      newPassword === currentPassword;

    return [
      {
        label: "At least 8 characters",
        ok: newPassword.length >= 8
      },
      {
        label: "One uppercase letter (A-Z)",
        ok: /[A-Z]/.test(newPassword)
      },
      {
        label: "One lowercase letter (a-z)",
        ok: /[a-z]/.test(newPassword)
      },
      {
        label: "One number (0-9)",
        ok: /[0-9]/.test(newPassword)
      },
      {
        label: "One special character (! @ # $ % & *)",
        ok: /[^A-Za-z0-9\s]/.test(newPassword)
      },
      {
        label: "No spaces allowed",
        ok: newPassword.length > 0 && !/\s/.test(newPassword)
      },
      {
        label: "Different from current password",
        ok: newPassword.length > 0 && !sameAsCurrent
      },
      {
        label: "Matches confirm password",
        ok: confirmPassword.length > 0 && newPassword === confirmPassword
      }
    ];
  }, [newPassword, confirmPassword, currentPassword, isForgotMode]);

  const passedCount = passwordRules.filter((r) => r.ok).length;
  const strengthPercent = Math.round((passedCount / passwordRules.length) * 100);
  const strengthLabel =
    passedCount <= 3 ? "Weak" : passedCount <= 6 ? "Medium" : "Strong";
  const strengthColor =
    passedCount <= 3 ? "#C0392B" : passedCount <= 6 ? "#C47A5A" : "#71877B";

  const allRulesPassed = passwordRules.every((r) => r.ok);

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (isForgotMode) {
      if (!email.trim()) {
        setError("Please enter your email address.");
        return;
      }
      if (!emailPattern.test(email.trim())) {
        setError("Please enter a valid email address.");
        return;
      }
    } else if (!currentPassword.trim()) {
      setError("Please enter your current password.");
      return;
    }

    if (!allRulesPassed) {
      setError("Please make sure your new password meets all rules below.");
      return;
    }

    setChangedAt(Date.now());
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#F5F3ED",
        color: "#46515A",
        display: "flex",
        flexDirection: "column"
      }}
    >
      {/* Header Banner */}
      <Box
        sx={{
          backgroundColor: "#202C39",
          color: "#FFFFFF",
          py: { xs: 4, md: 5 },
          px: 2,
          textAlign: "center"
        }}
      >
        <LockResetIcon sx={{ fontSize: 40, color: "#C47A5A", mb: 1 }} />
        <Typography
          component="h1"
          sx={{
            fontFamily: "Georgia, serif",
            fontSize: { xs: 25, md: 34 },
            fontWeight: "bold",
            mb: 0.8
          }}
        >
          {isForgotMode ? "Reset Password" : "Change Password"}
        </Typography>
        <Typography sx={{ color: "#D1DAD5", fontSize: { xs: 13.5, md: 15 } }}>
          Choose a strong new password for your AURELLE account.
        </Typography>
      </Box>

      {/* Main Card */}
      <Box
        sx={{
          flexGrow: 1,
          width: "100%",
          maxWidth: 640,
          mx: "auto",
          px: { xs: 2, sm: 3 },
          py: 4
        }}
      >
        <Button
          component={Link}
          to={isForgotMode ? "/login" : "/profile"}
          startIcon={<ArrowBackIcon />}
          sx={{
            color: "#202C39",
            fontWeight: "bold",
            mb: 2,
            textTransform: "none",
            "&:hover": { color: "#C47A5A" }
          }}
        >
          Back to {isForgotMode ? "Login" : "Profile"}
        </Button>

        <Card
          sx={{
            p: { xs: 2.5, sm: 4 },
            borderRadius: 3,
            backgroundColor: "#FFFFFF",
            border: "1px solid #D1DAD5",
            boxShadow: "0 6px 18px rgba(32,44,57,0.08)"
          }}
        >
          {changedAt ? (
            <Box sx={{ textAlign: "center", py: 2 }}>
              <CheckCircleIcon
                sx={{ fontSize: 56, color: "#71877B", mb: 1.5 }}
              />
              <Typography
                sx={{
                  fontFamily: "Georgia, serif",
                  fontSize: 23,
                  fontWeight: "bold",
                  color: "#202C39",
                  mb: 1
                }}
              >
                Password Updated
              </Typography>
              <Typography sx={{ fontSize: 14.5, color: "#46515A", mb: 2 }}>
                Updated on <strong>{formatDate(changedAt)}</strong>. You can
                change your password again after{" "}
                <strong>{COOLDOWN_DAYS} days</strong> (
                <strong>{formatDate(changedAt + COOLDOWN_DAYS * DAY_MS)}</strong>
                ).
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  flexWrap: "wrap",
                  gap: 1.5,
                  justifyContent: "center",
                  mt: 3
                }}
              >
                <Button
                  component={Link}
                  to="/profile"
                  variant="contained"
                  sx={{
                    backgroundColor: "#71877B",
                    color: "#FFFFFF",
                    fontWeight: "bold",
                    px: 3,
                    "&:hover": { backgroundColor: "#202C39" }
                  }}
                >
                  Go to Profile
                </Button>
                <Button
                  component={Link}
                  to="/login"
                  variant="outlined"
                  sx={{
                    borderColor: "#202C39",
                    color: "#202C39",
                    fontWeight: "bold",
                    px: 3
                  }}
                >
                  Go to Login
                </Button>
              </Box>
            </Box>
          ) : (
            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{
                  p: 1.5,
                  mb: 2.5,
                  borderRadius: 2,
                  backgroundColor: "#F5F3ED",
                  borderLeft: "4px solid #C47A5A"
                }}
              >
                <ScheduleIcon sx={{ color: "#C47A5A", fontSize: 20 }} />
                <Typography sx={{ fontSize: 13, color: "#202C39" }}>
                  For safety, a password can only be changed once every{" "}
                  <strong>{COOLDOWN_DAYS} days</strong>.
                </Typography>
              </Stack>

              <Stack spacing={2}>
                {isForgotMode ? (
                  <TextField
                    fullWidth
                    size="small"
                    label="Registered Email Address"
                    placeholder="example@gmail.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    sx={{ backgroundColor: "#F5F3ED" }}
                  />
                ) : (
                  <TextField
                    fullWidth
                    size="small"
                    label="Current Password"
                    type={showCurrent ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => {
                      setCurrentPassword(e.target.value);
                      setError("");
                    }}
                    sx={{ backgroundColor: "#F5F3ED" }}
                    slotProps={{
                      input: {
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowCurrent(!showCurrent)}
                              edge="end"
                            >
                              {showCurrent ? (
                                <VisibilityOffIcon />
                              ) : (
                                <VisibilityIcon />
                              )}
                            </IconButton>
                          </InputAdornment>
                        )
                      }
                    }}
                  />
                )}

                <TextField
                  fullWidth
                  size="small"
                  label="New Password"
                  type={showNew ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    setError("");
                  }}
                  sx={{ backgroundColor: "#F5F3ED" }}
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowNew(!showNew)}
                            edge="end"
                          >
                            {showNew ? (
                              <VisibilityOffIcon />
                            ) : (
                              <VisibilityIcon />
                            )}
                          </IconButton>
                        </InputAdornment>
                      )
                    }
                  }}
                />

                {/* Strength Bar */}
                <Box>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    sx={{ mb: 0.5 }}
                  >
                    <Typography sx={{ fontSize: 12, color: "#46515A" }}>
                      Password strength
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: 12,
                        fontWeight: "bold",
                        color: strengthColor
                      }}
                    >
                      {strengthLabel}
                    </Typography>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={strengthPercent}
                    sx={{
                      height: 7,
                      borderRadius: 4,
                      backgroundColor: "#E2E9E2",
                      "& .MuiLinearProgress-bar": {
                        backgroundColor: strengthColor,
                        borderRadius: 4
                      }
                    }}
                  />
                </Box>

                <TextField
                  fullWidth
                  size="small"
                  label="Confirm New Password"
                  type={showConfirm ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setError("");
                  }}
                  sx={{ backgroundColor: "#F5F3ED" }}
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowConfirm(!showConfirm)}
                            edge="end"
                          >
                            {showConfirm ? (
                              <VisibilityOffIcon />
                            ) : (
                              <VisibilityIcon />
                            )}
                          </IconButton>
                        </InputAdornment>
                      )
                    }
                  }}
                />
              </Stack>

              {/* Password Rules */}
              <Box
                sx={{
                  mt: 2.5,
                  p: 2,
                  borderRadius: 2,
                  backgroundColor: "#F5F3ED",
                  border: "1px solid #D1DAD5"
                }}
              >
                <Typography
                  sx={{
                    fontWeight: "bold",
                    fontSize: 13,
                    color: "#202C39",
                    mb: 1
                  }}
                >
                  Password Rules
                </Typography>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                    gap: 0.7
                  }}
                >
                  {passwordRules.map((rule) => (
                    <Stack
                      key={rule.label}
                      direction="row"
                      spacing={0.7}
                      alignItems="center"
                    >
                      {rule.ok ? (
                        <CheckCircleIcon
                          sx={{ fontSize: 16, color: "#71877B" }}
                        />
                      ) : (
                        <CancelIcon sx={{ fontSize: 16, color: "#C0392B" }} />
                      )}
                      <Typography
                        sx={{
                          fontSize: 12,
                          color: rule.ok ? "#202C39" : "#46515A"
                        }}
                      >
                        {rule.label}
                      </Typography>
                    </Stack>
                  ))}
                </Box>
                <Divider sx={{ my: 1.2, borderColor: "#D1DAD5" }} />
                <Typography sx={{ fontSize: 11.5, color: "#71877B" }}>
                  You can update your password once every {COOLDOWN_DAYS} days.
                </Typography>
              </Box>

              {error && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {error}
                </Alert>
              )}

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  mt: 2.5,
                  backgroundColor: "#C47A5A",
                  color: "#FFFFFF",
                  fontWeight: "bold",
                  py: 1.3,
                  "&:hover": { backgroundColor: "#202C39" }
                }}
              >
                {isForgotMode ? "Reset Password" : "Update Password"}
              </Button>
            </Box>
          )}
        </Card>
      </Box>

      <Footer />
    </Box>
  );
}

import React, { useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Link } from "react-router-dom";
import Footer from "../Components/Footer";
import { infoPages } from "../data/infoPages";

const assets = require.context("../Assets", true, /\.(png|jpg|jpeg|webp)$/i);

function getAsset(fileName) {
  const imagePath = assets.keys().find((path) =>
    path.toLowerCase().endsWith("/" + fileName.toLowerCase())
  );

  return imagePath ? assets(imagePath) : "";
}

function InfoPage({ pageKey }) {
  const page = infoPages[pageKey];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pageKey]);

  if (!page) {
    return null;
  }

  const gridCols =
    page.cardsColumns === 2
      ? { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" }
      : {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          md: "repeat(3, minmax(0, 1fr))"
        };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#F5F3ED",
        color: "#46515A",
        overflowX: "hidden",
        boxSizing: "border-box"
      }}
    >
      {/* BRAND HEADER */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          minHeight: { xs: 90, md: 120 },
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#F5F3ED",
          px: 2,
          boxSizing: "border-box"
        }}
      >
        <Box
          component="img"
          src={getAsset("logo.png")}
          alt="AURELLE Logo"
          sx={{
            width: { xs: 55, md: 130 },
            height: { xs: 55, md: 95 },
            objectFit: "contain",
            position: "absolute",
            left: { xs: 8, md: 16 }
          }}
        />

        <Box sx={{ textAlign: "center", px: { xs: 7, md: 2 } }}>
          <Typography
            sx={{
              color: "#202C39",
              fontFamily: "Georgia, serif",
              fontSize: { xs: 15, sm: 20, md: 25 },
              fontWeight: 600
            }}
          >
            Where Beauty Meets Elegance
          </Typography>

          <Typography
            sx={{
              color: "#71877B",
              mt: 0.5,
              fontSize: { xs: 11, md: 14 }
            }}
          >
            Beauty That Feels Like You
          </Typography>
        </Box>
      </Box>

      {/* PAGE HERO */}
      <Box
        sx={{
          backgroundColor: "#202C39",
          color: "#FFFFFF",
          textAlign: "center",
          py: { xs: 5, md: 7 },
          px: { xs: 2, md: 4 },
          boxSizing: "border-box"
        }}
      >
        <Typography
          sx={{
            color: "#C47A5A",
            fontSize: 12,
            fontWeight: "bold",
            letterSpacing: 2,
            mb: 1.5
          }}
        >
          {page.eyebrow}
        </Typography>

        <Typography
          component="h1"
          sx={{
            fontFamily: "Georgia, serif",
            fontSize: { xs: 26, sm: 34, md: 42 },
            fontWeight: "bold",
            mb: 2
          }}
        >
          {page.title}
        </Typography>

        <Typography
          sx={{
            color: "#D1DAD5",
            fontSize: { xs: 14, sm: 16, md: 17 },
            lineHeight: 1.7,
            maxWidth: 740,
            mx: "auto"
          }}
        >
          {page.subtitle}
        </Typography>
      </Box>

      {/* INTRO */}
      {page.introHeading && (
        <Box
          sx={{
            maxWidth: 960,
            mx: "auto",
            textAlign: "center",
            py: { xs: 4, md: 6 },
            px: { xs: 2.5, md: 4 },
            boxSizing: "border-box"
          }}
        >
          <Typography
            component="h2"
            sx={{
              color: "#202C39",
              fontFamily: "Georgia, serif",
              fontSize: { xs: 22, md: 28 },
              fontWeight: "bold",
              mb: 2
            }}
          >
            {page.introHeading}
          </Typography>

          <Typography sx={{ fontSize: { xs: 15, md: 16 }, lineHeight: 1.8 }}>
            {page.introText}
          </Typography>
        </Box>
      )}

      {/* CARDS SECTION */}
      {page.cards && page.cards.length > 0 && (
        <Box
          sx={{
            backgroundColor: "#E2E9E2",
            py: { xs: 4, md: 6 },
            px: { xs: 2, md: 5 },
            boxSizing: "border-box"
          }}
        >
          <Box sx={{ maxWidth: 1200, mx: "auto" }}>
            {page.cardsHeading && (
              <Typography
                component="h2"
                sx={{
                  color: "#202C39",
                  fontFamily: "Georgia, serif",
                  fontSize: { xs: 22, md: 28 },
                  fontWeight: "bold",
                  textAlign: "center",
                  mb: 4
                }}
              >
                {page.cardsHeading}
              </Typography>
            )}

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: gridCols,
                gap: 3,
                alignItems: "stretch"
              }}
            >
              {page.cards.map((card) => (
                <Card
                  key={card.title}
                  sx={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: 3,
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    minWidth: 0,
                    boxSizing: "border-box",
                    boxShadow: "0 4px 12px rgba(32,44,57,0.08)",
                    transition: "0.35s",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      boxShadow: "0 8px 20px rgba(32,44,57,0.16)"
                    }
                  }}
                >
                  {card.image && (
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
                        image={getAsset(card.image)}
                        alt={card.title}
                        sx={{
                          width: "100%",
                          height: { xs: 200, md: 230 },
                          objectFit: "cover",
                          objectPosition: "center",
                          display: "block"
                        }}
                      />
                    </Box>
                  )}

                  <CardContent
                    sx={{
                      p: 3,
                      display: "flex",
                      flexDirection: "column",
                      flexGrow: 1
                    }}
                  >
                    {card.badge && (
                      <Typography
                        sx={{
                          color: "#C47A5A",
                          fontSize: 12,
                          fontWeight: "bold",
                          letterSpacing: 0.8,
                          textTransform: "uppercase",
                          mb: 1
                        }}
                      >
                        {card.badge}
                      </Typography>
                    )}

                    <Typography
                      component="h3"
                      sx={{
                        color: "#202C39",
                        fontFamily: "Georgia, serif",
                        fontSize: 20,
                        fontWeight: "bold",
                        mb: 1.5
                      }}
                    >
                      {card.title}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#46515A",
                        fontSize: 14,
                        lineHeight: 1.8,
                        flexGrow: 1
                      }}
                    >
                      {card.description}
                    </Typography>

                    {card.link && (
                      <Button
                        component={Link}
                        to={card.link}
                        sx={{
                          alignSelf: "flex-start",
                          color: "#71877B",
                          fontWeight: "bold",
                          px: 0,
                          mt: 2,
                          "&:hover": { color: "#C47A5A" }
                        }}
                      >
                        {card.linkLabel}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Box>
        </Box>
      )}

      {/* SITEMAP GROUPS */}
      {page.sitemapGroups && page.sitemapGroups.length > 0 && (
        <Box
          sx={{
            maxWidth: 1150,
            mx: "auto",
            py: { xs: 4, md: 6 },
            px: { xs: 2, md: 4 },
            boxSizing: "border-box"
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
                md: "repeat(4, minmax(0, 1fr))"
              },
              gap: 3,
              alignItems: "stretch"
            }}
          >
            {page.sitemapGroups.map((group) => (
              <Card
                key={group.heading}
                sx={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: 3,
                  p: 3,
                  boxShadow: "0 4px 12px rgba(32,44,57,0.08)",
                  boxSizing: "border-box",
                  borderTop: "3px solid #71877B"
                }}
              >
                <Typography
                  component="h2"
                  sx={{
                    color: "#202C39",
                    fontFamily: "Georgia, serif",
                    fontSize: 19,
                    fontWeight: "bold",
                    mb: 2
                  }}
                >
                  {group.heading}
                </Typography>

                <Box sx={{ display: "flex", flexDirection: "column", gap: 1.3 }}>
                  {group.links.map((item) => (
                    <Typography
                      key={item.label}
                      component={Link}
                      to={item.to}
                      sx={{
                        color: "#46515A",
                        textDecoration: "none",
                        fontSize: 14,
                        transition: "0.25s",
                        "&:hover": {
                          color: "#C47A5A",
                          pl: 0.6
                        }
                      }}
                    >
                      → {item.label}
                    </Typography>
                  ))}
                </Box>
              </Card>
            ))}
          </Box>
        </Box>
      )}

      {/* FAQ ACCORDIONS */}
      {page.faqs && page.faqs.length > 0 && (
        <Box
          sx={{
            maxWidth: 960,
            mx: "auto",
            py: { xs: 4, md: 6 },
            px: { xs: 2, md: 4 },
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 2
          }}
        >
          {page.faqs.map((faq) => (
            <Accordion
              key={faq.question}
              sx={{
                backgroundColor: "#FFFFFF",
                borderRadius: "10px !important",
                boxShadow: "0 3px 10px rgba(32,44,57,0.07)",
                "&:before": { display: "none" }
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography
                  sx={{
                    color: "#202C39",
                    fontWeight: "bold",
                    fontFamily: "Georgia, serif",
                    fontSize: { xs: 15, md: 16 }
                  }}
                >
                  {faq.question}
                </Typography>
              </AccordionSummary>

              <AccordionDetails>
                <Typography
                  sx={{
                    color: "#46515A",
                    fontSize: 14,
                    lineHeight: 1.8
                  }}
                >
                  {faq.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      )}

      {/* TEXT & POLICY SECTIONS */}
      {page.sections && page.sections.length > 0 && (
        <Box
          sx={{
            maxWidth: 960,
            mx: "auto",
            py: { xs: 4, md: 6 },
            px: { xs: 2, md: 4 },
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 3
          }}
        >
          {page.sections.map((section) => (
            <Card
              key={section.heading}
              sx={{
                backgroundColor: "#FFFFFF",
                borderRadius: 3,
                p: { xs: 2.5, md: 3.5 },
                boxShadow: "0 3px 10px rgba(32,44,57,0.07)",
                borderLeft: "4px solid #71877B"
              }}
            >
              <Typography
                component="h2"
                sx={{
                  color: "#202C39",
                  fontFamily: "Georgia, serif",
                  fontSize: { xs: 19, md: 22 },
                  fontWeight: "bold",
                  mb: 1.5
                }}
              >
                {section.heading}
              </Typography>

              {section.body && (
                <Typography
                  sx={{
                    color: "#46515A",
                    fontSize: 15,
                    lineHeight: 1.8
                  }}
                >
                  {section.body}
                </Typography>
              )}

              {section.list && (
                <Box
                  component="ul"
                  sx={{
                    m: 0,
                    pl: 2.5,
                    display: "flex",
                    flexDirection: "column",
                    gap: 1
                  }}
                >
                  {section.list.map((item) => (
                    <Typography
                      key={item}
                      component="li"
                      sx={{
                        color: "#46515A",
                        fontSize: 15,
                        lineHeight: 1.7
                      }}
                    >
                      {item}
                    </Typography>
                  ))}
                </Box>
              )}
            </Card>
          ))}
        </Box>
      )}

      <Divider sx={{ borderColor: "#E2E9E2" }} />

      {/* CALL TO ACTION */}
      {page.cta && (
        <Box
          sx={{
            backgroundColor: "#E2E9E2",
            textAlign: "center",
            py: { xs: 4, md: 5 },
            px: 2
          }}
        >
          <Typography
            sx={{
              color: "#202C39",
              fontFamily: "Georgia, serif",
              fontSize: { xs: 19, md: 23 },
              fontWeight: 600,
              mb: 2.5
            }}
          >
            {page.cta.text}
          </Typography>

          <Button
            component={Link}
            to={page.cta.to}
            variant="contained"
            sx={{
              backgroundColor: "#C47A5A",
              color: "#FFFFFF",
              px: 3.5,
              py: 1.3,
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: "#71877B"
              }
            }}
          >
            {page.cta.buttonLabel}
          </Button>
        </Box>
      )}

      <Footer />
    </Box>
  );
}

export default InfoPage;

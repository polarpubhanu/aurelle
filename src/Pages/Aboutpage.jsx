
import React from "react";

import {
  Box,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
  Grid,
  Divider
} from "@mui/material";

import { Link } from "react-router-dom";

const assets = require.context("../Assets", true, /\.(png|jpg|jpeg|webp)$/i);

function getAsset(fileName) {
  const imagePath = assets.keys().find((path) =>
    path.toLowerCase().endsWith("/" + fileName.toLowerCase())
  );

  return imagePath ? assets(imagePath) : "";
}

function Aboutpage() {

  function changeAboutText() {
    var aboutTexts = document.getElementsByClassName("about-text");
    var status = document.getElementById("about-dom-status");

    if (aboutTexts.length > 0) {
      aboutTexts[0].innerHTML =
        "Discover the story of AURELLE — crafted for everyday beauty and self-care.";

      aboutTexts[0].style.color = "#C47A5A";
    }

    status.innerText =
      "getElementsByClassName('about-text') found " +
      aboutTexts.length +
      " elements and updated the first paragraph.";

    console.log("Total about-text elements: " + aboutTexts.length);
  }

  function highlightAboutCards() {
    var cards = document.getElementsByClassName("story-card");
    var status = document.getElementById("about-dom-status");

    if (cards.length > 0) {
      cards[0].style.backgroundColor = "#F5F3ED";
      cards[0].style.border = "2px solid #C47A5A";
    }

    status.innerText =
      "getElementsByClassName('story-card') found " +
      cards.length +
      " cards and highlighted the first card.";

    console.log("Total story-card elements found: " + cards.length);
  }

  return (
    <Box sx={{ width: "100%", backgroundColor: "#F5F3ED", color: "#46515A", overflow: "hidden" }}>

      {/* MAIN HEADING */}

      <Box
        sx={{
          position: "relative",
          width: "100%",
          minHeight: { xs: 90, md: 120 },
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#F5F3ED",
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
            left: { xs: 8, md: 10 },
            animation: "logoAppear 1.5s ease"
          }}
        />

        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", animation: "fadeIn 1.5s ease" }}>
          <Typography
            variant="h5"
            sx={{
              color: "#202C39",
              fontFamily: "Georgia, serif",
              fontSize: { xs: 15, sm: 20, md: 25 },
              fontWeight: "bold"
            }}
          >
            Where Beauty Meets Elegance
          </Typography>

          <Typography sx={{ color: "#71877B", mt: 0.5, fontSize: { xs: 11, md: 16 } }}>
            Beauty That Feels Like You
          </Typography>
        </Box>
      </Box>

      {/* ABOUT BANNER */}

      <Box sx={{ position: "relative", width: "100%", height: { xs: 280, sm: 320, md: 400 }, overflow: "hidden" }}>
        <Box
          component="img"
          src={getAsset("Gemini_Generated_Image_37l3r237l3r237l3.png")}
          alt="About AURELLE Beauty"
          sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />

        <Box sx={{ position: "absolute", inset: 0, backgroundColor: "rgba(32, 44, 57, 0.48)" }} />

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
          <Typography variant="h1" sx={{ fontFamily: "Georgia, serif", fontSize: { xs: 24, sm: 32, md: 40 }, fontWeight: "bold", mb: 1 }}>
            ABOUT AURELLE
          </Typography>

          <Typography variant="h2" sx={{ fontFamily: "Georgia, serif", color: "#E2E9E2", fontSize: { xs: 17, sm: 21, md: 24 }, mb: 1.5 }}>
            Beauty Begins With You
          </Typography>

          <Typography sx={{ fontSize: { xs: 13, sm: 15, md: 17 }, lineHeight: 1.6, maxWidth: 720, mx: "auto", mb: 2.5 }}>
            Welcome to AURELLE, your destination for beauty and self-care.
            We believe beauty is about confidence, care and feeling good every day.
          </Typography>

          <Button
            component={Link}
            to="/product"
            variant="contained"
            sx={{ backgroundColor: "#C47A5A", color: "#FFFFFF", px: 3.5, py: 1.3, fontWeight: "bold", "&:hover": { backgroundColor: "#71877B", transform: "scale(1.05)" } }}
          >
            EXPLORE COLLECTIONS →
          </Button>
        </Box>
      </Box>

      <Divider sx={{ my: 3, borderColor: "#E2E9E2" }} />

      

      {/* STORY, MISSION AND VISION - SPACIOUS LAYOUT */}

      <Box sx={{ width: "100%", backgroundColor: "#E2E9E2", py: { xs: 3, md: 5 }, px: { xs: 2, md: 5 }, boxSizing: "border-box" }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, minmax(0, 1fr))" },
            gap: { xs: 3, md: 4 },
            width: "100%",
            maxWidth: 1450,
            mx: "auto",
            alignItems: "stretch"
          }}
        >

          <Card className="story-card" sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, textAlign: "center", transition: "0.4s", boxShadow: 2, display: "flex", flexDirection: "column", "&:hover": { transform: "translateY(-6px)", boxShadow: 5 } }}>
            <CardMedia component="img" image={getAsset("skin care.png")} alt="AURELLE Story" sx={{ width: "100%", height: { xs: 200, md: 240 }, objectFit: "cover", borderRadius: 2 }} />
            <CardContent sx={{ px: { xs: 1, md: 2 }, pt: 3 }}>
              <Typography variant="h5" sx={{ color: "#202C39", fontFamily: "Georgia, serif", fontWeight: "bold", mb: 2 }}>
                OUR STORY
              </Typography>
              <Typography className="about-text" sx={{ color: "#46515A", fontSize: 15, lineHeight: 1.9 }}>
                AURELLE was created with the idea of bringing beauty and self-care products together in one place. Our goal is to make beauty shopping simple, thoughtful and enjoyable for everyone.
              </Typography>
            </CardContent>
          </Card>

          <Card className="story-card" sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, textAlign: "center", transition: "0.4s", boxShadow: 2, display: "flex", flexDirection: "column", "&:hover": { transform: "translateY(-6px)", boxShadow: 5 } }}>
            <CardMedia component="img" image={getAsset("faceserum'.png")} alt="AURELLE Mission" sx={{ width: "100%", height: { xs: 200, md: 240 }, objectFit: "cover", borderRadius: 2 }} />
            <CardContent sx={{ px: { xs: 1, md: 2 }, pt: 3 }}>
              <Typography variant="h5" sx={{ color: "#202C39", fontFamily: "Georgia, serif", fontWeight: "bold", mb: 2 }}>
                OUR MISSION
              </Typography>
              <Typography className="about-text" sx={{ color: "#46515A", fontSize: 15, lineHeight: 1.9 }}>
                Our mission is to provide customers with quality beauty products that support their everyday skincare, makeup, haircare and fragrance needs with confidence.
              </Typography>
            </CardContent>
          </Card>

          <Card className="story-card" sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, textAlign: "center", transition: "0.4s", boxShadow: 2, display: "flex", flexDirection: "column", "&:hover": { transform: "translateY(-6px)", boxShadow: 5 } }}>
            <CardMedia component="img" image={getAsset("perfume.png")} alt="AURELLE Vision" sx={{ width: "100%", height: { xs: 200, md: 240 }, objectFit: "cover", borderRadius: 2 }} />
            <CardContent sx={{ px: { xs: 1, md: 2 }, pt: 3 }}>
              <Typography variant="h5" sx={{ color: "#202C39", fontFamily: "Georgia, serif", fontWeight: "bold", mb: 2 }}>
                OUR VISION
              </Typography>
              <Typography className="about-text" sx={{ color: "#46515A", fontSize: 15, lineHeight: 1.9 }}>
                Our vision is to become a trusted beauty destination where every customer can discover products that match their personal style, routine and everyday comfort.
              </Typography>
            </CardContent>
          </Card>

        </Box>
      </Box>

      <Divider sx={{ my: 3, borderColor: "#E2E9E2" }} />

      {/* WHAT WE OFFER */}

      <Typography variant="h4" sx={{ color: "#202C39", textAlign: "center", my: 3, fontFamily: "Georgia, serif", fontWeight: "bold", fontSize: { xs: 23, md: 30 } }}>
        WHAT WE OFFER
      </Typography>

      <Box sx={{ width: "100%", backgroundColor: "#202C39", p: { xs: 2, md: 3 }, boxSizing: "border-box" }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }, gap: 2.5, width: "100%" }}>

          {[
            { image: "skin care.png", title: "SKINCARE", description: "Cleansers, serums, moisturizers and sunscreens for healthy skin.", link: "/product#skincare", linkText: "Explore Skincare →" },
            { image: "makeup.png", title: "MAKEUP", description: "Lipsticks, lip balms and glosses crafted for everyday confidence.", link: "/product#makeup", linkText: "Explore Makeup →" },
            { image: "haircare..png", title: "HAIRCARE", description: "Nourishing shampoos and conditioners for smooth, vibrant hair.", link: "/product#haircare", linkText: "Explore Haircare →" },
            { image: "fragrance.png", title: "FRAGRANCE", description: "Refreshing and timeless signature scents for every occasion.", link: "/product#fragrance", linkText: "Explore Fragrance →" }
          ].map((item) => (
            <Card key={item.title} sx={{ p: 2, borderRadius: 3, textAlign: "center", backgroundColor: "#F5F3ED", transition: "0.4s", "&:hover": { transform: "translateY(-6px)", boxShadow: 5 } }}>
              <CardMedia component="img" image={getAsset(item.image)} alt={item.title} sx={{ height: 180, borderRadius: 2, objectFit: "cover" }} />
              <CardContent>
                <Typography variant="h6" sx={{ color: "#202C39", fontWeight: "bold" }}>{item.title}</Typography>
                <Typography sx={{ color: "#46515A", fontSize: 14, lineHeight: 1.7, my: 1.5 }}>{item.description}</Typography>
                <Button component={Link} to={item.link} sx={{ color: "#71877B", fontWeight: "bold" }}>{item.linkText}</Button>
              </CardContent>
            </Card>
          ))}

        </Box>
      </Box>

      <Divider sx={{ my: 3, borderColor: "#E2E9E2" }} />

      {/* WHY CHOOSE AURELLE - MORE OPEN AND SPACIOUS */}

      <Typography variant="h4" sx={{ color: "#202C39", textAlign: "center", mt: 4, mb: 4, fontFamily: "Georgia, serif", fontWeight: "bold", fontSize: { xs: 23, md: 30 } }}>
        WHY CHOOSE AURELLE?
      </Typography>

      <Box
        sx={{
          width: "100%",
          px: { xs: 3, sm: 5, md: 7, lg: 10 },
          py: { xs: 2, md: 4 },
          boxSizing: "border-box"
        }}
      >
        <Grid container spacing={{ xs: 3, md: 4, lg: 5 }}>

          {[
            {
              title: "Wide Range of Products",
              description: "Curated essentials across skincare, haircare, makeup and fragrance for men and women."
            },
            {
              title: "Everyday Self-Care",
              description: "Thoughtfully chosen formulas designed to make daily routines effortless and comforting."
            },
            {
              title: "Simple Shopping Experience",
              description: "Clean categories, saved favourites and clear order tracking in one place."
            },
            {
              title: "Customer Satisfaction",
              description: "Dedicated support team and easy returns focused on your peace of mind."
            }
          ].map((item) => (
            <Grid item xs={12} sm={6} md={6} key={item.title}>
              <Card
                sx={{
                  minHeight: { xs: 180, md: 200 },
                  height: "100%",
                  p: { xs: 3, md: 4 },
                  borderRadius: 3,
                  textAlign: "center",
                  backgroundColor: "#E2E9E2",
                  boxShadow: "0 3px 12px rgba(32,44,57,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "0.4s",
                  "&:hover": {
                    backgroundColor: "#71877B",
                    transform: "translateY(-5px)",
                    boxShadow: "0 8px 20px rgba(32,44,57,0.15)",
                    "& .why-title, & .why-description": {
                      color: "#FFFFFF"
                    }
                  }
                }}
              >
                <CardContent sx={{ maxWidth: 380, p: 1 }}>
                  <Typography
                    className="why-title"
                    variant="h5"
                    sx={{
                      color: "#202C39",
                      fontWeight: "bold",
                      fontFamily: "Georgia, serif",
                      mb: 2,
                      lineHeight: 1.4
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    className="why-description"
                    sx={{
                      color: "#46515A",
                      fontSize: 15,
                      lineHeight: 1.9
                    }}
                  >
                    {item.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}

        </Grid>
      </Box>

      {/* CLOSING BANNER */}

      <Box sx={{ backgroundColor: "#E2E9E2", textAlign: "center", py: 5, px: 2, mt: 4 }}>
        <Typography variant="h4" sx={{ color: "#202C39", fontFamily: "Georgia, serif", fontWeight: "bold", mb: 1 }}>
          Beauty Begins With You.
        </Typography>

        <Typography sx={{ color: "#71877B", fontSize: 17, fontWeight: "bold", mb: 2 }}>
          Thank you for choosing AURELLE.
        </Typography>

        <Button component={Link} to="/product" variant="contained" sx={{ backgroundColor: "#C47A5A", px: 3.5, py: 1.3, fontWeight: "bold", "&:hover": { backgroundColor: "#71877B" } }}>
          SHOP OUR COLLECTION →
        </Button>
      </Box>

      {/* FOOTER */}

      <Box sx={{ backgroundColor: "#202C39", color: "#D1DAD5", px: { xs: 3, md: "5%" }, py: 5 }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }, gap: 4 }}>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            <Typography sx={{ color: "#E2E9E2", fontWeight: "bold" }}>AURELLE</Typography>

            {[
              ["About Us", "/about"],
              ["Our Team", "/team"],
              ["Careers", "/careers"],
              ["Press", "/press"],
              ["Sitemap", "/sitemap"],
              ["Investor Relations", "/investor-relations"],
              ["Magazine", "/magazine"]
            ].map(([name, path]) => (
              <Typography key={name} component={Link} to={path} sx={{ color: "#D1DAD5", textDecoration: "none", fontSize: 14, "&:hover": { color: "#C47A5A", pl: 0.5 } }}>
                {name}
              </Typography>
            ))}
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            <Typography sx={{ color: "#E2E9E2", fontWeight: "bold" }}>PRIVACY INFO</Typography>

            {[
              ["Privacy Policy", "/privacy-policy"],
              ["Terms of Use", "/terms"],
              ["Return & Cancellation Policy", "/return-policy"]
            ].map(([name, path]) => (
              <Typography key={name} component={Link} to={path} sx={{ color: "#D1DAD5", textDecoration: "none", fontSize: 14, "&:hover": { color: "#C47A5A", pl: 0.5 } }}>
                {name}
              </Typography>
            ))}
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            <Typography sx={{ color: "#E2E9E2", fontWeight: "bold" }}>NEED HELP?</Typography>

            <Typography component={Link} to="/faq" sx={{ color: "#D1DAD5", textDecoration: "none", fontSize: 14, "&:hover": { color: "#C47A5A", pl: 0.5 } }}>
              FAQ's
            </Typography>

            <Typography component={Link} to="/contact" sx={{ color: "#D1DAD5", textDecoration: "none", fontSize: 14, "&:hover": { color: "#C47A5A", pl: 0.5 } }}>
              Contact Us
            </Typography>
          </Box>

        </Box>
      </Box>

      {/* COPYRIGHT */}

      <Box sx={{ color: "#FFFFFF", textAlign: "center", backgroundColor: "#71877B", p: 2.2, transition: "0.4s", "&:hover": { backgroundColor: "#C47A5A" } }}>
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

export default Aboutpage;

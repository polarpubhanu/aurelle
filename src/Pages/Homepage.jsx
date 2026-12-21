
import React, { useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
  Grid,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Link } from "react-router-dom";
import CategoryCard from "../Components/CategoryCard";
import Footer from "../Components/Footer";

// VIDEO IMPORT
import introVideo from "../Assets/css/images/videos/aurelle-intro.mp4";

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

function Homepage() {

  // IMAGES
  const logo = getAsset("logo.png");
  const heroImage = getAsset("Gemini_Generated_Image_37l3r237l3r237l3.png");
  const saleImage = getAsset("sale.png");

  // CATEGORIES
  const categories = [
    {
      name: "SKINCARE",
      description: "Care for your natural glow.",
      image: getAsset("skin care.png")
    },
    {
      name: "MAKEUP",
      description: "Express your beauty.",
      image: getAsset("makeup.png")
    },
    {
      name: "HAIRCARE",
      description: "Care for beautiful hair.",
      image: getAsset("haircare..png")
    },
    {
      name: "FRAGRANCE",
      description: "Find your signature scent.",
      image: getAsset("fragrance.png")
    }
  ];

  // BEST SELLERS
  const bestSellers = [
    {
      name: "Vitamin C Face Serum",
      description: "Brightening skincare",
      price: 599,
      image: getAsset("faceserum'.png")
    },
    {
      name: "Hydrating Moisturizer",
      description: "Daily skin hydration",
      price: 449,
      image: getAsset("moisture.png")
    },
    {
      name: "Rose Lip Balm",
      description: "Soft and beautiful lips",
      price: 199,
      image: getAsset("lipbalm.png")
    }
  ];

  // NEW ARRIVALS
  const newArrivals = [
    {
      name: "Glow Face Mask",
      description: "Fresh and glowing skin",
      price: 399,
      image: getAsset("facemask.png")
    },
    {
      name: "Hydrating Lip Gloss",
      description: "Beautiful glossy lips",
      price: 299,
      image: getAsset("lipgloss.png")
    },
    {
      name: "Daily Moisturizer",
      description: "Everyday skin hydration",
      price: 449,
      image: getAsset("dailymoist.png")
    }
  ];

  // CUSTOMER REVIEWS
  const reviews = [
    {
      name: "Ananya",
      review: "Beautiful products and great quality.",
      stars: "★★★★★"
    },
    {
      name: "Priya",
      review: "I really love the skincare collection.",
      stars: "★★★★★"
    },
    {
      name: "Meera",
      review: "Good products and a lovely shopping experience.",
      stars: "★★★★☆"
    }
  ];

  // FAQS
  const faqs = [
    {
      question: "1. What products does AURELLE offer?",
      answer: "AURELLE offers skincare, makeup, haircare and fragrance products to support your everyday beauty routine."
    },
    {
      question: "2. How can I place an order?",
      answer: "You can browse our Products page, select your favourite products and add them to your shopping cart."
    },
    {
      question: "3. How can I track my order?",
      answer: "You can visit the My Account or Profile page to check your order details and order status."
    },
    {
      question: "4. What payment methods are accepted?",
      answer: "Payment options will be displayed during checkout, depending on the available payment facilities."
    },
    {
      question: "5. Can I cancel or return a product?",
      answer: "Please contact our customer support team for assistance with order cancellation or product returns."
    },
    {
      question: "6. How can I contact AURELLE?",
      answer: "You can reach us through our Contact Us page or email us at support@aurelle.com."
    }
  ];

  // WELCOME MESSAGE
  useEffect(() => {
    const brandName = "AURELLE";
    console.log("Welcome to " + brandName);
  }, []);

  // ADD TO CART
  function addToCartHome(productName, price) {
    const productCards = document.getElementsByClassName("product-card");

    for (let i = 0; i < productCards.length; i++) {
      const cardHeading = productCards[i].getElementsByTagName("h3")[0];
      const isSelected =
        cardHeading && cardHeading.textContent.trim() === productName;

      productCards[i].style.border = isSelected
        ? "2px solid #C47A5A"
        : "";
    }

    let message =
      productName + " (₹" + price + ") has been selected for your cart!";

    console.log(
      "Selected product: " +
        productName +
        " - ₹" +
        price +
        " (Total product cards found: " +
        productCards.length +
        ")"
    );
    window.alert(message);
  }

  // SELECT CATEGORY
  function selectCategory(categoryName) {
    const categoryCards = document.getElementsByClassName("category-card");
    const headings = document.getElementsByTagName("h3");

    for (let i = 0; i < categoryCards.length; i++) {
      const heading = categoryCards[i].getElementsByTagName("h3")[0];
      if (heading && heading.textContent.trim() === categoryName) {
        categoryCards[i].style.backgroundColor = "#F5F3ED";
        categoryCards[i].style.border = "2px solid #C47A5A";
      }
    }

    console.log(
      "Category clicked: " +
        categoryName +
        " (Cards: " +
        categoryCards.length +
        ", h3 headings: " +
        headings.length +
        ")"
    );
  }

  // DOM OPERATION 1: GET ELEMENT BY ID (triggered on clicking existing #welcome heading)
  function handleWelcomeClick() {
    const welcomeHeading = document.getElementById("welcome");
    const whyHeading = document.getElementById("why-heading");

    if (welcomeHeading) {
      const isDefault =
        welcomeHeading.innerHTML === "Where Beauty Meets Elegance";

      welcomeHeading.innerHTML = isDefault
        ? "Welcome to AURELLE!"
        : "Where Beauty Meets Elegance";
      welcomeHeading.style.color = isDefault ? "#C47A5A" : "#202C39";
    }

    if (whyHeading) {
      whyHeading.style.color =
        whyHeading.style.color === "rgb(113, 135, 123)"
          ? "#202C39"
          : "#71877B";
    }

    console.log("getElementById() executed on #welcome and #why-heading");
  }

  // DOM OPERATION 2 & 3: GET ELEMENTS BY CLASS NAME & TAG NAME (triggered on clicking existing #why-heading or .why-text)
  function handleWhySectionClick() {
    const whyHeading = document.getElementById("why-heading");
    const whyText = document.getElementsByClassName("why-text");
    const headings = document.getElementsByTagName("h3");

    const defaultParagraph =
      "At AURELLE, we believe that beauty starts with self-care. Our products are selected to make your everyday beauty routine simple, comfortable and special.";
    const updatedParagraph =
      "AURELLE combines quality skincare, makeup, haircare and fragrance for your daily self-care.";

    if (whyText.length > 0) {
      const isUpdated = whyText[0].innerText.trim() === updatedParagraph;
      whyText[0].innerText = isUpdated ? defaultParagraph : updatedParagraph;
      whyText[0].style.color = isUpdated ? "#46515A" : "#C47A5A";
    }

    if (whyHeading) {
      whyHeading.style.color =
        whyHeading.style.color === "rgb(196, 122, 90)"
          ? "#202C39"
          : "#C47A5A";
    }

    console.log(
      "Updated .why-text via getElementsByClassName(). Total h3 headings found: " +
        headings.length
    );
  }

  // COMMON STYLES
  const sectionHeading = {
    color: "#202C39",
    textAlign: "center",
    fontFamily: "Georgia, serif",
    fontWeight: "bold",
    mt: 4,
    mb: 3,
    py: 1
  };

  const shopButton = {
    backgroundColor: "#71877B",
    color: "#FFFFFF",
    px: 2.5,
    py: 1.2,
    borderRadius: 1,
    textDecoration: "none",
    fontWeight: "bold",
    transition: "0.4s",
    "&:hover": {
      backgroundColor: "#C47A5A",
      transform: "scale(1.05)"
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100%",
        minHeight: "100vh",
        overflowX: "hidden",
        boxSizing: "border-box",
        backgroundColor: "#F5F3ED",
        color: "#46515A",
        fontFamily: "Arial, sans-serif",
        "& *": {
          boxSizing: "border-box"
        },
        "@keyframes fadeIn": {
          from: { opacity: 0, transform: "translateY(20px)" },
          to: { opacity: 1, transform: "translateY(0)" }
        },
        "@keyframes logoAppear": {
          from: { opacity: 0, transform: "translateY(25px)" },
          to: { opacity: 1, transform: "translateY(0)" }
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
              width: { xs: 60, sm: 150 },
              height: { xs: 60, sm: 100 },
              objectFit: "contain",
              position: "absolute",
              left: 10,
              top: { xs: 15, sm: 10 },
              animation: "logoAppear 1.5s ease"
            }}
          />
        )}

        <Box sx={{ textAlign: "center", px: 1 }}>
          <Typography
            id="welcome"
            onClick={handleWelcomeClick}
            sx={{
              color: "#202C39",
              fontFamily: "Georgia, serif",
              fontSize: { xs: 16, sm: 25 },
              animation: "fadeIn 1.5s ease"
            }}
          >
            Where Beauty Meets Elegance
          </Typography>

          <Typography sx={{
            color: "#71877B",
            mt: 0.5,
            fontSize: { xs: 11, sm: 16 }
          }}>
            Beauty That Feels Like You
          </Typography>
        </Box>
      </Box>


      {/* HERO IMAGE */}

      <Box sx={{ position: "relative", width: "100%" }}>
        {heroImage && (
          <Box
            component="img"
            src={heroImage}
            alt="AURELLE Cosmetics Collection"
            sx={{
              width: "100%",
              height: { xs: 250, sm: 350, md: 500 },
              objectFit: "cover",
              display: "block"
            }}
          />
        )}

        <Box sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "90%",
          textAlign: "center",
          color: "#FFFFFF",
          textShadow: "2px 2px 6px #202C39"
        }}>
          <Typography sx={{
            fontFamily: "Georgia, serif",
            fontSize: { xs: 26, sm: 34, md: 42 },
            fontWeight: "bold"
          }}>
            Discover Your Beauty
          </Typography>

          <Typography sx={{ fontSize: { xs: 14, sm: 20 }, my: 2 }}>
            Beauty That Feels Like You
          </Typography>

          <Button component={Link} to="/product" sx={{
            backgroundColor: "#C47A5A",
            color: "#FFFFFF",
            px: 3,
            py: 1.5,
            "&:hover": { backgroundColor: "#71877B" }
          }}>
            EXPLORE NOW →
          </Button>
        </Box>
      </Box>


      {/* INTRODUCTION VIDEO */}

      <Typography variant="h5" sx={sectionHeading}>
        DISCOVER AURELLE
      </Typography>

      <Box sx={{ width: "100%", mb: 3 }}>
        <Box
          component="video"
          controls
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          sx={{
            width: "100%",
            height: { xs: 260, sm: 450, md: 600 },
            display: "block",
            objectFit: "cover",
            backgroundColor: "#202C39"
          }}
        >
          <source src={introVideo} type="video/mp4" />
          Your browser does not support the video.
        </Box>
      </Box>

      <Divider sx={{ my: 3 }} />


      {/* OUR CATEGORIES */}

      <Typography variant="h5" sx={sectionHeading}>
        EXPLORE OUR COLLECTIONS
      </Typography>

      <Box sx={{
        width: "100%",
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))"
        },
        gap: 3,
        p: { xs: 2, sm: 3 },
        backgroundColor: "#E2E9E2"
      }}>
        {categories.map((category) => (
          <CategoryCard
            key={category.name}
            category={category}
            onSelect={selectCategory}
          />
        ))}
      </Box>

      <Divider sx={{ my: 3 }} />


      {/* WHY CHOOSE AURELLE */}

      <Typography
        id="why-heading"
        variant="h5"
        onClick={handleWhySectionClick}
        sx={sectionHeading}
      >
        WHY CHOOSE AURELLE?
      </Typography>

      <Typography
        className="why-text"
        onClick={handleWhySectionClick}
        sx={{
        width: "100%",
        color: "#46515A",
        fontSize: { xs: 15, sm: 18 },
        textAlign: "center",
        px: { xs: 2, sm: 4 },
        py: 1,
        lineHeight: 1.7
      }}>
        At AURELLE, we believe that beauty starts with self-care.
        Our products are selected to make your everyday beauty routine
        simple, comfortable and special.
      </Typography>

      <Box sx={{
        width: "100%",
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(3, minmax(0, 1fr))"
        },
        gap: 2,
        p: 3
      }}>
        {[
          "QUALITY PRODUCTS",
          "CUSTOMER SATISFACTION",
          "BEAUTY FOR EVERYONE"
        ].map((benefit) => (
          <Box key={benefit} sx={{
            backgroundColor: "#E2E9E2",
            color: "#202C39",
            p: 3,
            borderRadius: 2,
            textAlign: "center",
            fontWeight: "bold",
            transition: "0.4s",
            "&:hover": {
              backgroundColor: "#71877B",
              color: "#FFFFFF",
              transform: "translateY(-5px)"
            }
          }}>
            {benefit}
          </Box>
        ))}
      </Box>

      <Divider sx={{ my: 3 }} />


      {/* BEST SELLERS */}

      <Typography variant="h5" sx={sectionHeading}>
        BEST SELLERS
      </Typography>

      <Box sx={{
        width: "100%",
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          md: "repeat(3, minmax(0, 1fr))"
        },
        gap: 3,
        p: 3,
        backgroundColor: "#202C39"
      }}>
        {bestSellers.map((product) => (
          <Card key={product.name} className="product-card" sx={{
            width: "100%",
            textAlign: "center",
            p: 2,
            borderRadius: 3,
            backgroundColor: "#F5F3ED",
            transition: "0.4s",
            "&:hover": {
              transform: "translateY(-8px)",
              boxShadow: "0 8px 18px rgba(0,0,0,0.25)"
            }
          }}>
            {product.image && (
              <CardMedia
                component="img"
                image={product.image}
                alt={product.name}
                sx={{ height: 280, objectFit: "cover", borderRadius: 2 }}
              />
            )}

            <CardContent>
              <Typography variant="h6" component="h3" sx={{ color: "#202C39" }}>
                {product.name}
              </Typography>

              <Typography sx={{ my: 1 }}>
                {product.description}
              </Typography>

              <Typography variant="h6" sx={{
                color: "#202C39",
                fontWeight: "bold",
                mb: 2
              }}>
                ₹{product.price}
              </Typography>

              <Button
                component={Link}
                to="/cart"
                onClick={() => addToCartHome(product.name, product.price)}
                sx={shopButton}
              >
                ADD TO CART
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Divider sx={{ my: 3 }} />


      {/* SPECIAL OFFERS */}

      <Box sx={{
        position: "relative",
        width: "100%",
        height: { xs: 290, sm: 350, md: 480 },
        overflow: "hidden"
      }}>
        {saleImage && (
          <Box
            component="img"
            src={saleImage}
            alt="Special Beauty Offers"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              position: "absolute",
              inset: 0
            }}
          />
        )}

        <Box sx={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(32,44,57,0.35)"
        }} />

        <Box sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: "90%",
          textAlign: "center",
          color: "#FFFFFF",
          textShadow: "2px 2px 5px #202C39"
        }}>
          <Typography variant="h6" sx={{ color: "#FFFFFF", fontWeight: "bold" }}>
            EXCLUSIVE BEAUTY DEALS
          </Typography>

          <Typography variant="h3" sx={{
            color: "#FFFFFF",
            fontFamily: "Georgia, serif",
            fontSize: { xs: 22, sm: 32, md: 42 },
            my: 2
          }}>
            A Little More Beauty,
            <br />
            A Little Less Price.
          </Typography>

          <Typography variant="h5" sx={{ color: "#FFFFFF" }}>
            UP TO 30% OFF
          </Typography>

          <Typography sx={{ color: "#FFFFFF", my: 2 }}>
            Enjoy special savings on your favourite beauty essentials.
          </Typography>

          <Button component={Link} to="/product" sx={{
            backgroundColor: "#C47A5A",
            color: "#FFFFFF",
            px: 3,
            py: 1.5,
            "&:hover": { backgroundColor: "#71877B" }
          }}>
            SHOP OFFERS →
          </Button>
        </Box>
      </Box>

      <Divider sx={{ my: 3 }} />


      {/* NEW ARRIVALS */}

      <Typography variant="h5" sx={sectionHeading}>
        NEW ARRIVALS
      </Typography>

      <Box sx={{
        width: "100%",
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          md: "repeat(3, minmax(0, 1fr))"
        },
        gap: 3,
        p: 3,
        backgroundColor: "#202C39"
      }}>
        {newArrivals.map((product) => (
          <Card key={product.name} className="product-card" sx={{
            width: "100%",
            textAlign: "center",
            p: 2,
            borderRadius: 3,
            backgroundColor: "#F5F3ED",
            transition: "0.4s",
            "&:hover": {
              transform: "translateY(-8px)",
              boxShadow: "0 8px 18px rgba(0,0,0,0.25)"
            }
          }}>
            {product.image && (
              <CardMedia
                component="img"
                image={product.image}
                alt={product.name}
                sx={{ height: 280, objectFit: "cover", borderRadius: 2 }}
              />
            )}

            <CardContent>
              <Typography variant="h6" component="h3" sx={{ color: "#202C39" }}>
                {product.name}
              </Typography>

              <Typography sx={{ my: 1 }}>
                {product.description}
              </Typography>

              <Typography variant="h6" sx={{
                color: "#202C39",
                fontWeight: "bold",
                mb: 2
              }}>
                ₹{product.price}
              </Typography>

              <Button
                component={Link}
                to="/cart"
                onClick={() => addToCartHome(product.name, product.price)}
                sx={shopButton}
              >
                ADD TO CART
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Divider sx={{ my: 3 }} />


      {/* CUSTOMER REVIEWS */}

      <Typography variant="h5" sx={sectionHeading}>
        CUSTOMER REVIEWS
      </Typography>

      <Box sx={{
        width: "100%",
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(3, minmax(0, 1fr))"
        },
        gap: 3,
        p: 3,
        backgroundColor: "#E2E9E2"
      }}>
        {reviews.map((review) => (
          <Card key={review.name} sx={{
            width: "100%",
            backgroundColor: "#FFFFFF",
            p: 2,
            textAlign: "center",
            borderRadius: 3,
            transition: "0.4s",
            "&:hover": {
              transform: "translateY(-5px)",
              boxShadow: "0 5px 15px rgba(32,44,57,0.2)"
            }
          }}>
            <CardContent>
              <Typography variant="h6" sx={{
                color: "#202C39",
                fontFamily: "Georgia, serif"
              }}>
                {review.name}
              </Typography>

              <Typography sx={{ my: 2 }}>
                {review.review}
              </Typography>

              <Typography variant="h6" sx={{ color: "#C47A5A" }}>
                {review.stars}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Divider sx={{ my: 3 }} />


      {/* FREQUENTLY ASKED QUESTIONS */}

      <Typography variant="h5" sx={sectionHeading}>
        FREQUENTLY ASKED QUESTIONS
      </Typography>

      <Box sx={{
        width: "100%",
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          md: "repeat(2, minmax(0, 1fr))"
        },
        gap: 2,
        p: 3,
        backgroundColor: "#E2E9E2"
      }}>
        {faqs.map((faq) => (
          <Accordion key={faq.question} sx={{
            backgroundColor: "#FFFFFF",
            borderRadius: "10px !important",
            "&:before": { display: "none" }
          }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography sx={{
                color: "#202C39",
                fontWeight: "bold",
                fontFamily: "Georgia, serif"
              }}>
                {faq.question}
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              <Typography sx={{
                color: "#46515A",
                fontSize: 14,
                lineHeight: 1.7
              }}>
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>

      <Divider sx={{ my: 3 }} />


      {/* FOOTER */}

      <Footer />

    </Box>
  );
}

export default Homepage;

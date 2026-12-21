import React from "react";
import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const footerLinkStyle = {
  display: "block",
  color: "#D1DAD5",
  textDecoration: "none",
  fontSize: 14,
  mb: 1.5,
  transition: "0.3s",
  "&:hover": {
    color: "#C47A5A",
    pl: 0.5
  }
};

const footerColumns = [
  {
    heading: "AURELLE",
    links: [
      ["About Us", "/about"],
      ["Our Team", "/team"],
      ["Careers", "/careers"],
      ["Press", "/press"],
      ["Sitemap", "/sitemap"],
      ["Investor Relations", "/investor-relations"],
      ["Magazine", "/magazine"]
    ]
  },
  {
    heading: "PRIVACY INFO",
    links: [
      ["Privacy Policy", "/privacy-policy"],
      ["Terms of Use", "/terms"],
      ["Return & Cancellation Policy", "/return-policy"]
    ]
  },
  {
    heading: "NEED HELP?",
    links: [
      ["FAQ's", "/faq"],
      ["Contact Us", "/contact"]
    ]
  }
];

function Footer() {
  const handleCopyrightClick = () => {
    const copyrightText = document.getElementById("footer-copyright");
    const footerElements = document.getElementsByTagName("footer");
    const footerHeadings = document.getElementsByClassName("footer-heading");

    const defaultText = "© 2026 AURELLE. All Rights Reserved.";
    const updatedText =
      "© 2026 AURELLE. All Rights Reserved. — Beauty That Feels Like You";

    if (copyrightText) {
      const isUpdated = copyrightText.innerText === updatedText;
      copyrightText.innerText = isUpdated ? defaultText : updatedText;

      if (footerElements.length > 0) {
        footerElements[0].style.borderTop = isUpdated
          ? "none"
          : "3px solid #C47A5A";
      }

      for (let i = 0; i < footerHeadings.length; i++) {
        footerHeadings[i].style.color = isUpdated ? "#E2E9E2" : "#C47A5A";
      }

      console.log(
        "Footer DOM updated via getElementById, getElementsByTagName, and getElementsByClassName."
      );
    }
  };

  const handleHeadingClick = (clickedHeading) => {
    const footerHeadings = document.getElementsByClassName("footer-heading");
    const footerLinks = document.getElementsByClassName("footer-link");

    for (let i = 0; i < footerHeadings.length; i++) {
      const isMatch =
        footerHeadings[i].textContent.trim() === clickedHeading.trim();
      footerHeadings[i].style.color = isMatch ? "#C47A5A" : "#E2E9E2";
    }

    for (let j = 0; j < footerLinks.length; j++) {
      const section = footerLinks[j].closest(".footer-column");
      const heading = section
        ? section.getElementsByClassName("footer-heading")[0]
        : null;
      const inSelectedColumn =
        heading && heading.textContent.trim() === clickedHeading.trim();

      footerLinks[j].style.color = inSelectedColumn ? "#FFFFFF" : "#D1DAD5";
    }

    console.log(
      "Footer column '" +
        clickedHeading +
        "' highlighted. Total footer links: " +
        footerLinks.length
    );
  };

  return (
    <>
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
        {footerColumns.map((column) => (
          <Box key={column.heading} className="footer-column">
            <Typography
              variant="h6"
              className="footer-heading"
              onClick={() => handleHeadingClick(column.heading)}
              sx={{
                color: "#E2E9E2",
                mb: 2,
                fontWeight: "bold"
              }}
            >
              {column.heading}
            </Typography>

            {column.links.map(([name, path]) => (
              <Typography
                key={name}
                className="footer-link"
                component={Link}
                to={path}
                sx={footerLinkStyle}
              >
                {name}
              </Typography>
            ))}
          </Box>
        ))}
      </Box>

      {/* COPYRIGHT */}
      <Box
        onClick={handleCopyrightClick}
        sx={{
          width: "100%",
          color: "#FFFFFF",
          textAlign: "center",
          backgroundColor: "#71877B",
          py: 2,
          "&:hover": { backgroundColor: "#C47A5A" }
        }}
      >
        <Typography id="footer-copyright">
          © 2026 AURELLE. All Rights Reserved.
        </Typography>
      </Box>
    </>
  );
}

export default Footer;

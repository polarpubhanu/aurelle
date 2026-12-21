import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button
} from "@mui/material";
import { Link } from "react-router-dom";

function CategoryCard({ category, onSelect }) {
  const applyCategoryDomHighlight = (selectedName) => {
    const cards = document.getElementsByClassName("category-card");
    const headings = document.getElementsByTagName("h3");

    for (let i = 0; i < cards.length; i++) {
      const cardHeading = cards[i].getElementsByTagName("h3")[0];
      const isSelected =
        cardHeading &&
        cardHeading.textContent.trim().toUpperCase() ===
          selectedName.trim().toUpperCase();

      cards[i].style.backgroundColor = isSelected ? "#F5F3ED" : "";
      cards[i].style.border = isSelected ? "2px solid #C47A5A" : "";
    }

    for (let j = 0; j < headings.length; j++) {
      const headingText = headings[j].textContent.trim().toUpperCase();
      const isCategoryHeading = headingText === selectedName.trim().toUpperCase();

      if (isCategoryHeading) {
        headings[j].style.color = "#C47A5A";
      } else if (headings[j].closest(".category-card")) {
        headings[j].style.color = "#202C39";
      }
    }

    console.log(
      "Category DOM updated via getElementsByClassName & getElementsByTagName. Total category cards: " +
        cards.length
    );
  };

  const handleCardClick = () => {
    applyCategoryDomHighlight(category.name);
  };

  const handleButtonClick = (event) => {
    event.stopPropagation();
    applyCategoryDomHighlight(category.name);

    if (onSelect) {
      onSelect(category.name);
    }
  };

  return (
    <Card
      className="category-card"
      onClick={handleCardClick}
      sx={{
        width: "100%",
        textAlign: "center",
        p: 2,
        borderRadius: 3,
        transition: "0.4s",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 8px 18px rgba(32,44,57,0.2)"
        }
      }}
    >
      {category.image && (
        <CardMedia
          component="img"
          image={category.image}
          alt={category.name}
          sx={{
            width: "100%",
            height: { xs: 220, sm: 280 },
            objectFit: "cover",
            borderRadius: 2
          }}
        />
      )}

      <CardContent>
        <Typography
          variant="h5"
          component="h3"
          sx={{
            color: "#202C39",
            fontFamily: "Georgia, serif",
            fontWeight: "bold"
          }}
        >
          {category.name}
        </Typography>

        <Typography sx={{ my: 1 }}>
          {category.description}
        </Typography>

        <Button
          component={Link}
          to={category.link || "/product"}
          onClick={handleButtonClick}
          sx={{
            color: "#71877B",
            fontWeight: "bold",
            "&:hover": { color: "#C47A5A" }
          }}
        >
          {category.buttonText || "SHOP NOW →"}
        </Button>
      </CardContent>
    </Card>
  );
}

export default CategoryCard;

import React from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";

import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import image1 from "../assets/image1.jpg";
import "../../src/cards.css";

function RepeatedCards(props) {
  return (
    <div>
      <Card sx={{ maxWidth: 345, marginRight: "5px" }}>
        <CardMedia sx={{ height: 140 }} image={image1} title="green iguana" />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {props.title}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
           {props.desc}
          </Typography>
        </CardContent>
        <CardActions>
          <Button size="small">Share</Button>
          <Button size="small">Learn More</Button>
        </CardActions>
      </Card>

      
    </div>
  );
}

export default RepeatedCards;

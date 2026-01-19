import './feature.css';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import AddBusinessIcon from '@mui/icons-material/AddBusiness';
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import React from "react";
import Header from '../../RepeateItems/Header';

function Features() {

    const featureItem = [
        {
            icon:  <AssignmentTurnedInIcon fontSize="large" color="primary" />,
            title: 'High Quality',
              desc: 'this is paragraph describing the feature in brief'


        },
        {
            icon: <AddBusinessIcon/> ,
            title: "Growth Focused",
            desc: "Helping Your Business Reach New Heights"
        },
        {
           icon:  <SupportAgentIcon/>,
           title:"24/7 Support",
           desc: 'Our Team Is Always Ready To Assist You.'
        }
    ]


  return (
    <Box className="features-section">
      
        <Header>Features</Header> 
      

      <Grid container spacing={4} justifyContent="center">
        {featureItem.map((feature) => (
            <Grid item xs={12} sm={6} md={4} align="center">
            <Box className= 'feature-card' textAlign= 'center'>
               {feature.icon}
          <Typography >{feature.title}</Typography>
          <Typography>
           {feature.desc}
          </Typography>
            </Box>
        </Grid>

            
        ))}
       
      </Grid>

    </Box>
  );
}

export default Features;

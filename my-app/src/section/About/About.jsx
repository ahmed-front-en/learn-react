// import Grid from '@mui/material/Grid'
// import React from 'react'
// import aboutImg from '../../assets/aboutImg.jpg'



// function About() {
//   return (
//     <>
//      <Box className='about-section' sx={{padding: '4rem 0'}}>
//         <Grid container spacing={4}>
//             <Grid item xs={12} md={6}>
//               <Box className='about-img-wrapper'>
//                <img src={aboutImg} />
//               </Box>
//             </Grid>
//         </Grid>
//      </Box>
//     </>
//   )
// }

// export default About




import React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import aboutImg from "../../assets/aboutImg.jpg";
import Typography from "@mui/material/Typography";
import './about.css'
import Header from "../../RepeateItems/Header";

function About() {
  return (
    <>
    <Header>Aput Us</Header>
    <Box className="about-section" sx={{ padding: "4rem 0" }}>
      <Grid container spacing={4} alignItems="center">
        
        <Grid item xs={12} md={6}>
          <Box className="about-img-wrapper">
            <img className="abi-mg"
              src={aboutImg}
              alt="about us"
            //   style={{ width: "100%", height: "auto" }}
            />
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box className='about-text' sx={{textAlign: {xs: 'center', md: 'left'}}}>
            <Typography variant="h4" gutterBottom>
                About Us
            </Typography>

             <Typography variant="body1" gutterBottom>
              We Are dinamic team commited To Delivring excellence and Driving inmovation
            </Typography>

               <Typography variant="body1" >
                Our Messiom is to excced cuustomer expectations By Providing top-motch Sulations 
            </Typography>
          </Box>
        </Grid>

      </Grid>
    </Box>
    </>
  );
}

export default About;

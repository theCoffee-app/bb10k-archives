import React, { useState } from "react";
import { Box, Paper, Typography } from '@mui/material'

export default function ShirtCard({shirtObj}) {

    const [imgSrc, setImgSrc] = useState(shirtObj.img);
    const logo = 'src/assets/bb10klogo.png';

    return(
        <Box sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 1,
            height: "100%"
            }}
        >
            <Paper elevation={3} sx={{ m: 0.5, p: 1, px: 4, height: "100%" }}>
                <Typography variant='h2' sx={{ mt: 3 }}>
                    { shirtObj.year }
                </Typography>
                <Box
                    component="img"
                    sx={{
                        width: '100%',       // Changes width to respond to the grid
                        height: 370,         // Keeps the cards at a uniform height
                        objectFit: 'contain' // Ensures the image fits entirely within the box without distortion
                    }}
                    src={ imgSrc }
                    onError={() => {
                        if (imgSrc !== logo) {
                            setImgSrc(logo)
                        }
                    }}
                />
            </Paper>
        </Box>
    )
}
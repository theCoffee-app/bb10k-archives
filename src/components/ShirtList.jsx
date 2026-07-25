import React, { useState } from "react";
import { Container, Box, Paper, Typography, Grid, Button } from '@mui/material'
import ShirtCard from "./ShirtCard"
import ShirtDetail from "./ShirtDetail"
import ShirtButton from "./ShirtButton"
import { bb10kShirtData } from "../data/shirtData"
import { techShirtData } from "../data/techShirtData"
import { sub40Data } from "../data/sub40Data"


export default function ShirtList() {
  const [activeData, setActiveData] = useState(bb10kShirtData)
    
return(
        <Container sx={{ py: 4 }}> 
          <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  gap: 2, 
                  mb: 4 // Adds margin to the bottom to separate buttons from the grid
              }}>
                  {/* 3. Set up the buttons. We use a conditional 'variant' so the active button looks highlighted */}
                <ShirtButton 
                    label="Shirts" 
                    targetData={bb10kShirtData} 
                    activeData={activeData} 
                    setActiveData={setActiveData} 
                />
                
                <ShirtButton 
                    label="Tech" 
                    targetData={techShirtData} 
                    activeData={activeData} 
                    setActiveData={setActiveData} 
                />
                
                <ShirtButton 
                    label="Sub40" 
                    targetData={sub40Data} 
                    activeData={activeData} 
                    setActiveData={setActiveData} 
                />
              </Box>
            <Grid container spacing={3}>
                {activeData.map((shirt) => (
                    shirt.img !== "" ? (
                        <Grid item xs={12} sm={6} md={4} lg={4} key={shirt.img}>
                            <Box sx={{
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-between",
                                gap: 1,
                                height: '100%'
                            }}>
                                <ShirtCard 
                                    shirtObj={ shirt } 
                                />
                                {/* <ShirtDetail 
                                    shirtObj={ shirt } 
                                /> */}
                            </Box>
                        </Grid>
                    ) : null
                ))}
            </Grid>
        </Container>
)
}
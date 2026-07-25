import React from 'react'
import { Container, Box, Paper, Typography, List, ListItem, ListItemText } from '@mui/material'
import ShirtCard from './ShirtCard'

function ShirtDetail({shirtObj}) {
    return (
        <Container>
                <Box sx={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-inbetween",
                        gap: 1
                        }}>
                    <Paper elevation={3} sx={{ m: 0.5, p: 1, px: 4 }}>
                        <Typography variant='h3'>
                            Details:
                        </Typography>
                        <List sx={{ textAlign: "center" }}>
                            <ListItemText>
                            <strong>Material: </strong> { shirtObj.material } 
                            </ListItemText>
                            <ListItemText> 
                                <strong>Color: </strong> { shirtObj.color }
                            </ListItemText>
                            <ListItemText> 
                                <strong>Lettering: </strong> { shirtObj.lettering }
                            </ListItemText>
                            <ListItemText>
                                <strong>Dates: </strong> { shirtObj.dates }
                            </ListItemText>
                        </List>
                    </Paper>
                </Box>
        </Container>
    )
}

export default ShirtDetail
import React from 'react'
import {Typography, Box, Stack, Button, Container, containerClasses} from '@mui/material';
import Soufriere from '../../assets/images/soufriere.jpg'

const Hero = () => {
    return (
        <Container id="home">
            <Stack 
            direction={{xs: 'column', md: 'row'}}
            spacing={2}
            sx={{
                width: '100%',
                justifyContent: 'center',
                alignItems:'center',
                minHeight:'85vh',
            }}
            >           
            <Box
                sx={{
                    width: {xs:'100%', md: "50%"},
                    padding: '3rem 0',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection:'column',
                    gap:'.5rem',
                    alignItems:'center'
                }}
            >
               <Typography variant="h1" sx={{fontsize: {xs: '3rem', md:'4rem'}}}>Guadeloupe for all </Typography>
               <Typography variant='h4' sx={{ fontsize: {xs:'1rem', md: '1.5rem'}}}>The Guadeloupe start now</Typography> 
               <Button variant="contained" color='secondary' href="#home"> Lets go Now</Button>

            </Box>
            <Box sx={{
                witdh: "50%",
                padding: 2,
                textAlign:'center',
            }}>
                <img src={Soufriere} alt="soufriere"
                style={{witdh:'100%'}}
                />

            </Box>

            </Stack>

        </Container>
    )
}

export default Hero
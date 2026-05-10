import React from 'react';
import products from '../../assets/nature.js';
import {Container, Card, CardActions, CardContent, CarMedia, Button, Typography} from '@mui/material';
import Grid from '@mui/material/Grid';


const Nature =()=>{
    return (
        <Box sx={{my: '5rem'}} id="nature">
            <Typography variant="h5" sx={{textAlign:'center'}}> Featured Natures </Typography>
        <Grid container spacing={3} sx={{padding: 3, justifyContent:'center'}}>
            {products.map((product)=> (
                <Grid item="true" xs={12} sm={6} md={4}>
                    <Card sx={{ maxwitdh: 345, textAlign: "center", padding: 2}}>
                        <CarMedia
                        component="img"
                        height="200"
                        image={product.image}
                        alt={product.title}
                        />

                    </Card>
                
                </Grid>
            ))}



        </Grid>
           

        </Box>
    )
}

export default Nature
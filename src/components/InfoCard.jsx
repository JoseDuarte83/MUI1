import { Card, CardContent, CardMedia, Typography } from "@mui/material";

export default function InfoCard(){
    return(
        <Card sx={{maxWidth:345, margin:'20px auto'}}>
            <CardMedia
                component='img'
                height='140'
                image="https://media.istockphoto.com/id/1934523700/photo/close-up-on-man-hand-using-mobile-phone.jpg?s=1024x1024&w=is&k=20&c=8rb1PLOQMgOY52356fBOBjWfVknpGT-uxfeJk_h3ols="
                alt="Imagen aleatoria"
            />
            <CardContent>
                <Typography gutterBottom variant="h5">Título de card</Typography>
               <Typography variant="body2" color="text.secondary">Ejemplo de tarjeta con MUI</Typography> 
            </CardContent>
        </Card>
    );
}
import { Button } from "@mui/material";
import { TextField, Checkbox, FormControlLabel, Stack } from "@mui/material";

function Formulario() {
    return( <div style={{padding: 20}}>
       <Stack spacing={2}>
        <TextField label="Nombre" variant="outlined"/>
        <TextField label="Email" variant="outlined"/>
        <FormControlLabel control={<Checkbox/>} label="Acepto los términos"/>
        <Button variant="contained">Enviar</Button>
       </Stack>
       
    </div>
    ); 
}

export default Formulario;
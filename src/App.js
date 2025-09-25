// import { Button } from "@mui/material";
// import { TextField, Checkbox, FormControlLabel, Stack } from "@mui/material";
// import Formulario from "./components/Formulario";
// import { createTheme, ThemeProvider } from "@mui/material";

import { useState } from "react";
import { Container, Button, Snackbar, Alert } from "@mui/material";
import Header from "./components/Header";
import InfoCard from "./components/InfoCard";
import ConfirmDialog from "./components/ConfirmDialog";
// import './App.css';

// const theme = createTheme({
//     palette: {
//         primary:{
//             main: '#1976d2'
//         },
//         secondary:{
//             main: '#f50057'
//         },
//     },
// });

function App() {
   const [dialogOpen, setDialogOpen] = useState(false);
   const [snackbarOpen, setSnackbarOpen] = useState(false);

   const handleConfirm = ()=>{
    setDialogOpen(false);
    setSnackbarOpen(false);
   }; 
   return(
    <>
    <Header/>
    <Container>
    <InfoCard/>
    <Button variant="contained" color="secondary" onClick={()=> setDialogOpen(true)}>
        Eliminar
    </Button>
    <ConfirmDialog
    open={dialogOpen}
    onClose={()=> setDialogOpen(false)}
    onConfirm={handleConfirm}
    />
    <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={()=> setSnackbarOpen(false)}
    >
        <Alert severity="success" onClose={()=> setSnackbarOpen(false)}>
            Acción confirmada
        </Alert>

    </Snackbar>
    </Container>
    </> 
   );
}

export default App;
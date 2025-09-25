import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";

export default function ConfirmDialog({open, onClose, onConfirm}){
    return(
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>Estas seguro?</DialogTitle>
            <DialogContent>
                <DialogContentText>
                    Esta acción no se puede deshacer... Desea continuar?
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancelar</Button>
                <Button onClick={onConfirm} color="error">confirmar</Button>
            </DialogActions>
        </Dialog>
    );
}
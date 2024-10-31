import { AuthenticatedTemplate } from "@azure/msal-react";
import { Box, Typography, AppBar, Toolbar } from "@mui/material";;
import { useAtom } from "jotai";
import { consultorioAtom } from "../../state/state";

export const Home = () => {
    const [consultorio] = useAtom(consultorioAtom);

    return (
        <AuthenticatedTemplate>
            {<>
                <AppBar position="static">
                    <Toolbar>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                            {consultorio ? consultorio.name : "Consultorio Go"}
                        </Typography>
                    </Toolbar>
                </AppBar>
                <Box sx={{ maxWidth: 400, margin: "auto", mt: 4 }}>
                        <Typography variant="h4" gutterBottom>
                            Bienvenido a {consultorio.name}
                        </Typography>
                </Box>
            </>
            }
        </AuthenticatedTemplate>
    );
};
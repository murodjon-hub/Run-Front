import { Box, Container, Stack } from "@mui/material";
import React from "react";
import Divider from "../../components/divider";   

export default function Statistics () {
    return(
        <div className= {"static-frame"}>
            <Container>
                <Stack className="info">
                    <Stack className="static-box">
                        <Box className= "static-num"><img src="/img/nike.png"></img></Box>
                    </Stack>
                    
                    <Divider height="64" width="2" bg="#ffffffff"/>

                           <Stack className="static-box">
                        <Box className= "static-num"><img src="/img/adidas.png"></img></Box>
                    </Stack>

                     <Divider height="64" width="2" bg="#ffffffff"/>

                           <Stack className="static-box">
                        <Box className= "static-num"><img src="/img/puma.png"></img></Box>
                    </Stack>
                    
                     <Divider height="64" width="2" bg="#ffffffff"/>

                           <Stack className="static-box">
                           <Box className= "static-num"><img src="/img/new-balance.png"></img></Box>
                           </Stack>
                            <Divider height="64" width="2" bg="#ffffffff"/>
                           <Stack className="static-box">
                           <Box className= "static-num"><img src="/img/fila.png"></img></Box>
                           </Stack>
                </Stack>
            </Container>
        </div>
    );
}
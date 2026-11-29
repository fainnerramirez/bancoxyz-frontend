import { Box, Container, Flex, Heading, Image, Stack, Text, useColorModeValue } from "@chakra-ui/react"
import LoginForm from "features/auth/components/login-form"
import LoginAsset from "./assets/login-asset.jpg"
import LogoApp from "components/logo"

const LoginPage = () => {

    return (
        <Container
            maxW={"container.xl"}
            flex="1"
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            gap={10}
            flexDirection={{ base: "column", md: "row" }}
        >
            <Stack display={{base: "none", md: "block"}} width={{ base: "100%", md: "50%" }}>
                <Box position="relative" width={{ base: "50%", md: "100%" }} mx="auto">
                    <Image
                        src={LoginAsset}
                        alt=""
                        w="100%"
                        h={{ base: 'auto', md: '100%' }}
                        objectFit={{ base: 'contain', md: 'cover' }}
                        borderRadius={"lg"}
                    />
                    <Text
                        position="absolute"
                        bottom="4%"
                        left="4%"
                        width="92%"
                        color="white"
                        fontSize={{ base: "xs", md: "5xl" }}
                        fontWeight="bold"
                        lineHeight="shorter"
                        textShadow="0 1px 4px rgba(0, 0, 0, 0.8)"
                    >
                        AHORRA. 
                        <br />
                        ENVÍA. CRECE.
                    </Text>
                </Box>
            </Stack>
            <Stack
                width={{ base: "100%", md: "50%" }}
                direction={"column"}
                textAlign={"center"}
                gap={10}
            >
                <Flex direction={"column"} gap={2}>
                    <LogoApp justify={"center"} direction={"column"}/>
                    <Heading>¡Qué bueno verte!</Heading>
                    <Text color={useColorModeValue("blackAlpha.600", "white")}>Inicia sesión para consultar tu saldo y hacer transferencias.</Text>
                </Flex>
                <LoginForm />
            </Stack>
        </Container>
    )
}

export default LoginPage
import { Box, Container, Flex, Heading, Image, Stack, Text, useColorModeValue } from "@chakra-ui/react"
import LoginForm from "features/auth/components/login-form"
import LoginAsset from "./assets/login-asset.jpg"
import LogoApp from "components/logo"
import { useAuthStore } from "features/auth/store/authStore"
import { CredentialsValue } from "features/auth/types"
import { login } from "features/auth/services/authService"
import { AxiosError } from "axios"
import { Navigate } from "react-router-dom"
import { toast } from "sonner"

const LoginPage = () => {
    const session = useAuthStore((state) => state.session);
    const setSession = useAuthStore((state) => state.setSession);
    const textColor = useColorModeValue("blackAlpha.600", "white");

    const handleLogin = async (credentials: CredentialsValue) => {
        try {
            const response = await login(credentials)
            setSession(response);
            toast.success(`Bienvenido ${session?.user?.name}`, {
                description: "Iniciaste sesión correctamente."
            })
        } catch (err) {

            if (err instanceof AxiosError && err.response?.status === 401) {
                toast.error('Correo o contraseña incorrectos.');
                return;
            }
            console.log("Error: ", err)
            toast.error('No pudimos iniciar sesión. Inténtalo de nuevo.');
        }
    };

    if (session) return <Navigate to="/" replace />;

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
            <Stack display={{ base: "none", md: "block" }} width={{ base: "100%", md: "50%" }}>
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
                    <LogoApp justify={"center"} direction={"column"} />
                    <Heading>¡Qué bueno verte!</Heading>
                    <Text color={textColor}>Inicia sesión para consultar tu saldo y hacer transferencias.</Text>
                </Flex>
                <LoginForm onSubmitHandler={handleLogin} />
            </Stack>
        </Container>
    )
}

export default LoginPage
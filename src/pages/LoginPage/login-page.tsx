import { Box, Container, Flex, Heading, Image, Stack, Text, useColorModeValue } from "@chakra-ui/react"
import LoginForm from "features/auth/components/login-form"
import LoginAsset from "./assets/login-asset.jpg"
import LogoApp from "components/logo"
import { useAuthStore } from "features/auth/store/auth-store"
import { CredentialsValue } from "features/auth/types"
import { login } from "features/auth/services/auth-service"
import { AxiosError } from "axios"
import { Navigate } from "react-router-dom"
import { toast } from "sonner"
import { PageMotion, MotionCard } from "components/motion/page-motion"
import { AnimatePresence, useReducedMotion } from "framer-motion"
import { useEffect, useState } from "react"
import WelcomeIntro from "./welcome-intro"

const LoginPage = () => {
    const session = useAuthStore((state) => state.session);
    const setSession = useAuthStore((state) => state.setSession);
    const shouldReduceMotion = useReducedMotion();
    const [showWelcome, setShowWelcome] = useState(!shouldReduceMotion);
    const textColor = useColorModeValue("blackAlpha.600", "white");
    const pageBackground = useColorModeValue("gray.50", "app.canvas");
    const cardBackground = useColorModeValue("white", "app.surface");
    const cardBorder = useColorModeValue("gray.100", "app.border");
    const boxShadowTheme = useColorModeValue(
        "0 20px 50px rgba(15, 23, 42, 0.10)",
        "0 24px 60px rgba(0, 0, 0, 0.28)"
    )

    useEffect(() => {
        if (shouldReduceMotion || session) {
            setShowWelcome(false);
            return undefined;
        }

        const timeout = window.setTimeout(() => setShowWelcome(false), 2800);
        return () => window.clearTimeout(timeout);
    }, [session, shouldReduceMotion]);

    const handleLogin = async (credentials: CredentialsValue) => {
        try {
            const response = await login(credentials)
            setSession(response);
            toast.success(`Bienvenido ${response.user.name}`, {
                description: "Iniciaste sesión correctamente.",
                duration: 7000
            })
        } catch (err) {

            if (err instanceof AxiosError && err.response?.status === 401) {
                toast.error('Correo o contraseña incorrectos.', {
                    duration: 5000
                });
                return;
            }
            // console.log("Error: ", err)
            toast.error('No pudimos iniciar sesión. Inténtalo de nuevo.', {
                duration: 5000
            });
        }
    };

    if (session) return <Navigate to="/" replace />;

    return (
        <AnimatePresence mode="wait">
        {showWelcome ? (
            <WelcomeIntro key="welcome" onSkip={() => setShowWelcome(false)} />
        ) : (
        <Box
            key="login"
            flex="1"
            minH={{ base: "auto", md: "100dvh" }}
            display="flex"
            alignItems="center"
            bg={pageBackground}
        >
            <Container
                maxW="1180px"
                py={{ base: 6, md: 10 }}
                display={"flex"}
                justifyContent={"center"}
                alignItems={"center"}
                gap={{ base: 6, lg: 10 }}
                flexDirection={{ base: "column", md: "row" }}
            >
                <PageMotion>
                    <Stack display={{ base: "none", lg: "block" }} width="100%">
                        <Box position="relative" width="100%" height={{ lg: "620px" }} mx="auto" overflow="hidden" borderRadius="2xl" boxShadow="xl">
                            <Image
                                src={LoginAsset}
                                alt="Persona usando Banco XYZ"
                                w="100%"
                                h="100%"
                                objectFit="cover"
                            />
                            <Box position="absolute" inset="0" bg="linear-gradient(180deg, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.72) 100%)" />
                            <Text
                                position="absolute"
                                bottom="8%"
                                left="8%"
                                width="84%"
                                color="white"
                                fontSize={{ lg: "5xl" }}
                                fontWeight="bold"
                                lineHeight="shorter"
                                letterSpacing="tight"
                            >
                                AHORRA.
                                <br />
                                ENVÍA. CRECE.
                            </Text>
                        </Box>
                    </Stack>
                </PageMotion>
                <MotionCard>
                    <Stack
                        width="100%"
                        direction={"column"}
                        textAlign={"center"}
                        gap={8}
                        maxW="460px"
                        mx="auto"
                        p={{ base: 6, sm: 8 }}
                        borderWidth="1px"
                        borderColor={cardBorder}
                        bg={cardBackground}
                        borderRadius="2xl"
                        boxShadow={boxShadowTheme}
                    >
                        <Flex direction={"column"} gap={3}>
                            <LogoApp justify={"center"} direction={"row"} iconSize={"48px"} />
                            <Heading size="xl" mt={2}>¡Qué bueno verte!</Heading>
                            <Text color={textColor} lineHeight="tall">Inicia sesión para consultar tu saldo y hacer transferencias.</Text>
                        </Flex>
                        <LoginForm onSubmitHandler={handleLogin} />
                        <Text color={"gray.400"} fontSize="sm" lineHeight="tall">Cada paso que das hoy te acerca a tus sueños.
                            <br />
                            En {" "}
                            <span style={{ fontWeight: "bolder" }}
                            >Banco XYZ</span>, estamos contigo.
                        </Text>
                    </Stack>
                </MotionCard>
            </Container>
        </Box>
        )}
        </AnimatePresence>
    )
}

export default LoginPage
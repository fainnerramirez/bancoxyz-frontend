import { Container, Heading, Image, Stack } from "@chakra-ui/react"
import LoginForm from "features/auth/components/login-form"
import LoginAsset from "./assets/login-asset.png"

const LoginPage = () => {
    return (
        <Container
            maxW={"container.lg"}
            height={"100%"}
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            gap={10}
        >
            <Stack width={"50%"}>
                <Image
                    src={LoginAsset}
                    height={"100%"}
                    width={"100%"}
                />
            </Stack>
            <Stack
                width={"50%"}
                direction={"column"}
            >
                <Heading>Bienvenido</Heading>
                <LoginForm />
            </Stack>
        </Container>
    )
}

export default LoginPage
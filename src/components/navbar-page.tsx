import { Box, Button, Flex, Heading } from "@chakra-ui/react"
import LogoApp from "./logo"
import { SunIcon } from "@phosphor-icons/react/dist/ssr"

const NavbarPage = () => {
    return (
        <Flex as="nav" gap={2} p={4} borderBottomWidth="1px"justifyContent={"space-around"} >
            <LogoApp />
            <Button colorScheme="carbon">
                <SunIcon/>
            </Button>
        </Flex>
    )
}

export default NavbarPage
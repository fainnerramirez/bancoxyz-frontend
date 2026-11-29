import { Flex } from "@chakra-ui/react"
import LogoApp from "./logo"
import ColorModeButton from "./ColorModeButton/ColorModeButton"

const NavbarPage = () => {
    return (
        <Flex as="nav" gap={2} p={4} borderBottomWidth="1px" justifyContent={{ base: "space-between", md: "space-around" }} >
            <LogoApp />
            <ColorModeButton />
        </Flex>
    )
}

export default NavbarPage
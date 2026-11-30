import { FormControl, FormHelperText, FormLabel, Input, InputGroup, InputLeftElement, InputProps } from "@chakra-ui/react"
import { EnvelopeSimpleIcon } from "@phosphor-icons/react"

interface InputEmailProps extends InputProps {
    error?: string
}

const InputEmail = ({ error, ...props }: InputEmailProps) => {
    return (
        <FormControl isInvalid={!!error}>
            <FormLabel>Correo electrónico</FormLabel>
            <InputGroup>
                <InputLeftElement pointerEvents="none" height="48px" color="gray.400">
                    <EnvelopeSimpleIcon size={20} weight="regular" />
                </InputLeftElement>
                <Input
                    type="email"
                    variant="outline"
                    height="48px"
                    pl="12"
                    borderColor="gray.200"
                    _dark={{ borderColor: "app.border", bg: "app.surfaceRaised" }}
                    _hover={{ borderColor: "gray.300" }}
                    _focusVisible={{
                        borderColor: "carbon.500",
                        boxShadow: "0 0 0 1px var(--chakra-colors-carbon-500)",
                    }}
                    autoComplete="email"
                    {...props}
                />
            </InputGroup>
            {error && <FormHelperText role="alert" color={"red.400"} textAlign={"left"}>{error}</FormHelperText>}
        </FormControl>
    )
}

export default InputEmail
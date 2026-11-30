import { FormControl, FormErrorMessage, FormHelperText, FormLabel, IconButton, Input, InputGroup, InputLeftElement, InputProps, InputRightElement } from "@chakra-ui/react"
import { EyeClosedIcon, EyeIcon, LockKeyIcon } from "@phosphor-icons/react"
import { useState } from "react"

interface InputPasswordProps extends InputProps {
    error?: string
}

const InputPassword = ({ error, ...props }: InputPasswordProps) => {

    const [show, setShow] = useState<boolean>(false)
    const handleShowPassword = () => setShow(!show)

    return (
        <FormControl isInvalid={!!error}>
            <FormLabel>Contraseña</FormLabel>
            <InputGroup>
                <InputLeftElement pointerEvents="none" height="48px" color="gray.400">
                    <LockKeyIcon size={20} weight="regular" />
                </InputLeftElement>
                <Input
                    type={show ? "text" : "password"}
                    variant="outline"
                    height="48px"
                    pl="12"
                    pr="12"
                    borderColor="gray.200"
                    _dark={{ borderColor: "app.border", bg: "app.surfaceRaised" }}
                    _hover={{ borderColor: "gray.300" }}
                    _focusVisible={{
                        borderColor: "carbon.500",
                        boxShadow: "0 0 0 1px var(--chakra-colors-carbon-500)",
                    }}
                    autoComplete="current-password"
                    {...props}
                />
                <InputRightElement height="48px" width="48px">
                    <IconButton
                        variant="ghost"
                        size="sm"
                        aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}
                        type="button"
                        onClick={handleShowPassword}
                        icon={show ? <EyeIcon size={20} /> : <EyeClosedIcon size={20} />}
                    />
                </InputRightElement>
            </InputGroup>
            {error ? (
                <FormErrorMessage textAlign={"left"}>{error}</FormErrorMessage>
            ) : (
                <FormHelperText textAlign={"left"}>Debe tener al menos 4 caracteres.</FormHelperText>
            )}
        </FormControl>
    )
}

export default InputPassword
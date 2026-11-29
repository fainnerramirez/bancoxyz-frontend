import { Button, FormControl, FormErrorMessage, FormHelperText, FormLabel, Input, InputGroup, InputProps, InputRightElement } from "@chakra-ui/react"
import { EyeClosedIcon, EyeIcon } from "@phosphor-icons/react"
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
            <InputGroup size='md'>
                <Input
                    type={show ? 'text' : 'password'}
                    variant={"filled"}
                    {...props}
                />
                <InputRightElement width='4.5rem'>
                    <Button h='1.75rem' size='sm' onClick={handleShowPassword}>
                        {show ? <EyeIcon /> : <EyeClosedIcon />}
                    </Button>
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
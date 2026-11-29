import { FormControl, FormHelperText, FormLabel, Input, InputProps } from "@chakra-ui/react"

interface InputEmailProps extends InputProps {
    error?: string
}

const InputEmail = ({ error, ...props }: InputEmailProps) => {
    return (
        <FormControl>
            <FormLabel>Correo electrónico</FormLabel>
            <Input type='email' variant={"filled"} {...props}/>
            {error && <FormHelperText role="alert" color={"red.400"}>{error}</FormHelperText>}
        </FormControl>
    )
}

export default InputEmail
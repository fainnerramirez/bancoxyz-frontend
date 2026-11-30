import { Button, Stack } from "@chakra-ui/react"
import { useForm, type SubmitHandler } from "react-hook-form"
import { CredentialsValue } from "features/auth/types"
import InputEmail from "./input-email"
import InputPassword from "./input-password"
import { MotionCard } from "components/motion/page-motion"

type LoginFormProps = {
    onSubmitHandler: (formValues: CredentialsValue) => Promise<void>
}

const LoginForm = ({ onSubmitHandler }: LoginFormProps) => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<CredentialsValue>({
        defaultValues: { email: "", password: "" },
    })

    const onSubmit: SubmitHandler<CredentialsValue> = (data) => onSubmitHandler(data)

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <MotionCard delay={0.12}>
            <Stack spacing={5}>
                <InputEmail
                    error={errors.email?.message}
                    placeholder="Ingresa tu correo"
                    aria-label="Correo electrónico"
                    {
                    ...register("email",
                        {
                            required: "El correo electrónico es obligatorio",
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: "correo electrónico inválido",
                            }
                        })
                    }
                />
                <InputPassword
                    error={errors.password?.message}
                    placeholder='Ingresa tu contraseña'
                    aria-label="Contraseña"
                    {
                    ...register("password",
                        {
                            required: "La contraseña es obligatoria",
                            minLength: {
                                value: 4,
                                message: 'Debe tener al menos 4 caracteres',
                            }
                        }
                    )
                    }
                />
                <Button
                    type="submit"
                    isLoading={isSubmitting}
                    loadingText="Iniciando sesión..."
                    colorScheme="carbon"
                    height="48px"
                    mt={1}
                    fontWeight="bold"
                    borderRadius="lg"
                    _dark={{
                        bg: "blue.300",
                        color: "gray.900",
                        _hover: { bg: "blue.200" },
                        _active: { bg: "blue.400" },
                    }}
                >
                    Iniciar sesión
                </Button>
            </Stack>
            </MotionCard>
        </form>
    )
}

export default LoginForm
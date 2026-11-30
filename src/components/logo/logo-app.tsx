import { Flex, FlexProps, Heading, Image, ImageProps } from '@chakra-ui/react';
import logoImage from 'assets/images/logo-bancoxyz.png';

interface LogoAppProps extends FlexProps {
  iconSize?: ImageProps['boxSize'];
}

const LogoApp = ({ iconSize = "40px", ...props }: LogoAppProps) => {
  return (
    <Flex align="center" gap={3} {...props}>
      <Image src={logoImage} alt="" boxSize={iconSize} objectFit="contain" />
      <Heading as="span" size="md" whiteSpace="nowrap" fontWeight="extrabold" color="app.text">
        Banco XYZ
      </Heading>
    </Flex>
  );
};

export default LogoApp;
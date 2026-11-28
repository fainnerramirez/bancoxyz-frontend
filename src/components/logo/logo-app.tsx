import { Flex, FlexProps, Heading, Image } from '@chakra-ui/react';
import logoImage from 'assets/images/logo-bancoxyz.png';

const LogoApp = (props: FlexProps) => {
  return (
    <Flex align="center" gap={3} {...props}>
      <Image src={logoImage} alt="" boxSize="40px" objectFit="contain" />
      <Heading as="span" size="md" whiteSpace="nowrap" fontWeight={"extrabold"}>
        Banco XYZ
      </Heading>
    </Flex>
  );
};

export default LogoApp;
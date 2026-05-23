import { Container, IconLink, Icons, NameLink } from "./styles";

import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <Container>
      <p>Desenvolvido por</p>

      <NameLink
        href="https://joaodev-pro.vercel.app/"
        target="_blank"
        rel="noreferrer"
      >
        João Victor
      </NameLink>

      <Icons>
        <IconLink href="https://github.com/JoaoDev-Pro" target="_blank">
          <FaGithub />
        </IconLink>

        <IconLink href="https://www.linkedin.com/in/joao-victor-devs/" target="_blank">
          <FaLinkedin />
        </IconLink>
      </Icons>
    </Container>
  );
}

export default Footer;
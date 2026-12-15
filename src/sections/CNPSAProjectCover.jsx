import ProjectCover from "../components/ProjectCover";
import cnpsaCover from "../assets/images/covers/cnpsa_cover.png";

function CNPSAProjectCover() {
  return (
    <ProjectCover
      image={cnpsaCover}
      tags={["Meio ambiente", "Transparência de dados"]}
      title="CNPSA"
      subtitle="O sistema nacional de pagamentos por serviços ambientais"
      text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
      link="#" // pegar link do projeto
    />
  );
}

export default CNPSAProjectCover;

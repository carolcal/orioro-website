import ProjectCover from "../components/ProjectCover";
import redusCover from "../assets/images/covers/redus_cover.png";

function ReDUSProjectCover() {
  return (
    <ProjectCover
      image={redusCover}
      tags={["Desenvolvimento urbano", "Sustentabilidade"]}
      title="ReDUS"
      subtitle={
        <>
          Rede de Desenvolvimento
          <br />
          Urbano Sustentável.
        </>
      }
      text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
      link="https://www.redus.org.br/"
    />
  );
}

export default ReDUSProjectCover;

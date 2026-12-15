import ProjectCover from "../components/ProjectCover";
import georedusCover from "../assets/images/covers/georedus_cover.png";

function GeoReDUSProjectCover() {
  return (
    <ProjectCover
      reverse
      image={georedusCover}
      tags={["Dados Públicos", "Políticas Públicas", "Open source"]}
      title="GeoReDUS"
      subtitle="Dados georeferenciados para os 5.760 municipios brasileiros!"
      text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
      link="https://www.redus.org.br/georedus?v=v0"
    />
  );
}

export default GeoReDUSProjectCover;

import { useOutletContext } from "react-router-dom";
import Grid from "../components/redesign/Grid";

export default function Projects() {
  const { unlocked } = useOutletContext();

  return <Grid projectsOnly playing={unlocked} />;
}

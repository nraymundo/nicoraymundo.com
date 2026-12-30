import { useOutletContext } from "react-router-dom";
import Grid from "../components/redesign/Grid";

export default function Home() {
  const { unlocked } = useOutletContext();

  return <Grid playing={unlocked} />;
}

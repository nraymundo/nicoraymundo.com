import { useOutletContext } from "react-router-dom";
import Grid from "../components/redesign/Grid";
import SpinningCat from "../components/redesign/SpinningCat";

export default function Home() {
  const { unlocked } = useOutletContext();

  return (
    <>
      <Grid playing={unlocked} />
      <SpinningCat />
    </>
  );
}

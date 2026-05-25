import "./index.css";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { loadFont } from "@remotion/google-fonts/Poppins";

const { fontFamily } = loadFont(); 

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MyComp"
        component={MyComposition}
        durationInFrames={1455}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          fontFamily,
        }}
      />
    </>
  );
};
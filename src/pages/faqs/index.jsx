import { Fade } from "react-awesome-reveal";
import FaqsPost from "./FaqsPost";

const Faqs = () => {
  return (
    <Fade triggerOnce={true}>
      <FaqsPost />
    </Fade>
  );
};

export default Faqs;

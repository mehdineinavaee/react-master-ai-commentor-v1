import { Fade } from "react-awesome-reveal";
import FaqsPost from "./FaqPost";

const Faqs = () => {
  return (
    <Fade triggerOnce={true}>
      <FaqsPost />
    </Fade>
  );
};

export default Faqs;

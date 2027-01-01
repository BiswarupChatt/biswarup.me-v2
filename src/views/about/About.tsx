import PageMeta from "../../global/components/PageMeta";
import WrapperComp from "../../global/components/WrapperComp";
import Experience from "./Components/Experience";
import ContactComp from "../../global/components/ContactComp";
import Hero from "./Components/Hero";
import InfiniteScrollComp from "../../global/components/InfiniteScrollComp";
import { profile } from "../../data/profile";

export default function About() {
  return (
    <>
      <PageMeta
        title="About"
        description={`The journey and work experience of ${profile.name}, from graphic designer to ${profile.jobTitle}.`}
      />
      <WrapperComp>
        <Hero />
        <Experience />
      </WrapperComp>
      <InfiniteScrollComp />
      <WrapperComp>
        <ContactComp />
      </WrapperComp>
    </>
  );
}

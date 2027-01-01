import PageMeta from "../../global/components/PageMeta";
import WrapperComp from "../../global/components/WrapperComp";
import Hero from "./components/Hero";
import ProjectShowcase from "./components/ProjectShowcase";
import ContactComp from "../../global/components/ContactComp";
import InfiniteScrollComp from "../../global/components/InfiniteScrollComp";
import { profile } from "../../data/profile";

export default function Projects() {
  return (
    <>
      <PageMeta
        title="Projects"
        description={`Websites and full-stack applications built by ${profile.name} with React, Node.js and MongoDB.`}
      />
      <WrapperComp>
        <Hero />
        <ProjectShowcase />
      </WrapperComp>
      <InfiniteScrollComp />
      <WrapperComp>
        <ContactComp />
      </WrapperComp>
    </>
  );
}

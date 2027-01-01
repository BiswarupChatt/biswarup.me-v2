import PageMeta from "../../global/components/PageMeta";
import WrapperComp from "../../global/components/WrapperComp";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import ContactComp from "../../global/components/ContactComp";
import InfiniteScrollComp from "../../global/components/InfiniteScrollComp";
import { profile } from "../../data/profile";

export default function Home() {
  return (
    <>
      <PageMeta description={profile.siteDescription} />
      <WrapperComp>
        <Hero />
      </WrapperComp>
      <InfiniteScrollComp />
      <WrapperComp>
        <AboutMe />
        <ContactComp />
      </WrapperComp>
    </>
  );
}

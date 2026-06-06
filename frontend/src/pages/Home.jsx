import { useState, useEffect } from "react";
import useTheme from "../hooks/useTheme";
import Navbar  from "../components/Navbar";
import  Hero  from "../components/Hero";
import Footer from "../components/Footer";
import PopularDestinations from "./PopularDestinations";
import MustHaveSlider from "../components/MustHaveSlider";
import HotelsSlider from "../components/HotelsSlider";
import GuidesSlider from "../components/GuidesSlider";
import FAQ from "./FAQ";
import Planner from "./Planner";

const Home =() => {
  const [dark, setDark] = useState(false);

useEffect(() => {
  if (dark) document.documentElement.classList.add("dark");
  else document.documentElement.classList.remove("dark");
}, [dark]);
  
  return (
    <>
      <Navbar dark={dark} setDark={setDark} />
      <Hero />
      <Planner/>
      {/* <Cards /> */}
      <main className="bg-gradient-to-b from-slate-100 to-white bg-white text-black dark:bg-black dark:text-white">
        <PopularDestinations />
        {/* <TripsSlider /> */}
        <MustHaveSlider />
        <HotelsSlider />
        <FAQ />
        <GuidesSlider />
      </main>
      <Footer />
    </>
  );
}
export default Home;
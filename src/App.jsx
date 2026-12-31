import Education from "./Education";
import First from "./First";
import Skills from "./Skills";
import Project from "./project";
import Footer from "./Footer";

function App() {
  return (
    <>
      <div className=" bg-fixed bg-[url('/bg.png')]">
        <First />
        <Skills />
        <Project />
        <Education />
        <Footer />
      </div>
    </>
  );
}

export default App;

import Education from "./Education";
import First from "./First";
import Skills from "./Skills";
import Project from "./project";

function App() {
  return (
    <>
      <div className=" bg-fixed bg-[url('/bg.png')]">
        <First />
        <Skills />
        <Project />
        <Education />
      </div>
    </>
  );
}

export default App;

import profile from "./assets/profile.jpeg";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaFilePdf
} from "react-icons/fa";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { TypeAnimation } from "react-type-animation";

function App() {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div className="bg-slate-950 text-white min-h-screen relative overflow-hidden">
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"></div>

<div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 border-b border-slate-800">
<h1 className="text-2xl font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">          Punith's Portfolio
        </h1>

        <div className="flex gap-6">
          <a href="#about" className="hover:text-cyan-400 transition">About</a>
<a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
<a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
<a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
<section
  data-aos="fade-up"
  className="flex flex-col items-center justify-center h-[55vh] text-center px-6"
>

  <img
    src={profile}
    alt="Punith"
    className="w-40 h-40 rounded-full object-cover border-4 border-cyan-400 mb-6 hover:scale-110 transition duration-500"
  />

  <h1 className="text-6xl font-bold mb-4">
    Hi, I'm Punith Raju V 👋
  </h1>

  <TypeAnimation
  sequence={[
    "Software Developer",
    2000,
    "Data Science Enthusiast",
    2000,
    "Problem Solver",
    2000,
  ]}
  wrapper="h2"
  speed={50}
  repeat={Infinity}
  className="text-2xl text-cyan-400 mb-6 font-semibold"
/>

  <p className="max-w-2xl text-gray-400 text-lg">
    Passionate about building software solutions and
    data-driven applications.
  </p>
  <div className="flex gap-4 mt-6">
  <a
    href="/resume.pdf"
    target="_blank"
    rel="noreferrer"
    className="border border-cyan-400 px-6 py-3 rounded-xl hover:bg-cyan-400 hover:text-black transition"
  >
    Download Resume
  </a>

  <a
    href="#contact"
    className="border border-cyan-400 px-6 py-3 rounded-xl hover:bg-cyan-400 hover:text-black transition"
  >
    Contact Me
  </a>
</div>

</section>

      {/* About */}
<section
  id="about"
  data-aos="fade-right"
  className="px-10 py-20"
>
  <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">
    About Me
  </h2>

  <div className="grid md:grid-cols-2 gap-10">

    {/* Left Side */}
    <div className="space-y-5">
      <p className="text-gray-300 text-xl leading-9">
        I'm a passionate Computer Science student at{" "}
        <span className="text-cyan-400 font-semibold">
          Channabasaveshwara Institute of Technology, Tumkur
        </span>
        , and I pursued my B.E. in Computer Science and Engineering
        with a CGPA of <span className="text-cyan-400 font-semibold">8.2 / 10</span>.
      </p>

      <p className="text-gray-300 text-xl leading-9">
        As a{" "}
        <span className="text-cyan-400 font-semibold">
          Software Developer & Data Science enthusiast
        </span>
        , I'm skilled in{" "}
        <span className="text-cyan-400 font-semibold">
          Python , SQL and Machine Learning 
        </span>
        . I love building data-driven applications and intelligent systems
        that solve real-world problems.
      </p>

      <p className="text-gray-300 text-xl leading-9">
        Beyond coding, I enjoy reading books that broaden my perspective
        on technology and life. I'm always curious about how AI and data
        science can create meaningful impact in everyday life.
      </p>

      <p className="text-gray-300 text-xl leading-9">
  From developing Machine Learning projects to working on Private 5G
  Network analytics, I enjoy turning ideas into practical solutions.
  I am actively seeking opportunities where I can contribute, learn,
  and grow as a Software Developer and Data Science professional.
</p>
    </div>

    {/* Right Side */}
    <div className="bg-slate-900 p-8 rounded-2xl">
      <h3 className="text-2xl font-bold text-cyan-400 mb-6">
        Interests
      </h3>

      <div className="flex flex-wrap gap-3">
        <span className="bg-slate-800 px-4 py-2 rounded-full">Data Science</span>
        <span className="bg-slate-800 px-4 py-2 rounded-full">AI & ML</span>
        <span className="bg-slate-800 px-4 py-2 rounded-full">Python</span>
        <span className="bg-slate-800 px-4 py-2 rounded-full">Java</span>
        <span className="bg-slate-800 px-4 py-2 rounded-full">Problem Solving</span>
        <span className="bg-slate-800 px-4 py-2 rounded-full">Reading Books</span>
        <span className="bg-slate-800 px-4 py-2 rounded-full">Open Source</span>
      </div>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-2 gap-4">
        <div className="bg-slate-800 p-4 rounded-xl text-center">
          <p className="text-3xl font-bold text-cyan-400">4+</p>
          <p className="text-gray-400 text-sm mt-1">Projects Built</p>
        </div>
        <div className="bg-slate-800 p-4 rounded-xl text-center">
          <p className="text-3xl font-bold text-cyan-400">8.2</p>
          <p className="text-gray-400 text-sm mt-1">CGPA</p>
        </div>
        <div className="bg-slate-800 p-4 rounded-xl text-center">
          <p className="text-3xl font-bold text-cyan-400">3+</p>
          <p className="text-gray-400 text-sm mt-1">Months Internship</p>
        </div>
        <div className="bg-slate-800 p-4 rounded-xl text-center">
          <p className="text-3xl font-bold text-cyan-400">90%+</p>
          <p className="text-gray-400 text-sm mt-1">ML Accuracy</p>
        </div>
      </div>
    </div>

  </div>
</section>

      {/* Skills */}
      <section
  id="skills"
  data-aos="zoom-in"
  className="px-10 py-20"
>
        <h2 className="text-4xl font-bold mb-10">
          Skills
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-slate-900 p-6 rounded-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300">Python</div>
          <div className="bg-slate-900 p-6 rounded-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300">C Programming</div>
          <div className="bg-slate-900 p-6 rounded-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300">SQL</div>
          <div className="bg-slate-900 p-6 rounded-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300">Data Science</div>
          <div className="bg-slate-900 p-6 rounded-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300">Machine Learning</div>
          <div className="bg-slate-900 p-6 rounded-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300">Java</div>
          <div className="bg-slate-900 p-6 rounded-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300">Git</div>
          <div className="bg-slate-900 p-6 rounded-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300">React.js</div>
        </div>
      </section>

      {/* Projects */}
<section
  id="projects"
  data-aos="fade-up"
  className="px-10 py-20"
>
  <h2 className="text-4xl font-bold mb-10 text-cyan-400">
    Projects
  </h2>

  <div className="grid md:grid-cols-2 gap-8">

    {/* Project 1 */}
    <div className="bg-slate-900 p-6 rounded-xl">
      <h3 className="text-2xl font-semibold mb-3">
        AI Interview Analyzer
      </h3>

      <p className="text-gray-400 mb-4">
        Built a real-time interview analysis system using Python,
        Streamlit, OpenCV, and DeepFace. Integrated speech-to-text
        processing and facial emotion detection to generate confidence
        scores and downloadable performance reports.
      </p>

      <p className="text-cyan-400 text-sm mb-4">
        Python • Streamlit • OpenCV • DeepFace
      </p>

      <a
        href="https://github.com/Punith132/AI-Interview-Analyzer"
        target="_blank"
        rel="noreferrer"
        className="inline-block bg-cyan-500 hover:bg-cyan-600 transition px-4 py-2 rounded-lg text-white font-semibold"
      >
        View on GitHub
      </a>
    </div>

    {/* Project 2 */}
    <div className="bg-slate-900 p-6 rounded-xl">
      <h3 className="text-2xl font-semibold mb-3">
        EEG-Based Cognitive State Analysis
      </h3>

      <p className="text-gray-400 mb-4">
        Processed EEG signals and developed Machine Learning and Deep
        Learning models to classify cognitive states. Achieved an
        F1-score of 0.91 using LSTM and evaluated performance using
        accuracy, precision, recall, and confusion matrices.
      </p>

      <p className="text-cyan-400 text-sm mb-4">
        Python • LSTM • Random Forest • XGBoost
      </p>

      <a
        href="https://github.com/Punith132/EEG-BASED-COGNITIVE-STATE-ANALYSIS-DURING-MUSIC-LISTENING-FOR-RELAXATION"
        target="_blank"
        rel="noreferrer"
        className="inline-block bg-cyan-500 hover:bg-cyan-600 transition px-4 py-2 rounded-lg text-white font-semibold"
      >
        View on GitHub
      </a>
    </div>

    {/* Project 3 */}
    <div className="bg-slate-900 p-6 rounded-xl">
      <h3 className="text-2xl font-semibold mb-3">
        Fraud Detection System
      </h3>

      <p className="text-gray-400 mb-4">
        Developed a Machine Learning-based fraud detection system and
        deployed it using FastAPI. Implemented data preprocessing,
        feature engineering, and real-time prediction APIs for scalable
        fraud analysis.
      </p>

      <p className="text-cyan-400 text-sm mb-4">
        Python • FastAPI • Machine Learning • REST API
      </p>

      <a
        href="https://github.com/Punith132/fraud-detection-project"
        target="_blank"
        rel="noreferrer"
        className="inline-block bg-cyan-500 hover:bg-cyan-600 transition px-4 py-2 rounded-lg text-white font-semibold"
      >
        View on GitHub
      </a>
    </div>

    {/* Project 4 */}
    <div className="bg-slate-900 p-6 rounded-xl">
      <h3 className="text-2xl font-semibold mb-3">
        Assessing Mathematics Learning in Higher Education
      </h3>

      <p className="text-gray-400 mb-4">
        Developed Machine Learning models using Logistic Regression and
        SVM to predict student performance. Improved model accuracy
        from 71% to 87% through feature engineering and hyperparameter
        tuning.
      </p>

      <p className="text-cyan-400 text-sm mb-4">
        Python • Logistic Regression • SVM • Matplotlib
      </p>

      <a
        href="https://github.com/Punith132/ASSESSING-MATHEMATICS-LEARNING-IN-HIGHER-EDUCATION"
        target="_blank"
        rel="noreferrer"
        className="inline-block bg-cyan-500 hover:bg-cyan-600 transition px-4 py-2 rounded-lg text-white font-semibold"
      >
        View on GitHub
      </a>
    </div>

  </div>
</section>
      {/* Education & Experience */}
<section
  id="education"
  data-aos="fade-left"
  className="px-10 py-20"
>
  <h2 className="text-5xl font-bold text-center text-cyan-400 mb-20">
    Education & Experience
  </h2>

  <div className="relative max-w-6xl mx-auto">

    {/* Timeline Line */}
    <div className="absolute left-1/2 top-0 h-full w-1 bg-cyan-400 -translate-x-1/2"></div>

    {/* BE */}
    <div className="relative flex justify-start mb-20">
      <div className="w-5/12 bg-slate-900 p-6 rounded-xl border border-slate-700">
        <h3 className="text-2xl font-bold">
          B.E. Computer Science and Engineering
        </h3>

        <p className="text-cyan-400 mt-2">
          Channabasaveshwara Institute of Technology, Tumkur
        </p>

        <p className="mt-2 text-gray-400">
          2022 – 2026
        </p>

        <p className="text-cyan-400 font-semibold">
          CGPA: 8.2 / 10
        </p>
      </div>

      <div className="absolute left-1/2 top-10 w-5 h-5 bg-cyan-400 rounded-full -translate-x-1/2"></div>
    </div>

    {/* PUC */}
    <div className="relative flex justify-end">
      <div className="w-5/12 bg-slate-900 p-6 rounded-xl border border-slate-700">
        <h3 className="text-2xl font-bold">
          Pre-University Course (PCMC)
        </h3>

        <p className="text-cyan-400 mt-2">
          The Master’s PU College, Tumkur
        </p>

        <p className="mt-2 text-gray-400">
          2020 – 2022
        </p>

        <p className="text-cyan-400 font-semibold">
          Percentage: 80.65%
        </p>
      </div>

      <div className="absolute left-1/2 top-10 w-5 h-5 bg-cyan-400 rounded-full -translate-x-1/2"></div>
    </div>

  </div>
   <div className="relative max-w-6xl mx-auto">

    {/* Timeline Line */}
    <div className="absolute left-1/2 top-0 h-full w-1 bg-cyan-400 -translate-x-1/2"></div>

    {/* Internship */}
    <div className="relative flex justify-start mb-20">
      <div className="w-5/12 bg-slate-900 p-6 rounded-xl border border-slate-700">
        <h3 className="text-2xl font-bold">
          Machine Learning Intern
        </h3>

        <p className="text-cyan-400 mt-2">
          Centre of Excellence in Private 5G Networks
        </p>

        <p className="mt-2 text-gray-400">
          Feb 2026 – May 2026
        </p>

        <p className="mt-4 text-gray-300">
          Developed an Intelligent PDU Session Failure Prediction
          system using Random Forest and Logistic Regression,
          achieving over 90% classification accuracy.
        </p>

        <p className="mt-3 text-cyan-400 text-sm">
          Python • Scikit-Learn • Random Forest • Logistic Regression • Open5GS
        </p>
      </div>

      <div className="absolute left-1/2 top-10 w-5 h-5 bg-cyan-400 rounded-full -translate-x-1/2"></div>
    </div>

    {/* BCG X */}
    <div className="relative flex justify-end">
      <div className="w-5/12 bg-slate-900 p-6 rounded-xl border border-slate-700">
        <h3 className="text-2xl font-bold">
          BCG X – Introduction to Data for Decision Makers
        </h3>

        <p className="text-cyan-400 mt-2">
          Forage Job Simulation
        </p>

        <p className="mt-2 text-gray-400">
          May 2026
        </p>

        <p className="mt-4 text-gray-300">
          Completed a virtual job simulation focused on
          data-driven decision making, business analysis,
          and interpreting data to support strategic decisions.
        </p>

        <a
          href="https://drive.google.com/file/d/1vYeFyXOGEes8Q9dZnGp-mstbMJuKP-hr/view?usp=sharing"
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-4 text-cyan-400"
        >
          View Credential
        </a>
      </div>

      <div className="absolute left-1/2 top-10 w-5 h-5 bg-cyan-400 rounded-full -translate-x-1/2"></div>
    </div>

  </div>
</section>
  
     

      {/* Contact */}
<section
  id="contact"
  className="py-24 text-center bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950"
>
  <h2 className="text-5xl font-bold mb-8">
    Get In Touch
  </h2>

  <p className="text-gray-400 text-xl mb-12">
    Let's connect and create something amazing together!
  </p>

  <div className="flex justify-center gap-8 flex-wrap">

    {/* LinkedIn */}
    <a
      href="https://www.linkedin.com/in/punith-raju-v-25066237b/"
      target="_blank"
      rel="noreferrer"
      className="w-16 h-16 flex items-center justify-center rounded-full bg-slate-800 border border-cyan-400 hover:scale-110 transition"
    >
      <FaLinkedin size={28} />
    </a>

    {/* Email */}
    <a
      href="mailto:punithrajprv132264@gmail.com"
      className="w-16 h-16 flex items-center justify-center rounded-full bg-slate-800 border border-cyan-400 hover:scale-110 transition"
    >
      <FaEnvelope size={28} />
    </a>

    {/* GitHub */}
    <a
      href="https://github.com/Punith132"
      target="_blank"
      rel="noreferrer"
      className="w-16 h-16 flex items-center justify-center rounded-full bg-slate-800 border border-cyan-400 hover:scale-110 transition"
    >
      <FaGithub size={28} />
    </a>

    {/* Resume */}
    <a
      href="/resume.pdf"
      target="_blank"
      rel="noreferrer"
      className="w-16 h-16 flex items-center justify-center rounded-full bg-slate-800 border border-cyan-400 hover:scale-110 transition"
    >
      <FaFilePdf size={28} />
    </a>

  </div>
</section>
<footer className="text-center py-8 text-gray-500 border-t border-slate-800">
  © 2026 Punith Raju V • Built with React & Tailwind CSS
</footer>

    </div>
  );
}

export default App;
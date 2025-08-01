import React, { useRef, useState, useEffect } from "react";
import {
  Home,
  User,
  FileText,
  Lightbulb,
  Briefcase,
  Code,
  GraduationCap,
  MessageSquare,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Menu,
  X,
} from "lucide-react";
import "./App.css";
// import React, { useRef } from 'react'; // Make sure useRef is imported if you're using it

function App() {
  const aboutRef = useRef(null);
  const cvRef = useRef(null);
  const skillsRef = useRef(null);
  const experienceRef = useRef(null);
  const projectsRef = useRef(null);
  const educationRef = useRef(null);
  const recommendationRef = useRef(null);
  const contactRef = useRef(null);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Array of landscape image URLs for the slideshow

  const heroImages = ["/Image2.jpg", "/Image7.jpg", "/Image1.jpg"];

  useEffect(() => {
    // Set up interval for image slideshow
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000); // Change image every 5 seconds (5000 milliseconds)

    // Clear interval on component unmount
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  const handleDownloadCV = () => {
    const cvUrl =
      "https://drive.google.com/file/d/1Qa3MKB513oIo0o6szQXuPSkzpeRLyXcV/view?usp=drive_link";
    const link = document.createElement("a");
    link.href = cvUrl;
    link.setAttribute("download", "VICTORIA_B_AMPONSAH_CV.pdf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    console.log("Attempting to download CV from:", cvUrl);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-inter text-gray-800">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-200 shadow-md py-4 px-6 md:px-12 flex justify-between items-center rounded-b-lg">
        <div className="text-xl font-bold text-indigo-700">
          VICTORIA B. AMPONSAH
        </div>
        {/* Desktop Navigation */}
        <ul className="hidden md:flex space-x-6">
          <li>
            <button
              onClick={() => scrollToSection(aboutRef)}
              className="text-gray-700 hover:text-indigo-700 transition duration-300 flex items-center"
            >
              <User size={18} className="mr-1" /> About
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection(cvRef)}
              className="text-gray-700 hover:text-indigo-700 transition duration-300 flex items-center"
            >
              <FileText size={18} className="mr-1" /> CV
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection(skillsRef)}
              className="text-gray-700 hover:text-indigo-700 transition duration-300 flex items-center"
            >
              <Lightbulb size={18} className="mr-1" /> Skills
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection(experienceRef)}
              className="text-gray-700 hover:text-indigo-700 transition duration-300 flex items-center"
            >
              <Briefcase size={18} className="mr-1" /> Experience
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection(projectsRef)}
              className="text-gray-700 hover:text-indigo-700 transition duration-300 flex items-center"
            >
              <Code size={18} className="mr-1" /> Projects
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection(educationRef)}
              className="text-gray-700 hover:text-indigo-700 transition duration-300 flex items-center"
            >
              <GraduationCap size={18} className="mr-1" /> Education
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection(recommendationRef)}
              className="text-gray-700 hover:text-indigo-700 transition duration-300 flex items-center"
            >
              <MessageSquare size={18} className="mr-1" /> Recommendation
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection(contactRef)}
              className="text-gray-700 hover:text-indigo-700 transition duration-300 flex items-center"
            >
              <Mail size={18} className="mr-1" /> Contact
            </button>
          </li>
        </ul>
        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-gray-700 focus:outline-none"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed top-0 left-0 w-full h-full bg-white bg-opacity-95 z-40 flex flex-col items-center justify-center space-y-6 md:hidden rounded-lg mt-16">
          <button
            onClick={() => scrollToSection(aboutRef)}
            className="text-xl text-gray-800 hover:text-indigo-700 transition duration-300 flex items-center"
          >
            <User size={20} className="mr-2" /> About
          </button>
          <button
            onClick={() => scrollToSection(cvRef)}
            className="text-xl text-gray-800 hover:text-indigo-700 transition duration-300 flex items-center"
          >
            <FileText size={20} className="mr-2" /> CV
          </button>
          <button
            onClick={() => scrollToSection(skillsRef)}
            className="text-xl text-gray-800 hover:text-indigo-700 transition duration-300 flex items-center"
          >
            <Lightbulb size={20} className="mr-2" /> Skills
          </button>
          <button
            onClick={() => scrollToSection(experienceRef)}
            className="text-xl text-gray-800 hover:text-indigo-700 transition duration-300 flex items-center"
          >
            <Briefcase size={20} className="mr-2" /> Experience
          </button>
          <button
            onClick={() => scrollToSection(projectsRef)}
            className="text-xl text-gray-800 hover:text-indigo-700 transition duration-300 flex items-center"
          >
            <Code size={20} className="mr-2" /> Projects
          </button>
          <button
            onClick={() => scrollToSection(educationRef)}
            className="text-xl text-gray-800 hover:text-indigo-700 transition duration-300 flex items-center"
          >
            <GraduationCap size={20} className="mr-2" /> Education
          </button>
          <button
            onClick={() => scrollToSection(recommendationRef)}
            className="text-xl text-gray-800 hover:text-indigo-700 transition duration-300 flex items-center"
          >
            <MessageSquare size={20} className="mr-2" /> Recommendation
          </button>
          <button
            onClick={() => scrollToSection(contactRef)}
            className="text-xl text-gray-800 hover:text-indigo-700 transition duration-300 flex items-center"
          >
            <Mail size={20} className="mr-2" /> Contact
          </button>
        </div>
      )}

      {/* Hero Section - Image Slideshow */}
      <section className="relative h-screen flex items-center justify-center text-center text-white pt-20 overflow-hidden">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out"
            style={{
              backgroundImage: `url(${image})`,
              opacity: currentImageIndex === index ? 1 : 0,
            }}
          ></div>
        ))}
      </section>

      {/* About Me Section */}
      <section ref={aboutRef} id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            About Me
          </h2>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
            <div className="flex-shrink-0">
              <img
                src="/Me1.jpg"
                alt="Victoria B. Amponsah Profile"
                className="w-full h-full md:w-80 md:h-80 rounded-full object-cover shadow-xl border-4 border-gray-200 transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="text-lg leading-relaxed text-gray-700 text-center md:text-left">
              <p className="mb-4">
                Hello! I'm{" "}
                <span className="font-semibold text-indigo-700">
                  VICTORIA B. AMPONSAH
                </span>
                , a Junior Web Developer with a strong drive to create
                user-friendly and efficient web applications. My journey into
                programming began with a deep curiosity for how digital
                solutions work, which quickly evolved into a passion for
                crafting them.
              </p>
              <p className="mb-4">
                I possess a foundational understanding of modern web
                technologies and am dedicated to continuous learning and
                improvement. I thrive on problem-solving and am committed to
                writing clean, maintainable, and scalable code. My background in
                administrative roles has also honed my organizational skills,
                attention to detail, and ability to manage multiple tasks
                effectively.
              </p>
              <p>
                Outside of coding, I am an avid learner, constantly exploring
                new frameworks and technologies to expand my skill set. I am
                excited to collaborate on innovative projects and contribute to
                a dynamic team environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CV Section */}
      <section ref={cvRef} id="cv" className="py-20 bg-gray-100">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">
            My Curriculum Vitae
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Download my CV to learn more about my professional journey, skills,
            and experiences.
          </p>
          <button
            onClick={handleDownloadCV}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:scale-105 transition duration-300 ease-in-out transform focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 flex items-center justify-center mx-auto"
          >
            <FileText size={20} className="mr-2" /> Download CV
          </button>
        </div>
      </section>

      {/* Skills Section */}
      <section ref={skillsRef} id="skills" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            My Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Digital Proficiency */}
            <div className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <h3 className="text-2xl font-semibold text-indigo-700 mb-4">
                Digital Proficiency
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Microsoft Office (Word, Excel, PowerPoint)</li>
                <li>Adobe Creative Suite (Basic)</li>
                <li>Microsoft Information Management</li>
                <li>Data Entry & Management</li>
              </ul>
            </div>
            {/* Core Development Qualities */}
            <div className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <h3 className="text-2xl font-semibold text-indigo-700 mb-4">
                Core Development Qualities
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Problem Solving</li>
                <li>Strong Organizational Skills</li>
                <li>Adaptability</li>
                <li>Multitasking</li>
                <li>Attention to Detail</li>
              </ul>
            </div>
            {/* Communication & Project Management */}
            {/* <div className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <h3 className="text-2xl font-semibold text-indigo-700 mb-4">Communication & Project Management</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Written & Verbal Communication</li>
                <li>Procurement Management</li>
                <li>Time Management</li>
                <li>Service Management</li>
              </ul>
            </div> */}
            {/* Web Development Skills (added for Junior Web Developer role) */}
            <div className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <h3 className="text-2xl font-semibold text-indigo-700 mb-4">
                Web Development Basics
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>HTML & CSS</li>
                <li>JavaScript</li>
                <li>React.js (Basic)</li>
                <li>Tailwind CSS (Basic)</li>
                <li>Responsive Design Principles</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        ref={experienceRef}
        id="experience"
        className="py-20 bg-gray-100"
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Experience
          </h2>
          <div className="space-y-12">
            {/* Experience Item 1: Rivavic Company Limited */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-indigo-700 mb-2">
                Procurement / Administrative Assistant
              </h3>
              <p className="text-gray-600 mb-4">
                Rivavic Company Limited, Accra | May 2024 - April 2025
              </p>
              <ul className="list-disc list-outside ml-6 text-gray-700 space-y-2">
                <li>
                  Leveraged digital communication tools to manage a high volume
                  of internal and external communications, including email and
                  mail, on a daily basis.
                </li>
                <li>
                  Utilized digital systems for managing daily office operations,
                  ordering inventory, and preparing RFQs.
                </li>
                <li>
                  Provided administrative and clerical support, demonstrating
                  strong organizational skills and attention to detail.
                </li>
                <li>
                  Cultivated and maintained relationships with local vendors and
                  service providers, ensuring clear communication and
                  cost-effectiveness.
                </li>
                <li>
                  Independently drafted, edited, and audited digital procurement
                  documents such as Requests for Quotations and Proposals.
                </li>
              </ul>
            </div>
            {/* Experience Item 2: Cocoa Marketing Company (Ghana) Limited */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-indigo-700 mb-2">
                Depot Keeper Assistant (National Service)
              </h3>
              <p className="text-gray-600 mb-4">
                Cocoa Marketing Company (Ghana) Limited, Accra | November 2022 -
                September 2023
              </p>
              <ul className="list-disc list-outside ml-6 text-gray-700 space-y-2">
                <li>
                  Managed inventory processes, utilizing systematic approaches
                  to verify audit readiness, quality control, and accuracy of
                  stock.
                </li>
                <li>
                  Ensured orderly and accessible storage of items in warehouses
                  and supply rooms.
                </li>
                <li>
                  Adhered to regulations on environmental health, safety, and
                  corporate governance, improving operational efficiency.
                </li>
              </ul>
            </div>
            {/* Experience Item 3: Ledzokuku-Krowor Municipal Assembly Hospital */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-indigo-700 mb-2">
                Administrative Assistant (Intern)
              </h3>
              <p className="text-gray-600 mb-4">
                Ledzokuku-Krowor Municipal Assembly Hospital, Accra | June 2021
                - August 2021
              </p>
              <ul className="list-disc list-outside ml-6 text-gray-700 space-y-2">
                <li>
                  Maintained digital and physical filing systems to ensure data
                  cleanliness and accessibility.
                </li>
                <li>
                  Assisted in the Finance Department, performing secretarial and
                  administrative duties.
                </li>
                <li>
                  Handled communications, mail management, and daily data entry
                  tasks, showcasing attention to detail.
                </li>
                <li>Prepared reports and documentation for management.</li>
                <li>
                  Conducted research and assisted with data collection and
                  management procedures.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section ref={projectsRef} id="projects" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            My Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project 1 */}
            <div className="bg-gray-50 p-6 rounded-xl shadow-lg border border-gray-200 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <img
                src="/Pt2.jpg"
                alt="Project One"
                className="w-full h-full object-cover rounded-md mb-6 shadow-md"
              />
              <h3 className="text-2xl font-semibold text-indigo-700 mb-2">
                Bye-Bye Store
              </h3>
              <p className="text-gray-700 mb-4 flex-grow">
                A confidence-boosting shopping
                app for women to celebrate fresh starts after breakups—look
                amazing, feel unstoppable, and glow up in style.
              </p>
              <a
                href="https://bye-store.netlify.app/" // Placeholder Netlify link
                target="_blank"
                rel="noopener noreferrer"
                className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-6 rounded-full shadow-md transition duration-300 ease-in-out"
              >
                View Live
              </a>
            </div>
            {/* Project 2 */}
            <div className="bg-gray-50 p-6 rounded-xl shadow-lg border border-gray-200 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <img
                src="/RD.jpg"
                alt="Project Two"
                className="w-full h-full object-cover rounded-md mb-6 shadow-md"
              />
              <h3 className="text-2xl font-semibold text-indigo-700 mb-2">
                Library Management App
              </h3>
              <p className="text-gray-700 mb-4 flex-grow">
                A user-friendly app for managing book inventory, user checkouts,
                returns, and admin controls.
              </p>
              <a
                href="https://mflibrary.netlify.app/" // Placeholder Netlify link
                target="_blank"
                rel="noopener noreferrer"
                className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-6 rounded-full shadow-md transition duration-300 ease-in-out"
              >
                View Live
              </a>
            </div>
            {/* Project 3 */}
            <div className="bg-gray-50 p-6 rounded-xl shadow-lg border border-gray-200 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <img
                src="/CB2.jpg"
                alt="Project Three"
                className="w-full h-full object-cover rounded-md mb-6 shadow-md"
              />
              <h3 className="text-2xl font-semibold text-indigo-700 mb-2">
                CodeBlue
              </h3>
              <p className="text-gray-700 mb-4 flex-grow">
                A web app that helps users quickly find nearby health facilities
                and pharmacies with rare or urgent vaccines, reducing delays in
                critical medical situations.
              </p>
              <a
                href="https://codblue.netlify.app" // Placeholder Netlify link
                target="_blank"
                rel="noopener noreferrer"
                className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-6 rounded-full shadow-md transition duration-300 ease-in-out"
              >
                View Live
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Awards Section */}
      <section ref={educationRef} id="education" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Education & Awards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Education */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-indigo-700 mb-4">
                Education
              </h3>
              <ul className="list-disc list-outside ml-6 text-gray-700 space-y-4">
                <li>
                  <p className="font-semibold">Web Development</p>
                  <p>
                    Meltwater Entrepreneurial School of Technology & BTL, Accra
                  </p>
                  <p className="text-sm text-gray-500">May 2025 - Present</p>
                </li>
                <li>
                  <p className="font-semibold">
                    Bachelor of Art Sociology and Information Studies
                  </p>
                  <p>University of Ghana, Legon</p>
                  <p className="text-sm text-gray-500">
                    September 2018 - October 2022
                  </p>
                </li>
                <li>
                  <p className="font-semibold">WASSCE General Art</p>
                  <p>Accra Girls Senior High School, Accra</p>
                  <p className="text-sm text-gray-500">
                    September 2015 - October 2018
                  </p>
                </li>
              </ul>
            </div>
            {/* Awards */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-indigo-700 mb-4">
                Awards
              </h3>
              <ul className="list-disc list-outside ml-6 text-gray-700 space-y-4">
                <li>
                  <p className="font-semibold">
                    AI Augmented Professional Development Skills
                  </p>
                  <p>ALX</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Recommendation Section */}
      <section
        ref={recommendationRef}
        id="recommendation"
        className="py-20 bg-white"
      >
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Recommendations
          </h2>
          <div className="bg-gray-50 p-8 rounded-xl shadow-lg border border-gray-200 text-center">
            <p className="text-lg italic text-gray-700 mb-6">
              "Victoria is a highly motivated and quick learner. During their
              time with us, they consistently demonstrated a strong grasp of new
              concepts and an eagerness to apply them. Their administrative and
              organizational skills are exceptional, and I'm confident they will
              bring immense value to any development team."
            </p>
            <p className="font-semibold text-indigo-700">
              - LINDA, CEO, Tech Innovators{" "}
            </p>
          </div>
          {/* Add more recommendations if available */}
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} id="contact" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Contact Me
          </h2>
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2 space-y-6 text-gray-700 text-lg">
              <div className="flex items-center">
                <Mail size={24} className="text-indigo-600 mr-4" />
                <span>victoriabotemaa737@gmail.com</span>
              </div>
              <div className="flex items-center">
                <Phone size={24} className="text-indigo-600 mr-4" />
                <span>+233 500 621 242</span>
              </div>
              <div className="flex items-center">
                <MapPin size={24} className="text-indigo-600 mr-4" />
                <span>P.O. Box KD 409 Kanda - Accra, Ghana</span>
              </div>
              <div className="flex space-x-6 mt-8 justify-center md:justify-start">
                <a
                  href="https://www.linkedin.com/in/victoria-b-amponsah-example" // Placeholder LinkedIn
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-700 hover:text-indigo-700 transition duration-300"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={32} />
                </a>
                <a
                  href="https://github.com/victoria-b-amponsah-example" // Placeholder GitHub
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-700 hover:text-indigo-700 transition duration-300"
                  aria-label="GitHub Profile"
                >
                  <Github size={32} />
                </a>
                {/* Add more social media links as needed */}
              </div>
            </div>
            <div className="md:w-1/2 w-full">
              <form className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
                <div className="mb-6">
                  <label
                    htmlFor="name"
                    className="block text-gray-800 text-sm font-bold mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
                    placeholder="Your Name"
                  />
                </div>
                <div className="mb-6">
                  <label
                    htmlFor="email"
                    className="block text-gray-800 text-sm font-bold mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div className="mb-6">
                  <label
                    htmlFor="message"
                    className="block text-gray-800 text-sm font-bold mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
                    placeholder="Your message..."
                  ></textarea>
                </div>
                <div className="flex justify-center">
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:scale-105 transition duration-300 ease-in-out transform focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 text-center rounded-t-lg">
        <p>
          &copy; {new Date().getFullYear()} VICTORIA B. AMPONSAH. All rights
          reserved.
        </p>
        <p className="text-sm mt-2">Built with React and Tailwind CSS</p>
      </footer>
    </div>
  );
}

export default App;

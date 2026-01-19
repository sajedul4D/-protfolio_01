
"use client";
import React, { useEffect, useState } from "react";
import { WavyBackground } from "./components/ui/wavy-background";
import { CometCard } from "./components/ui/comet-card";
import './App.css'
import { FaArrowRight, FaMap, FaMapMarked, FaMapMarker, FaMapMarkerAlt, FaPhoneAlt ,FaHome} from "react-icons/fa";
import { AiFillProject } from "react-icons/ai";
import { GiSkills } from "react-icons/gi";
import { RiCustomerService2Line } from "react-icons/ri";

import { RiContactsLine } from "react-icons/ri";
import Marquee from "react-fast-marquee";
import { BiRightArrow } from "react-icons/bi";
import { FaArrowRightArrowLeft, FaMessage } from "react-icons/fa6";
import { MdEmail, MdMessage } from "react-icons/md";
// import Fun from "./components/ui/Fun";
import { MdOutlineContactPhone , MdPreview } from "react-icons/md";
import { div } from "framer-motion/client";
import AnimationTitle from "./AnimationTitle";
import TimeZone from "./TimeZone";



function App() {
 

  const [showMore,setShowMore]=useState(false)
  const [project,setProject]=useState(false)
  const [about,setabout]=useState(false)
  const handleAbout=()=>{
    setabout(!about)
  }

  const handleShowMore=()=>{
    setShowMore(!showMore)

  }
  const handleProject=()=>{
    setProject(!project)
  }
   const [color, setColor] = useState('#FF0000');
    useEffect(() => {
    let colorInterval;
    
    const changeColor = () => {
      // র্যান্ডম কালার জেনারেট করা
      const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
      setColor(randomColor);
    };
    
    // প্রথমে একবার কল
    changeColor();
    
    // তারপর ইন্টারভাল সেট করুন
    colorInterval = setInterval(changeColor, 2000); // প্রতি ২ সেকেন্ডে
    
    return () => {
      if (colorInterval) {
        clearInterval(colorInterval);
      }
    };
  }, []);

    
  const styles = {
  container: {
    padding: '40px',
    textAlign: 'center'
  },
  text: {
    
   
    transition: 'color 0.5s ease-in-out' // স্মুথ ট্রানজিশন
  }
};

// Header start
 const [active, setActive] = useState("banner_section");

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "banner_section",
        "about",
        "skills",
        "projects",
        "contact",
        "testimonials",
      ];

      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;

        const top = el.offsetTop - 120;
        const height = el.offsetHeight;
        const scrollY = window.scrollY;

        if (scrollY >= top && scrollY < top + height) {
          setActive(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkStyle = (id, activeColor) =>
    `flex items-center px-4 -mb-1 text-2xl font-bold
     transition-all duration-300 relative group
     ${
       active === id
         ? `${activeColor} scale-110`
         : "text-gray-400 hover:text-cyan-400"
     }`;
// Header End
 

  return (

    
    <div>
     

      <>
    
 

  <div className="">
    
     <div id="banner_section" className='container mx-auto  '>
   
  
    <WavyBackground style={styles.container}  >
     
<header className="p-4 mt-5  rounded-2xl border-t-4 border-purple-700 sticky top-0 z-50 backdrop-blur-md bg-opacity-80">
      <div className="container flex justify-between h-10 mx-auto md:justify-center md:space-x-8">

        {/* LEFT MENU */}
        <ul className="items-stretch hidden space-x-3 md:flex">
          <li title="Home">
            <a href="#banner_section" className={linkStyle("banner_section", "text-violet-500")}>
              <FaHome />
              <span className={`absolute left-0 -bottom-1 h-0.5 bg-violet-500 transition-all
                ${active === "banner_section" ? "w-full" : "w-0 group-hover:w-full"}`} />
            </a>
          </li>

          <li title="About">
            <a href="#about_section" className={linkStyle("about", "text-violet-500")}>
              <RiContactsLine />
              <span className={`absolute left-0 -bottom-1 h-0.5 bg-violet-500 transition-all
                ${active === "about" ? "w-full" : "w-0 group-hover:w-full"}`} />
            </a>
          </li>

          <li title="Skills">
            <a href="#skill_section" className={linkStyle("skills", "text-violet-500")}>
              <GiSkills />
              <span className={`absolute left-0 -bottom-1 h-0.5 bg-violet-500 transition-all
                ${active === "skills" ? "w-full" : "w-0 group-hover:w-full"}`} />
            </a>
          </li>
        </ul>

        {/* LOGO */}
        <a href="#banner_section" className="flex items-center p-2">
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 32 32" className="w-20 h-20 dark:text-violet-600">
  <path d="M22.5 9c-1.2-1.5-3.5-1.8-5.1-1.8-1.7 0-3.5 0.5-4.5 1.5-1 1-1 2.5 0 3.5 1 1 2.5 1 3.5 1 1 0 2.5 0 3.2 1 0.7 1 0 2-1 2.5-1 0.5-2.5 0.5-3.5 0.5-1.2 0-2.5-0.5-3-1.5l1.5-1c0.3 0.5 1 1 2 1 1 0 2.5 0 3-1 0.5-1 0-2-1-2.5-1-0.5-2.5-0.5-3.5-0.5-2 0-3.5 1-3.5 3s1.5 3 3.5 3c2 0 3.5-1 4-2l-1.5-1c-0.5 0.5-1.5 1-3 1-1.5 0-2.5-1-2.5-2s1-2 2.5-2c1 0 2 0.5 2.5 1l1.5-1z"></path>
</svg>

        </a>

        {/* RIGHT MENU */}
        <ul className="items-stretch hidden space-x-3 md:flex">
          <li title="Project">
            <a href="#project-section" className={linkStyle("projects", "text-green-400")}>
              <AiFillProject />
              <span className={`absolute left-0 -bottom-1 h-0.5 bg-green-400 transition-all
                ${active === "projects" ? "w-full" : "w-0 group-hover:w-full"}`} />
            </a>
          </li>

          <li title="Contact">
            <a href="#contact_section" className={linkStyle("contact", "text-green-400")}>
              <MdOutlineContactPhone />
              <span className={`absolute left-0 -bottom-1 h-0.5 bg-green-400 transition-all
                ${active === "contact" ? "w-full" : "w-0 group-hover:w-full"}`} />
            </a>
          </li>

          <li title="Testimonials">
            <a href="#client" className={linkStyle("testimonials", "text-green-400")}>
              <MdPreview />
              <span className={`absolute left-0 -bottom-1 h-0.5 bg-green-400 transition-all
                ${active === "testimonials" ? "w-full" : "w-0 group-hover:w-full"}`} />
            </a>
          </li>
        </ul>
      </div>
    </header>
  
      <div  className="max-w-4xl mx-auto pb-40 mt-40">
        <TimeZone></TimeZone>
        
      <p style={{ ...styles.text, color: color }} className="text-2xl md:text-4xl lg:text-7xl text-white font-bold inter-var text-center">
        HI, I'M  SAJEDUL 
      </p>
      <p  className=" md:text-2xl mt-4 text-white  inter-var text-center  font-thin ">
       <AnimationTitle></AnimationTitle>
      </p>
      <div className="flex justify-center items-center mt-10 gap-10  p-2">
        <button className="btn text-xl font-bold bg-purple-700 p-2 border-none">Download my cv</button>
        <button className="btn bg-white text-black border-none"> View My Work</button>
      </div>
      </div>
    </WavyBackground>
     </div>
     

 <header className="p-4 mt-30 rounded-2xl border-t-4 border-purple-600 sticky top-0 z-50 backdrop-blur-md bg-opacity-80">
      <div className="container  flex justify-between h-10 mx-auto md:justify-center md:space-x-8">

        {/* LEFT MENU */}
        <ul className="items-stretch hidden space-x-3 md:flex">
          <li title="Home">
            <a href="#banner_section" className={linkStyle("banner_section", "text-violet-500")}>
              <FaHome />
              <span className={`absolute left-0 -bottom-1 h-0.5 bg-violet-500 transition-all
                ${active === "banner_section" ? "w-full" : "w-0 group-hover:w-full"}`} />
            </a>
          </li>

          <li title="About">
            <a href="#about_section" className={linkStyle("about", "text-violet-500")}>
              <RiContactsLine />
              <span className={`absolute left-0 -bottom-1 h-0.5 bg-violet-500 transition-all
                ${active === "about" ? "w-full" : "w-0 group-hover:w-full"}`} />
            </a>
          </li>

          <li title="Skills">
            <a href="#skill_section" className={linkStyle("skills", "text-violet-500")}>
              <GiSkills />
              <span className={`absolute left-0 -bottom-1 h-0.5 bg-violet-500 transition-all
                ${active === "skills" ? "w-full" : "w-0 group-hover:w-full"}`} />
            </a>
          </li>
        </ul>

        {/* LOGO */}
        <a  className="flex items-center p-2">
         <img className="w-15 h-15 rounded-full" src="https://i.ibb.co.com/p6F8Cn8x/10c2a71f-bf57-4899-aa98-cef0b4200c2f-removebg-preview.png" alt="" />
        </a>

        {/* RIGHT MENU */}
        <ul className="items-stretch hidden space-x-3 md:flex">
          <li title="Project">
            <a href="#project-section" className={linkStyle("projects", "text-green-400")}>
              <AiFillProject />
              <span className={`absolute left-0 -bottom-1 h-0.5 bg-green-400 transition-all
                ${active === "projects" ? "w-full" : "w-0 group-hover:w-full"}`} />
            </a>
          </li>

          <li title="Contact">
            <a href="#contact_section" className={linkStyle("contact", "text-green-400")}>
              <MdOutlineContactPhone />
              <span className={`absolute left-0 -bottom-1 h-0.5 bg-green-400 transition-all
                ${active === "contact" ? "w-full" : "w-0 group-hover:w-full"}`} />
            </a>
          </li>

          <li title="Testimonials">
            <a href="#client" className={linkStyle("testimonials", "text-green-400")}>
              <MdPreview />
              <span className={`absolute left-0 -bottom-1 h-0.5 bg-green-400 transition-all
                ${active === "testimonials" ? "w-full" : "w-0 group-hover:w-full"}`} />
            </a>
          </li>
        </ul>
      </div>
    </header>
     <div id="about_section" className="py-20   ">
      <div className="container px-4 mx-auto mb-5 ">
        <div><h2 className="text-center text-3xl font-bold">ABOUT <span className="text-purple-700">ME</span></h2></div>
        <div className="w-20 h-1 bg-purple-500 mx-auto mb-10 mt-2"></div>
             <div className=" flex justify-center gap-20 bg-gray-950 px-3 rounded-2xl  ">   
              
    <div>
     <CometCard>
      <button
        type="button"
        className="my-10 flex w-80 cursor-pointer flex-col items-stretch rounded-[16px] border-0 bg-[#1F2121] p-2 saturate-0 md:my-20 md:p-4"
        aria-label="View invite F7RA"
        style={{
          transformStyle: "preserve-3d",
          transform: "none",
          opacity: 1,
        }}
      >
        <div className="mx-2 flex-1">
          <div className="relative mt-2 aspect-[3/4] w-full">
            <img
              loading="lazy"
              className="absolute inset-0 h-full w-full rounded-[16px] bg-blue-500 object-cover "
              alt="Invite background"
              src="https://i.ibb.co.com/mFcVrs8R/Smart-BG-2025-02-20-3c12c416-3f33-4c77-99d7-2754d17ae4f4.png"
              style={{
                boxShadow: "rgba(0, 0, 0, 0.05) 0px 5px 6px 0px",
                opacity: 1,
              }}
            />
          </div>
        </div>
        <div className="mt-2 flex flex-shrink-0 items-center justify-between p-4 font-mono text-white">
          <div className="text-xs">Jr. Web Developer</div>
          <div className="text-xs text-gray-300 opacity-50">Error</div>
        </div>
      </button>
    </CometCard>
    </div>
    <div className="mt-20 space-y-6">
      <h2 className="text-purple-800 text-4xl font-bold">
        Jr. Web Developer
      </h2>
      <p className="font-mono">
        I am Sajedul Tahsin, a passionate and dedicated Font_End <br /> developer with a deep enthusiasm for crafting modern, <br /> responsive, and user-centric websites. My core strength <br /> lies in working with React.js, a robust JavaScript library <br /> for building dynamic user interfaces, alongside Tailwind <br /> CSS. This utility-first CSS framework allows me to design  <br />sleek and efficient layouts with precision.
      </p>
      <div className=" flex justify-between items-center space-y-4">
        <div>
          <span className="text-xl font-semibold text-purple-700">Name : </span>
          <span>Sajedul Tahsin</span>
        </div>
       <div className="flex gap-2">
        <h2 className="text-xl font-semibold text-purple-700">Email: </h2>
        <span>sajedultasin17@gmail.com</span>

       </div>
       <div>
        
       </div>
      </div>
      <div className="flex justify-between items-center space-y-5">
       <div className="flex gap-2">
        <h2 className="text-xl font-semibold text-purple-700">From:</h2>
        <span>Mohakhali,Dhaka</span>
       </div>
       <div className="flex gap-2">
        <h2 className="text-xl font-semibold text-purple-700">Freelance:</h2>
        <span>Available</span>
       </div>
      </div>
      <button className="flex  items-center gap-5 border rounded-2xl bg-purple-600 p-2 font-bold" onClick={handleAbout}> {about ? "Hide":'More About ME'} <FaArrowRight></FaArrowRight> </button>
       
      </div>
      
    </div>
     <div className="bg-gray-950 rounded-2xl">  {about && <><div>
          <p className="text-center font-bold text-purple-500 text-xl py-10">Get to know more about me, my background, and what drives <br /> my passion for web development.</p>

          <div>
            <h2 className="text-center font-bold text-2xl mt-2">WHO IAM ?</h2>
              <div className="w-20 h-1 bg-purple-500 mx-auto mb-10 mt-2"></div>

              <div className="flex justify-center  gap-5">
                            <div className="relative group cursor-pointer  ">
  {/* Glow Layer: Eta card er pichone purple shadow toiri korbe */}
  <div className="absolute -inset-1 bg-purple-600 rounded-[2rem] blur-xl opacity-25 group-hover:opacity-60 transition duration-300"></div>

  {/* Main Card: Apnar original card code ekhabe thakbe */}
  <div className="relative  flex flex-col justify-center items-center border-purple-500/30  transition-transform duration-300 rounded-3xl shadow-lg text-white sticky top-0">
    <img 
      src="https://i.ibb.co.com/kg1bG4Lc/20250804-195347-lmc-8-4.jpg" 
      alt="Python Logo" 
      className=" w-70 rounded-2xl mb-4 mt-2 " 
    />
    
      <button className="w-full bg-purple-600 font-mono border rounded-2xl p-2">DownLoad CV</button>
    <button className="flex justify-center items-center gap-2 font-bold border p-2 rounded-2xl w-full mt-2 ">Contact <FaMessage></FaMessage></button>
    
    
  </div>
</div>
               <div className="w-[65%] mb-5">
                  <p className="font-serif"
                  >I am Sajedul Tahsin, a passionate and dedicated MERN stack web developer with a deep enthusiasm for crafting modern, responsive, and user-centric websites. My core strength lies in working with React.js, a robust JavaScript library for building dynamic user interfaces, alongside Tailwind CSS. This utility-first CSS framework allows me to design sleek and efficient layouts with precision. <br /> <br />

My journey began with a strong grasp of the fundamentals — HTML5, CSS3, and JavaScript — which I now combine with modern tools to build pixel-perfect, high-performance interfaces. While my primary focus is on front-end development, I also possess hands-on experience with back-end technologies, including MongoDB, Node.js, Express.js, Firebase, and JWT, which enables me to develop full-stack applications that are both secure and scalable. <br /><br />

I take pride in writing clean, maintainable code and always strive to deliver seamless user experiences. I stay continuously updated with the latest industry trends and enjoy exploring new tools and technologies that help me grow as a developer. Real-time projects, performance optimization, and creating intuitive UI/UX are at the heart of my development process. <br /><br />

As a lifelong learner, I embrace every challenge as an opportunity to expand my knowledge and skill set. I am always eager to take on impactful projects that allow me to grow both personally and professionally. With a detail-oriented mindset and a passion for creating meaningful digital solutions, I am committed to delivering high-quality work that not only meets expectations but often exceeds them.</p> <br /><br />

<h2 className="text-2xl font-bold text-blue-300">My Approach</h2> <br /><br />
<p className="font-serif">I believe in a user-centered approach to development, focusing on creating intuitive interfaces and seamless experiences. My process involves understanding the client's needs, researching the target audience, and implementing solutions that are both functional and aesthetically pleasing. <br /><br />

I'm passionate about clean code, performance optimization, and accessibility. I strive to build applications that are not only visually appealing but also fast, reliable, and accessible to all users.</p> <br /> <br />
<h2 className="font-bold text-2xl text-blue-300">Education & Experience</h2> <br />

 
 
    <div className="border-l-4 h-20 p-4 "> <span className="text-2xl font-bold">Diploma in Computer Science and Technology <br />
</span>
<span>Dhaka Polytechnic Institute | 2021-Present</span></div>
<br /><br />

 
 <h2  className="text-2xl font-bold text-blue-300">Interests & Hobbies</h2> <br />

 <p className="font-serif">I have a strong passion for technology, especially in the field of web development. I enjoy learning about new frameworks, libraries, and tools that enhance user experience and development efficiency. Exploring platforms like LeetCode and Codeforces to solve coding problems has become part of my daily routine, as it sharpens my logical thinking and problem-solving skills. I also love spending time coding personal projects where I can apply what I learn and challenge myself with new ideas. <br /><br />

Outside of coding, I find joy in listening to music, especially instrumental and lo-fi genres that help me stay calm and focused. During breaks, I occasionally play mobile games like PUBG to refresh my mind. These hobbies not only bring balance to my routine but also help me stay motivated, creative, and productive in my work and studies.</p> <br /><br />

               </div>
              
              </div>
          </div>
        </div></>}
      
      </div>

        </div>
        
        
      </div>
      

      <div id="skill_section" className= " rounded-2xl bg-gray-900 mt-10 mb-20">
        <br /> <br />
        <div>
         <h2 className="text-center text-4xl font-bold font-mono "><span className="text-purple-700 mt-10">My</span> Skills</h2> <br />
         <div className="w-20 h-1 bg-purple-500 mx-auto  ">
          
        </div>

        </div>
        <div className="grid grid-cols-7 gap-5 w-11/12 mx-auto mt-20  ">
                 <div className="relative group cursor-pointer ">
  {/* Glow Layer: Eta card er pichone purple shadow toiri korbe */}
  <div className="absolute -inset-1 bg-purple-600 rounded-[2rem] blur-xl opacity-25 group-hover:opacity-60 transition duration-300"></div>

  {/* Main Card: Apnar original card code ekhabe thakbe */}
  <div className=" relative border flex flex-col justify-center items-center py-8 px-12 bg-[#0d1117] border-purple-500/30 hover:scale-105 transition-transform duration-300 rounded-3xl shadow-lg text-white">
    <img 
      src="https://najim-dev2.vercel.app/skills/react.svg" 
      alt="Python Logo" 
      className="w-[80px] mb-4 mt-2 " 
    />
    <h1 className="text-2xl font-bold mt-2">React.Js</h1>
    <p className="text-center text-gray-400 mt-2">
      Font_End
    </p>
  </div>
</div>
                           <div className="relative group cursor-pointer">
  {/* Glow Layer: Eta card er pichone purple shadow toiri korbe */}
  <div className="absolute -inset-1 bg-purple-600 rounded-[2rem] blur-xl opacity-25 group-hover:opacity-60 transition duration-300"></div>

  {/* Main Card: Apnar original card code ekhabe thakbe */}
  <div className="relative border flex flex-col justify-center items-center py-8 px-12 bg-[#0d1117] border-purple-500/30 hover:scale-105 transition-transform duration-300 rounded-3xl shadow-lg text-white">
    <img 
      src="https://najim-dev2.vercel.app/skills/tailwind.svg" 
      alt="Python Logo" 
      className="w-[70px] mb-4  " 
    />
    <h1 className="text-2xl font-bold ">Tailwind css</h1>
    <p className="text-center text-gray-400 ">
      Font_End
    </p>
  </div>
</div>
                             <div className="relative group cursor-pointer">
  {/* Glow Layer: Eta card er pichone purple shadow toiri korbe */}
  <div className="absolute -inset-1 bg-purple-600 rounded-[2rem] blur-xl opacity-25 group-hover:opacity-60 transition duration-300"></div>

  {/* Main Card: Apnar original card code ekhabe thakbe */}
  <div className="relative border flex flex-col justify-center items-center py-8 px-12 bg-[#0d1117] border-purple-500/30 hover:scale-105 transition-transform duration-300 rounded-3xl shadow-lg text-white">
    <img 
      src="https://najim-dev2.vercel.app/skills/html.svg" 
      alt="Python Logo" 
      className="w-[80px] mb-4 mt-2 " 
    />
    <h1 className="text-2xl font-bold mt-2">HTML5</h1>
    <p className="text-center text-gray-400 mt-2">
      Font_End
    </p>
  </div>
</div>
                           <div className="relative group cursor-pointer">
  {/* Glow Layer: Eta card er pichone purple shadow toiri korbe */}
  <div className="absolute -inset-1 bg-purple-600 rounded-[2rem] blur-xl opacity-25 group-hover:opacity-60 transition duration-300"></div>

  {/* Main Card: Apnar original card code ekhabe thakbe */}
  <div className="relative border flex flex-col justify-center items-center py-8 px-12 bg-[#0d1117] border-purple-500/30 hover:scale-105 transition-transform duration-300 rounded-3xl shadow-lg text-white">
    <img 
      src="https://najim-dev2.vercel.app/skills/css.svg" 
      alt="Python Logo" 
      className="w-[80px] mb-4 mt-2 " 
    />
    <h1 className="text-2xl font-bold mt-2">CSS3</h1>
    <p className="text-center text-gray-400 mt-2">
      Font_End
    </p>
  </div>
</div>
                            <div className="relative group cursor-pointer">
  {/* Glow Layer: Eta card er pichone purple shadow toiri korbe */}
  <div className="absolute -inset-1 bg-purple-600 rounded-[2rem] blur-xl opacity-25 group-hover:opacity-60 transition duration-300"></div>

  {/* Main Card: Apnar original card code ekhabe thakbe */}
  <div className="relative border flex flex-col justify-center items-center py-8 px-12 bg-[#0d1117] border-purple-500/30 hover:scale-105 transition-transform duration-300 rounded-3xl shadow-lg text-white">
    <img 
      src="https://najim-dev2.vercel.app/skills/shadcn.svg" 
      alt="Python Logo" 
      className="w-[80px] mb-4  " 
    />
    <h1 className="text-2xl font-bold ">Shadcn Ui</h1>
    <p className="text-center text-gray-400 ">
      Font_End
    </p>
  </div>
</div>
                             <div className="relative group cursor-pointer">
  {/* Glow Layer: Eta card er pichone purple shadow toiri korbe */}
  <div className="absolute -inset-1 bg-purple-600 rounded-[2rem] blur-xl opacity-25 group-hover:opacity-60 transition duration-300"></div>

  {/* Main Card: Apnar original card code ekhabe thakbe */}
  <div className="relative border flex flex-col justify-center items-center py-8 px-12 bg-[#0d1117] border-purple-500/30 hover:scale-105 transition-transform duration-300 rounded-3xl shadow-lg text-white">
    <img 
      src="https://ui.aceternity.com/logo.png" 
      alt="Python Logo" 
      className="w-[80px] mb-4  " 
    />
    <h1 className="text-2xl font-bold ">Aceternity UI</h1>
    <p className="text-center text-gray-400 ">
      Font_End
    </p>
  </div>
</div>
                            <div className="relative group cursor-pointer">
  {/* Glow Layer: Eta card er pichone purple shadow toiri korbe */}
  <div className="absolute -inset-1 bg-purple-600 rounded-[2rem] blur-xl opacity-25 group-hover:opacity-60 transition duration-300"></div>

  {/* Main Card: Apnar original card code ekhabe thakbe */}
  <div className="relative border flex flex-col justify-center items-center py-8 px-12 bg-[#0d1117] border-purple-500/30 hover:scale-105 transition-transform duration-300 rounded-3xl shadow-lg text-white">
    <img 
      src="https://najim-dev2.vercel.app/skills/apollo.svg" 
      alt="Python Logo" 
      className="w-[80px] mb-4  " 
    />
    <h1 className="text-2xl font-bold ">Apollo client</h1>
    <p className="text-center text-gray-400 ">
      Font_End
    </p>
  </div>
</div>
                     <div className="relative group cursor-pointer">
  {/* Glow Layer: Eta card er pichone purple shadow toiri korbe */}
  <div className="absolute -inset-1 bg-purple-600 rounded-[2rem] blur-xl opacity-25 group-hover:opacity-60 transition duration-300"></div>

  {/* Main Card: Apnar original card code ekhabe thakbe */}
  <div className="relative border flex flex-col justify-center items-center py-8 px-12 bg-[#0d1117] border-purple-500/30 hover:scale-105 transition-transform duration-300 rounded-3xl shadow-lg text-white">
    <img 
      src="https://najim-dev2.vercel.app/skills/javascript.svg" 
      alt="Python Logo" 
      className="w-[80px]   " 
    />
    <h1 className="text-2xl font-bold ">JavaScript</h1>
    <p className="text-center text-gray-400 ">
     Programming <br />Language 
    </p>
  </div>
</div>
                    <div className="relative group cursor-pointer">
  {/* Glow Layer: Eta card er pichone purple shadow toiri korbe */}
  <div className="absolute -inset-1 bg-purple-600 rounded-[2rem] blur-xl opacity-25 group-hover:opacity-60 transition duration-300"></div>

  {/* Main Card: Apnar original card code ekhabe thakbe */}
  <div className="relative border flex flex-col justify-center items-center py-8 px-12 bg-[#0d1117] border-purple-500/30 hover:scale-105 transition-transform duration-300 rounded-3xl shadow-lg text-white">
    <img 
      src="https://najim-dev2.vercel.app/skills/firebase.svg" 
      alt="Python Logo" 
      className="w-[80px]  mt-2 " 
    />
    <h1 className="text-2xl font-bold mt-2">Firebase</h1>
    <p className="text-center text-gray-400 mt-2">
      Authentication
    </p>
  </div>
</div>
           <div className="relative group cursor-pointer">
  {/* Glow Layer: Eta card er pichone purple shadow toiri korbe */}
  <div className="absolute -inset-1 bg-purple-600 rounded-[2rem] blur-xl opacity-25 group-hover:opacity-60 transition duration-300"></div>

  {/* Main Card: Apnar original card code ekhabe thakbe */}
  <div className="relative border flex flex-col justify-center items-center py-8 px-12 bg-[#0d1117] border-purple-500/30 hover:scale-105 transition-transform duration-300 rounded-3xl shadow-lg text-white">
    <img 
      src="https://najim-dev2.vercel.app/skills/mongodb.svg" 
      alt="Python Logo" 
      className="w-[80px]  mt-2 " 
    />
    <h1 className="text-2xl font-bold mt-2">MongoDb</h1>
    <p className="text-center text-gray-400 mt-2">
      Database
    </p>
  </div>
</div>
            <div className="relative group cursor-pointer">
  {/* Glow Layer: Eta card er pichone purple shadow toiri korbe */}
  <div className="absolute -inset-1 bg-purple-600 rounded-[2rem] blur-xl opacity-25 group-hover:opacity-60 transition duration-300"></div>

  {/* Main Card: Apnar original card code ekhabe thakbe */}
  <div className="relative border flex flex-col justify-center items-center py-8 px-12 bg-[#0d1117] border-purple-500/30 hover:scale-105 transition-transform duration-300 rounded-3xl shadow-lg text-white">
    <img 
      src="https://najim-dev2.vercel.app/skills/nodejs.svg" 
      alt="Python Logo" 
      className="  mt-2 w-[80px] " 
    />
    <h1 className="text-2xl font-bold mt-2">Node.js</h1>
    <p className="text-center text-gray-400 mt-2">
      Back_End
    </p>
  </div>
</div>
            <div className="relative group cursor-pointer">
  {/* Glow Layer: Eta card er pichone purple shadow toiri korbe */}
  <div className="absolute -inset-1 bg-purple-600 rounded-[2rem] blur-xl opacity-25 group-hover:opacity-60 transition duration-300"></div>

  {/* Main Card: Apnar original card code ekhabe thakbe */}
  <div className="relative border flex flex-col justify-center items-center py-8 px-12 bg-[#0d1117] border-purple-500/30 hover:scale-105 transition-transform duration-300 rounded-3xl shadow-lg text-white">
    <img 
      src="https://najim-dev2.vercel.app/skills/jwt.svg" 
      alt="Python Logo" 
      className="w-[80px]  mt-2" 
    />
    <h1 className="text-2xl font-bold mt-2">JWT</h1>
    <p className="text-center text-gray-400 mt-2">
    Authentication
    </p>
  </div>
</div>
           <div className="relative group cursor-pointer">
 
  <div className="absolute -inset-1 bg-purple-600 rounded-[2rem] blur-xl opacity-25 group-hover:opacity-60 transition duration-300"></div>

  
  <div className="relative border flex flex-col justify-center items-center py-8 px-12 bg-[#0d1117] border-purple-500/30 hover:scale-105 transition-transform duration-300 rounded-3xl shadow-lg text-white">
    <img 
      src="https://i.ibb.co.com/x8gtv83z/3d-render-illustration-python-logo-isolated-premium-psd-454921-104-removebg-preview.png" 
      alt="Python Logo" 
      className="w-[80px] " 
    />
    <h1 className="text-2xl font-bold">Python</h1>
    <p className="text-center text-gray-400">
      programming <br /> Language
    </p>
  </div>
</div>
          
          
          <div className="relative group cursor-pointer">
  {/* Glow Layer: Eta card er pichone purple shadow toiri korbe */}
  <div className="absolute -inset-1 bg-purple-600 rounded-[2rem] blur-xl opacity-25 group-hover:opacity-60 transition duration-300"></div>

  {/* Main Card: Apnar original card code ekhabe thakbe */}
  <div className="relative border flex flex-col justify-center items-center py-8 px-12 bg-[#0d1117] mb-10 border-purple-500/30 hover:scale-105 transition-transform duration-300 rounded-3xl shadow-lg text-white">
    <img 
      src="https://i.ibb.co.com/4r4z1hR/images-removebg-preview.png" 
      alt="Python Logo" 
      className="w-[80px] " 
    />
    <h1 className="text-2xl font-bold">Django</h1>
    <p className="text-center text-gray-400">
     Back_End
    </p>
  </div>
</div>

        </div>
        
{/* <Fun></Fun> */}
      </div>

      <div  id="services" className="bg-gray-900 mt-20  ">
         <div className="mt-5"   >
<br />  <br/>
                  <h2 className=" text-3xl font-bold text-center  ">Services I Provide
</h2>
  <div className="w-20 h-1 bg-purple-500 mx-auto mb-10 mt-2"></div>
  <p className="text-center font-mono">I offer a wide range of services to help you build and grow your online presence.</p>

         </div>

 <div className="relative mt-20">
  <div className=" flex flex-col  items-center min-h-screen ">
      
      <div className="relative group cursor-pointer">
     
        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
        
        
        <div className="relative flex flex-col items-center justify-center w-[450px] h-[200px] bg-[#161b22] border border-gray-800 rounded-2xl p-8 leading-none">
          
          <div className="flex items-center space-x-4">
            
            <div className="text-right">
              <h2 className="text-2xl font-bold text-white mb-4">Web Development</h2>
            </div>

            
            <div className="p-3 bg-[#21262d] rounded-full">
              <svg 
                className="w-8 h-8 text-purple-400" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
          </div>

          
          <p className="mt-6 text-gray-400 text-lg text-center">
            Building fast and SEO-friendly web applications.
          </p>
        </div>
      </div>
    </div>
    <div className=" flex flex-col  items-center min-h-screen absolute -bottom-[180px]  right-80">
      
      <div className="relative group cursor-pointer">
     
        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
        
        
        <div className="relative flex flex-col items-center justify-center w-[450px] h-[200px] bg-[#161b22] border-b-0 border-gray-800 rounded-2xl p-8 leading-none">
          
          <div className="flex items-center space-x-4">
            
            <div className="">
              <h2 className="text-2xl font-bold text-white mb-4">Backend Development (Django)</h2>
            </div>

            
            <div className="p-2 bg-[#21262d] rounded-full">
              <svg 
                className="w-8 h-8 text-purple-400" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
          </div>

          
          <p className="mt-6 text-gray-400 text-lg text-center font-sans">
           Robust backend solutions using modern tech like Django
          </p>
        </div>
      </div>
    </div>
 </div>


</div>


<div id="project-section" className="mt-20">
    <div   >

                  <h2 className=" text-3xl font-bold text-center mt-5 ">featured <span className="text-purple-600">projects</span>
</h2>
  <div className="w-20 h-1 bg-purple-500 mx-auto mb-10 mt-2"></div>
  

         </div>

         <div className=" border-b-8 border-l-8  border-blue-800 rounded-2xl w-[70%] mx-auto  flex justify-between p-7  bg-gray-900 hover:bg-purple-500/25 hover:scale-105  mt-20"> 

          <div className="w-[50%]">
            <h2 className="uppercase text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-purple-600 text-xl font-semibold ">Career-Counseling </h2>
            <p className="font-thin mt-1">We have created a comprehensive platform for CSE students offering academic guidance, career counseling, and job preparation. Enhance your skills, choose the right career path, and become industry-ready with ease and trust. Start your journey to success today.</p>
            <div className="flex gap-10 items-center mt-3">
              
              <button className="btn bg-primary"><a href="career-counseling-theta.vercel.app">LIVE</a></button>
              <button className="btn bg-success rounded-xl"><a href="https://github.com/sajedul4D/-Career-Counseling">
              <img className="w-5 h-5 rounded-4xl" src="https://cdn.pixabay.com/photo/2022/01/30/13/33/github-6980894_960_720.png" alt="" /></a></button>
            </div>
            <div className="flex gap-2">
              <button className="btn mt-3">Tailwind css</button>
              <button className="btn mt-3">Html</button>
              <button className="btn mt-3">React.js</button>
              <button className="btn mt-3">Firebase</button>
            </div>
          </div>
          <div  className=""> 
            <img className="w-120 rounded-3xl rotate-5 " src="https://i.ibb.co.com/FkDvbWd9/Screenshot-2026-01-05-010506.png" alt="Screenshot-2026-01-05-010506" border="0"/>
          </div>

         </div>
          <div className=" mt-24 mb-5 border-t-8 border-b-8  border-blue-800 rounded-2xl w-[70%] mx-auto  flex justify-between p-7  hover:scale-105  bg-gray-900 hover:bg-blue-500/25 mt-5 "> 

          <div className="w-[50%]">
            <h2 className="uppercase text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-purple-600 text-xl font-semibold ">gadget_heaven</h2>
            <p className="font-thin mt-1">This Project is E-commerce site, customer easily see product and save project this site </p>
            <div className="flex gap-10 items-center mt-3">
              
              <button className="btn bg-primary"><a href="tas-grdget-heaven.vercel.app">LIVE</a></button>
              <button className="btn bg-success rounded-xl"><a href="https://github.com/sajedul4D/tas-grdget-heaven">
              <img className="w-5 h-5 rounded-4xl" src="https://cdn.pixabay.com/photo/2022/01/30/13/33/github-6980894_960_720.png" alt="" /></a></button>
            </div>
            <div className="flex gap-2">
              <button className="btn mt-3">Tailwind css</button>
              <button className="btn mt-3">Html</button>
              <button className="btn mt-3">React.js</button>
              
            </div>
          </div>
          <div  className=""> 
            <img className="w-120 rounded-3xl rotate-5 " src="https://i.ibb.co.com/fztZmtdC/Screenshot-2026-01-05-013206.png" alt="Screenshot-2026-01-05-010506" border="0"/>
          </div>

         </div>
         <div className=" mt-24 mb-5 border-t-8 border-b-8  border-blue-800 rounded-2xl w-[70%] mx-auto  flex justify-between p-7  hover:scale-105  bg-gray-900 hover:bg-blue-500/25 mt-5 "> 

          <div className="w-[50%]">
            <h2 className="uppercase text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-purple-600 text-xl font-semibold ">coffee_booked</h2>
            <p className="font-thin mt-1">This Project is E-commerce site, customer easily see coffee price and test </p>
            <div className="flex gap-10 items-center mt-3">
              
              <button className="btn bg-primary"><a href="coffee-book-livid.vercel.app">LIVE</a></button>
              <button className="btn bg-success rounded-xl"><a href="https://github.com/sajedul4D/coffee-book"><img className="w-5 h-5 rounded-4xl" src="https://cdn.pixabay.com/photo/2022/01/30/13/33/github-6980894_960_720.png" alt="" /></a></button>
            </div>
            <div className="flex gap-2">
              <button className="btn mt-3">Tailwind css</button>
              <button className="btn mt-3">Html</button>
              <button className="btn mt-3">React.js</button>
              
            </div>
          </div>
          <div  className=""> 
            <img className="w-120 rounded-3xl rotate-5 " src="https://i.ibb.co.com/gZSk2HJz/Screenshot-2026-01-05-014754.png" alt="Screenshot-2026-01-05-010506" border="0"/>
          </div>

         </div>
   

    {project&&<> <div className=" mt-24 mb-5 border-t-8 border-b-8  border-blue-800 rounded-2xl w-[70%] mx-auto  flex justify-between p-7  hover:scale-105  bg-gray-900 hover:bg-blue-500/25 mt-5 "> 

          <div className="w-[50%]">
            <h2 className="uppercase text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-purple-600 text-xl font-semibold ">Tourist_zone</h2>
            <p className="font-thin mt-1">This Project is tourist guid site, a tourist easily known a pleas and details </p>
            <div className="flex gap-10 items-center mt-3">
              
              <button className="btn bg-primary"><a href="https://auth-path-project.vercel.app/">LIVE</a></button>
              <button className="btn bg-success rounded-xl"><a href="https://github.com/sajedul4D/auth-path-project"><img className="w-5 h-5 rounded-4xl" src="https://cdn.pixabay.com/photo/2022/01/30/13/33/github-6980894_960_720.png" alt="" /></a></button>
            </div>
            <div className="flex gap-2">
              <button className="btn mt-3">Tailwind css</button>
              <button className="btn mt-3">Html</button>
              <button className="btn mt-3">React.js</button>
              <button className="btn mt-3">Firebase Auth</button>
              
            </div>
          </div>
          <div  className=""> 
            <img className="w-120 rounded-3xl rotate-5 " src="https://i.ibb.co.com/BV1WBdVF/Screenshot-2026-01-05-015616.png" alt="Screenshot-2026-01-05-010506" border="0"/>
          </div>

         </div>
          <div className=" mt-24 mb-5 border-t-8 border-b-8  border-blue-800 rounded-2xl w-[70%] mx-auto  flex justify-between p-7  hover:scale-105  bg-gray-900 hover:bg-blue-500/25  mt-5"> 

          <div className="w-[50%]">
            <h2 className="uppercase text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-purple-600 text-xl font-semibold ">Ticket booking</h2>
            <p className="font-thin mt-1">This Project is E-commerce site, customer easily a Ticket </p>
            <div className="flex gap-10 items-center mt-3">
              
              <button className="btn bg-primary"><a href="https://sajedul4d.github.io/Bus-tricket/">Live</a></button>
              <button className="btn bg-success rounded-xl"><a href="https://github.com/sajedul4D/Bus-tricket"><img className="w-5 h-5 rounded-4xl" src="https://cdn.pixabay.com/photo/2022/01/30/13/33/github-6980894_960_720.png" alt="" /></a></button>
            </div>
            <div className="flex gap-2">
              <button className="btn mt-3">Tailwind css</button>
              <button className="btn mt-3">Html</button>
              <button className="btn mt-3">Valina javascript</button>
              
            </div>
          </div>
          <div  className=""> 
            <img className="w-120 rounded-3xl rotate-5 " src="https://i.ibb.co.com/tpWb9cF8/Screenshot-2026-01-05-020341.png" alt="Screenshot-2026-01-05-010506" border="0"/>
          </div>

         </div> </>}
          <div className="text-center">     <button onClick={handleProject} className=' gap-5 mt-10 btn text-center' >{project?"Hide":'See More'} <FaArrowRightArrowLeft></FaArrowRightArrowLeft></button></div>
</div> 
<div id="client" className="bg-gray-900 mt-36 flex flex-col justify-center items-center rounded-2xl">
 <div className="mt-10 mb-25">
   <h2 className="text-center font-bold text-2xl mt-16 ">Client Testimonials</h2>
  <div className="w-20 h-1 bg-purple-500 mx-auto mb-10 mt-2"></div>

  <div className=" mt-30">
    <button onClick={handleShowMore} className="btn text-center text-xl font-bold text-gray-500">{showMore ? 'No  testimonials available yet. Be the first to share your experience!':' View All Testimonials'} <FaArrowRightArrowLeft></FaArrowRightArrowLeft> </button>

  </div>
 </div>

</div>


  <section id="contact_section" className="py-16 px-4 sm:px-6 lg:px-8 bg-background mt-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance text-purple-600">Get in Touch</h2>
           <div className="w-30 h-1 mx-auto bg-blue-500"></div> <br /> 

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have a question or want to work together? We'd love to hear from you. Send us a message and we'll respond as
            soon as possible.
          </p>
        </div>
        <br />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-8">Contact Information</h3>

              <div className="space-y-6">
                {/* Email */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <MdEmail className="h-6 w-6 text-primary e" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-foreground">Email</h4>
                    <p className="text-muted-foreground font-serif">sajedultasin17@gmail.com</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <FaPhoneAlt className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-foreground">Phone</h4>
                    <p className="text-muted-foreground font-serif">01612928037</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <FaMapMarkerAlt className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-foreground">Address</h4>
                    <p className="text-muted-foreground font-serif">
                    Nakhalpara,CNB Goli
                      <br />
                    Mohakhali,Dhaka
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-medium text-foreground mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="h-10 w-10 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
                >
                  <span className="sr-only">Twitter</span>
                  <svg className="h-5 w-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 9-1 9-1z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/sajedul-tasin-881659386/"
                  className="h-10 w-10 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
                >
                  <span className="sr-only">LinkedIn</span>
                  <svg className="h-5 w-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                <a
                  href="https://github.com/sajedul4D"
                  className="h-10 w-10 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
                >
                  <span className="sr-only">GitHub</span>
                  <svg className="h-5 w-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card rounded-lg border border-border p-8">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                  placeholder="What is this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background resize-none"
                  placeholder="Tell us more about your message..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
              >
                <MdMessage className="h-5 w-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
      

<div>
  <footer className="px-4 divide-y dark:bg-gray-900 ">
	<div className="container flex flex-col justify-between py-10 mx-auto space-y-8 lg:flex-row lg:space-y-0">
		<div className="lg:w-1/3">
			<a rel="noopener noreferrer" href="#" className="flex justify-center space-x-3 lg:justify-start">
				<div className="flex items-center justify-center w-12 h-12 rounded-full dark:bg-violet-600">
					<img className="flex-shrink-0 w-20 h-10 rounded-full dark:text-gray-50" src="https://i.ibb.co.com/p6F8Cn8x/10c2a71f-bf57-4899-aa98-cef0b4200c2f-removebg-preview.png" alt="" />
				</div>
				<span className="self-center text-2xl font-bold text-purple-800">Sajedul</span>
			</a>
		</div>
		<div className="grid grid-cols-2 text-sm gap-x-3 gap-y-8 lg:w-2/3 sm:grid-cols-4">
			<div className="space-y-3">
				<h3 className="tracking-wide uppercase ">Quick Links</h3>
				<ul className="space-y-1">
					<li>
						<a rel="noopener noreferrer" href="#">Home</a>
					</li>
					<li>
						<a rel="noopener noreferrer" href="#">About</a>
					</li>
					<li>
						<a rel="noopener noreferrer" href="#">Skills</a>
					</li>
					<li>
						<a rel="noopener noreferrer" href="#">Project</a>
					</li>
          <li>
						<a rel="noopener noreferrer" href="#">Contact</a>
					</li>
          <li>
						<a rel="noopener noreferrer" href="#">Testimonials</a>
					</li>
				</ul>
			</div>
			<div className="space-y-3">
				<h3 className="tracking-wide uppercase dark:text-gray-900">Company</h3>
				<ul className="space-y-1">
					<li>
						<a rel="noopener noreferrer" href="#">Privacy</a>
					</li>
					<li>
						<a rel="noopener noreferrer" href="#">Terms of Service</a>
					</li>
				</ul>
			</div>
			<div className="space-y-3">
				<h3 className="uppercase dark:text-gray-900">Developers</h3>
				<ul className="space-y-1">
					<li>
						<a rel="noopener noreferrer" href="#">Public API</a>
					</li>
					<li>
						<a rel="noopener noreferrer" href="#">Documentation</a>
					</li>
					<li>
						<a rel="noopener noreferrer" href="#">Guides</a>
					</li>
				</ul>
			</div>
			<div className="space-y-3">
				<div className="uppercase dark:text-gray-900">Social media</div>
				<div className="flex justify-start space-x-3">
					<a rel="noopener noreferrer" href="https://www.facebook.com/profile.php?id=100075332182876" title="Facebook" className="flex items-center p-1">
						<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 32 32" className="w-5 h-5 fill-current">
							<path d="M32 16c0-8.839-7.167-16-16-16-8.839 0-16 7.161-16 16 0 7.984 5.849 14.604 13.5 15.803v-11.177h-4.063v-4.625h4.063v-3.527c0-4.009 2.385-6.223 6.041-6.223 1.751 0 3.584 0.312 3.584 0.312v3.937h-2.021c-1.984 0-2.604 1.235-2.604 2.5v3h4.437l-0.713 4.625h-3.724v11.177c7.645-1.199 13.5-7.819 13.5-15.803z"></path>
						</svg>
					</a>
					<a rel="noopener noreferrer" href="#" title="Twitter" className="flex items-center p-1">
						<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 fill-current">
							<path d="M23.954 4.569a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.691 8.094 4.066 6.13 1.64 3.161a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.061a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.054 0 13.999-7.496 13.999-13.986 0-.209 0-.42-.015-.63a9.936 9.936 0 002.46-2.548l-.047-.02z"></path>
						</svg>
					</a>
					<a rel="noopener noreferrer" href="https://www.instagram.com/sajedul_tsin/" title="Instagram" className="flex items-center p-1">
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="currentColor" className="w-5 h-5 fill-current">
							<path d="M16 0c-4.349 0-4.891 0.021-6.593 0.093-1.709 0.084-2.865 0.349-3.885 0.745-1.052 0.412-1.948 0.959-2.833 1.849-0.891 0.885-1.443 1.781-1.849 2.833-0.396 1.020-0.661 2.176-0.745 3.885-0.077 1.703-0.093 2.244-0.093 6.593s0.021 4.891 0.093 6.593c0.084 1.704 0.349 2.865 0.745 3.885 0.412 1.052 0.959 1.948 1.849 2.833 0.885 0.891 1.781 1.443 2.833 1.849 1.020 0.391 2.181 0.661 3.885 0.745 1.703 0.077 2.244 0.093 6.593 0.093s4.891-0.021 6.593-0.093c1.704-0.084 2.865-0.355 3.885-0.745 1.052-0.412 1.948-0.959 2.833-1.849 0.891-0.885 1.443-1.776 1.849-2.833 0.391-1.020 0.661-2.181 0.745-3.885 0.077-1.703 0.093-2.244 0.093-6.593s-0.021-4.891-0.093-6.593c-0.084-1.704-0.355-2.871-0.745-3.885-0.412-1.052-0.959-1.948-1.849-2.833-0.885-0.891-1.776-1.443-2.833-1.849-1.020-0.396-2.181-0.661-3.885-0.745-1.703-0.077-2.244-0.093-6.593-0.093zM16 2.88c4.271 0 4.781 0.021 6.469 0.093 1.557 0.073 2.405 0.333 2.968 0.553 0.751 0.291 1.276 0.635 1.844 1.197 0.557 0.557 0.901 1.088 1.192 1.839 0.22 0.563 0.48 1.411 0.553 2.968 0.072 1.688 0.093 2.199 0.093 6.469s-0.021 4.781-0.099 6.469c-0.084 1.557-0.344 2.405-0.563 2.968-0.303 0.751-0.641 1.276-1.199 1.844-0.563 0.557-1.099 0.901-1.844 1.192-0.556 0.22-1.416 0.48-2.979 0.553-1.697 0.072-2.197 0.093-6.479 0.093s-4.781-0.021-6.48-0.099c-1.557-0.084-2.416-0.344-2.979-0.563-0.76-0.303-1.281-0.641-1.839-1.199-0.563-0.563-0.921-1.099-1.197-1.844-0.224-0.556-0.48-1.416-0.563-2.979-0.057-1.677-0.084-2.197-0.084-6.459 0-4.26 0.027-4.781 0.084-6.479 0.083-1.563 0.339-2.421 0.563-2.979 0.276-0.761 0.635-1.281 1.197-1.844 0.557-0.557 1.079-0.917 1.839-1.199 0.563-0.219 1.401-0.479 2.964-0.557 1.697-0.061 2.197-0.083 6.473-0.083zM16 7.787c-4.541 0-8.213 3.677-8.213 8.213 0 4.541 3.677 8.213 8.213 8.213 4.541 0 8.213-3.677 8.213-8.213 0-4.541-3.677-8.213-8.213-8.213zM16 21.333c-2.948 0-5.333-2.385-5.333-5.333s2.385-5.333 5.333-5.333c2.948 0 5.333 2.385 5.333 5.333s-2.385 5.333-5.333 5.333zM26.464 7.459c0 1.063-0.865 1.921-1.923 1.921-1.063 0-1.921-0.859-1.921-1.921 0-1.057 0.864-1.917 1.921-1.917s1.923 0.86 1.923 1.917z"></path>
						</svg>
					</a>
				</div>
			</div>
		</div>
	</div>
	<div className="py-6 text-sm text-center dark:text-gray-600">© 2004 SAJEDUL. All rights reserved.</div>
</footer>
</div>
    

    </>
    </div>
  )
}

export default App

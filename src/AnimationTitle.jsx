import React from 'react';
 import { useEffect, useState } from "react";
const AnimationTitle = () => {
  

const titles = [
  "Junior Web Developer",
  "React.js Developer",
  "JavaScript Developer",
  'Python(Django) Developer',
  'next.js Developer'
]
 const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

   useEffect(() => {
    const current = titles[index];
    let typingSpeed = isDeleting ? 60 : 120;

    const timeout = setTimeout(() => {
      setText((prev) =>
        isDeleting
          ? current.substring(0, prev.length - 1)
          : current.substring(0, prev.length + 1)
      );

      if (!isDeleting && text === current) {
        setTimeout(() => setIsDeleting(true), 800);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % titles.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, index]);

   return (
     <div className=" flex flex-col justify-center items-center  text-white">
     

      <h1 className="  font-bold text-purple-700">
        {text}
        <span className="animate-pulse">|</span>
      </h1>
    </div>
   );
};

export default AnimationTitle;
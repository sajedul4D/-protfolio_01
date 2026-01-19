import React from 'react';
import { useEffect, useState } from "react";
const TimeZone = () => {
     const [time, setTime] = useState(new Date());
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
      setBlink((prev) => !prev);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const bdTime = new Date(
    time.toLocaleString("en-US", { timeZone: "Asia/Dhaka" })
  );

  const hours = String(bdTime.getHours()).padStart(2, "0");
  const minutes = String(bdTime.getMinutes()).padStart(2, "0");
  const seconds = String(bdTime.getSeconds()).padStart(2, "0");

  const date = bdTime.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  
   return (
        <div className="  flex flex-col justify-center items-center  text-green-500 select-none">
      
      {/* CLOCK */}
      <div className="flex text-xl font-mono tracking-widest neon-glow">
        <span>{hours}</span>
        <span className={`mx-2 ${blink ? "opacity-100" : "opacity-20"}`}>:</span>
        <span>{minutes}</span>
        <span className={`mx-2 ${blink ? "opacity-100" : "opacity-20"}`}>:</span>
        <span>{seconds}</span>
      </div>

      {/* DATE */}
      {/* <div className="mt-6 text-sm md:text-lg tracking-wide text-green-500">
        {date}
      </div> */}

     
    </div>
   );
};

export default TimeZone;
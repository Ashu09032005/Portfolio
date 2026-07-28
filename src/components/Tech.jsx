import React from "react";

import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

const Tech = () => {
  return (
    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 justify-center'>
      {technologies.map((technology) => (
        <div
          className='flex flex-col items-center justify-center p-4 bg-tertiary rounded-2xl shadow-xl shadow-black/20'
          key={technology.name}
        >
          <img
            src={technology.icon}
            alt={technology.name}
            className='w-16 h-16 object-contain'
          />
          <p className='mt-4 text-white text-sm text-center'>{technology.name}</p>
        </div>
      ))}
    </div>
  );
};

export default SectionWrapper(Tech, "");
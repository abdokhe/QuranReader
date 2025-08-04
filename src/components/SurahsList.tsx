import { ReactNode } from "react";
import "./index.css";

function SurahsList({children}: {children: ReactNode}) {
    return (
        <div className="surahList relative w-[95%] md:w-[80%] lg:w-[60%] h-full bg-secondary py-5 my-5 rounded-md shadow-lg select-none gap-5 flex flex-col justify-start items-center overflow-x-hidden overflow-y-scroll">{children}</div>
    );
  }
  
export default SurahsList;
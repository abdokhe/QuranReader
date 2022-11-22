import { ReactNode } from "react";
import { CgClose } from "react-icons/cg";

function AyatList({ children }: { children: ReactNode }) {
  const parentClickId = "id_124";
    return (<div cl-id={parentClickId} className="surahList w-[95%] h-full bg-white rounded-lg mx-auto shadow-lg select-none gap-5 py-2 flex flex-col justify-start items-center overflow-x-hidden overflow-y-scroll"><Close clickId={parentClickId} />{children}</div>);
}

function Close({clickId}: {clickId: string}) {
  return <button cl-id={clickId} className="absolute bg-secondary shadow-md transition-all active:opacity-10 top-3 left-8 h-10 w-10 rounded-full"><CgClose cl-id={clickId} className="h-full w-full text-white" /></button>
}

export default AyatList;
  
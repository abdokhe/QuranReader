import { motion, useInView } from "framer-motion";
import { ReactNode, useEffect, useRef, useState } from "react";
import { api } from "../redux/api";
import { TajweedParser } from "./helpers";
// import { TajweedParser } from "./Helpers";


function AyatListItem({currentSurah, keyId}: {currentSurah: number, keyId: number}) {
  const ayahNumber = keyId+1;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [ayahTrigger, ayahResult, _lastPromiseInfo] = api.useLazyGetAyahQuery({
    refetchOnFocus: false,
    refetchOnReconnect: false
  });
  const [ayahFetched, setAyahFetched] = useState(false);
  
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [ayahTranslationTrigger, ayahTranslationResult, lastPromiseInfo] = api.useLazyGetAyahTranslationQuery({
    refetchOnFocus: false,
    refetchOnReconnect: false
  });
  const [ayahTranslationFetched, setAyahTranslationFetched] = useState(false);

  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    amount: 0
  });

  useEffect(() => {
    if (isInView && !ayahFetched) {
      ayahTrigger({
        ayahNumber,
        surahNumber: currentSurah
      } as any, true);
      setAyahFetched(true);
    }
    if (ayahResult.isError) ayahTrigger({
      ayahNumber,
      surahNumber: currentSurah
    } as any, true);
    
    
    // for ayah translation
    if (isInView && !ayahTranslationFetched) {
      ayahTranslationTrigger({
        ayahNumber,
        surahNumber: currentSurah,
        translation: "en.asad",
      } as any, true);
      setAyahTranslationFetched(true);
    }
    if (ayahResult.isError) ayahTranslationTrigger({
      ayahNumber,
      surahNumber: currentSurah,
      translation: "en.asad",
    } as any, true);
  }, [isInView, ayahFetched, ayahTranslationFetched, ayahResult.isError, ayahNumber, currentSurah, ayahTrigger, ayahTranslationTrigger]);

  return (
      <div ref={ref} className={`w-[95%] min-h-${isInView ? "max":"[10rem]"} max-h-max cursor-default`}>
        {isInView &&
        <>
          <motion.div className="min-h-[5rem] w-full bg-primary text-white font-bold rounded-3xl shadow-lg flex justify-end items-center px-4 py-2"
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              transition={{ duration: 0.25, delay: keyId * 0.003 }}>
                {ayahResult.data === undefined ? <span>Data loading...</span> : 
                  <span className="ayah text-sm md:text-xl lg:text-2xl" dir="rtl"><AyahTajweed dir="rtl">{ayahResult?.data?.data?.text}</AyahTajweed></span>
                }
                {ayahResult.isError && <span className="text-red-500 font-bold text-2xl">Error loading because of <pre>{JSON.stringify(ayahResult?.error)}</pre></span>}
          </motion.div>
          <motion.div className="relative min-h-[5rem] w-[80%] max-w-[95%] mx-auto bottom-2 bg-secondary text-white font-bold rounded-3xl shadow-lg flex justify-start items-center px-4 py-2"
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              transition={{ duration: 0.25, delay: keyId * 0.007 }}>
                {ayahTranslationResult.data === undefined ? <span>Data loading...</span> : 
                  <OpenableAyahTypography dir="ltr">
                    {ayahTranslationResult?.data?.data?.text}
                  </OpenableAyahTypography>
                }
                {ayahTranslationResult.isError && <span className="text-red-500 font-bold text-2xl">Error loading because of <pre>{JSON.stringify(ayahTranslationResult?.error)}</pre></span>}
          </motion.div>
        </>
        }

      </div>
    );
}

function OpenableAyahTypography({dir, children}: {dir: string, children: ReactNode}) {
  const ref = useRef<HTMLSpanElement>();
  const [needed, setNeeded] = useState(true);
  const [open, setOpen] = useState(false);

  const onClick = () => {
    setOpen(!open);
  }

  useEffect(() => {
    const span = ref.current as HTMLSpanElement;

    // removing
    span.classList.remove("max-h-[3rem]");
    span.classList.remove("text-ellipsis");
    span.classList.remove("whitespace-nowrap");
    span.style.maxHeight = "max-content";
    span.style.textOverflow = "initial";
    span.style.whiteSpace = "normal";

    const overflowing = 48 <= span.scrollHeight;
    setNeeded(overflowing);
    
    // adding
    span.classList.add("max-h-[3rem]");
    span.classList.add("text-ellipsis");
    span.classList.add("whitespace-nowrap");
    span.style.maxHeight = "";
    span.style.textOverflow = "";
    span.style.whiteSpace = "";
  }, [])

  return (
    <>
      {!open && needed && <span className="absolute font-extrabold text-slate-200 top-0 cursor-pointer" onClick={onClick}>click to show more</span>}
      <span className={`max-h-${open ? "max mb-3":"[3rem] mt-2"} ayah ${!open ? "text-ellipsis whitespace-nowrap": ""} overflow-y-hidden overflow-x-hidden`} ref={ref as any} dir={dir}>{children}</span>
      {open && needed && <span className="absolute font-extrabold text-slate-200 bottom-0 cursor-pointer" onClick={onClick}>click to show less</span>}
    </>
  );
}

function AyahTajweed({dir, children}: {dir: string, children: ReactNode}) {
  const tajweedParser = new TajweedParser();
  let ayahTajweed = children;

  if (children)
    tajweedParser.parse(children as string);

  return (
    <>
      <span className={`max-h-max ayah overflow-y-hidden overflow-x-hidden`} dir={dir}>{ayahTajweed}</span>
    </>
  );
}


export default AyatListItem;

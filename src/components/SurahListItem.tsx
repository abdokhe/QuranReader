import { surahType as surahTypeT } from "../types";
import { motion, useInView } from "framer-motion";
import React, { useRef } from "react";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { changeState } from "../redux/QuranplayerSlice";
import AyatList from "./AyatList";
import AyatListItem from "./AyatListItem";

interface surahListItemProps {
    surahName: string;
    surahID: number;
    ayatNumber: number;
    surahType: surahTypeT;
    keyId: number;
}

function SurahListItem({surahName, surahID, ayatNumber, surahType, keyId}: surahListItemProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, {
        amount: 0
    });
    const clickId = "id_124";

    const quranPlayerState = useSelector((state: RootState) => state.quranPlayer);
    const dispatch = useDispatch();
    
    const isSelected = (quranPlayerState.playingSurah && surahID === quranPlayerState.currentSurah);

    const onClick = (e: React.MouseEvent) => {
        // @ts-ignore
        const isThisDiv = e.target?.getAttribute("cl-id") === clickId;
        
        // checking if svg
        // @ts-ignore
        const parentIsSVG = e.target?.parentNode instanceof SVGElement;
        // @ts-ignore
        const isThisPath = (e.target?.parentNode.getAttribute("cl-id") === clickId) && parentIsSVG;

        if (!isThisPath)
            if (!isThisDiv) return;

        const nextBoolean = !quranPlayerState.playingSurah;
        dispatch(changeState({
            playingSurah: nextBoolean,
            currentAyah: quranPlayerState.currentAyah,
            currentSurah: nextBoolean === true ? surahID : quranPlayerState.currentSurah
        }))
        
        if (!isSelected && ref.current) {
            const element = ref.current;
            // const elementBoundings = element.getBoundingClientRect();
            const parent = element.parentElement as HTMLDivElement;

            parent.style.overflowY = "hidden";

            setTimeout(() => {
                if (!ref.current) return;

                ref.current.scrollIntoView({behavior: "smooth", block: "center"})
    
                const id = `M${Math.random()*100000}`;
                ref.current.setAttribute("id", id);
                
                window.location.href = `#`;
                window.location.href = `#${id}`;
    
                ref.current.removeAttribute("id");

                parent.scrollBy(0, -25);
            }, 50);

            // ref.current.scrollIntoView({behavior: "smooth", block: "center"})

            // const id = `M${Math.random()*100000}`;
            // ref.current.setAttribute("id", id);
            
            // window.location.href = `#`;
            // window.location.href = `#${id}`;

            // ref.current.removeAttribute("id");
        } else if (ref.current) {
            const parent = ref.current.parentElement as HTMLDivElement;
            parent.style.overflowY = "scroll";
        }
    }

    const cardVariants = {
        enter: {
            // position: "absolute",
            width: "100%",
            height: "100%",
            minHeight: "100%",
        },
        exit: {
            // position: "relative",
            width: "95%",
            // minHeight: "20%",// if want to animate
            height: "20%",// if not want to animate and it's better
        }
    }
    

    return (
        // to={`/surah/${surahID}`}
        <motion.div 
          initial={{
            // position: "relative",
            width: "95%",
            height: "20%"
          }}
          animate={isSelected ? "enter" : "exit"}
          variants={cardVariants as any}
          cl-id={clickId}
          className="relative w-[95%] h-[20%] min-h-[7rem] cursor-pointer" onClick={onClick} ref={ref}>
            {!isSelected && isInView && (quranPlayerState.playingSurah === false || surahID === quranPlayerState.currentSurah) && <motion.div
            
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              transition={{ duration: 0.25, delay: keyId * 0.001 }}
              cl-id={clickId}
              className="w-full h-full rounded-md gap-2 shadow-lg bg-component text-white flex justify-start px-4 items-center">
                <span cl-id={clickId} className="text-sm md:text-xl font-bold shadow-sm px-2 py-3 rounded-sm shadow-primary">
                    {surahName}
                </span>
                <span className="text-sm md:text-xl font-extrabold shadow-sm px-2 py-2 rounded-sm shadow-primary">
                    {ayatNumber} ayah
                </span>
                <span className="text-sm md:text-xl ml-auto font-extrabold shadow-sm px-2 py-2 rounded-sm shadow-primary">
                    surah number in quran {surahID}
                </span>
                <span className="text-sm md:text-xl ml-auto font-bold shadow-md px-1 py-1 rounded-sm shadow-primary">
                    surah type is {surahType} {/*{surahType === surahTypeT.mecca ? <FaBox className="inline-block" /> : <FaHouseDamage className="inline-block text-green-500 fill-green-500" />}*/}
                </span>
            </motion.div>}
            {
                isSelected &&
                <AyatList>
                    {
                        Array.from(Array(ayatNumber).keys()).map((i) => <AyatListItem currentSurah={surahID} keyId={i} key={i}></AyatListItem>)
                    }
                </AyatList>
            }
        </motion.div>
    );
  }
  
export default SurahListItem;
  
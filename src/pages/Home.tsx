import { Link } from "react-router-dom";
import NavBar from "../components/NavBar";

function Home() {
    return (
        <>
            <NavBar />
            <div className="bg-slate-50 flex-1 w-screen flex justify-center items-center flex-col">
                <header className="text-4xl mb-5 font-semibold lg:text-7xl lg:mb-12" dir="rtl">بِسْمِ ٱللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</header>
                <p className="text-2xl text-center lg:text-4xl">Read the Quran in this web app very easily and listen to you're favorite quran reciters.</p>
                <Link to={"/quran"} className="h-14 w-[95%] rounded-md font-extrabold active:opacity-80 px-4 py-1 my-14 bg-component text-white flex justify-center items-center md:w-[60%] lg:w-[40%]">
                    <span>Start Reading Quran</span>
                </Link>
            </div>
        </>
    );
  }
  
export default Home;
  
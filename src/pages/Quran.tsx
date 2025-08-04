import NavBar from "../components/NavBar";
import SurahListItem from "../components/SurahListItem";
import SurahsList from "../components/SurahsList";
import { api } from "../redux/api";


function Home() {
    const { data: metadata, error } = api.useGetMetaDataQuery();


    return (
        <>
            <NavBar />
            <div className="bg-component flex-1 max-h-[calc(100%-10.5rem)] w-screen flex justify-center items-center flex-col">
                <SurahsList>
                    {
                        metadata === undefined ? <span className="text-white font-bold text-2xl">Loading Data...</span>
                            :
                        <>
                            {
                                metadata.data.surahs.references.map((surah, i) => <SurahListItem surahName={surah.englishName} surahID={surah.number} ayatNumber={surah.numberOfAyahs} surahType={surah.revelationType} keyId={i} key={i}/>)
                            }
                        </>
                    }
                    {error && <span className="text-red-500 font-bold text-2xl">Error loading because of <pre>{JSON.stringify(error)}</pre></span>}
                </SurahsList>
            </div>
        </>
    );
  }
  
export default Home;
  
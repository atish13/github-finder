import { useState } from 'react'
import './App.css'

function App() {
  const [lang, setLang] = useState("Javascript");
  const [repo,setRepo]=useState(null);
  const [loading,setLoading]=useState(false);

  const repoFinder=async()=>{

    try{
       setLoading(true);
      const res=await fetch(`https://api.github.com/search/repositories?q=language:${lang}`);
      const data= await res.json();
      console.log(data.items.length);

      const randomRepo=Math.floor(
        Math.random()*data.items.length
      )
      // console.log(randomRepo)
      setRepo(data.items[randomRepo])
      console.log(data.items[randomRepo]);

    }catch(e){
      console.log(e);
      
    }
   

  }

  return (
    <>
      <div>
        <h1>Git Respository Finder{lang}</h1>

        <select value={lang}
          onChange={(e)=>setLang(e.target.value)}>
          <option value="Javascript" >Javascript</option>
          <option value="PHP" >PHP</option>
          <option value="Python">Python</option>
          <option value="Java" >Java</option>
        </select>

        <button onClick={repoFinder}
        >Find Respository</button>
                {loading && <h2>Loading...</h2>}         

        <div >
         {
          
          repo && (
            <div>
              <h2>{repo.name}</h2>
              {/* <a>{repo.html_url}</p> */}
              {/* <a href='URL'>{repo.html_url}</a> */}
             
              <p>{repo.description}</p>
              <h4>
                ⭐ Stars:{repo.stargazers_count}
              </h4>
              <h4>
                🍴forks:{repo.forks_count}
              </h4>
              <h4>
                ⚠️ Open Issues:{repo.open_issues_count}
              </h4>
                  <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
    >
      View Repository
    </a>
            </div>
          )
         }
        </div>

        <button onClick={repoFinder}>Next</button>
      </div>
    </>
  )
}

export default App

import { useState } from "react";
export default function LanguageSelector()
{
      const [lang, setLang] = useState("JavaScript");
        const [loading, setLoading] = useState(false);

     const repoFinder = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `https://api.github.com/search/repositories?q=language:${lang}`
      );

      const data = await res.json();

      const randomRepo = Math.floor(
        Math.random() * data.items.length
      );

      setRepo(data.items[randomRepo]);

    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

    return(
        <div>
            <h1>Git Repository Finder</h1>

        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
        >
          <option value="JavaScript">JavaScript</option>
          <option value="PHP">PHP</option>
          <option value="Python">Python</option>
          <option value="Java">Java</option>
        </select>

        <button onClick={repoFinder}>
          Find Repository
        </button>


        </div>
    )
}
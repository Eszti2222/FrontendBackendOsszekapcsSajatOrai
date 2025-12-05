import axios from "axios";
import { createContext, useState, useEffect } from "react";

// 1. Context létrehozása
export const KerdesekContext = createContext();

// 2. Provider komponens
export function KerdesekProvider({ children }) {
  const [loading, setLoading] = useState(true);
  const [kerdesekLista, setKerdesekLista] = useState([]);
  const [pont, setPont] = useState(0);

  function getKerdesek() {
    axios
      .get("http://127.0.0.1:8000/api/questions")
      .then(function (response) {
        // handle success
        console.log(response.data);
        setKerdesekLista(response.data);
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      })
      .finally(function () {
        // always executed
      });
  }

  useEffect(() => {
    getKerdesek();
  }, []);
  return (
    <KerdesekContext.Provider value={{ kerdesekLista, loading, pont }}>
      {children}
    </KerdesekContext.Provider>
  );
}

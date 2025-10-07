import { useEffect, useState } from "react";
import "./App.css";
import { fetchData } from "./functions/fetchData";
import type { DataItem, ItemWithLike, LikeItem } from "./types";
import { List } from "react-window";
import { RowComponent } from "./components/RowComponent";

function App() {
  const [data, setData] = useState<null | ItemWithLike[]>(null);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(false);
  const [loading, setLoading] = useState(true);
  console.log(data, "check data");
  // There we can use useCallback if needed
  const handleClick = (id: string) => {
    const updatedData = data!.map((item) =>
      item.id === id ? { ...item, liked: !item.liked } : item
    );
    console.log(updatedData, "updatedData");
    setData(updatedData);
    localStorage.setItem(
      "likes",
      JSON.stringify(updatedData.map(({ id, liked }) => ({ id, liked })))
    );
  };

  useEffect(() => {
    fetchData("https://picsum.photos/v2/list?page=2&limit=100")
      .then((data) => {
        const savedLikes = JSON.parse(localStorage.getItem("likes")!);
        if (savedLikes)
          setData(
            data.map((obj: DataItem) => ({
              ...obj,
              liked:
                savedLikes.find((like: LikeItem) => like.id === obj.id).liked ||
                false,
            }))
          );
        else setData(data.map((obj: DataItem) => ({ ...obj, liked: false })));
      })
      .catch((error) => setError(error));
    setLoading(false);
  }, [retry]);

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    setRetry((prev) => !prev);
  };

  if (error) {
    return (
      <div>
        <p>Error: {error}</p>
        <button onClick={handleRetry}>retry</button>
      </div>
    );
  }

  if (loading) {
    return <p>Loading...</p>;
  }

  if (data)
    return (
      <>
        <List
          rowComponent={RowComponent}
          rowCount={100}
          rowHeight={100}
          rowProps={{ data, handleClick }}
          style={{
            backgroundColor: "#f0f0f0",
            border: "1px solid #ccc",
            gap: 10,
          }}
        />
      </>
    );
}

export default App;

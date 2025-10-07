import type { ExtendedRowComponentProps } from "../types";
// there we can use React.memo if needed
export const RowComponent = ({
  data,
  handleClick,
  index,
}: ExtendedRowComponentProps) => {
  const { id, author, download_url, liked } = data[index];

  return (
    <div
      key={id}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 100,
        margin: 10,
        border: "1px solid #ccc",
        padding: 10,
        borderRadius: 5,
        backgroundColor: "#fff",
      }}
    >
      <img src={download_url} width={100} height={100} />
      <p>Author: {author}</p>
      <button onClick={() => handleClick(id)}>
        {liked ? "unlike" : "like"}
      </button>
      <a href={download_url} target="_blank" download>
        Download
      </a>
    </div>
  );
};

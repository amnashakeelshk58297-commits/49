type Props = {
  text: string;
  onDelete: () => void;
};

export default function NoteItem({ text, onDelete }: Props) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        marginTop: "10px",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <span>{text}</span>
      <button onClick={onDelete}>❌</button>
    </div>
  );
}
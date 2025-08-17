import { useEffect, useRef, useState } from "react";
import { Button, Stack, TextField } from "@mui/material";
import CategoryIcon from "@mui/icons-material/Category";
import { uid } from "../lib/ids";

export default function AddCategoryInline({ onAdd }) {
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (adding) {
      inputRef.current?.focus();
    }
  }, [adding]);

  function handleAddCategory() {
    if (!name.trim()) return;
    onAdd({ id: uid(), name: name.trim() });
    setName("");
    setAdding(false);
  }

  if (!adding)
    return (
      <Button
        className="!my-3"
        size="small"
        variant="text"
        startIcon={<CategoryIcon />}
        onClick={() => setAdding(true)}
      >
        New category
      </Button>
    );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleAddCategory();
      }}
    >
      <Stack direction="row" spacing={1} className="mt-2">
        <TextField
        autoComplete="off"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setAdding(false);
            }
          }}
          inputRef={inputRef}
          size="small"
          label="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Button type="handleAddCategory" variant="contained">
          Add
        </Button>
        <Button
          onClick={() => {
            setAdding(false);
            setName("");
          }}
        >
          Cancel
        </Button>
      </Stack>
    </form>
  );
}

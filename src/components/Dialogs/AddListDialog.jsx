import { useEffect, useRef, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { v4 as uuidv4 } from "uuid";

export default function AddListDialog({ open, onClose, onCreate }) {
  const [name, setName] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setName("");
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    onCreate({
      id: uuidv4(),
      name: name.trim(),
      createdAt: Date.now(),
      tasks: [],
      categories: [
        { id: "cat-all", name: "All", builtIn: true },
        { id: "cat-home", name: "Home" },
        { id: "cat-work", name: "Work" },
      ],
    });
    onClose();
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Create New List</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <TextField
            autoComplete="off"
            autoFocus
            inputRef={inputRef}
            margin="dense"
            label="List Name"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            Create
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

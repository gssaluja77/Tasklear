import { useEffect, useRef, useState } from "react";
import {
  Avatar,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import { uid } from "../../lib/ids";

export default function AddTaskDialog({ open, onClose, onAdd, categories }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("cat-all");
  const [photo, setPhoto] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTitle("");
      setDescription("");
      setCategoryId("cat-all");
      setPhoto(null);
      setTimeout(() => {
        inputRef.current.focus();
      }, 0);
    }
  }, [open]);

  function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => setPhoto(evt.target.result);
    reader.readAsDataURL(file);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({
      id: uid(),
      title: title.trim(),
      description: description.trim(),
      done: false,
      categoryId,
      photo,
      createdAt: Date.now(),
    });
    onClose();
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Add Task</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent className="!space-y-4">
          <TextField
            required
            autoComplete="off"
            autoFocus
            inputRef={inputRef}
            margin="dense"
            label="Title"
            fullWidth
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <TextField
            label="Description"
            multiline
            minRows={3}
            fullWidth
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <FormControl fullWidth>
            <InputLabel id="cat-label">Category</InputLabel>
            <Select
              labelId="cat-label"
              value={categoryId}
              label="Category"
              onChange={(e) => setCategoryId(e.target.value)}
            >
              {categories.map((c) => (
                <MenuItem key={c.id} value={c.id}>
                  {c.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Button
              variant="outlined"
              component="label"
              startIcon={<PhotoCameraIcon />}
            >
              Attach Photo
              <input
                hidden
                accept="image/*"
                type="file"
                onChange={handleFile}
              />
            </Button>
            {photo && (
              <Avatar
                variant="rounded"
                src={photo}
                sx={{ width: 56, height: 56 }}
              />
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            Add Task
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

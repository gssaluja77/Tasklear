import {
  Badge,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Tooltip,
  Typography,
  TextField,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import EditIcon from "@mui/icons-material/Edit";
import PlaylistAddIcon from "@mui/icons-material/PlaylistAdd";
import { useRef, useState } from "react";

export default function Sidebar({
  lists,
  activeListId,
  onSelectList,
  onAddList,
  onDeleteList,
  onRenameList,
  mobileOpen,
  setMobileOpen,
}) {
  const [editingListId, setEditingListId] = useState(null);
  const [renameValue, setRenameValue] = useState("");
  const inputRef = useRef(null);

  function startRename(list) {
    setEditingListId(list.id);
    setRenameValue(list.name);
    setTimeout(() => inputRef.current?.focus(), 0);
  }
  function cancelRename() {
    setEditingListId(null);
    setRenameValue("");
  }
  function saveRename() {
    const newListName = renameValue.trim();
    if (!newListName) return;
    onRenameList(editingListId, newListName);
    cancelRename();
  }
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      saveRename();
    }
    if (e.key === "Escape") {
      e.preventDefault();
      cancelRename();
    }
  }

  const content = (
    <div className="bg-gray-800 w-72 max-w-full flex flex-col h-full">
      <div className="p-4">
        <Typography variant="h6" component="div" color="primary">
          <span className="font-extrabold text-2xl">Tasklear</span>
        </Typography>
      </div>
      <Divider />
      <List disablePadding className="flex-1 overflow-y-auto">
        {lists.map((list) => {
          const editing = list.id === editingListId;
          return (
            <ListItem
              key={list.id}
              disablePadding
              secondaryAction={
                list.id !== "list-quicktasks" &&
                !editing && (
                  <>
                    <Tooltip title="Rename List">
                      <IconButton
                        edge="start"
                        onClick={() => startRename(list)}
                      >
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete List">
                      <IconButton
                        edge="end"
                        onClick={() => onDeleteList(list.id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </>
                )
              }
            >
              {editing ? (
                <div className="w-full px-4 py-2">
                  <TextField
                    size="small"
                    inputRef={inputRef}
                    value={renameValue}
                    onChange={(e) => setRenameValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    fullWidth
                    label="List name"
                    autoComplete="off"
                    slotProps={{
                      input: {
                        endAdornment: (
                          <>
                            <IconButton
                              onClick={saveRename}
                              edge="end"
                              size="small"
                            >
                              <CheckIcon fontSize="small" color="primary" />
                            </IconButton>
                            <IconButton
                              onClick={cancelRename}
                              edge="end"
                              size="small"
                            >
                              <CloseIcon fontSize="small" color="primary" />
                            </IconButton>
                          </>
                        ),
                      },
                    }}
                  />
                </div>
              ) : (
                <ListItemButton
                  selected={activeListId === list.id}
                  onClick={() => {
                    onSelectList(list.id);
                    setMobileOpen(false);
                  }}
                >
                  <ListItemText
                    primary={
                      <div className="flex items-center gap-3.5">
                        <span className="truncate max-w-40">{list.name}</span>
                        <Badge
                          color="primary"
                          badgeContent={
                            list.tasks.filter((t) => !t.done).length
                          }
                        />
                      </div>
                    }
                    secondary={`${list.tasks.length} Items`}
                  />
                </ListItemButton>
              )}
            </ListItem>
          );
        })}
      </List>
      <div className="p-4">
        <Button
          fullWidth
          variant="contained"
          startIcon={<PlaylistAddIcon />}
          onClick={onAddList}
        >
          New List
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <div className="lg:hidden">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
        >
          {content}
        </Drawer>
      </div>

      <div className="hidden lg:block">
        <Drawer variant="permanent" open>
          {content}
        </Drawer>
      </div>
    </>
  );
}

import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  AppBar,
  Box,
  CssBaseline,
  Fab,
  Snackbar,
  Toolbar,
  Typography,
  useMediaQuery,
  ThemeProvider,
  createTheme,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import MenuIcon from "@mui/icons-material/Menu";
import AddListDialog from "./components/Dialogs/AddListDialog.jsx";
import AddCategoryInline from "./components/AddCategoryInline.jsx";
import AddTaskDialog from "./components/Dialogs/AddTaskDialog.jsx";
import EditTaskDialog from "./components/Dialogs/EditTaskDialog.jsx";
import CategoryFilter from "./components/CategoryFilter.jsx";
import Sidebar from "./components/Sidebar.jsx";
import TaskCard from "./components/TaskCard.jsx";

import useLocalStorage from "./hooks/useLocalStorage.js";
import { STORAGE_KEY } from "./lib/storage.js";
import { defaultData } from "./data/defaultData.js";
import { uid } from "./lib/ids.js";

const darkTheme = createTheme({ palette: { mode: "dark" } });

export default function App() {
  const isLgUp = useMediaQuery("(min-width: 1024px)");
  const [data, setData] = useLocalStorage(STORAGE_KEY, defaultData);
  const [activeListId, setActiveListId] = useState(data?.lists[0]?.id ?? null);
  const [addListOpen, setAddListOpen] = useState(false);
  const [addTaskOpen, setAddTaskOpen] = useState(false);
  const [snack, setSnack] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState("cat-all");
  const [editTask, setEditTask] = useState(null);

  useEffect(() => {
    if (!data.lists.find((l) => l.id === activeListId)) {
      setActiveListId(data.lists[0]?.id ?? null);
    }
  }, [data.lists, activeListId]);

  const activeList = useMemo(
    () => data.lists.find((l) => l.id === activeListId) ?? data.lists[0],
    [data.lists, activeListId]
  );

  const categories = useMemo(() => activeList?.categories ?? [], [activeList]);

  useEffect(() => {
    setActiveCategoryId((prev) =>
      activeList?.categories?.some((c) => c.id === prev)
        ? prev
        : activeList?.categories?.[0]?.id ?? "cat-all"
    );
  }, [activeList]);

  function addCategory(categoryName) {
    let categoryExists = false;
    let categoryAdded = false;

    setData((prev) => ({
      ...prev,
      lists: prev.lists.map((list) => {
        if (list.id !== activeListId) {
          return list;
        }
        if (
          list.categories.some((category) => category.name === categoryName)
        ) {
          categoryExists = true;
          return list;
        }
        categoryAdded = true;
        return {
          ...list,
          categories: [...list.categories, { id: uid(), name: categoryName }],
        };
      }),
    }));
    if (categoryAdded) {
      setSnack({ message: "Category Added" });
    } else if (categoryExists) {
      setSnack({ message: "Category Already Exists" });
    }
  }

  function deleteCategory(categoryId) {
    if (categoryId === "cat-all") {
      return;
    }

    let categoryDeleted = false;

    setData((prev) => ({
      ...prev,
      lists: prev.lists.map((list) => {
        if (list.id !== activeListId) {
          return list;
        }
        categoryDeleted = true;
        return {
          ...list,
          categories: [
            ...list.categories.filter((category) => category.id !== categoryId),
          ],
        };
      }),
    }));

    if (categoryDeleted) {
      setSnack({ message: "Category Deleted" });
    }
  }

  function addList(newList) {
    setData((prev) => ({ ...prev, lists: [...prev.lists, newList] }));
    setActiveListId(newList.id);
    setSnack({ message: `List "${newList.name}" Created` });
  }

  function renameList(id, newName) {
    const name = newName.trim();
    if (!name) return;
    setData((prev) => ({
      ...prev,
      lists: prev.lists.map((l) => (l.id === id ? { ...l, name } : l)),
    }));
    setSnack({ message: "List Renamed" });
  }

  function deleteList(id) {
    setData((prev) => ({
      ...prev,
      lists: prev.lists.filter((l) => l.id !== id),
    }));
    setSnack({ message: "List Deleted" });
  }

  function addTask(task) {
    setData((prev) => ({
      ...prev,
      lists: prev.lists.map((l) =>
        l.id === activeList.id ? { ...l, tasks: [task, ...l.tasks] } : l
      ),
    }));
    setSnack({ message: "Task Added" });
  }

  function toggleTaskDone(taskId) {
    setData((prev) => ({
      ...prev,
      lists: prev.lists.map((l) =>
        l.id === activeList.id
          ? {
              ...l,
              tasks: l.tasks.map((t) =>
                t.id === taskId ? { ...t, done: !t.done } : t
              ),
            }
          : l
      ),
    }));
  }

  function deleteTask(taskId) {
    setData((prev) => ({
      ...prev,
      lists: prev.lists.map((l) =>
        l.id === activeList.id
          ? { ...l, tasks: l.tasks.filter((t) => t.id !== taskId) }
          : l
      ),
    }));
  }

  function saveTask(updated) {
    setData((prev) => ({
      ...prev,
      lists: prev.lists.map((l) =>
        l.id === activeList.id
          ? {
              ...l,
              tasks: l.tasks.map((t) => (t.id === updated.id ? updated : t)),
            }
          : l
      ),
    }));
    setSnack({ message: "Task Updated" });
  }

  const filteredTasks = useMemo(() => {
    if (!activeList) {
      return [];
    }
    if (activeCategoryId === "cat-all") {
      return activeList.tasks;
    }
    return activeList.tasks.filter((t) => t.categoryId === activeCategoryId);
  }, [activeList, activeCategoryId]);

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-700 text-gray-100">
        <AppBar
          position="fixed"
          color="default"
          elevation={1}
          className="backdrop-blur"
        >
          <Toolbar className="flex items-center gap-3 bg-slate-800">
            {!isLgUp && (
              <button
                className="p-2"
                onClick={() => setMobileOpen(true)}
                aria-label="menu"
              >
                <MenuIcon />
              </button>
            )}
            <Typography
              variant="h6"
              color="primary"
              className="!font-extrabold !truncate !max-w-64"
            >
              Tasklear
            </Typography>
            <div className="flex-1" />
          </Toolbar>
        </AppBar>

        <div className="pt-16 flex">
          <Sidebar
            lists={data.lists}
            activeListId={activeListId}
            onSelectList={setActiveListId}
            onAddList={() => setAddListOpen(true)}
            onRenameList={renameList}
            onDeleteList={deleteList}
            mobileOpen={mobileOpen}
            setMobileOpen={setMobileOpen}
          />

          <main className="flex-1 px-4 md:px-8 lg:ml-72 w-full">
            <div className="max-w-5xl mx-auto py-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <Typography variant="h5" className="font-semibold">
                    {activeList?.name ?? "List"}
                  </Typography>
                  <Typography variant="body2" className="opacity-70">
                    {activeList?.tasks?.length ?? 0} Items ·{" "}
                    {activeList?.tasks?.filter((t) => !t.done).length ?? 0}{" "}
                    Pending
                  </Typography>
                </div>
                <div className="flex items-center gap-3">
                  <CategoryFilter
                    categories={categories}
                    activeCategoryId={activeCategoryId}
                    onChange={setActiveCategoryId}
                    onDeleteCategory={deleteCategory}
                  />
                </div>
              </div>

              <AddCategoryInline onAdd={addCategory} />

              {filteredTasks.length === 0 ? (
                <div className="text-center py-20 opacity-70">
                  <Typography variant="h6" className="text-gray-300">
                    No tasks yet
                  </Typography>
                  <Typography variant="body2">
                    Click the + button to add a task.
                  </Typography>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {filteredTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onToggleDone={toggleTaskDone}
                      onDelete={deleteTask}
                      onEdit={(t) => setEditTask(t)}
                    />
                  ))}
                </div>
              )}
            </div>
          </main>
        </div>

        <AddListDialog
          open={addListOpen}
          onClose={() => setAddListOpen(false)}
          onCreate={addList}
        />
        <AddTaskDialog
          open={addTaskOpen}
          onClose={() => setAddTaskOpen(false)}
          onAdd={addTask}
          categories={categories}
        />
        <EditTaskDialog
          open={!!editTask}
          onClose={() => setEditTask(null)}
          task={editTask}
          onSave={saveTask}
          categories={categories}
        />

        <Snackbar
          open={!!snack}
          autoHideDuration={2500}
          onClose={() => setSnack(null)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            severity="success"
            onClose={() => setSnack(null)}
            variant="filled"
          >
            {snack?.message}
          </Alert>
        </Snackbar>

        <Box
          sx={{
            position: "fixed",
            bottom: 24,
            right: 24,
            display: { xs: "block", md: "block" },
          }}
        >
          <Fab
            color="primary"
            aria-label="add"
            onClick={() => setAddTaskOpen(true)}
          >
            <AddIcon />
          </Fab>
        </Box>
      </div>
    </ThemeProvider>
  );
}

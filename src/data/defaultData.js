import { uid } from "../lib/ids";

export const defaultData = {
  lists: [
    {
      id: "list-quicktasks",
      name: "Quick Tasks",
      createdAt: Date.now(),
      tasks: [
        {
          id: uid(),
          title: "Add your first task",
          description: "Try to attach a pic and set a category.",
          done: false,
          categoryId: "cat-home",
          photo: null,
          createdAt: Date.now(),
        },
        {
          id: uid(),
          title: "Mark a task as done",
          description: "Tap the check icon.",
          done: true,
          categoryId: "cat-work",
          photo: null,
          createdAt: Date.now(),
        },
      ],
      categories: [
        { id: "cat-all", name: "All", builtIn: true },
        { id: "cat-home", name: "Home" },
        { id: "cat-work", name: "Work" },
      ],
    },
  ],
};

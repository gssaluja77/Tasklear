import { Chip, Tooltip } from "@mui/material";

export default function CategoryFilter({
  categories,
  activeCategoryId,
  onChange,
  onDeleteCategory,
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((c) => (
        <Tooltip key={c.id} title={c.builtIn ? "" : "Delete category"}>
          <Chip
            label={c.name}
            color={activeCategoryId === c.id ? "primary" : "default"}
            onClick={() => onChange(c.id)}
            onDelete={c.builtIn ? undefined : () => onDeleteCategory(c.id)}
            variant={activeCategoryId === c.id ? "filled" : "outlined"}
          />
        </Tooltip>
      ))}
    </div>
  );
}

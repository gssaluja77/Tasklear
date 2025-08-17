import {
  Button,
  Card,
  CardActions,
  CardContent,
  IconButton,
  Typography,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function TaskCard({ task, onToggleDone, onDelete, onEdit }) {
  return (
    <Card
      className="w-full !bg-gray-800 !text-gray-100 border !border-gray-700"
      variant="outlined"
    >
      <CardContent>
        <div className="flex items-start gap-3">
          <IconButton
            onClick={() => onToggleDone(task.id)}
            aria-label="toggle done"
          >
            {task.done ? <CheckCircleIcon /> : <RadioButtonUncheckedIcon />}
          </IconButton>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <Typography
                variant="h6"
                className={task.done ? "line-through opacity-60" : ""}
              >
                {task.title}
              </Typography>
            </div>
            {task.description && (
              <Typography
                variant="body2"
                className={`mt-1 ${task.done ? "line-through opacity-60" : ""}`}
              >
                {task.description}
              </Typography>
            )}
            <div className="mt-2">
              {task.photo && (
                <img
                  src={task.photo}
                  alt="attachment"
                  className="rounded-xl max-h-48 object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </CardContent>
      <CardActions>
        <Button focusRipple={false}
          size="small"
          startIcon={<EditIcon />}
          onClick={() => onEdit(task)}
        >
          Edit
        </Button>
        <Button
          size="small"
          color="error"
          startIcon={<DeleteIcon />}
          onClick={() => onDelete(task.id)}
        >
          Delete
        </Button>
      </CardActions>
    </Card>
  );
}

/* Replaced HTML Table with Datagrid + delete and tooltip Ln33 , Ln97 */

/* Added SaveIcon '<Button variant="outlined" onClick={addTodo} startIcon={<SaveIcon />}>Add</Button>' Ln64 */
/* Added Tooltip 'Delete Todo' Ln72 */

import { useState } from "react";
import "./App.css";

import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import TextField from "@mui/material/TextField";
import { Stack } from "@mui/material";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import SaveIcon from "@mui/icons-material/Save";
import { DataGrid } from "@mui/x-data-grid";

function App() {
  const [todo, setTodo] = useState({ description: "", date: "" });
  const [todos, setTodos] = useState([]);

  const inputChanged = (event) => {
    setTodo({ ...todo, [event.target.name]: event.target.value });
  };

  const addTodo = () => { 
    setTodos([...todos, todo]);
    setTodo({ description: "", date: "" });
  }; 

  const columns = [
    { field: "description", headerName: "Description", width: 210 },
    { field: "date", headerName: "Date", width: 220 },
    { field: "actions", headerName: "Action", width: 100,
       renderCell: (params) => (
        <Tooltip title="Delete Todo">
          {" "}
          <IconButton
            size="small"
            color="error"
            onClick={() => deleteTodo(params.row.id)}
          >
            {" "}
            <DeleteIcon />{" "}
          </IconButton>{" "}
        </Tooltip>
      ),
    },
  ];

  const rows = todos.map((todo, index) => ({
    id: index,
    description: todo.description,
    date: todo.date,
  }));

  const deleteTodo = (row) => {
    setTodos(todos.filter((todo, index) => index !== row));
  };

  return (
    <div>
      <AppBar position="static">
        <Toolbar sx={{ justifyContent: "center" }}>
          <Typography variant="h6">Todolist</Typography>
        </Toolbar>
      </AppBar>
      <Stack
        direction="row"
        spacing={2}
        mt={2}
        justifyContent="center"
        alignItems="center"
      >
        <TextField
          variant="standard"
          label="Description"
          name="description"
          value={todo.description}
          onChange={inputChanged}
        />
        <TextField
          variant="standard"
          label="Date"
          name="date"
          value={todo.date}
          onChange={inputChanged}
        />
        <Button variant="outlined" onClick={addTodo} startIcon={<SaveIcon />}>
          Add
        </Button>
      </Stack>
      <div style={{ height: 400, width: "98%", margin: " 5px auto" }}>
        {" "}
        <DataGrid rows={rows} columns={columns} />{" "}
      </div>
    </div>
  );
}

export default App;

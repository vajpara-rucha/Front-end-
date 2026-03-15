import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  List,
  ListItem,
  ListItemText,
  Stack,
  Divider
} from "@mui/material";
import { useState } from "react";

export default function Department() {


  const [departments, setDepartments] = useState([
    "Computer Engineering",
    "Information Technology",
    "Mechanical Engineering",
    "Civil Engineering",
    "Electrical Engineering"
  ]);

  const [newDept, setNewDept] = useState("");

  
  const handleAddDepartment = () => {
    if (!newDept.trim()) {
      alert("Enter department name");
      return;
    }

  
    if (departments.includes(newDept.trim())) {
      alert("Department already exists");
      return;
    }

    setDepartments([...departments, newDept.trim()]);
    setNewDept("");
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Department Management
      </Typography>

    
      <Paper sx={{ p: 3, mb: 3 }}>
        <Stack direction="row" spacing={2}>
          <TextField
            fullWidth
            label="Add New Department"
            value={newDept}
            onChange={(e) => setNewDept(e.target.value)}
          />
          <Button
            variant="contained"
            onClick={handleAddDepartment}
          >
            Add
          </Button>
        </Stack>
      </Paper>

      
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Existing Departments
        </Typography>

        <List>
          {departments.map((dept, index) => (
            <div key={index}>
              <ListItem>
                <ListItemText primary={dept} />
              </ListItem>
              <Divider />
            </div>
          ))}
        </List>
      </Paper>
    </Box>
  );
}

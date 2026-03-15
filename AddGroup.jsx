import { useState, useEffect } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  Grid,
  Alert,
  Stack,
} from "@mui/material";

export default function AddGroup() {
  const [group, setGroup] = useState({
    groupName: "",
    department: "",
    year: "",
  });

  const [groups, setGroups] = useState([]);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const savedGroups = JSON.parse(localStorage.getItem("groups")) || [];
    setGroups(savedGroups);
  }, []);

  const handleChange = (e) => {
    setGroup({ ...group, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedGroups = [...groups, group];
    setGroups(updatedGroups);
    localStorage.setItem("groups", JSON.stringify(updatedGroups));

    setSuccess(true);

    setGroup({
      groupName: "",
      department: "",
      year: "",
    });
  };

  const handleDelete = (index) => {
    const filtered = groups.filter((_, i) => i !== index);
    setGroups(filtered);
    localStorage.setItem("groups", JSON.stringify(filtered));
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Add Group
      </Typography>

      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Group Added Successfully 🎉
        </Alert>
      )}

      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label="Group Name"
            name="groupName"
            value={group.groupName}
            onChange={handleChange}
            fullWidth
            required
          />

          <TextField
            label="Department"
            name="department"
            value={group.department}
            onChange={handleChange}
            fullWidth
            required
          />

          <TextField
            label="Year"
            name="year"
            value={group.year}
            onChange={handleChange}
            fullWidth
            required
          />

          <Button type="submit" variant="contained">
            Add Group
          </Button>
        </Stack>
      </form>

      <Grid container spacing={2} sx={{ mt: 4 }}>
        {groups.map((g, index) => (
          <Grid item xs={12} key={index}>
            <Card>
              <CardContent>
                <Typography variant="h6">{g.groupName}</Typography>
                <Typography>Department: {g.department}</Typography>
                <Typography>Year: {g.year}</Typography>
                <Button
                  color="error"
                  onClick={() => handleDelete(index)}
                  sx={{ mt: 1 }}
                >
                  Delete
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
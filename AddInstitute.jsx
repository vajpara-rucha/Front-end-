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

export default function AddInstitute() {
  const [institute, setInstitute] = useState({
    name: "",
    location: "",
    contact: "",
  });

  const [institutes, setInstitutes] = useState([]);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const savedInstitutes =
      JSON.parse(localStorage.getItem("institutes")) || [];
    setInstitutes(savedInstitutes);
  }, []);

  const handleChange = (e) => {
    setInstitute({ ...institute, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedInstitutes = [...institutes, institute];
    setInstitutes(updatedInstitutes);
    localStorage.setItem("institutes", JSON.stringify(updatedInstitutes));

    setSuccess(true);

    setInstitute({
      name: "",
      location: "",
      contact: "",
    });
  };

  const handleDelete = (index) => {
    const filtered = institutes.filter((_, i) => i !== index);
    setInstitutes(filtered);
    localStorage.setItem("institutes", JSON.stringify(filtered));
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Add Institute
      </Typography>

      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Institute Added Successfully 🎉
        </Alert>
      )}

      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label="Institute Name"
            name="name"
            value={institute.name}
            onChange={handleChange}
            fullWidth
            required
          />

          <TextField
            label="Location"
            name="location"
            value={institute.location}
            onChange={handleChange}
            fullWidth
            required
          />

          <TextField
            label="Contact Number"
            name="contact"
            value={institute.contact}
            onChange={handleChange}
            fullWidth
            required
          />

          <Button type="submit" variant="contained">
            Add Institute
          </Button>
        </Stack>
      </form>

      <Grid container spacing={2} sx={{ mt: 4 }}>
        {institutes.map((inst, index) => (
          <Grid item xs={12} key={index}>
            <Card>
              <CardContent>
                <Typography variant="h6">{inst.name}</Typography>
                <Typography>Location: {inst.location}</Typography>
                <Typography>Contact: {inst.contact}</Typography>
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
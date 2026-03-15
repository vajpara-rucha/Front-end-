import { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  Grid,
  Stack,
} from "@mui/material";

export default function Events() {
  // 2 Default Events
  const [events, setEvents] = useState([
    {
      name: "Hackathon",
      type: "Tech",
      date: "2026-02-10",
      venue: "Lab 1",
      description: "Coding competition",
    },
    {
      name: "Dance Battle",
      type: "Non-Tech",
      date: "2026-02-11",
      venue: "Auditorium",
      description: "Dance competition",
    },
  ]);

  const [form, setForm] = useState({
    name: "",
    type: "",
    date: "",
    venue: "",
    description: "",
  });

  const [editIndex, setEditIndex] = useState(null);

  // Input Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or Update
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editIndex !== null) {
      const updated = [...events];
      updated[editIndex] = form;
      setEvents(updated);
      setEditIndex(null);
    } else {
      setEvents([...events, form]);
    }

    setForm({
      name: "",
      type: "",
      date: "",
      venue: "",
      description: "",
    });
  };

  // Edit
  const handleEdit = (index) => {
    setForm(events[index]);
    setEditIndex(index);
  };

  // Delete
  const handleDelete = (index) => {
    const filtered = events.filter((_, i) => i !== index);
    setEvents(filtered);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Add Event 🎯
      </Typography>

      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label="Event Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <TextField
            label="Type (Tech / Non-Tech)"
            name="type"
            value={form.type}
            onChange={handleChange}
            required
          />

          <TextField
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            InputLabelProps={{ shrink: true }}
          />

          <TextField
            label="Venue"
            name="venue"
            value={form.venue}
            onChange={handleChange}
            required
          />

          <TextField
            label="Description"
            name="description"
            value={form.description}
            onChange={handleChange}
            multiline
            rows={3}
            required
          />

          <Button type="submit" variant="contained">
            {editIndex !== null ? "Update Event" : "Add Event"}
          </Button>
        </Stack>
      </form>

      <Grid container spacing={2} sx={{ mt: 4 }}>
        {events.map((event, index) => (
          <Grid item xs={12} key={index}>
            <Card>
              <CardContent>
                <Typography variant="h6">{event.name}</Typography>
                <Typography>Type: {event.type}</Typography>
                <Typography>Date: {event.date}</Typography>
                <Typography>Venue: {event.venue}</Typography>
                <Typography>Description: {event.description}</Typography>

                <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                  <Button
                    variant="outlined"
                    onClick={() => handleEdit(index)}
                  >
                    Edit
                  </Button>

                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}   
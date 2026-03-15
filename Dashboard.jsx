import { useState } from "react";
import Counter from "../Components/Counter";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  List,
  ListItem,
  ListItemText,
  Button,
  Stack,
  Alert,
} from "@mui/material";

export default function Dashboard() {
  
  const frolicEvents = [
    { name: "Hackathon", type: "Tech" },
    { name: "Robotics Challenge", type: "Tech" },
    { name: "AI Workshop", type: "Tech" },
    { name: "Coding Competition", type: "Tech" },
    { name: "Dance Battle", type: "Non-Tech" },
    { name: "Fashion Show", type: "Non-Tech" },
    { name: "Treasure Hunt", type: "Non-Tech" },
    { name: "Photography Contest", type: "Non-Tech" },
  ];

  const [currentEvent, setCurrentEvent] = useState(
    frolicEvents[Math.floor(Math.random() * frolicEvents.length)]
  );

  const [result, setResult] = useState("");
  const [score, setScore] = useState(0);

  const handleGuess = (guess) => {
    if (guess === currentEvent.type) {
      setResult("Correct! 🎉");
      setScore(score + 1);
    } else {
      setResult("Wrong! ❌");
    }

    const random =
      frolicEvents[Math.floor(Math.random() * frolicEvents.length)];
    setCurrentEvent(random);
  };

  return (
    <Grid container spacing={3}>

     
      <Grid item xs={12}>
        <Card sx={{ borderRadius: 3, boxShadow: 4 }}>
          <CardContent>
            <Typography variant="h4" gutterBottom>
              🎉 Welcome to Frolic 2026
            </Typography>
            <Typography>
              Frolic is our college annual cultural and technical fest that
              brings together innovation, creativity, and talent. Students
              compete in exciting Tech and Non-Tech events to showcase their
              skills and win amazing prizes.
            </Typography>
          </CardContent>
        </Card>
      </Grid>

     
      <Grid item xs={12} md={6}>
        <Card sx={{ borderRadius: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              📜 Rules for Participants
            </Typography>
            <List>
              <ListItem>
                <ListItemText primary="• Valid college ID is mandatory." />
              </ListItem>
              <ListItem>
                <ListItemText primary="• Pre-registration is compulsory." />
              </ListItem>
              <ListItem>
                <ListItemText primary="• Follow event timing strictly." />
              </ListItem>
              <ListItem>
                <ListItemText primary="• Judges’ decision will be final." />
              </ListItem>
              <ListItem>
                <ListItemText primary="• Maintain discipline during events." />
              </ListItem>
            </List>
          </CardContent>
        </Card>
      </Grid>

    
      <Grid item xs={12} md={6}>
        <Card sx={{ borderRadius: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              🎁 Prizes & Certificates
            </Typography>
            <List>
              <ListItem>
                <ListItemText primary="🥇 1st Prize – Trophy + Cash + Certificate" />
              </ListItem>
              <ListItem>
                <ListItemText primary="🥈 2nd Prize – Medal + Gift Hamper" />
              </ListItem>
              <ListItem>
                <ListItemText primary="🥉 3rd Prize – Certificate + Goodies" />
              </ListItem>
              <ListItem>
                <ListItemText primary="🎖 Participation Certificate for all" />
              </ListItem>
            </List>
          </CardContent>
        </Card>
      </Grid>

      
      <Grid item xs={12}>
        <Card sx={{ borderRadius: 3, backgroundColor: "#f3f0ff" }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              💡 Why Participate?
            </Typography>
            <Typography>
              Frolic is not just about winning — it’s about learning, teamwork,
              leadership, and building confidence. Participate to improve
              communication skills, creativity, and overall personality
              development.
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12}>
        <Card sx={{ borderRadius: 3 }}>
          <CardContent>
            <Typography variant="h6">🎯 Fun Counter</Typography>
            <Counter />
          </CardContent>
        </Card>
      </Grid>

    
      <Grid item xs={12}>
        <Card sx={{ borderRadius: 3, mt: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              🎮 Frolic Fun Game – Guess the Event Type!
            </Typography>

            <Typography variant="h5" sx={{ mt: 2 }}>
              {currentEvent.name}
            </Typography>

            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
              <Button
                variant="contained"
                onClick={() => handleGuess("Tech")}
              >
                Tech
              </Button>

              <Button
                variant="outlined"
                onClick={() => handleGuess("Non-Tech")}
              >
                Non-Tech
              </Button>
            </Stack>

            {result && (
              <Alert
                severity={result.includes("Correct") ? "success" : "error"}
                sx={{ mt: 2 }}
              >
                {result}
              </Alert>
            )}

            <Typography sx={{ mt: 2 }}>
              🏆 Score: {score}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

    </Grid>
  );
}

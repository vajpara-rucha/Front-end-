import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  MenuItem,
  Stack
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Auth() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "participant",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  
  const handleLogin = () => {
    const username = form.username.trim();
    const password = form.password.trim();

    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }

    const storedUser = JSON.parse(
      localStorage.getItem(username) || "null"
    );

    if (!storedUser || storedUser.password !== password) {
      alert("Invalid Credentials");
      return;
    }

    localStorage.setItem("loggedUser", JSON.stringify(storedUser));
    navigate("/dashboard");
  };

  
  const handleRegister = () => {
    const username = form.username.trim();
    const password = form.password.trim();
    const role = form.role;

    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }

    if (localStorage.getItem(username)) {
      alert("User already exists");
      return;
    }

    const newUser = { username, password, role };

    localStorage.setItem(username, JSON.stringify(newUser));

    alert("Registered Successfully!");
    setIsLogin(true);
    setForm({
      username: "",
      password: "",
      role: "participant",
    });
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="100vh"
      sx={{ backgroundColor: "#f4f6f8" }}
    >
      <Paper sx={{ p: 4, width: 380 }}>
        <Typography variant="h5" mb={2} textAlign="center">
          {isLogin ? "Login" : "Register"}
        </Typography>

        <TextField
          fullWidth
          label="Username"
          name="username"
          value={form.username}
          margin="normal"
          onChange={handleChange}
        />

        <TextField
          fullWidth
          type="password"
          label="Password"
          name="password"
          value={form.password}
          margin="normal"
          onChange={handleChange}
        />

        {!isLogin && (
          <TextField
            select
            fullWidth
            label="Role"
            name="role"
            value={form.role}
            margin="normal"
            onChange={handleChange}
          >
            <MenuItem value="participant">Participant</MenuItem>
            <MenuItem value="admin">Admin</MenuItem>
          </TextField>
        )}

        <Stack spacing={2} mt={2}>
          <Button
            variant="contained"
            onClick={isLogin ? handleLogin : handleRegister}
          >
            {isLogin ? "Login" : "Register"}
          </Button>

          <Button onClick={() => setIsLogin(!isLogin)}>
            {isLogin
              ? "Don't have an account? Register"
              : "Already have an account? Login"}
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}

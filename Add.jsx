import { Box, Button, TextField } from "@mui/material";
import axios from "axios";
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Add = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [inputs, setInputs] = useState(
    location.state || { title: "", content: "", img_url: "" }
  );

  const inputHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const saveData = () => {
    if (location.state) {
      axios
        .put(`http://localhost:3001/update/${location.state._id}`, inputs)
        .then(() => navigate("/"));
    } else {
      axios
        .post("http://localhost:3001/add", inputs)
        .then(() => navigate("/"));
    }
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
      <Box sx={{ width: 500, display: "flex", flexDirection: "column", gap: 2 }}>
        <TextField name="title" label="Title" value={inputs.title} onChange={inputHandler} />
        <TextField name="content" label="Content" value={inputs.content} onChange={inputHandler} />
        <TextField name="img_url" label="Image URL" value={inputs.img_url} onChange={inputHandler} />
        <Button variant="contained" color="secondary" onClick={saveData}>
          Submit
        </Button>
      </Box>
    </Box>
  );
};

export default Add;

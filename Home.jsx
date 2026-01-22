import {
    Card,
    CardContent,
    CardMedia,
    Typography,
    Button,
    Grid,
  } from "@mui/material";
  import axios from "axios";
  import React, { useEffect, useState } from "react";
  import { useNavigate } from "react-router-dom";
  
  const Home = () => {
    const [data, setData] = useState([]);
    const navigate = useNavigate();
  
    const fetchData = () => {
      axios.get("http://localhost:3001/get").then((res) => setData(res.data));
    };
  
    useEffect(() => {
      fetchData();
    }, []);
  
    const deleteBlog = (id) => {
      axios.delete(`http://localhost:3001/delete/${id}`).then(fetchData);
    };
  
    const updateBlog = (val) => {
      navigate("/add", { state: val });
    };
  
    return (
      <Grid container spacing={3} padding={3}>
        {data.map((val) => (
          <Grid item xs={12} md={4} key={val._id}>
            <Card>
              <CardMedia component="img" height="200" image={val.img_url} />
              <CardContent>
                <Typography variant="h6">{val.title}</Typography>
                <Typography>{val.content}</Typography>
                <Button color="secondary" onClick={() => deleteBlog(val._id)}>
                  DELETE
                </Button>
                <Button color="secondary" onClick={() => updateBlog(val)}>
                  UPDATE
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    );
  };
  
  export default Home;
  
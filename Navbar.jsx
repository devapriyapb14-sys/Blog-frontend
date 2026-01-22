import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

const Navbar = () => (
  <AppBar position="static" color="secondary">
    <Toolbar>
      <Typography sx={{ flexGrow: 1 }}>BlogApp</Typography>
      <Button color="inherit" component={Link} to="/">Home</Button>
      <Button color="inherit" component={Link} to="/add">Add</Button>
    </Toolbar>
  </AppBar>
);

export default Navbar;

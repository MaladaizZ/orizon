/*je peux regrouper les import sous cette forme ou je nomme la dependencies voulu et je call le dossier en general ainsi je peut
faire appel a une liste de dependencies avec un seul import, IL DOIVENT TOUS ETRE DANS UNE ACCOLADE*/
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Button,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  IconButton,
} from "@mui/material";
import { useMediaQuery, useTheme, Drawer } from "@mui/material";

/*ou je fais methode tradi je nomme la dependencie que j'utlise avec un import preciser*/
import React, { useState } from "react";
import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import MenuIcon from "@mui/icons-material/Menu";

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  const drawerLinks = [
    {
      text: "Home",
      link: "#home",
    },
    {
      text: "Nature",
      link: "#nature",
    },
  ];

  return (
    <>
      <AppBar position="sticky" color="primary">
        <Container>
          <Toolbar>
            <TravelExploreIcon />
            <Typography variant="h5" sx={{ flexGrow: 1, fontFamily: '"Eagle Lake", serif' }}>
              Guadeloupe Orizon
            </Typography>

            {isMobile && (
              <IconButton color="inherit" onClick={toggleDrawer(true)}>
                <MenuIcon />
              </IconButton>
            )}
            {!isMobile && (
              <>
                <Button color="inherit" href="#home">
                  Home
                </Button>
                <Button color="inherit" href="#nature">
                  Nature
                </Button>
              </>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box
          sx={{ witdh: 200 }}
          role="presentation"
          onClick={toggleDrawer(false)}
        >
          <List>
            {drawerLinks.map((linkItem, index) => (
              <ListItem key={index} disablePadding>
                <ListItemButton
                  component="a"
                  href={linkItem.link}
                  onClick={toggleDrawer(false)}
                  aria-label={`Navigate to ${linkItem.text}`}
                >
                  <ListItemText primary={linkItem.text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;

import { React, useState } from "react";
import styles from "./NavBar.module.css";
import Logo from "../assets/logo.jpg";
import HomeIcon from "@mui/icons-material/Home";
import ChurchIcon from "@mui/icons-material/Church";
import GroupsIcon from "@mui/icons-material/Groups";
import ContactsIcon from "@mui/icons-material/Contacts";
import { FaBars } from "react-icons/fa";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

const NavBar = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const itensMenu = [
    {
      text: <a href="/">Home</a>,
      icon: (
        <a href="/">
          <HomeIcon />
        </a>
      ),
    },
    {
      text: <a href="/igreja">Igreja</a>,
      icon: (
        <a href="/igreja">
          <ChurchIcon />
        </a>
      ),
    },
    {
      text: <a href="/cultos">Cultos</a>,
      icon: (
        <a href="/cultos">
          <GroupsIcon />
        </a>
      ),
    },
    {
      text: <a href="/contatos">Contatos</a>,
      icon: (
        <a href="/contatos">
          <ContactsIcon />
        </a>
      ),
    },
  ];

  return (
    <nav>
      <div className={styles.nav_logo_container}>
        <a href="https://www.instagram.com/cnx.quitandinha/">
          <img src={Logo} alt="Logo" />
        </a>
      </div>
      <div className={styles.nav_links_container}>
        <a href="/">Home</a>
        <a href="/igreja">Igreja</a>
        <a href="/cultos">Cultos</a>
        <a href="/contatos">Contato</a>
      </div>

      <div className={styles.nav_mobile_container}>
        <div
          className={styles.nav_mobile_icon}
          onClick={() => setOpenMenu(true)}
        >
          <FaBars />
        </div>
        <Drawer
          open={openMenu}
          onClose={() => setOpenMenu(false)}
          anchor="right"
        >
          <Box
            sx={{ backgroundColor: "transparent" }} //Aqui muda o background
            role="presentation"
            onClick={() => setOpenMenu(false)}
            onKeyDown={() => setOpenMenu(false)}
          >
            <List sx={{ backgroundColor: "transparent" }}>
              {itensMenu.map((item) => (
                <ListItem key={item.text} disablePadding>
                  <ListItemButton>
                    <ListItemIcon>{item.icon}</ListItemIcon>
                    <ListItemText>{item.text}</ListItemText>
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>
        </Drawer>
      </div>
    </nav>
  );
};

export default NavBar;

import React from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Link,
  Button,
} from "@heroui/react";
import { NavLink } from "react-router-dom";

export const AcmeLogo = () => {
  return (
   
      <img className=" w-10 h-10 md:w-20 md:h-20 mt-5" src="https://img.freepik.com/premium-vector/illustrator-logo-moblie-phone-shop_650399-602.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
   
  );
};

export default function NavArea() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const menuItems = [
    // `Home`,`Add Product`,`Your Cart`
    {itemName:`Home`,paths :`/`},{itemName:`Add Product`,paths :`/addproduct
      `},{itemName:`Your Cart`,paths :`/CartAndPement`},
  ];

  return (
    <Navbar onMenuOpenChange={setIsMenuOpen}>
      <NavbarContent className="flex space-x-2 justify-center items-center">
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="sm:hidden"
        />
        <NavbarBrand >
          <Link to={`/`}><AcmeLogo /></Link>
          <p className="font-bold text-inherit">Phone Shop</p>
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent className="hidden sm:flex gap-4" justify="center">
        <NavbarItem>
          <NavLink to={`/`}  color="foreground" href="#">
           <i class="fa-solid fa-house"></i> Home
          </NavLink>
        </NavbarItem>
        <NavbarItem isActive>
          <NavLink to={`/addproduct`} aria-current="page" href="#">
           <i class="fa-solid fa-bag-shopping"></i>Add Product
          </NavLink>
        </NavbarItem>
        <NavbarItem>
          <NavLink to={`/CartAndPement`}  color="foreground" href="#">
            <i class="fa-solid fa-cart-shopping"></i> Your Cart
          </NavLink>
        </NavbarItem>
      </NavbarContent>
      <NavbarContent justify="end">
        <NavbarItem className="hidden lg:flex">
          <Link href="#">Login</Link>
        </NavbarItem>
        <NavbarItem>
          <Button as={Link} color="primary" href="#" variant="flat">
            Sign Up
          </Button>
        </NavbarItem>
      </NavbarContent>
      <NavbarMenu>
        {menuItems.map((item, index) => (
          <NavbarMenuItem key={`${item}-${index}`}>
            <NavLink
            to={item.paths}
              className="w-full"
              color={
                index === 2 ? "primary" : index === menuItems.length - 1 ? "danger" : "foreground"
              }
              href="#"
              size="lg"
            >
              {item.itemName}
            </NavLink>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </Navbar>
  );
}


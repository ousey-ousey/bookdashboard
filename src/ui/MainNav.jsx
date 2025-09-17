import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { SlSettings } from "react-icons/sl";
import { BiBus, BiCalendarEvent, BiHome } from "react-icons/bi";
import { PiUserSoundThin } from "react-icons/pi";

const Sidebar = styled.nav`
  width: 260px;
  padding: 1rem;
  background: var(--sidebar-bg, #ffffff);
  overflow: visible;
`;

const NavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 0;
  margin: 0;
  list-style: none;
`;

const StyledNavLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  padding: 1.2rem 2.4rem;
  font-size: 1.6rem;
  font-weight: 500;
  color: var(--color-grey-600);
  text-decoration: none;
  position: relative;
  z-index: 1;
  background-color: transparent;
  transition: background-color 0.18s ease, color 0.18s ease;

  /* Base pseudo-elements (always present so transitions sync) */
  &::after,
  &::before {
    content: "";
    position: absolute;
    right: 1.0rem;
    height: 100%;
    background-color: transparent;
    z-index: 0;
    transition: background-color 0.18s ease;
  }

  &::after {
    top: -85%;
    width: 4.1875rem;
    rotate: 279deg;
    clip-path: path("M0,12 C-15,-58 -77,-157 -2,-41 C-7,56 35,32 48,40 C70,49 55,40 63,49 C-48,108 56,-3 78,108 C42,116 34,120 26,49 C18,124 8,124 0,118 L0,12 Z");
  }

  &::before {
    top: 77%;
    width: 4.1875rem;
    rotate: 180deg;
    clip-path: path("M0,12 C-15,-58 -77,-157 -2,-41 C-7,56 35,32 48,40 C70,49 55,40 63,49 C-48,108 56,-3 78,108 C42,116 34,120 26,49 C18,124 8,124 0,118 L0,12 Z");
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    position: relative;
    z-index: 2;
    color: var(--color-grey-600);
  }
  & span {
    position: relative;
    z-index: 2;
  }

  border-radius: 2rem;

  &:hover,
  &.active,
  &[aria-current="page"] {
    color: var(--color-grey-800);
    background-color: var(--color-grey-100);
  }

  &:hover::after,
  &.active::after,
  &[aria-current="page"]::after {
    background-color: var(--color-grey-100);
  }
  }
  &:hover::before,
  &.active::before,
  &[aria-current="page"]::before {
    background-color: var(--color-grey-100);
  }
  &.active svg,
  &[aria-current="page"] svg {
    color: var(--color-brand-600);
  }
`;
function MainNav() {
  return (
    <Sidebar>
      <NavList>
        <li>
          <StyledNavLink to="/dashboard">
            <BiHome />
            <span>Home</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/bookings">
            <BiCalendarEvent />
            <span>Bookings</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/Trips">
            <BiBus />
            <span>Trips</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/users">
            <PiUserSoundThin />
            <span>Users</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/settings">
            <SlSettings />
            <span>Settings</span>
          </StyledNavLink>
        </li>
      </NavList>
    </Sidebar>
  );
}

export default MainNav;

// lib/dashboardLinks.js
// The sidebar menu for each role. Change a label or a path here and the sidebar updates everywhere.
import {
  FaClipboardList, FaHeart, FaUser, FaChartPie, FaCirclePlus,
  FaBoxesStacked, FaUsers, FaReceipt, FaCalendarCheck,
} from "react-icons/fa6";

export const dashboardLinks = {
  customer: [
    { href: "/dashboard/customer/my-rentals", label: "My Rentals", icon: FaClipboardList },
    { href: "/dashboard/customer/favorites", label: "Favorites", icon: FaHeart },
    { href: "/dashboard/profile", label: "Profile", icon: FaUser },
  ],
  owner: [
    { href: "/dashboard/owner/overview", label: "Overview", icon: FaChartPie },
    { href: "/dashboard/owner/add-equipment", label: "Add Equipment", icon: FaCirclePlus },
    { href: "/dashboard/owner/my-equipment", label: "My Equipment", icon: FaBoxesStacked },
    { href: "/dashboard/owner/my-rentals", label: "My Equipment Rental", icon: FaCalendarCheck },
    { href: "/dashboard/profile", label: "My Profile", icon: FaUser },
  ],
  admin: [
    { href: "/dashboard/admin/overview", label: "Overview", icon: FaChartPie },
    { href: "/dashboard/admin/users", label: "All Users", icon: FaUsers },
    { href: "/dashboard/admin/equipment", label: "All Equipment", icon: FaBoxesStacked },
    { href: "/dashboard/admin/rentals", label: "All Rentals", icon: FaReceipt },
    { href: "/dashboard/profile", label: "My Profile", icon: FaUser },
  ],
};
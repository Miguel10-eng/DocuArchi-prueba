import {  useState } from "react";
// import { Grid, Collapse } from "@mui/material";
import { Layout } from "antd";
// import { useNavigate } from "react-router-dom";

// import SectionHeader from "../components/AcessDirecto";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useMenuItems } from "../hooks/useMenuItems";



import TabsDocu from "../../Radicacion/pages/RadicacionTabs";


const { Content } = Layout;

export default function Dashboard() {
  const [open, setOpen] = useState(true);
  const [collapsed, setCollapsed] = useState(false);
  // const navigate = useNavigate();

  const {
    data: menuTree = [],
    isLoading,
  } = useMenuItems();

// REEMPLAZA
// const accesosDirectos = useMemo(() => {
//   return BuildCard(menuTree).sort(
//     (a, b) => (a.Orden ?? 0) - (b.Orden ?? 0)
//   );
// }, [menuTree]);


  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* SIDEBAR */}
      <Sidebar
        collapsed={collapsed}
        onCollapse={setCollapsed}
        menuTree={menuTree}
        isLoading={isLoading}
      />

      {/* MAIN */}
      <Layout>
        <Navbar
          collapsed={collapsed}
          onToggle={() => setCollapsed(!collapsed)}
        />

        <Content style={{ padding: 20 }}>

          
          <TabsDocu/>
          {/* <SectionHeader
            title="Accesos Directos"
            open={open}
            onToggle={() => setOpen((prev) => !prev)}
          />

          <CardComponent menuTree={menuTree}></CardComponent> */}

        </Content>
      </Layout>
    </Layout>
  );
}

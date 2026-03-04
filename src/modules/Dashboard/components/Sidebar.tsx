// import { Layout, Menu, Spin } from "antd";
// import type { MenuProps } from "antd";
// import { useMemo, useState } from "react";
// import { useMenuItems } from "../hooks/useMenuItems";
// import type { MenuNode } from "../types/menu";
// import { buildMenuTree } from "../utils/buildMenuTree";
// import styles from "../style/side.module.css";

// const { Sider } = Layout;
// type MenuItem = Required<MenuProps>["items"][number];

// interface SidebarProps {
//   collapsed: boolean;
//   onCollapse: (collapsed: boolean) => void;
// }

// const Sidebar = ({ collapsed, onCollapse }: SidebarProps) => {
//   const { data: flatMenu, isLoading } = useMenuItems();

//   /* =========================
//      Legacy tree build
//   ========================= */
//   const menuTree = useMemo(
//     () => (flatMenu ? buildMenuTree(flatMenu) : []),
//     [flatMenu]
//   );

//   /* =========================
//      openKeys (1 root abierto)
//   ========================= */
//   const rootKeys = useMemo(
//     () => menuTree.map(n => n.ValueNode),
//     [menuTree]
//   );

//   const [openKeys, setOpenKeys] = useState<string[]>([]);

//   const onOpenChange: MenuProps["onOpenChange"] = keys => {
//     const latestKey = keys.find(k => !openKeys.includes(k));
//     if (latestKey && rootKeys.includes(latestKey)) {
//       setOpenKeys([latestKey]);
//     } else {
//       setOpenKeys(keys);
//     }
//   };

//   /* =========================
//      Tree → AntD Menu
//   ========================= */
//   const mapToMenuItems = (nodes: MenuNode[]): MenuItem[] =>
//     nodes
//       .sort((a, b) => a.Orden - b.Orden)
//       .map(node => ({
//         key: node.ValueNode,
//         icon: node.Icono ? <i className={node.Icono} /> : undefined,
//         label: node.NombreModulo,
//         children: node.children?.length
//           ? mapToMenuItems(node.children)
//           : undefined,
//       }));

//   const items = useMemo(
//     () => mapToMenuItems(menuTree),
//     [menuTree]
//   );

//   /* =========================
//      Click handler
//   ========================= */
//   const handleClick: MenuProps["onClick"] = ({ key }) => {
//     const findNode = (nodes: MenuNode[]): MenuNode | undefined => {
//       for (const n of nodes) {
//         if (n.ValueNode === key) return n;
//         const found = findNode(n.children ?? []);
//         if (found) return found;
//       }
//     };

//     const node = findNode(menuTree);
//     if (!node) return;

//     if (node.UrlExterna) {
//       window.open(node.UrlExterna, "_blank");
//       return;
//     }

//     if (node.UrlNode) {
//       window.location.href = node.UrlNode;
//     }
//   };

//   return (
//     <Sider
//       collapsible
//       collapsed={collapsed}
//       onCollapse={onCollapse}
//       trigger={null}
//       width={260}
//       collapsedWidth={80}
//       theme="light"
//       className={styles.sider}
//     >
//       {/* Logo */}
//       <div className={styles.logo}>
//         <img
//           src={
//             collapsed
//               ? "/src/assets/docuArchiD.png"
//               : "/src/assets/docuArchi.png"
//           }
//           alt="Docuarchi"
//         />
//       </div>

//       {/* Menu */}
//       {isLoading ? (
//         <div className={styles.loading}>
//           <Spin />
//         </div>
//       ) : (
//         <Menu
//           mode="inline"
//           items={items}
//           selectedKeys={[window.location.pathname]}
//           openKeys={collapsed ? [] : openKeys}
//           onOpenChange={onOpenChange}
//           onClick={handleClick}
//           className={styles.menu}
//         />
//       )}
//     </Sider>
//   );
// };

// export default Sidebar;



// =============================================================

import { Layout, Menu, Spin, Tooltip } from "antd";
import { useState, useMemo, useRef } from "react";
import type { MenuProps } from "antd";
// import { useMenuItems } from "../hooks/useMenuItems";
import type { MenuNode } from "../types/menu";
import styles from "../style/side.module.css";
import { useNavigate, useLocation } from "react-router-dom";

const { Sider } = Layout;

interface SidebarProps {
  collapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
  menuTree: [];
  isLoading: boolean;
}

export default function Sidebar({ collapsed, onCollapse, menuTree, isLoading }: SidebarProps) {
  // const { data: menuTree = [], isLoading } = useMenuItems();
  const [openKeys, setOpenKeys] = useState<string[]>([]);
  const siderRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();
  const location = useLocation();

  /* ---------- MAPAS ---------- */
  const { keyParentMap, keyUrlMap } = useMemo(() => {
    const parentMap: Record<string, string | null> = {};
    const urlMap: Record<string, string> = {};

    const walk = (nodes: MenuNode[], parent: string | null) => {
      nodes.forEach(node => {
        const key = String(node.IdMenuPrincipal);
        parentMap[key] = parent;

        if (node.UrlNode) urlMap[key] = node.UrlNode;
        if (node.children?.length) walk(node.children, key);
      });
    };

    walk(menuTree, null);
    return { keyParentMap: parentMap, keyUrlMap: urlMap };
  }, [menuTree]);

  /* ---------- ACCORDION ---------- */
  const onOpenChange = (keys: string[]) => {
    const latest = keys.find(k => !openKeys.includes(k));
    if (!latest) return setOpenKeys(keys);

    const parent = keyParentMap[latest];
    setOpenKeys(keys.filter(k => k === latest || k === parent));
  };

  /* ---------- CLICK ---------- */
  const onMenuClick: MenuProps["onClick"] = ({ key }) => {
    const url = keyUrlMap[key as string];
    if (url) navigate(url);
    console.log(url);
  };


  /* ---------- ACTIVO ---------- */
  const selectedKeys = useMemo(() => {
    const entry = Object.entries(keyUrlMap).find(
      ([, url]) =>
        location.pathname === url ||
        location.pathname.startsWith(url + "/")
    );
    return entry ? [entry[0]] : [];
  }, [location.pathname, keyUrlMap]);

  /* ---------- ITEMS ---------- */
  const buildMenuItems = (nodes: MenuNode[]): MenuProps["items"] =>
    nodes
      .filter(n => n.VisibleNode === 1)
      .sort((a, b) => a.Orden - b.Orden)
      .map(node => {
        const key = String(node.IdMenuPrincipal);

        const text = <span className={styles.menuLabel}>{node.NombreModulo}</span>;

        return {
          key,
          icon: node.Icono ? <i className={node.Icono} /> : undefined,
          label: collapsed ? (
            <Tooltip
              title={node.ToltipNode || node.NombreModulo}
              placement="right"
              color="#505050"
            >
              {text}
            </Tooltip>
          ) : (
            text
          ),
          children: node.children?.length
            ? buildMenuItems(node.children)
            : undefined,
        };
      });

  const menuItems = useMemo(() => buildMenuItems(menuTree), [menuTree, collapsed]);

  return (
    <Sider
      ref={siderRef}
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
      trigger={null}
      width={300}
      collapsedWidth={70}
      theme="light"
      className={styles.sider}
    >
      <div className={styles.logo}>
        <img
          src={collapsed ? "/src/assets/docuArchiD.png" : "/src/assets/docuArchi.png"}
          alt="DocuArchi"
        />
      </div>

      {isLoading ? (
        <div className={styles.loading}>
          <Spin />
        </div>
      ) : (
        <Menu
          mode="inline"
          items={menuItems}
          inlineCollapsed={collapsed}
          getPopupContainer={() => siderRef.current!}
          selectedKeys={selectedKeys}
          openKeys={collapsed ? undefined : openKeys}
          onOpenChange={collapsed ? undefined : onOpenChange}
          onClick={onMenuClick}
          className={styles.menu}
        />
      )}
    </Sider>
  );
}


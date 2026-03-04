import type { MenuNode } from "../types/menu";

export default function BuildCard(tree: MenuNode[]): MenuNode[] {
  const result: MenuNode[] = [];

  const traverse = (nodes: MenuNode[]) => {
    nodes.forEach(node => {
      // ✅ Caso de interés
      if (node.AcesoDirecto === 1) {
        result.push(node);
      }

      // 🔁 Llamada recursiva
      if (node.children && node.children.length > 0) {
        traverse(node.children);
      }
    });
  };

  traverse(tree);
  return result;
}

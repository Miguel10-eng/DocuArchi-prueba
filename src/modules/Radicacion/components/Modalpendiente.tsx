import { useState } from "react";
import { Modal, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { FileOutlined } from "@ant-design/icons";
import styles from "../style/botonacept.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClipboardList } from "@fortawesome/free-solid-svg-icons";
import { AppButton } from "../../../shared";

interface Radicado {
  key: string;
  numero: string;
  remitente: string;
  tramite: string;
  fecha: string;
}

const data: Radicado[] = [
  {
    key: "1",
    numero: "25000270980",
    remitente: "Juan PǸrez",
    tramite: "Licencia de construcci��n",
    fecha: "27/10/2025",
  },
  {
    key: "2",
    numero: "25000270981",
    remitente: "Mar��a G��mez",
    tramite: "Solicitud de concepto",
    fecha: "25/10/2025",
  },
  {
    key: "3",
    numero: "25000270982",
    remitente: "Carlos Ruiz",
    tramite: "Radicaci��n de planos",
    fecha: "23/10/2025",
  },
];

export default function ModalPendiente() {
  const [open, setOpen] = useState(false);

  const columns: ColumnsType<Radicado> = [
    {
      title: "N�sMERO RADICADO",
      dataIndex: "numero",
      key: "numero",
    },
    {
      title: "REMITENTE",
      dataIndex: "remitente",
      key: "remitente",
    },
    {
      title: "TR�?MITE",
      dataIndex: "tramite",
      key: "tramite",
    },
    {
      title: "FECHA",
      dataIndex: "fecha",
      key: "fecha",
    },
    {
      title: "OPCIONES",
      key: "opciones",
      render: () => (
        <AppButton
          variant="primary"
          size="sm"
          leftIcon={<FileOutlined />}
          aria-label="Abrir radicado"
        />
      ),
    },
  ];

  return (
    <>
      <AppButton
        variant="primary"
        size="lg"
        className={styles.btnAcept}
        onClick={() => setOpen(true)}
        leftIcon={<FontAwesomeIcon icon={faClipboardList} />}
      >
        Pendientes
      </AppButton>

      <Modal
        title="Listado de Radicados"
        open={open}
        onCancel={() => setOpen(false)}
        footer={[
          <AppButton key="close" variant="primary" onClick={() => setOpen(false)}>
            Cerrar
          </AppButton>,
        ]}
        width={900}
      >
        <Table columns={columns} dataSource={data} pagination={{ pageSize: 3 }} />
      </Modal>
    </>
  );
}

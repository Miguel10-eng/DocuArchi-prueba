import React, { useState } from "react";
import {
  Form,
  Select,
  Card,
  Space,
  Tag,
  Dropdown,
  Modal,
  Checkbox,
  Col,
  DatePicker,
  Input,
  Row,
} from "antd";

import {
  InfoCircleOutlined,
  EditOutlined,
  DeleteOutlined,
  UnorderedListOutlined,
  CloseOutlined,
  CalendarOutlined,
  SearchOutlined,
  CloudUploadOutlined,
  RobotOutlined,
} from "@ant-design/icons";

import styles from "../style/FormRadicacion.module.css";
import {
  CancelButton,
  CompactInputButton,
  SaveButton,
  SearchButton,
  UploadButton,
} from "../../../shared";

interface Usuario {
  id: number;
  nombre: string;
}

interface SelectUsuariosProps {
  label: string;
  name: string;
  opciones: { label: string; value: number }[];
  abrirInformacion: (id: number) => void;
  rules?: any;
  showUserPlusButton?: boolean;
  allowEdit?: boolean;
  allowDelete?: boolean;
}

const BaseSelectUsuarios: React.FC<SelectUsuariosProps> = ({
  label,
  name,
  opciones,
  abrirInformacion,
  rules,
  showUserPlusButton = true,
  allowEdit = true,
  allowDelete = true,
}) => {
  const [value, setValue] = useState<number[]>([]);
  const [openSelect, setOpenSelect] = useState(false);
  const [tagMenuOpen, setTagMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const handleChange = (values: number[]) => {
    const ultimo = values.slice(-1);
    setValue(ultimo);
    setOpenSelect(false);
    setSearchText("");
  };

  const buildMenuItems = (selectedValue: number, onClose: () => void) => {
    const items: any[] = [
      {
        key: "info",
        label: (
          <Space>
            <InfoCircleOutlined />
            Informacion
          </Space>
        ),
        onClick: () => abrirInformacion(selectedValue),
      },
    ];

    if (allowEdit) {
      items.push({
        key: "edit",
        label: (
          <Space>
            <EditOutlined />
            Editar
          </Space>
        ),
      });
    }

    if (allowDelete) {
      items.push({
        key: "delete",
        danger: true,
        label: (
          <Space>
            <DeleteOutlined />
            Eliminar
          </Space>
        ),
        onClick: () => onClose(),
      });
    }

    return items;
  };

  const customTagRender = (props: any) => {
    const { label: itemLabel, value: itemValue, closable, onClose } = props;

    return (
      <Tag closable={false}>
        {itemLabel}

        <Dropdown
          menu={{ items: buildMenuItems(itemValue, onClose) }}
          trigger={["click"]}
          onOpenChange={(open) => {
            setTagMenuOpen(open);
            if (open) setOpenSelect(false);
          }}
        >
          <UnorderedListOutlined
            style={{ marginLeft: 6, cursor: "pointer" }}
            onClick={(e) => e.stopPropagation()}
          />
        </Dropdown>

        {closable && (
          <CloseOutlined
            style={{ marginLeft: 6, cursor: "pointer" }}
            onClick={onClose}
          />
        )}
      </Tag>
    );
  };

  return (
    <Form.Item name={name} label={label} rules={rules}>
      <Space.Compact style={{ width: "100%" }}>
        <Select
          mode="multiple"
          value={value}
          showSearch
          searchValue={searchText}
          placeholder={`Escriba para buscar ${label.toLowerCase()}`}
          options={opciones}
          optionFilterProp="label"
          tagRender={customTagRender}
          open={openSelect}
          disabled={tagMenuOpen}
          autoClearSearchValue={false}
          onSearch={(text) => {
            setSearchText(text);
            if (text.length > 0 && !tagMenuOpen) {
              setOpenSelect(true);
            } else {
              setOpenSelect(false);
            }
          }}
          onChange={handleChange}
          onDropdownVisibleChange={(visible) => {
            if (!visible) setOpenSelect(false);
          }}
        />

        {showUserPlusButton && (
          <CompactInputButton
            className={styles.btnRemite}
            shape="circle"
            leftIcon={<i className="fa-solid fa-user-plus" />}
            aria-label={`Agregar ${label.toLowerCase()}`}
          />
        )}
      </Space.Compact>
    </Form.Item>
  );
};

const SelectRemitente: React.FC<SelectUsuariosProps> = (props) => (
  <BaseSelectUsuarios
    {...props}
    showUserPlusButton={true}
    allowEdit={true}
    allowDelete={true}
  />
);

const SelectDestinatario: React.FC<SelectUsuariosProps> = (props) => (
  <BaseSelectUsuarios
    {...props}
    showUserPlusButton={false}
    allowEdit={false}
    allowDelete={false}
  />
);

const FormRadicacion: React.FC = () => {
  const [form] = Form.useForm();

  const usuarios: Usuario[] = [
    { id: 1, nombre: "Juan Perez" },
    { id: 2, nombre: "Maria Gomez" },
    { id: 3, nombre: "Maria Victoria" },
    { id: 4, nombre: "Camila Urueta" },
    { id: 5, nombre: "Yuli Alexandra" },
    { id: 6, nombre: "Bertha Hernandez" },
    { id: 7, nombre: "Carlos Rodriguez" },
    { id: 8, nombre: "Ana Martinez" },
  ];

  const opcionesUsuarios = usuarios.map((user) => ({
    label: user.nombre,
    value: user.id,
  }));

  const [modalVisible, setModalVisible] = useState(false);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState<Usuario | null>(null);
  const [resetKey, setResetKey] = useState(0);

  const abrirInformacion = (id: number) => {
    const user = usuarios.find((u) => u.id === id);
    if (user) {
      setUsuarioSeleccionado(user);
      setModalVisible(true);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <Form layout="vertical" form={form}>
          <Card
            className={styles.modernCard}
            title={
              <Space className={styles.cardTitle}>
                <i className="fa-solid fa-file-circle-plus" />
                Opciones de Radicacion
              </Space>
            }
            size="small"
            style={{ marginBottom: 24 }}
          >
            <Row gutter={16}>
              <Col xs={24} md={4}>
                <Form.Item name="nuevoRadicado" valuePropName="checked">
                  <Checkbox>Nuevo Radicado</Checkbox>
                </Form.Item>
              </Col>

              <Col xs={24} md={5}>
                <Form.Item name="relacionarRadicado" valuePropName="checked">
                  <Checkbox>Relacionar a Radicado</Checkbox>
                </Form.Item>
              </Col>

              <Col xs={24} md={6}>
                <Form.Item name="buscarRadicado" label="Buscar Radicado">
                  <Input suffix={<SearchOutlined />} />
                </Form.Item>
              </Col>

              <Col xs={24} md={5}>
                <Form.Item name="expedienteRelacionado" label="Expediente Relacionado">
                  <Input />
                </Form.Item>
              </Col>

              <Col xs={24} md={4}>
                <Form.Item label=" " colon={false}>
                  <SearchButton className={styles.btnConsulta} fullWidth>
                    Consulta
                  </SearchButton>
                </Form.Item>
              </Col>
            </Row>
          </Card>

          <Card
            className={styles.modernCard}
            title={
              <Space className={styles.cardTitle}>
                <i className="fa-solid fa-inbox" />
                Medio de Recepcion del Tramite
              </Space>
            }
            size="small"
            style={{ marginBottom: 24 }}
          >
            <Row gutter={16}>
              <Col xs={24} md={8}>
                <Form.Item
                  label="Tipo de Recepcion"
                  name="tipoRecepcion"
                  rules={[{ required: true, message: "Seleccione una opcion" }]}
                >
                  <Select
                    placeholder="Seleccione"
                    options={[
                      { value: "correo", label: "Correo Electronico" },
                      { value: "fisico", label: "Fisico" },
                      { value: "ventanilla", label: "Ventanilla" },
                    ]}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} md={8}>
                <Form.Item
                  label="Tipo de Radicado"
                  name="tipoRadicado"
                  rules={[{ required: true, message: "Seleccione una opcion" }]}
                >
                  <Select
                    placeholder="Seleccione"
                    options={[
                      { value: "interno", label: "Interno" },
                      { value: "externo", label: "Externo" },
                    ]}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} md={8}>
                <Form.Item label="Anexos Radicado" name="anexos">
                  <Input placeholder="Descripcion del anexo" />
                </Form.Item>
              </Col>
            </Row>
          </Card>

          <Card
            className={styles.modernCard}
            title={
              <Space className={styles.cardTitle}>
                <i className="fa-solid fa-folder-tree" />
                Clasificacion del Tramite
              </Space>
            }
            size="small"
            style={{ marginBottom: 24 }}
          >
            <Row gutter={16}>
              <Col xs={24} md={8}>
                <Form.Item
                  label="Tramite"
                  name="tramite"
                  rules={[{ required: true, message: "Seleccione tramite" }]}
                >
                  <Select
                    placeholder="Seleccione"
                    options={[
                      { value: "correo", label: "Correo Electronico" },
                      { value: "pqrs", label: "PQRS" },
                    ]}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} md={8}>
                <Form.Item label="Flujo Tramite" name="flujo">
                  <Select
                    placeholder="Seleccione"
                    options={[
                      { value: "normal", label: "Normal" },
                      { value: "urgente", label: "Urgente" },
                    ]}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} md={8}>
                <Form.Item label="Fecha Limite Respuesta" name="fechaLimite">
                  <DatePicker style={{ width: "100%" }} suffixIcon={<CalendarOutlined />} />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              label="Asunto"
              name="asunto"
              rules={[{ required: true, message: "Ingrese asunto" }]}
            >
              <Input placeholder="Descripcion del asunto" />
            </Form.Item>
          </Card>

          <Card
            className={styles.modernCard}
            title={
              <Space className={styles.cardTitle}>
                <i className="fa-solid fa-user" />
                Caracterizacion del Remitente
              </Space>
            }
            size="small"
            style={{ marginBottom: 24 }}
          >
            <SelectRemitente
              rules={[{ required: true, message: "Seleccione remitente" }]}
              key={`remitente-${resetKey}`}
              label="Remitente"
              name="remitente"
              opciones={opcionesUsuarios}
              abrirInformacion={abrirInformacion}
            />
          </Card>

          <Card
            className={styles.modernCard}
            title={
              <Space className={styles.cardTitle}>
                <i className="fa-solid fa-user" />
                Caracterizacion del Destinatario
              </Space>
            }
            size="small"
            style={{ marginBottom: 24 }}
          >
            <SelectDestinatario
              rules={[{ required: true, message: "Seleccione destinatario" }]}
              key={`remitente-${resetKey}`}
              label="Destinatario"
              name="destinatario"
              opciones={opcionesUsuarios}
              abrirInformacion={abrirInformacion}
            />
          </Card>

          <Card
            className={styles.modernCard}
            title={
              <Space className={styles.cardTitle}>
                <i className="fa-solid fa-database" />
                Datos Especializados
              </Space>
            }
            size="small"
            style={{ marginBottom: 24 }}
          >
            <Row gutter={16}>
              <Col xs={24} md={12}>
                <Form.Item label="Tipo de Poblacion" name="tipoPoblacion">
                  <Select
                    placeholder="Seleccione"
                    options={[
                      { value: "Vulnerable", label: "Vulnerable" },
                      { value: "Desplazado", label: "Desplazado" },
                    ]}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item label="Identificacion del Remitente" name="identificacion">
                  <Input placeholder="Numero de identificacion" />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Form>
      </div>

      <Modal
        title="Informacion del Usuario"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
      >
        {usuarioSeleccionado && (
          <>
            <p><strong>ID:</strong> {usuarioSeleccionado.id}</p>
            <p><strong>Nombre:</strong> {usuarioSeleccionado.nombre}</p>
          </>
        )}
      </Modal>

      <div className={styles.footer}>
        <div className={styles.actionBar}>
          <div className={styles.actionBarLeft}>
            <SearchButton
              leftIcon={<RobotOutlined />}
              className={styles.actionBtn}
              onClick={() => {
                form.resetFields();
                setResetKey((prev) => prev + 1);
              }}
            >
              Documentos IA
            </SearchButton>
          </div>

          <div className={styles.actionBarRight}>
            <div className={styles.secondaryActions}>
              <CancelButton
                className={styles.actionBtn}
                onClick={() => {
                  form.resetFields();
                  setResetKey((prev) => prev + 1);
                }}
              >
                Limpiar
              </CancelButton>

              <UploadButton leftIcon={<CloudUploadOutlined />} >
                Enviar a Pendientes
              </UploadButton>
            </div>

            <div>
              <SaveButton onClick={() => form.submit()}>
                Radicar
              </SaveButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormRadicacion;

import { useEffect, useState } from "react";
import {
  Table,
  Button,
  Space,
  Modal,
  Form,
  Input,
  Select,
  message,
  Card,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  UserOutlined,
  TeamOutlined,
} from "@ant-design/icons";

import type { ColumnsType } from "antd/es/table";
import type { Student } from "./type/interface";
import { useAppDispatch, useAppSelector } from "./hook/hook";
import {
  fetchStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./redux/slice/student.store";

export default function App() {
  const dispatch = useAppDispatch();
  const { data: students, status } = useAppSelector((state) => state.StudentList);

  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState<Student | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    dispatch(fetchStudents()).catch((err) => {
      console.error("Failed to fetch students:", err);
      message.error("Không thể tải danh sách sinh viên.");
    });
  }, [dispatch]);

  const handleAdd = () => {
    setEditData(null);
    form.resetFields();
    setOpen(true);
  };

  const handleEdit = (record: Student) => {
    setEditData(record);
    form.setFieldsValue(record);
    setOpen(true);
  };

  const handleDelete = (record: Student) => {
    Modal.confirm({
      title: "Xóa sinh viên?",
      content: `Bạn có chắc muốn xóa sinh viên: ${record.name}?`,
      okText: "Xóa",
      okType: "danger",
      cancelText: "Hủy",
      onOk() {
        dispatch(deleteStudent(record.id))
          .then(() => {
            message.success("Xóa thành công");
            dispatch(fetchStudents());
          })
          .catch((err) => {
            console.error("Failed to delete student:", err);
            message.error("Không thể xóa sinh viên.");
          });
      },
    });
  };

  const handleOk = () => {
    form.validateFields().then((values) => {
      if (editData) {
        dispatch(updateStudent({ id: editData.id, data: values }))
          .then(() => {
            message.success("Cập nhật thành công");
            dispatch(fetchStudents());
          })
          .catch((err) => {
            console.error("Failed to update student:", err);
            message.error("Không thể cập nhật sinh viên.");
          });
      } else {
        dispatch(addStudent(values))
          .then(() => {
            message.success("Thêm sinh viên thành công");
            dispatch(fetchStudents());
          })
          .catch((err) => {
            console.error("Failed to add student:", err);
            message.error("Không thể thêm sinh viên.");
          });
      }
      setOpen(false);
      form.resetFields();
    });
  };

  const columns: ColumnsType<Student> = [
    {
      title: "STT",
      width: 60,
      render: (_v, _r, index) => index + 1,
    },
    { title: "Tên sinh viên", dataIndex: "name" },
    { title: "Tuổi", dataIndex: "age", width: 80 },
    { title: "Giới tính", dataIndex: "gender", width: 100 },
    { title: "Lớp", dataIndex: "className", width: 120 },
    {
      title: "Thao tác",
      width: 180,
      render: (_, record) => (
        <Space>
          <Button
            type="default"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Sửa
          </Button>
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record)}
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: "30px", background: "#f5f7fa", minHeight: "100vh" }}>
      <Card
        style={{
          padding: "24px",
          borderRadius: 12,
          boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        <h1
          style={{
            marginBottom: 20,
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 26,
          }}
        >
          <TeamOutlined /> Quản lý sinh viên
        </h1>

        <Button
          type="primary"
          icon={<PlusOutlined />}
          style={{ marginBottom: 16 }}
          onClick={handleAdd}
        >
          Thêm sinh viên
        </Button>

        <Table<Student>
          rowKey="id"
          dataSource={students}
          columns={columns}
          bordered
          loading={status === "pending"}
          pagination={{ pageSize: 5 }}
        />
      </Card>

      <Modal
        open={open}
        title={
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <UserOutlined />
            {editData ? "Cập nhật sinh viên" : "Thêm sinh viên"}
          </span>
        }
        okText={editData ? "Cập nhật" : "Thêm mới"}
        cancelText="Hủy"
        onCancel={() => setOpen(false)}
        onOk={handleOk}
      >
        <Form form={form} layout="vertical">
          <Form.Item label="Tên sinh viên" name="name" rules={[{ required: true }]}>
            <Input placeholder="Nhập tên..." />
          </Form.Item>

          <Form.Item label="Tuổi" name="age" rules={[{ required: true }]}>
            <Input type="number" placeholder="Nhập tuổi..." />
          </Form.Item>

          <Form.Item label="Giới tính" name="gender" rules={[{ required: true }]}>
            <Select
              placeholder="Chọn giới tính"
              options={[
                { value: "Nam", label: "Nam" },
                { value: "Nữ", label: "Nữ" },
              ]}
            />
          </Form.Item>

          <Form.Item label="Lớp" name="className" rules={[{ required: true }]}>
            <Input placeholder="Nhập lớp..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

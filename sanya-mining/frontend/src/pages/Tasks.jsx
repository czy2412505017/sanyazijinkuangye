import { useState, useEffect } from 'react';
import { Card, Table, Button, Modal, Form, Input, message, Upload } from 'antd';
import { PlusOutlined, UploadOutlined } from '@ant-design/icons';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/student/tasks`);
      setTasks(res.data.data || []);
    } catch (e) {
      message.error('获取任务列表失败');
    }
    setLoading(false);
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleUpload = async (values) => {
    try {
      await axios.post(`${API}/student/tasks/1/versions`, values);
      message.success('版本上传成功');
      setModalOpen(false);
      form.resetFields();
    } catch (e) {
      message.error('上传失败');
    }
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: '任务标题', dataIndex: 'title', key: 'title' },
    { title: '描述', dataIndex: 'description', key: 'description' },
    { title: '状态', dataIndex: 'status', key: 'status' },
    { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt' },
  ];

  return (
    <Card title="学生任务列表" extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>上传版本</Button>}>
      <Table columns={columns} dataSource={tasks} loading={loading} rowKey="id" />
      <Modal title="上传论文版本" open={modalOpen} onCancel={() => setModalOpen(false)} onOk={() => form.submit()}>
        <Form form={form} onFinish={handleUpload} layout="vertical">
          <Form.Item name="versionNumber" label="版本号" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="filename" label="文件名">
            <Input />
          </Form.Item>
          <Form.Item name="hash" label="文件Hash">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}

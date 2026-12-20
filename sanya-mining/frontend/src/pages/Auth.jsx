import { useState } from 'react';
import { Card, Tabs, Form, Input, Button, message } from 'antd';
import { UserOutlined, LockOutlined, IdcardOutlined } from '@ant-design/icons';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export default function Auth() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onLogin = async (values) => {
    setLoading(true);
    try {
      const res = await axios.post(`${API}/auth/login`, values);
      if (res.data.success) {
        localStorage.setItem('token', res.data.token);
        message.success('登录成功');
        navigate('/');
      } else {
        message.error(res.data.message);
      }
    } catch (e) {
      message.error('登录失败');
    }
    setLoading(false);
  };

  const onRegister = async (values) => {
    setLoading(true);
    try {
      const res = await axios.post(`${API}/auth/register`, values);
      if (res.data.success) {
        message.success('注册成功，请登录');
      } else {
        message.error(res.data.message);
      }
    } catch (e) {
      message.error('注册失败');
    }
    setLoading(false);
  };

  return (
    <Card style={{ maxWidth: 400, margin: '40px auto' }}>
      <Tabs items={[
        {
          key: 'login', label: '登录',
          children: (
            <Form onFinish={onLogin} layout="vertical">
              <Form.Item name="username" rules={[{ required: true }]}>
                <Input prefix={<UserOutlined />} placeholder="用户名" />
              </Form.Item>
              <Form.Item name="password" rules={[{ required: true }]}>
                <Input.Password prefix={<LockOutlined />} placeholder="密码" />
              </Form.Item>
              <Button type="primary" htmlType="submit" loading={loading} block>登录</Button>
            </Form>
          )
        },
        {
          key: 'register', label: '注册',
          children: (
            <Form onFinish={onRegister} layout="vertical">
              <Form.Item name="username" rules={[{ required: true }]}>
                <Input prefix={<UserOutlined />} placeholder="用户名" />
              </Form.Item>
              <Form.Item name="password" rules={[{ required: true }]}>
                <Input.Password prefix={<LockOutlined />} placeholder="密码" />
              </Form.Item>
              <Form.Item name="xueshengXuehao">
                <Input prefix={<IdcardOutlined />} placeholder="学号（选填）" />
              </Form.Item>
              <Button type="primary" htmlType="submit" loading={loading} block>注册</Button>
            </Form>
          )
        }
      ]} />
    </Card>
  );
}

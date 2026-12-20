import { useState, useEffect } from 'react';
import { Card, Row, Col, Statistic, Table, Typography } from 'antd';
import { FileTextOutlined, HistoryOutlined, TeamOutlined } from '@ant-design/icons';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
const { Title } = Typography;

export default function Explorer() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios.get(`${API}/explorer/overview`)
      .then(res => setData(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: '学号', dataIndex: 'xueshengXuehao', key: 'xueshengXuehao' },
    { title: '作者', dataIndex: 'author', key: 'author' },
    { title: '论文名称', dataIndex: 'mingcheng', key: 'mingcheng' },
    { title: '批次', dataIndex: 'pici', key: 'pici' },
    { title: '时间', dataIndex: 'createdAt', key: 'createdAt' },
  ];

  return (
    <div>
      <Title level={3}>区块链浏览器概览</Title>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={8}>
          <Card loading={loading}><Statistic title="存证总数" value={data?.totalTheses || 0} prefix={<FileTextOutlined />} /></Card>
        </Col>
        <Col span={8}>
          <Card loading={loading}><Statistic title="版本总数" value={data?.totalVersions || 0} prefix={<HistoryOutlined />} /></Card>
        </Col>
        <Col span={8}>
          <Card loading={loading}><Statistic title="用户总数" value={data?.totalUsers || 0} prefix={<TeamOutlined />} /></Card>
        </Col>
      </Row>
      <Card title="最近存证记录" loading={loading}>
        <Table columns={columns} dataSource={data?.recentRecords || []} rowKey="id" pagination={false} />
      </Card>
    </div>
  );
}

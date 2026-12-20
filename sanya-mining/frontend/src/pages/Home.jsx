import { Card, Row, Col, Statistic, Typography, Button } from 'antd';
import { FileTextOutlined, SearchOutlined, DatabaseOutlined, GlobalOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Title, Paragraph } = Typography;

export default function Home() {
  const navigate = useNavigate();
  return (
    <div>
      <Card style={{ marginBottom: 24, background: 'linear-gradient(135deg, #001529 0%, #003a70 100%)' }}>
        <Title level={2} style={{ color: 'white', marginBottom: 8 }}>
          三亚紫金矿业跨境合规文本采集与前端展示平台
        </Title>
        <Paragraph style={{ color: '#b0c4de', fontSize: 16 }}>
          基于 React + Node.js + SQLite 的前后端分离架构，实现跨境合规文本采集、存证与公开核验
        </Paragraph>
        <Button type="primary" size="large" onClick={() => navigate('/explorer')}>
          进入区块链浏览器
        </Button>
      </Card>

      <Row gutter={16}>
        <Col span={6}>
          <Card hoverable onClick={() => navigate('/tasks')}>
            <Statistic title="任务管理" value="任务列表" prefix={<FileTextOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card hoverable onClick={() => navigate('/verify')}>
            <Statistic title="公开核验" value="Hash核验" prefix={<SearchOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card hoverable onClick={() => navigate('/explorer')}>
            <Statistic title="区块链概览" value="存证统计" prefix={<DatabaseOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="技术架构" value="React+Node" prefix={<GlobalOutlined />} />
          </Card>
        </Col>
      </Row>
    </div>
  );
}

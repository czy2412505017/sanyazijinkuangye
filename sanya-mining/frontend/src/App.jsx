import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Layout, Menu, Typography } from 'antd';
import {
  HomeOutlined, FileTextOutlined, SearchOutlined,
  DatabaseOutlined, LoginOutlined
} from '@ant-design/icons';
import Home from './pages/Home';
import Tasks from './pages/Tasks';
import Verify from './pages/Verify';
import Explorer from './pages/Explorer';
import Auth from './pages/Auth';

const { Header, Content, Footer } = Layout;
const { Title } = Typography;

function App() {
  const location = useLocation();
  const menuItems = [
    { key: '/', icon: <HomeOutlined />, label: <Link to="/">首页</Link> },
    { key: '/tasks', icon: <FileTextOutlined />, label: <Link to="/tasks">任务列表</Link> },
    { key: '/verify', icon: <SearchOutlined />, label: <Link to="/verify">公开核验</Link> },
    { key: '/explorer', icon: <DatabaseOutlined />, label: <Link to="/explorer">区块链浏览器</Link> },
    { key: '/auth', icon: <LoginOutlined />, label: <Link to="/auth">登录/注册</Link> },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', background: '#001529' }}>
        <Title level={4} style={{ color: 'white', margin: 0, marginRight: 40, whiteSpace: 'nowrap' }}>
          三亚紫金矿业跨境合规平台
        </Title>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
          style={{ flex: 1, minWidth: 0 }}
        />
      </Header>
      <Content style={{ padding: '24px 48px', background: '#f5f5f5' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/explorer" element={<Explorer />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        三亚紫金矿业跨境合规文本采集与前端展示平台 ©2024
      </Footer>
    </Layout>
  );
}

export default App;

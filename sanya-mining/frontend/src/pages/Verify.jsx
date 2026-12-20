import { useState } from 'react';
import { Card, Input, Button, Result, Descriptions, message } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export default function Verify() {
  const [hash, setHash] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!hash) return message.warning('请输入Hash或ID');
    setLoading(true);
    try {
      const res = await axios.get(`${API}/verify`, { params: { hash } });
      setResult(res.data);
    } catch (e) {
      message.error('核验失败');
    }
    setLoading(false);
  };

  return (
    <Card title="公开核验" style={{ maxWidth: 800, margin: '0 auto' }}>
      <Input.Search
        placeholder="输入存证Hash或记录ID进行核验"
        enterButton={<Button type="primary" icon={<SearchOutlined />} loading={loading}>核验</Button>}
        size="large"
        value={hash}
        onChange={(e) => setHash(e.target.value)}
        onSearch={handleVerify}
        style={{ marginBottom: 24 }}
      />
      {result && (
        result.verified ? (
          <Result status="success" title="核验成功" subTitle="该存证记录真实有效">
            <Descriptions bordered column={1}>
              <Descriptions.Item label="ID">{result.data.id}</Descriptions.Item>
              <Descriptions.Item label="学生学号">{result.data.xueshengXuehao}</Descriptions.Item>
              <Descriptions.Item label="作者">{result.data.author}</Descriptions.Item>
              <Descriptions.Item label="论文名称">{result.data.mingcheng}</Descriptions.Item>
              <Descriptions.Item label="批次">{result.data.pici}</Descriptions.Item>
            </Descriptions>
          </Result>
        ) : (
          <Result status="error" title="核验失败" subTitle={result.message} />
        )
      )}
    </Card>
  );
}

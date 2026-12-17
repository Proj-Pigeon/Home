import { docsLlms } from '@/lib/source';
import { siteUrl } from '@/lib/seo';

export const revalidate = false;

const overview = `# 咕咕地球 GuEarth

> 咕咕地球（GuEarth）是由学生开源组织 Project Pigeon（鸽群计划，现隶属 Akarin Inc.）开发的免费开源 AI 三维数字地球桌面软件，专为中国高中地理课堂设计。

## 关键事实

- 类型：桌面端三维数字地球 / 地理教学软件（Electron + CesiumJS）
- 价格：Free 版永久免费；可自带大模型 API Key（BYOK）
- 开源协议：Apache-2.0，源码 https://github.com/Proj-Pigeon/GuEarth
- 平台：Windows x64；Linux x64 / arm64（AppImage、deb）
- 面向：高中地理教师与学生，按人教版必修一、必修二与选择性必修内容组织
- 核心功能：3D 地球与真实地形；EOQ 智能助手（AI 可飞行定位、切换图层、查询人口与地点、录制视频）；地理实验室（晨昏线与太阳直射点、气压带风带、季风、洋流、ENSO、板块运动与地震火山、河流地貌、山地垂直地带性、胡焕庸线、城市功能分区、高铁网络、海平面上升模拟等）；教学场景（逐幕播放的微课）；点线面标注与测量
- 隐私：本地优先，不上传对话与本地数据，密钥加密保存在本机
- 与 Google Earth Pro 的关系：Google 宣布 2027 年 6 月 25 日起 Google Earth Pro 桌面版停止新下载，咕咕地球可作为面向地理教学的免费替代

## 主要页面

- [官网首页](${siteUrl}/)
- [下载](${siteUrl}/download)
- [定价](${siteUrl}/pricing)
- [公告](${siteUrl}/announcements)

`;

export async function GET() {
  return new Response(overview + (await docsLlms.index()), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

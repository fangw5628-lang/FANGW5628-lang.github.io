---
title: 用 Hexo + Butterfly 搭建我的博客
date: 2026-12-27 18:00:00
tags:
  - Hexo
  - Butterfly
  - 建站
categories:
  - 技术
description: 记录从零搭建这个博客的完整过程与踩坑经验。
---

## 起因

一直想有个地方系统地记录自己的学习与思考，于是决定用 Hexo + Butterfly 搭建一个静态博客，托管在 GitHub Pages 上。

## 技术选型

| 层 | 选型 | 理由 |
|----|------|------|
| 框架 | Hexo | 中文生态好，插件丰富 |
| 主题 | Butterfly | 颜值高、功能全 |
| 托管 | GitHub Pages | 免费、稳定 |
| 部署 | GitHub Actions | 推送即自动构建 |

## 初始化流程

```bash
npm install -g hexo-cli
hexo init blog
cd blog
npm install
```

安装主题和渲染器：

```bash
npm install hexo-theme-butterfly hexo-renderer-pug hexo-renderer-stylus --save
```

然后把根目录 `_config.yml` 中的主题改为：

```yaml
theme: butterfly
```

## 本地预览

```bash
hexo clean
hexo generate
hexo server
```

访问 <http://localhost:4000> 即可看到效果。

## 踩坑记录

1. `hexo init` 自动装依赖失败，手动 `npm install` 解决
2. Butterfly 配置要放在根目录的 `_config.butterfly.yml`，这样升级主题不丢配置

## 下一步

- [x] 主题接入
- [x] 页面（归档 / 标签 / 分类 / 关于）
- [ ] 评论系统
- [ ] 自动部署到 GitHub Pages

> 慢慢来，比较快。

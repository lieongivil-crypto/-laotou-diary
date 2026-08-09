'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function RelationGraph() {
  const width = 280;
  const height = 120;

  // 节点位置
  const nodeA = { x: 60, y: height / 2, name: '张', fullName: '张泽禹', href: '/character/zhang-zeyu', color: '#534AB7' };
  const nodeB = { x: width - 60, y: height / 2, name: '苏', fullName: '苏新皓', href: '/character/su-xinhao', color: '#5B8C5A' };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="inline-block"
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible"
      >
        {/* 定义渐变和滤镜 */}
        <defs>
          {/* 连线渐变 */}
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={nodeA.color} stopOpacity="0.6" />
            <stop offset="50%" stopColor="#EE3F4D" stopOpacity="0.8" />
            <stop offset="100%" stopColor={nodeB.color} stopOpacity="0.6" />
          </linearGradient>

          {/* 节点A发光效果 */}
          <filter id={`glow-${nodeA.name}`}>
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* 节点B发光效果 */}
          <filter id={`glow-${nodeB.name}`}>
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 连线 */}
        <motion.line
          x1={nodeA.x + 24}
          y1={nodeA.y}
          x2={nodeB.x - 24}
          y2={nodeB.y}
          stroke="url(#lineGradient)"
          strokeWidth="2"
          strokeDasharray="6 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />

        {/* 中间心形/连接符号 */}
        <motion.text
          x={width / 2}
          y={height / 2 + 4}
          textAnchor="middle"
          fontSize="14"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.8 }}
        >
          ♥
        </motion.text>

        {/* 节点 A - 张泽禹 */}
        <Link href={nodeA.href}>
          <g className="cursor-pointer">
            <motion.circle
              cx={nodeA.x}
              cy={nodeA.y}
              r="22"
              fill={`${nodeA.color}12`}
              stroke={nodeA.color}
              strokeWidth="1.5"
              filter={`url(#glow-${nodeA.name})`}
              whileHover={{ r: 26, strokeWidth: 2 }}
              transition={{ type: 'spring', stiffness: 300 }}
            />
            <text
              x={nodeA.x}
              y={nodeA.y + 5}
              textAnchor="middle"
              fontSize="16"
              fontWeight="600"
              fill={nodeA.color}
              fontFamily="var(--font-heading)"
              pointerEvents="none"
            >
              {nodeA.name}
            </text>
          </g>
        </Link>

        {/* 节点 B - 苏新皓 */}
        <Link href={nodeB.href}>
          <g className="cursor-pointer">
            <motion.circle
              cx={nodeB.x}
              cy={nodeB.y}
              r="22"
              fill={`${nodeB.color}12`}
              stroke={nodeB.color}
              strokeWidth="1.5"
              filter={`url(#glow-${nodeB.name})`}
              whileHover={{ r: 26, strokeWidth: 2 }}
              transition={{ type: 'spring', stiffness: 300 }}
            />
            <text
              x={nodeB.x}
              y={nodeB.y + 5}
              textAnchor="middle"
              fontSize="16"
              fontWeight="600"
              fill={nodeB.color}
              fontFamily="var(--font-heading)"
              pointerEvents="none"
            >
              {nodeB.name}
            </text>
          </g>
        </Link>

        {/* 标签 */}
        <text
          x={nodeA.x}
          y={nodeA.y + 38}
          textAnchor="middle"
          fontSize="9"
          fill="var(--theme-text-secondary)"
          opacity="0.5"
          fontFamily="var(--font-heading)"
          letterSpacing="0.05em"
        >
          {nodeA.fullName}
        </text>

        <text
          x={nodeB.x}
          y={nodeB.y + 38}
          textAnchor="middle"
          fontSize="9"
          fill="var(--theme-text-secondary)"
          opacity="0.5"
          fontFamily="var(--font-heading)"
          letterSpacing="0.05em"
        >
          {nodeB.fullName}
        </text>
      </svg>
    </motion.div>
  );
}

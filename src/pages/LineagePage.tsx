import React from 'react';
import { Link } from 'react-router-dom';
import { GitCompareArrows, Network } from 'lucide-react';
import { LineageGraph } from '../components/diagrams/LineageGraph';

export const LineagePage: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ultramarine)]">
            <Network className="h-4 w-4" /> Intellectual Genealogy · 2,600 年脉络网络
          </div>
          <h1 className="font-serif-editorial mt-1.5 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            西方哲学全史思想谱系图
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
            49 位哲学家按八大时代分层排列。点击任意节点，高亮查看他的直接与间接前驱/后继传承脉络，区分「继承 / 批判 / 综合」三种思想关系。
          </p>
        </div>

        <Link
          to="/compare"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
        >
          <GitCompareArrows className="h-3.5 w-3.5 text-[var(--accent-gold)]" /> 打开横向对比器
        </Link>
      </div>

      <LineageGraph />
    </div>
  );
};

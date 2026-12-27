import React, { useEffect, useState } from 'react';
import { GitBranch, Sparkles } from 'lucide-react';
import type { FlagshipDiagramId, Philosopher } from '../../types/philosophy';
import { ArgumentDiagram } from './ArgumentDiagram';
import { HeraclitusParmenidesDiagram } from './flagship/HeraclitusParmenidesDiagram';
import { PlatoCaveLineDiagram } from './flagship/PlatoCaveLineDiagram';
import { AristotleFourCausesDiagram } from './flagship/AristotleFourCausesDiagram';
import { AugustineTimeDiagram } from './flagship/AugustineTimeDiagram';
import { AquinasFiveWaysDiagram } from './flagship/AquinasFiveWaysDiagram';
import { DescartesDoubtDiagram } from './flagship/DescartesDoubtDiagram';
import { SpinozaSubstanceDiagram } from './flagship/SpinozaSubstanceDiagram';
import { HumeCausationDiagram } from './flagship/HumeCausationDiagram';
import { KantEpistemologyDiagram } from './flagship/KantEpistemologyDiagram';
import { HegelDialecticDiagram } from './flagship/HegelDialecticDiagram';
import { NietzscheValuesDiagram } from './flagship/NietzscheValuesDiagram';
import { WittgensteinLanguageDiagram } from './flagship/WittgensteinLanguageDiagram';
import { HeideggerDaseinDiagram } from './flagship/HeideggerDaseinDiagram';
import { RawlsVeilDiagram } from './flagship/RawlsVeilDiagram';
import { BeauvoirOtherDiagram } from './flagship/BeauvoirOtherDiagram';
import { ArendtBanalityDiagram } from './flagship/ArendtBanalityDiagram';
import { KuhnParadigmDiagram } from './flagship/KuhnParadigmDiagram';
import { HabermasDiscourseDiagram } from './flagship/HabermasDiscourseDiagram';
import { ConsciousnessHardProblemDiagram } from './flagship/ConsciousnessHardProblemDiagram';

interface Props {
  philosopher: Philosopher;
}

export const FLAGSHIP_DIAGRAM_COMPONENTS: Record<
  FlagshipDiagramId,
  (philosopherId: string) => React.ReactNode
> = {
  'heraclitus-parmenides': (id) => (
    <HeraclitusParmenidesDiagram focus={id === 'parmenides' ? 'parmenides' : 'heraclitus'} />
  ),
  'plato-cave-line': () => <PlatoCaveLineDiagram />,
  'aristotle-four-causes': () => <AristotleFourCausesDiagram />,
  'augustine-time': () => <AugustineTimeDiagram />,
  'aquinas-five-ways': () => <AquinasFiveWaysDiagram />,
  'descartes-doubt': () => <DescartesDoubtDiagram />,
  'spinoza-substance': () => <SpinozaSubstanceDiagram />,
  'hume-causation': () => <HumeCausationDiagram />,
  'kant-epistemology': () => <KantEpistemologyDiagram />,
  'hegel-dialectic': () => <HegelDialecticDiagram />,
  'nietzsche-values': () => <NietzscheValuesDiagram />,
  'wittgenstein-language': () => <WittgensteinLanguageDiagram />,
  'heidegger-dasein': () => <HeideggerDaseinDiagram />,
  'rawls-veil': () => <RawlsVeilDiagram />,
  'beauvoir-other': () => <BeauvoirOtherDiagram />,
  'arendt-banality': () => <ArendtBanalityDiagram />,
  'kuhn-paradigm': () => <KuhnParadigmDiagram />,
  'habermas-discourse': () => <HabermasDiscourseDiagram />,
  'consciousness-hard-problem': () => <ConsciousnessHardProblemDiagram />,
};

export const FlagshipDiagramRenderer: React.FC<Props> = ({ philosopher }) => {
  const hasFlagship = Boolean(philosopher.flagshipDiagramId);
  const [mode, setMode] = useState<'flagship' | 'argument'>(hasFlagship ? 'flagship' : 'argument');

  useEffect(() => {
    setMode(philosopher.flagshipDiagramId ? 'flagship' : 'argument');
  }, [philosopher.id, philosopher.flagshipDiagramId]);

  return (
    <section className="card-editorial overflow-hidden rounded-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-color)] bg-[var(--bg-subtle)]/55 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[color-mix(in_srgb,var(--accent-gold)_18%,transparent)] text-[var(--accent-gold)]">
            {mode === 'flagship' ? <Sparkles className="h-4 w-4" /> : <GitBranch className="h-4 w-4" />}
          </span>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[var(--accent-gold)]">
              {mode === 'flagship' ? '交互式哲学模型 · Flagship Model' : '逻辑论证结构 · Argument Map'}
            </div>
            <h3 className="font-serif-editorial text-base font-semibold text-[var(--text-primary)]">
              {mode === 'flagship'
                ? philosopher.flagshipDiagramTitle ?? '核心理论交互图解'
                : philosopher.argumentGraph.title}
            </h3>
          </div>
        </div>

        {hasFlagship && (
          <div className="inline-flex rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setMode('flagship')}
              className={`rounded-md px-3 py-1 font-medium transition ${
                mode === 'flagship'
                  ? 'bg-[var(--accent-gold)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              旗舰交互模型
            </button>
            <button
              type="button"
              onClick={() => setMode('argument')}
              className={`rounded-md px-3 py-1 font-medium transition ${
                mode === 'argument'
                  ? 'bg-[var(--accent-gold)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              论证结构图
            </button>
          </div>
        )}
      </div>

      <div className="p-5">
        {mode === 'flagship' && philosopher.flagshipDiagramId
          ? FLAGSHIP_DIAGRAM_COMPONENTS[philosopher.flagshipDiagramId](philosopher.id)
          : <ArgumentDiagram graph={philosopher.argumentGraph} />}
      </div>
    </section>
  );
};

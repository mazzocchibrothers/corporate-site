import React, { type CSSProperties } from 'react';
import { DiagramReveal } from '@/components/blog/DiagramReveal';

// Diagrams drawn in the article body, in one style: white boxes with no
// border on the section-breathe grey, a 13px label and 11px items, thin
// arrows. A solid arrow is evidence, a dashed one an opinion or an estimate.
// Every word comes from the catalogue (blog.<id>.blocks); this file holds only
// geometry and the order in which a diagram builds itself (`step`, read by the
// .dg-* rules in styles/globals.css).

const INK = '#121212';
const MUTED = '#707070';
const BOX = '#ffffff';
const SURFACE = '#f7f7f7';

type Box = { label: string; items?: string[] };

const at = (step: number) => ({ '--i': step }) as CSSProperties;

function Card({ x, y, w, h, box, step, center = false }: { x: number; y: number; w: number; h: number; box: Box; step: number; center?: boolean }) {
  const tx = center ? x + w / 2 : x + 14;
  const anchor = center ? 'middle' : 'start';
  const lines = box.items ?? [];
  const block = 16 + lines.length * 15;
  const top = center ? y + (h - block) / 2 + 12 : y + 24;
  return (
    <g className="dg-step" style={at(step)}>
      <rect x={x} y={y} width={w} height={h} fill={BOX} />
      <text x={tx} y={top} textAnchor={anchor} fill={INK} fontSize={13} fontWeight={500}>{box.label}</text>
      {lines.map((line, i) => (
        <text key={i} x={tx} y={top + 19 + i * 15} textAnchor={anchor} fill={MUTED} fontSize={11}>{line}</text>
      ))}
    </g>
  );
}

// The line is drawn through a mask whose own path animates, so the dash
// pattern of the visible line never moves.
function Arrow({ id, d, to, step, dashed = false, strong = false }: { id: string; d: string; to: [number, number, number]; step: number; dashed?: boolean; strong?: boolean }) {
  const [x, y, angle] = to;
  const color = strong ? INK : MUTED;
  return (
    <g style={at(step)}>
      <mask id={id} maskUnits="userSpaceOnUse" x={-20} y={-20} width={2000} height={2000}>
        <path d={d} fill="none" stroke={BOX} strokeWidth={6} pathLength={1} className="dg-draw" />
      </mask>
      <path d={d} fill="none" stroke={color} strokeWidth={strong ? 1.5 : 1} strokeDasharray={dashed ? '4 4' : undefined} mask={`url(#${id})`} />
      <g transform={`translate(${x} ${y}) rotate(${angle})`}>
        <polygon className="dg-head" points="0,0 -6,-3 -6,3" fill={color} />
      </g>
    </g>
  );
}

function EdgeLabel({ x, y, text, step, anchor = 'start' }: { x: number; y: number; text: string; step: number; anchor?: 'start' | 'middle' }) {
  return (
    <text className="dg-head" style={at(step)} x={x} y={y} textAnchor={anchor} fill={MUTED} fontSize={11} stroke={SURFACE} strokeWidth={6} paintOrder="stroke">{text}</text>
  );
}

// Sources converging on one box. One line is solid (`solid`, by default the
// last); -1 makes every line dashed.
// Builds: the sources, top to bottom; their lines; the decision.
type HeroData = { sources: Box[]; decision: Box; solid?: number };
function Hero({ data, u }: { data: HeroData; u: string }) {
  const W = 720, bw = 220, bh = 56, gap = 16;
  const dx = 470, dw = W - dx, dh = 88;
  const n = data.sources.length;
  const H = n * bh + (n - 1) * gap;
  const cy = H / 2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      {data.sources.map((s, i) => {
        const y = i * (bh + gap) + bh / 2;
        const last = i === (data.solid ?? n - 1);
        const angle = (Math.atan2(cy - y, dx - bw) * 180) / Math.PI;
        return <Arrow key={i} id={`${u}-hero-${i}`} d={`M${bw} ${y}L${dx} ${cy}`} to={[dx, cy, angle]} step={n + 1 + i} dashed={!last} strong={last} />;
      })}
      {data.sources.map((s, i) => <Card key={i} x={0} y={i * (bh + gap)} w={bw} h={bh} box={s} step={i} />)}
      <Card x={dx} y={cy - dh / 2} w={dw} h={dh} box={data.decision} step={2 * n + 3} center />
    </svg>
  );
}

// Per source: who supplies it, then what it tells you.
// Builds column by column, left to right.
type SourcesData = { edge: string; sources: { from: Box; tells: Box }[] };
function Sources({ data, u }: { data: SourcesData; u: string }) {
  const n = data.sources.length, gap = 20, W = 720;
  const w = (W - gap * (n - 1)) / n;
  const topH = 92, mid = 44, botH = 76;
  return (
    <svg viewBox={`0 0 ${W} ${topH + mid + botH}`} className="w-full">
      {data.sources.map((s, i) => {
        const x = i * (w + gap), cx = x + w / 2, last = i === n - 1;
        const step = i * 2;
        return (
          <g key={i}>
            <Card x={x} y={0} w={w} h={topH} box={s.from} step={step} />
            <Arrow id={`${u}-sources-${i}`} d={`M${cx} ${topH}L${cx} ${topH + mid}`} to={[cx, topH + mid, 90]} step={step + 1} dashed={!last} strong={last} />
            <EdgeLabel x={cx + 8} y={topH + mid / 2 + 4} text={data.edge} step={step + 1} />
            <Card x={x} y={topH + mid} w={w} h={botH} box={s.tells} step={step + 3} />
          </g>
        );
      })}
    </svg>
  );
}

// Three questions in a row; a yes moves right, a no drops to what the data is.
// Builds along the path a reader follows: a question, its no, then the yes on.
type QuestionsData = { yes: string; no: string; questions: Box[]; outcomes: Box[]; result: Box };
function Questions({ data, u }: { data: QuestionsData; u: string }) {
  const n = data.questions.length + 1, gap = 32, W = 720;
  const w = (W - gap * (n - 1)) / n;
  const topH = 86, mid = 52, botH = 64;
  const all = [...data.questions, data.result];
  return (
    <svg viewBox={`0 0 ${W} ${topH + mid + botH}`} className="w-full">
      {all.map((q, i) => {
        const x = i * (w + gap), cx = x + w / 2;
        const isResult = i === n - 1;
        const step = i * 4;
        return (
          <g key={i}>
            {i > 0 && (
              <>
                <Arrow id={`${u}-questions-yes-${i}`} d={`M${x - gap} ${topH / 2}L${x} ${topH / 2}`} to={[x, topH / 2, 0]} step={step - 1} strong={isResult} />
                <EdgeLabel x={x - gap / 2} y={topH / 2 - 8} text={data.yes} anchor="middle" step={step - 1} />
              </>
            )}
            <Card x={x} y={0} w={w} h={topH} box={q} step={step} />
            {!isResult && (
              <>
                <Arrow id={`${u}-questions-no-${i}`} d={`M${cx} ${topH}L${cx} ${topH + mid}`} to={[cx, topH + mid, 90]} step={step + 1} dashed />
                <EdgeLabel x={cx + 8} y={topH + mid / 2 + 4} text={data.no} step={step + 1} />
                <Card x={x} y={topH + mid} w={w} h={botH} box={data.outcomes[i]} step={step + 2} />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// Steps in a row, left to right, joined by arrows. An edge may carry a label
// and be dashed (an opinion or estimate) or strong (evidence).
type Edge = { label?: string; dashed?: boolean; strong?: boolean };
type FlowData = { steps: Box[]; edges?: Edge[] };
function Flow({ data, u }: { data: FlowData; u: string }) {
  const n = data.steps.length, W = 720, h = 84;
  const labelled = (data.edges ?? []).some((e) => e?.label);
  const gap = labelled ? 104 : 40;
  const w = (W - gap * (n - 1)) / n;
  return (
    <svg viewBox={`0 0 ${W} ${h}`} className="w-full">
      {data.steps.map((box, i) => {
        const x = i * (w + gap);
        const e = data.edges?.[i - 1] ?? {};
        const strong = e.strong ?? (i === n - 1 && !e.dashed);
        return (
          <g key={i}>
            {i > 0 && (
              <>
                <Arrow id={`${u}-flow-${i}`} d={`M${x - gap} ${h / 2}L${x} ${h / 2}`} to={[x, h / 2, 0]} step={2 * i - 1} dashed={e.dashed} strong={strong} />
                {e.label && <EdgeLabel x={x - gap / 2} y={h / 2 - 9} text={e.label} anchor="middle" step={2 * i - 1} />}
              </>
            )}
            <Card x={x} y={0} w={w} h={h} box={box} step={2 * i} />
          </g>
        );
      })}
    </svg>
  );
}

// One source on the left, branching to what it is good for and what it is
// not. Builds: the source, then each branch top to bottom.
type SplitData = { source: Box; branches: (Edge & { box: Box })[] };
function Split({ data, u }: { data: SplitData; u: string }) {
  const n = data.branches.length, W = 720, sw = 220, bx = 440, bh = 72, gap = 16, sh = 72;
  const H = Math.max(sh, n * bh + (n - 1) * gap);
  const cy = H / 2, top = (H - (n * bh + (n - 1) * gap)) / 2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <Card x={0} y={cy - sh / 2} w={sw} h={sh} box={data.source} step={0} />
      {data.branches.map((b, i) => {
        const by = top + i * (bh + gap) + bh / 2;
        const sy = cy + (i - (n - 1) / 2) * 14;
        return (
          <g key={i}>
            <Arrow id={`${u}-split-${i}`} d={`M${sw} ${sy}H330V${by}H${bx}`} to={[bx, by, 0]} step={1 + i * 2} dashed={b.dashed} strong={b.strong} />
            {b.label && <EdgeLabel x={342} y={by - 8} text={b.label} step={1 + i * 2} />}
            <Card x={bx} y={by - bh / 2} w={W - bx} h={bh} box={b.box} step={2 + i * 2} />
          </g>
        );
      })}
    </svg>
  );
}

// Boxes rising left to right: the bigger the decision, the higher the step.
// The last step is the one that needs measured evidence.
type LadderData = { steps: Box[]; axis: string };
function Ladder({ data, u }: { data: LadderData; u: string }) {
  const n = data.steps.length, W = 720, gap = 40, h = 72, rise = 44;
  const w = (W - gap * (n - 1)) / n;
  const H = h + rise * (n - 1) + 34;
  const y = (i: number) => (n - 1 - i) * rise;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      {data.steps.map((box, i) => {
        const x = i * (w + gap);
        return (
          <g key={i}>
            {i > 0 && (
              <Arrow id={`${u}-ladder-${i}`} d={`M${x - gap} ${y(i - 1) + h / 2}H${x - gap / 2}V${y(i) + h / 2}H${x}`} to={[x, y(i) + h / 2, 0]} step={2 * i - 1} dashed={i < n - 1} strong={i === n - 1} />
            )}
            <Card x={x} y={y(i)} w={w} h={h} box={box} step={2 * i} />
          </g>
        );
      })}
      <Arrow id={`${u}-axis`} d={`M0 ${H - 22}L${W - 2} ${H - 22}`} to={[W - 2, H - 22, 0]} step={2 * n} />
      <EdgeLabel x={0} y={H - 4} text={data.axis} step={2 * n} />
    </svg>
  );
}

// Two panels side by side: on the left each rater's own standard, on the
// right one standard for everyone. Each panel: people → their scores, then
// what the scores add up to. Builds panel by panel, row by row.
type CompareData = { panels: { title: string; dashed?: boolean; rows: { from: Box; to: Box }[]; result: Box }[] };
const PANEL = { title: 28, rh: 56, rgap: 12, gap: 48, drop: 36, result: 56 };
const panelHeight = (rows: number) => PANEL.title + rows * PANEL.rh + (rows - 1) * PANEL.rgap + PANEL.drop + PANEL.result;
function Panel({ panel, ox, oy, pw, base, id }: { panel: CompareData['panels'][number]; ox: number; oy: number; pw: number; base: number; id: string }) {
  const fw = (pw - PANEL.gap) / 2;
  const rowsEnd = oy + PANEL.title + panel.rows.length * PANEL.rh + (panel.rows.length - 1) * PANEL.rgap;
  const ry = rowsEnd + PANEL.drop;
  const mid = ox + pw / 2;
  const dashed = !!panel.dashed;
  return (
    <g>
      <text className="dg-step" style={at(base)} x={ox} y={oy + 13} fill={INK} fontSize={13} fontWeight={600}>{panel.title}</text>
      {panel.rows.map((r, i) => {
        const y = oy + PANEL.title + i * (PANEL.rh + PANEL.rgap);
        const cy = y + PANEL.rh / 2;
        return (
          <g key={i}>
            <Card x={ox} y={y} w={fw} h={PANEL.rh} box={r.from} step={base + 1 + i * 2} />
            <Arrow id={`${id}-r${i}`} d={`M${ox + fw} ${cy}H${ox + fw + PANEL.gap}`} to={[ox + fw + PANEL.gap, cy, 0]} step={base + 2 + i * 2} dashed={dashed} strong={!dashed} />
            <Card x={ox + fw + PANEL.gap} y={y} w={fw} h={PANEL.rh} box={r.to} step={base + 3 + i * 2} />
          </g>
        );
      })}
      <Arrow id={`${id}-res`} d={`M${mid} ${rowsEnd}V${ry}`} to={[mid, ry, 90]} step={base + 2 + panel.rows.length * 2} dashed={dashed} strong={!dashed} />
      <Card x={ox} y={ry} w={pw} h={PANEL.result} box={panel.result} step={base + 3 + panel.rows.length * 2} center />
    </g>
  );
}
function Compare({ data, u }: { data: CompareData; u: string }) {
  const W = 720, gap = 40, pw = (W - gap * (data.panels.length - 1)) / data.panels.length;
  const H = Math.max(...data.panels.map((p) => panelHeight(p.rows.length)));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      {data.panels.map((p, i) => <Panel key={i} panel={p} ox={i * (pw + gap)} oy={0} pw={pw} base={i * 10} id={`${u}-cmp${i}`} />)}
    </svg>
  );
}

export type FigureData = { name: 'hero' | 'sources' | 'questions' | 'flow' | 'split' | 'ladder' | 'compare'; alt: string } & Record<string, unknown>;

export function BlockDiagram({ figure, className, uid }: { figure: FigureData; className?: string; uid: number }) {
  const u = `dg${uid}`;
  const f = figure as never;
  const body =
    figure.name === 'hero' ? <Hero u={u} data={f} /> :
    figure.name === 'sources' ? <Sources u={u} data={f} /> :
    figure.name === 'questions' ? <Questions u={u} data={f} /> :
    figure.name === 'flow' ? <Flow u={u} data={f} /> :
    figure.name === 'split' ? <Split u={u} data={f} /> :
    figure.name === 'ladder' ? <Ladder u={u} data={f} /> :
    figure.name === 'compare' ? <Compare u={u} data={f} /> :
    null;
  return (
    <DiagramReveal alt={figure.alt} className={`font-sans ${className ?? ''}`}>
      {/* One drawing for every screen: on a phone it scales down to the
          column's width rather than scrolling or changing shape. */}
      {body}
    </DiagramReveal>
  );
}

import React, { type CSSProperties } from 'react';
import { DiagramReveal } from '@/components/blog/DiagramReveal';

// Diagrams drawn in the article body, in one style: warm grey rounded boxes
// with a thin border on the white page, a semibold label over muted items,
// thin lines. A dark solid arrow is evidence; a light one, dashed where a
// drawing compares the two, an opinion or an estimate. Every word comes from
// the catalogue (blog.<id>.blocks); this file holds only geometry and the
// order in which a diagram builds itself (`step`, read by the .dg-* rules in
// styles/globals.css).
//
// Every drawing is 684 units wide, the article's text column on a desktop, so
// a unit is a pixel there.

const W = 684;
const INK = '#121212';
const MUTED = '#707070';
const BOX = '#f5f3f1';
const LINE = '#d3d3d3';
const STRONG = '#4b4b4b';
const PAGE = '#ffffff';
const PAD = 13;

type Box = { label: string; items?: string[] };

// Type per drawing: the label, the items and the items' line height. The
// narrower a drawing's boxes, the smaller its type.
type Type = { label: number; item: number; lead: number };
const LARGE: Type = { label: 16, item: 14, lead: 18 };
const ROW: Type = { label: 16, item: 11, lead: 13 };
const MEDIUM: Type = { label: 14, item: 12, lead: 15 };
const SMALL: Type = { label: 14, item: 11, lead: 13 };
const TIGHT: Type = { label: 13, item: 11, lead: 13 };

const TOP = 30;                                     // box edge to label baseline
const first = (t: Type) => t.item + 12;             // label to first item
/** The height of a box that holds `n` item lines. */
const boxH = (t: Type, n: number) => TOP + (n ? first(t) + (n - 1) * t.lead : 0) + 17;
const most = (boxes: Box[]) => Math.max(...boxes.map((b) => b.items?.length ?? 0));

const at = (step: number) => ({ '--i': step }) as CSSProperties;

function Card({ x, y, w, h, box, step, type }: { x: number; y: number; w: number; h: number; box: Box; step: number; type: Type }) {
  const lines = box.items ?? [];
  return (
    <g className="dg-step" style={at(step)}>
      <rect x={x + 0.5} y={y + 0.5} width={w - 1} height={h - 1} rx={8} fill={BOX} stroke={LINE} />
      <text x={x + PAD} y={y + TOP} fill={INK} fontSize={type.label} fontWeight={600}>{box.label}</text>
      {lines.map((line, i) => (
        <text key={i} x={x + PAD} y={y + TOP + first(type) + i * type.lead} fill={MUTED} fontSize={type.item}>{line}</text>
      ))}
    </g>
  );
}

// The line is drawn through a mask whose own path animates, so the dash
// pattern of the visible line never moves.
function Line({ id, d, step, dashed = false, strong = false, children }: { id: string; d: string; step: number; dashed?: boolean; strong?: boolean; children?: React.ReactNode }) {
  return (
    <g style={at(step)}>
      <mask id={id} maskUnits="userSpaceOnUse" x={-20} y={-20} width={2000} height={2000}>
        <path d={d} fill="none" stroke={PAGE} strokeWidth={6} pathLength={1} className="dg-draw" />
      </mask>
      <path d={d} fill="none" stroke={strong ? STRONG : LINE} strokeWidth={strong ? 1.5 : 1} strokeDasharray={dashed ? '4 4' : undefined} mask={`url(#${id})`} />
      {children}
    </g>
  );
}

function Arrow({ to, ...line }: { id: string; d: string; to: [number, number, number]; step: number; dashed?: boolean; strong?: boolean }) {
  const [x, y, angle] = to;
  return (
    <Line {...line}>
      <g transform={`translate(${x} ${y}) rotate(${angle})`}>
        <polygon className="dg-head" points="0,0 -6,-3 -6,3" fill={line.strong ? STRONG : LINE} />
      </g>
    </Line>
  );
}

// From (x1, y1) across to a vertical at `turn`, along it, and across to
// (x2, y2), with round corners.
function elbow(x1: number, y1: number, turn: number, x2: number, y2: number) {
  if (Math.abs(y2 - y1) < 1) return `M${x1} ${y1}H${x2}`;
  const r = Math.min(12, Math.abs(y2 - y1) / 2);
  const v = y2 > y1 ? r : -r;
  return `M${x1} ${y1}H${turn - r}Q${turn} ${y1} ${turn} ${y1 + v}V${y2 - v}Q${turn} ${y2} ${turn + r} ${y2}H${x2}`;
}

function EdgeLabel({ x, y, text, step, anchor = 'start' }: { x: number; y: number; text: string; step: number; anchor?: 'start' | 'middle' }) {
  return (
    <text className="dg-head" style={at(step)} x={x} y={y} textAnchor={anchor} fill={MUTED} fontSize={11} stroke={PAGE} strokeWidth={6} paintOrder="stroke">{text}</text>
  );
}

// Sources converging on one box, a dot at each end of every line. One line is
// dark (`solid`, by default the last): the evidence. -1 makes every line light.
// Builds: the sources, top to bottom; their lines; the decision.
type HeroData = { sources: Box[]; decision: Box; solid?: number };
function Hero({ data, u }: { data: HeroData; u: string }) {
  const bw = 292, gap = 9, dx = 456, turn = 374.5;
  const n = data.sources.length;
  const h = boxH(LARGE, most(data.sources));
  // The box is wide enough for its items on one line.
  const decision = { ...data.decision, items: data.decision.items?.length ? [data.decision.items.join(' ')] : [] };
  const dh = boxH(LARGE, decision.items.length);
  const H = n * h + (n - 1) * gap;
  const cy = H / 2;
  const mid = (i: number) => i * (h + gap) + h / 2;
  const solid = data.solid ?? n - 1;
  // The dark line last, over the stretch it shares with the others.
  const order = data.sources.map((_, i) => i).sort((a, b) => Number(a === solid) - Number(b === solid));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      {data.sources.map((s, i) => <Card key={i} x={0} y={i * (h + gap)} w={bw} h={h} box={s} step={i} type={LARGE} />)}
      <Card x={dx} y={cy - dh / 2} w={W - dx} h={dh} box={decision} step={2 * n + 3} type={LARGE} />
      {order.map((i) => {
        const strong = i === solid;
        return (
          <Line key={i} id={`${u}-hero-${i}`} d={elbow(bw, mid(i), turn, dx, cy)} step={n + 1 + i} strong={strong}>
            <circle className="dg-head" cx={bw} cy={mid(i)} r={2.5} fill={strong ? STRONG : LINE} />
            <circle className="dg-head" cx={dx} cy={cy} r={2.5} fill={strong ? STRONG : LINE} />
          </Line>
        );
      })}
    </svg>
  );
}

// Per source: who supplies it, then what it tells you.
// Builds column by column, left to right.
type SourcesData = { edge: string; sources: { from: Box; tells: Box }[] };
function Sources({ data, u }: { data: SourcesData; u: string }) {
  const n = data.sources.length, gap = 16, mid = 44;
  const w = (W - gap * (n - 1)) / n;
  const topH = boxH(SMALL, most(data.sources.map((s) => s.from)));
  const botH = boxH(SMALL, most(data.sources.map((s) => s.tells)));
  return (
    <svg viewBox={`0 0 ${W} ${topH + mid + botH}`} className="w-full">
      {data.sources.map((s, i) => {
        const x = i * (w + gap), cx = x + w / 2, last = i === n - 1;
        const step = i * 2;
        return (
          <g key={i}>
            <Card x={x} y={0} w={w} h={topH} box={s.from} step={step} type={SMALL} />
            <Arrow id={`${u}-sources-${i}`} d={`M${cx} ${topH}L${cx} ${topH + mid}`} to={[cx, topH + mid, 90]} step={step + 1} dashed={!last} strong={last} />
            <EdgeLabel x={cx + 8} y={topH + mid / 2 + 4} text={data.edge} step={step + 1} />
            <Card x={x} y={topH + mid} w={w} h={botH} box={s.tells} step={step + 3} type={SMALL} />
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
  const all = [...data.questions, data.result];
  const n = all.length, gap = 28, mid = 48;
  const w = (W - gap * (n - 1)) / n;
  const topH = boxH(TIGHT, most(all)), botH = boxH(TIGHT, most(data.outcomes));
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
            <Card x={x} y={0} w={w} h={topH} box={q} step={step} type={TIGHT} />
            {!isResult && (
              <>
                <Arrow id={`${u}-questions-no-${i}`} d={`M${cx} ${topH}L${cx} ${topH + mid}`} to={[cx, topH + mid, 90]} step={step + 1} dashed />
                <EdgeLabel x={cx + 8} y={topH + mid / 2 + 4} text={data.no} step={step + 1} />
                <Card x={x} y={topH + mid} w={w} h={botH} box={data.outcomes[i]} step={step + 2} type={TIGHT} />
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
  const n = data.steps.length;
  const type = n === 2 ? LARGE : ROW;
  const h = boxH(type, most(data.steps));
  const labelled = (data.edges ?? []).some((e) => e?.label);
  const gap = labelled ? 100 : 32;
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
                {e.label && <EdgeLabel x={x - gap / 2} y={h / 2 - 10} text={e.label} anchor="middle" step={2 * i - 1} />}
              </>
            )}
            <Card x={x} y={0} w={w} h={h} box={box} step={2 * i} type={type} />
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
  const n = data.branches.length, sw = 228, bx = 420, turn = 300, gap = 12;
  const sh = boxH(LARGE, data.source.items?.length ?? 0);
  const bh = boxH(LARGE, most(data.branches.map((b) => b.box)));
  const H = Math.max(sh, n * bh + (n - 1) * gap);
  const cy = H / 2, top = (H - (n * bh + (n - 1) * gap)) / 2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <Card x={0} y={cy - sh / 2} w={sw} h={sh} box={data.source} step={0} type={LARGE} />
      {data.branches.map((b, i) => {
        const by = top + i * (bh + gap) + bh / 2;
        const sy = cy + (i - (n - 1) / 2) * 14;
        return (
          <g key={i}>
            <Arrow id={`${u}-split-${i}`} d={elbow(sw, sy, turn, bx, by)} to={[bx, by, 0]} step={1 + i * 2} dashed={b.dashed} strong={b.strong} />
            {b.label && <EdgeLabel x={turn + 16} y={by - 10} text={b.label} step={1 + i * 2} />}
            <Card x={bx} y={by - bh / 2} w={W - bx} h={bh} box={b.box} step={2 + i * 2} type={LARGE} />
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
  const n = data.steps.length, gap = 40, rise = 44;
  const h = boxH(MEDIUM, most(data.steps));
  const w = (W - gap * (n - 1)) / n;
  const H = h + rise * (n - 1) + 36;
  const y = (i: number) => (n - 1 - i) * rise;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      {data.steps.map((box, i) => {
        const x = i * (w + gap);
        return (
          <g key={i}>
            {i > 0 && (
              <Arrow id={`${u}-ladder-${i}`} d={elbow(x - gap, y(i - 1) + h / 2, x - gap / 2, x, y(i) + h / 2)} to={[x, y(i) + h / 2, 0]} step={2 * i - 1} dashed={i < n - 1} strong={i === n - 1} />
            )}
            <Card x={x} y={y(i)} w={w} h={h} box={box} step={2 * i} type={MEDIUM} />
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
const PANEL = { title: 28, rh: boxH(SMALL, 1), rgap: 9, gap: 40, drop: 36 };
const panelHeight = (rows: number) => PANEL.title + rows * PANEL.rh + (rows - 1) * PANEL.rgap + PANEL.drop + PANEL.rh;
function Panel({ panel, ox, pw, base, id }: { panel: CompareData['panels'][number]; ox: number; pw: number; base: number; id: string }) {
  const fw = (pw - PANEL.gap) / 2;
  const rowsEnd = PANEL.title + panel.rows.length * PANEL.rh + (panel.rows.length - 1) * PANEL.rgap;
  const ry = rowsEnd + PANEL.drop;
  const mid = ox + pw / 2;
  const dashed = !!panel.dashed;
  return (
    <g>
      <text className="dg-step" style={at(base)} x={ox} y={13} fill={INK} fontSize={14} fontWeight={600}>{panel.title}</text>
      {panel.rows.map((r, i) => {
        const y = PANEL.title + i * (PANEL.rh + PANEL.rgap);
        const cy = y + PANEL.rh / 2;
        return (
          <g key={i}>
            <Card x={ox} y={y} w={fw} h={PANEL.rh} box={r.from} step={base + 1 + i * 2} type={SMALL} />
            <Arrow id={`${id}-r${i}`} d={`M${ox + fw} ${cy}H${ox + fw + PANEL.gap}`} to={[ox + fw + PANEL.gap, cy, 0]} step={base + 2 + i * 2} dashed={dashed} strong={!dashed} />
            <Card x={ox + fw + PANEL.gap} y={y} w={fw} h={PANEL.rh} box={r.to} step={base + 3 + i * 2} type={SMALL} />
          </g>
        );
      })}
      <Arrow id={`${id}-res`} d={`M${mid} ${rowsEnd}V${ry}`} to={[mid, ry, 90]} step={base + 2 + panel.rows.length * 2} dashed={dashed} strong={!dashed} />
      <Card x={ox} y={ry} w={pw} h={PANEL.rh} box={panel.result} step={base + 3 + panel.rows.length * 2} type={SMALL} />
    </g>
  );
}
function Compare({ data, u }: { data: CompareData; u: string }) {
  const gap = 36, pw = (W - gap * (data.panels.length - 1)) / data.panels.length;
  const H = Math.max(...data.panels.map((p) => panelHeight(p.rows.length)));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      {data.panels.map((p, i) => <Panel key={i} panel={p} ox={i * (pw + gap)} pw={pw} base={i * 10} id={`${u}-cmp${i}`} />)}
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
    <DiagramReveal alt={figure.alt} className={className}>
      {/* One drawing for every screen: on a phone it scales down to the
          column's width rather than scrolling or changing shape. */}
      {body}
    </DiagramReveal>
  );
}

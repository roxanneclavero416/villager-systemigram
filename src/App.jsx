import { useState } from "react";

const W = 1750, H = 1080;

// r = influence radius. bigger = more structural influence on the system
const NODES = [
  { id: 'neoliberal', label: 'Neoliberal\nWelfare State\nRetreat', x: 100, y: 190, r: 84, type: 'macro',
    desc: 'Systematic defunding of public caring infrastructure. Creates grant-dependency model producing episodic rather than sustained community investment. Downloads care responsibility onto individuals and communities.' },
  { id: 'platform', label: 'Platform\nCapitalism', x: 140, y: 490, r: 76, type: 'macro',
    desc: 'Optimizes digital platforms for transaction volume and engagement metrics, not relational depth. Produces low-friction entry/exit participation with no accountability to community outcomes or caring-with.' },
  { id: 'gentrification', label: 'Gentrification\n& Displacement', x: 140, y: 720, r: 80, type: 'macro',
    desc: 'Displaces legacy residents and their accumulated relational networks. Erases decades of social familiarity. Replaces resident-oriented caring-with infrastructure with visitor economy and throughput logic.' },

  { id: 'resident', label: 'Resident\nExpresses\nInterest', x: 530, y: 420, r: 46, type: 'anchor',
    desc: 'System entry point. Expressed interest exists in the articulated state as a conversation for possibilities (Winograd & Flores, 1986). Consistently fails to convert to binding commitment. See Artifact 4 OPD.' },
  { id: 'developers', label: 'Developers\nGairloch et al.', x: 100, y: 960, r: 64, type: 'extractive',
    desc: 'Present themselves as building community through new housing. Oversized retail units (315m²) priced for chains not independents. Accelerate displacement of legacy residents and relational networks.' },

  { id: 'digital', label: 'Local Digital\nOrganizing', x: 735, y: 200, r: 52, type: 'thin',
    desc: 'Broadcast model, low-friction entry/exit. Examples include Junction Triangle Facebook community groups and WhatsApp local groups. Structurally excludes legacy residents and residents without online access. No reciprocity requirement. Produces thin participation by design. Cross-artifact: feeds R2 Substitution Trap, Artifact 3 CLD.' },
  { id: 'grants', label: 'Grant Funding\nCycles\nTrillium / UW', x: 330, y: 350, r: 66, type: 'structural',
    desc: 'Episodic project-based funding with accountability to funders not community. Produces programming bursts without sustained relational infrastructure. Organizations spend capacity on grant applications not community building.' },
  { id: 'city', label: 'City\nConsultation\n& TSNS', x: 735, y: 780, r: 48, type: 'thin',
    desc: 'Toronto Strong Neighbourhoods Strategy and city consultation processes. Produce episodic engagement without sustained commitment. No BIA means JT has weak voice in commercial programming decisions.' },
  { id: 'tchc', label: 'TCHC as\nHousing\nSolution', x: 390, y: 780, r: 46, type: 'structural',
    desc: 'Provides physical stability for Pelham Park, Antler, Rankin residents. Does not provide relational infrastructure. Isolates rather than integrates residents into neighbourhood caring-with networks.' },

  { id: 'library', label: 'JT Branch\nLibrary', x: 970, y: 150, r: 54, type: 'caring',
    desc: 'Strongest universal caring-with infrastructure inside JT boundary. Free, crosses income/life-stage/identity lines. First institution to formally use neighbourhood name. Growing capacity. Closest to Oldenburg genuine third place criteria.' },
  { id: 'gcnc', label: 'GCNC', x: 970, y: 350, r: 44, type: 'partial',
    desc: 'Genuine ongoing caring-with programming. Segment-specific — primarily LGBTQIA and families with children. Strong within its community. Does not fully cross income and life-stage lines. Grant-dependent.' },
  { id: 'dpcm', label: 'DPCM\n& The Stop\n(outside boundary)', x: 970, y: 560, r: 60, type: 'caring',
    desc: 'Strongest caring-with model in the area: Bread & Bricks, Beyond Table 91, Community Land Trust, family camp. Empowerment not service delivery. Community members shape programs. Constraint: physically outside JT boundary by meters.' },
  { id: 'parks', label: 'Neighbourhood\nParks\n& Railpath', x: 970, y: 780, r: 48, type: 'partial',
    desc: 'Perth Square, Symington, Erwin Krickhahn, Campbell, Carlton Park. Strongest public dwelling infrastructure inside JT. Seasonal constraint limits caring-with capacity. Campbell Park community kitchen lost to COVID, never restored.' },
  { id: 'angry', label: 'Angry Locals\n& Guerrilla\nUrbanism', x: 1100, y: 950, r: 38, type: 'emergent',
    desc: 'Resident-led organizing that converted expressed interest to binding commitment and structural change. Davenport Greenway movement 2025. House party under Davenport overpass. Muskoka chairs on Railpath. Rare positive case in this system.' },

  { id: 'social_media', label: 'Curated Online\nCommunity', x: 735, y: 570, r: 50, type: 'thin',
    desc: 'Curated online communities offer belonging without local commitment. Examples include Reddit neighbourhood and interest communities, Instagram feeds, and TikTok affinity groups. Substitutes for neighbourhood investment by providing satisfying social connection that requires no physical presence, reciprocity, or binding obligation. Connects to R2 Substitution Trap (Artifact 3 CLD) and Pieters\' research on loneliness and materialism.' },
  { id: 'no_bia', label: 'No BIA /\nNo Residents\nAssociation', x: 330, y: 560, r: 52, type: 'absence',
    desc: 'Structural absence. Junction Triangle has no Business Improvement Area and no neighbourhood-wide residents association. Means JT has no organized commercial voice, no infrastructure for third-place development, and no mechanism for aggregating resident commitment into structural change. The missing institution that would connect caring-with to structural power.' },
  { id: 'caring_with', label: 'Participation\nin\nCaring-with', x: 1450, y: 280, r: 72, type: 'outcome-good',
    desc: 'Tronto (2013): democratic participation grounded in mutual care rather than obligation or transaction. Ongoing reciprocity. Theory in use. The village everyone wants. Reached by very few pathways in this system.' },
  { id: 'thin_participation', label: 'Thin\nParticipation', x: 1450, y: 720, r: 72, type: 'outcome-bad',
    desc: 'Engagement requiring no ongoing obligation, reciprocity, or relational commitment. Low-friction entry/exit. Produces appearance of community without structural conditions for caring-with. Default outcome of most existing solutions.' },
];

const RELATIONSHIPS = [
  { from: 'neoliberal',     to: 'grants',             type: 'predominant', label: 'defunds',                  labelT: 0.35 },
  { from: 'neoliberal',     to: 'city',               type: 'predominant', label: 'constrains',               labelT: 0.78 },
  { from: 'neoliberal',     to: 'tchc',               type: 'predominant', label: 'defunds',                  labelT: 0.25 },
  { from: 'neoliberal',     to: 'library',            type: 'oscillating', label: 'underfunds',               labelT: 0.55 },
  { from: 'neoliberal',     to: 'platform',           type: 'alliance',    label: 'deregulates',              labelT: 0.5 },
  { from: 'neoliberal',     to: 'developers',         type: 'predominant', label: 'enables',                  labelT: 0.55 },
  { from: 'platform',       to: 'digital',            type: 'predominant', label: 'optimizes for throughput', labelT: 0.72 },
  { from: 'platform',       to: 'social_media',       type: 'predominant', label: 'curates belonging',        labelT: 0.5 },
  { from: 'gentrification', to: 'developers',         type: 'alliance',    label: 'accelerates',              labelT: 0.5 },
  { from: 'gentrification', to: 'city',               type: 'oscillating', label: 'gatekeeps voice',          labelT: 0.75 },
  { from: 'gentrification', to: 'tchc',               type: 'conflict',    label: 'intensifies pressure on',  labelT: 0.5 },
  { from: 'developers',     to: 'thin_participation', type: 'conflict',    label: 'displaces caring fabric',  labelT: 0.25 },
  { from: 'resident',       to: 'digital',            type: 'close',       label: 'expresses interest via',   labelT: 0.65 },
  { from: 'tchc',           to: 'resident',           type: 'broken',      label: 'isolates from',            labelT: 0.4 },
  { from: 'resident',       to: 'library',            type: 'close',       label: 'accesses freely',          labelT: 0.50 },
  { from: 'resident',       to: 'gcnc',               type: 'close',       label: 'accesses if eligible',     labelT: 0.31 },
  { from: 'resident',       to: 'dpcm',               type: 'broken',      label: 'reaches across boundary',  labelT: 0.32, offset: 22 },
  { from: 'resident',       to: 'parks',              type: 'close',       label: 'dwells seasonally',        labelT: 0.22 },
  { from: 'digital',        to: 'thin_participation', type: 'predominant', label: 'produces',                 labelT: 0.2 },
  { from: 'social_media',   to: 'thin_participation', type: 'predominant', label: 'substitutes for village',   labelT: 0.62 },
  { from: 'no_bia',         to: 'thin_participation', type: 'broken',      label: 'no commercial anchor',     labelT: 0.5 },
  { from: 'grants',         to: 'gcnc',               type: 'oscillating', label: 'episodically funds',       labelT: 0.62 },
  { from: 'grants',         to: 'dpcm',               type: 'oscillating', label: 'episodically funds',       labelT: 0.78, offset: -22 },
  { from: 'city',           to: 'thin_participation', type: 'oscillating', label: 'episodic engagement only', labelT: 0.57 },
  { from: 'library',        to: 'caring_with',        type: 'close',       label: 'universal access',         labelT: 0.35 },
  { from: 'gcnc',           to: 'caring_with',        type: 'close',       label: 'segment-specific pathway', labelT: 0.5 },
  { from: 'dpcm',           to: 'caring_with',        type: 'alliance',    label: 'strongest pathway',        labelT: 0.65 },
  { from: 'parks',          to: 'caring_with',        type: 'oscillating', label: 'seasonal pathway',         labelT: 0.5 },
  { from: 'angry',          to: 'caring_with',        type: 'emergent',    label: 'emergent commitment',      labelT: 0.8 },
];

const REL_STYLES = {
  close:       { stroke: '#6699BB', sw: 2,   dash: '',        label: 'Fairly close relationship' },
  alliance:    { stroke: '#228833', sw: 4,   dash: '',        label: 'Alliance' },
  broken:      { stroke: '#AAAAAA', sw: 2,   dash: '8,5',     label: 'Broken connection' },
  conflict:    { stroke: '#DD2222', sw: 3,   dash: '',        label: 'Discord / conflict' },
  oscillating: { stroke: '#7722BB', sw: 2,   dash: '14,5',    label: 'Oscillating relationship' },
  emergent:    { stroke: '#BB6600', sw: 2,   dash: '3,7',     label: 'Informal / emergent' },
  predominant: { stroke: '#111111', sw: 5,   dash: '',        label: 'Predominant influence' },
};

const NODE_STYLES = {
  macro:          { fill: '#7C5CBF', stroke: 'none', text: '#FFFFFF' },
  anchor:         { fill: '#1A7AB5', stroke: 'none', text: '#FFFFFF' },
  thin:           { fill: '#F5C842', stroke: 'none', text: '#3A2800' },
  caring:         { fill: '#2EAA62', stroke: 'none', text: '#FFFFFF' },
  partial:        { fill: '#A8D4F5', stroke: 'none', text: '#002244' },
  emergent:       { fill: '#F08030', stroke: 'none', text: '#FFFFFF' },
  extractive:     { fill: '#D94040', stroke: 'none', text: '#FFFFFF' },
  'outcome-good': { fill: '#B8F0D0', stroke: 'none', text: '#003320' },
  'outcome-bad':  { fill: '#F5B8A0', stroke: 'none', text: '#441100' },
  structural:     { fill: '#BBBBBB', stroke: 'none', text: '#222222' },
  absence:        { fill: '#F4F4F4', stroke: '#888888', text: '#555555' },
};

function circleEdge(sx, sy, sr, dx, dy, dr) {
  const vx = dx - sx, vy = dy - sy;
  const len = Math.sqrt(vx * vx + vy * vy) || 1;
  return {
    x: sx + (vx / len) * (sr + 5),
    y: sy + (vy / len) * (sr + 5),
    tx: dx - (vx / len) * (dr + 5),
    ty: dy - (vy / len) * (dr + 5),
  };
}

function zigzagPath(x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const nx = -dy / len, ny = dx / len;
  const steps = 10;
  let pts = [`M ${x1.toFixed(1)} ${y1.toFixed(1)}`];
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const amp = i % 2 === 0 ? 9 : -9;
    const bx = x1 + dx * t + nx * amp;
    const by = y1 + dy * t + ny * amp;
    pts.push(`L ${bx.toFixed(1)} ${by.toFixed(1)}`);
  }
  pts.push(`L ${x2.toFixed(1)} ${y2.toFixed(1)}`);
  return pts.join(' ');
}

export default function App() {
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);
  const nodeMap = Object.fromEntries(NODES.map(n => [n.id, n]));

  return (
    <div style={{ fontFamily: 'Georgia, serif', background: '#F8F6F2', minHeight: '100vh' }}>

      <div style={{ background: '#1A1A2E', padding: '16px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ color: '#8888BB', fontSize: 11, fontFamily: 'monospace', letterSpacing: 1.5 }}>
            SYSTEMS MODEL DOSSIER · ARTIFACT 5B
          </div>
          <div style={{ color: '#FFFFFF', fontSize: 22, fontWeight: 'bold', margin: '5px 0 3px' }}>
            Influence Map — Forces, Conditions, and the Gap Between Possibility and Action
          </div>
          <div style={{ color: '#9999BB', fontSize: 11, fontFamily: 'monospace' }}>
            Junction Triangle, Toronto · SFIN-6011 · Circle size = structural influence
          </div>
        </div>
        <div style={{ color: '#9999BB', fontSize: 14, fontFamily: 'monospace', fontWeight: 'bold' }}>Click any node for analysis</div>
      </div>

      <div style={{ overflowX: 'auto', position: 'relative' }}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }}>
          <defs>
            {Object.entries(REL_STYLES).map(([type, s]) => (
              <marker key={type} id={`arr-${type}`} viewBox="0 0 10 10"
                refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={s.stroke} />
              </marker>
            ))}
          </defs>

          <rect width={W} height={H} fill="#F8F6F2" />

          <rect x={0}    y={58} width={220}  height={H-58} fill="#F0EAFF" opacity={0.45} />
          <rect x={220}  y={58} width={220}  height={H-58} fill="#EEEEEE" opacity={0.45} />
          <rect x={440}  y={58} width={180}  height={H-58} fill="#E8F4FF" opacity={0.45} />
          <rect x={620}  y={58} width={230}  height={H-58} fill="#FFF8E0" opacity={0.45} />
          <rect x={850}  y={58} width={240}  height={H-58} fill="#E8FFE8" opacity={0.45} />
          <rect x={1090} y={58} width={660}  height={H-58} fill="#F0FFF8" opacity={0.45} />

          {[220, 440, 620, 850, 1090].map(x => (
            <line key={x} x1={x} y1={58} x2={x} y2={H}
              stroke="#CCCCCC" strokeWidth={1} strokeDasharray="4,6" />
          ))}

          {[
            { x: 110,  label: 'MACRO FORCES' },
            { x: 330,  label: 'STRUCTURAL CONDITIONS' },
            { x: 530,  label: 'THE PARADOX' },
            { x: 735,  label: 'CONVERSATIONS FOR POSSIBILITIES' },
            { x: 970,  label: 'CONVERSATIONS FOR ACTION' },
            { x: 1420, label: 'OUTCOMES' },
          ].map(col => (
            <text key={col.x} x={col.x} y={40} textAnchor="middle"
              fontFamily="Courier New, monospace" fontSize={11} fontWeight="bold"
              fill="#999999" letterSpacing="1.5">{col.label}</text>
          ))}

          {/* Relationships */}
          {RELATIONSHIPS.map((rel, i) => {
            const fn = nodeMap[rel.from], tn = nodeMap[rel.to];
            if (!fn || !tn) return null;
            const s = REL_STYLES[rel.type];
            const { x: x1, y: y1, tx: x2, ty: y2 } = circleEdge(fn.x, fn.y, fn.r, tn.x, tn.y, tn.r);

            // Perpendicular offset for arrows that run close together
            const off = rel.offset || 0;
            const dx = x2-x1, dy = y2-y1, len = Math.sqrt(dx*dx+dy*dy)||1;
            const nx = -dy/len, ny = dx/len;
            const ox1 = x1 + nx*off, oy1 = y1 + ny*off;
            const ox2 = x2 + nx*off, oy2 = y2 + ny*off;
            // Midpoint for curved path control point
            const cx = (ox1+ox2)/2 + nx*off*0.5, cy = (oy1+oy2)/2 + ny*off*0.5;

            const t = rel.labelT ?? 0.5;
            // Label position along quadratic bezier if offset, else straight
            const mx = off !== 0
              ? (1-t)*(1-t)*ox1 + 2*(1-t)*t*cx + t*t*ox2
              : ox1 + (ox2-ox1)*t;
            const my = off !== 0
              ? (1-t)*(1-t)*oy1 + 2*(1-t)*t*cy + t*t*oy2
              : oy1 + (oy2-oy1)*t;

            const isHov = hovered === i;
            const opacity = hovered === null ? 0.82 : isHov ? 1 : 0.15;
            const labelW = rel.label.length * 6 + 10;

            let lineEl;
            if (rel.type === 'conflict') {
              lineEl = <path d={zigzagPath(ox1, oy1, ox2, oy2)} fill="none"
                stroke={s.stroke} strokeWidth={isHov ? s.sw + 1 : s.sw} />;
            } else if (rel.type === 'alliance') {
              const pdx = ox2-ox1, pdy = oy2-oy1, plen = Math.sqrt(pdx*pdx+pdy*pdy)||1;
              const px = -pdy/plen*4, py = pdx/plen*4;
              lineEl = <>
                <line x1={ox1+px} y1={oy1+py} x2={ox2+px} y2={oy2+py} stroke={s.stroke} strokeWidth={2.5} />
                <line x1={ox1-px} y1={oy1-py} x2={ox2-px} y2={oy2-py} stroke={s.stroke} strokeWidth={2.5}
                  markerEnd={`url(#arr-${rel.type})`} />
              </>;
            } else if (off !== 0) {
              lineEl = <path d={`M ${ox1} ${oy1} Q ${cx} ${cy} ${ox2} ${oy2}`}
                fill="none" stroke={s.stroke} strokeWidth={isHov ? s.sw+1 : s.sw}
                strokeDasharray={s.dash || undefined}
                markerEnd={`url(#arr-${rel.type})`} />;
            } else {
              lineEl = <line x1={ox1} y1={oy1} x2={ox2} y2={oy2}
                stroke={s.stroke} strokeWidth={isHov ? s.sw+1 : s.sw}
                strokeDasharray={s.dash || undefined}
                markerEnd={`url(#arr-${rel.type})`} />;
            }

            // Calculate angle for label rotation
            const adx = ox2 - ox1, ady = oy2 - oy1;
            let angle = Math.atan2(ady, adx) * 180 / Math.PI;
            // Keep text readable — flip if pointing left
            if (angle > 90 || angle < -90) angle += 180;

            return (
              <g key={i} opacity={opacity}
                onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
                {lineEl}
                <g transform={`translate(${mx}, ${my}) rotate(${angle})`}>
                  <rect x={-(labelW/2)} y={-16} width={labelW} height={14}
                    fill="#F8F6F2" rx={3} opacity={0.92} />
                  <text x={0} y={-5} textAnchor="middle"
                    fontFamily="Courier New, monospace" fontSize={9.5} fill={s.stroke} fontWeight="700">
                    {rel.label}
                  </text>
                </g>
              </g>
            );
          })}

          {/* Circles */}
          {NODES.map(node => {
            const s = NODE_STYLES[node.type];
            const isSel = selected?.id === node.id;
            const lines = node.label.split('\n');
            const lineH = 15;
            const totalH = (lines.length - 1) * lineH;
            const startY = node.y - totalH / 2;
            const fontSize = node.type === 'outcome-good' || node.type === 'outcome-bad'
              ? Math.min(18, Math.max(12, (node.r * 2.2) / Math.max(...lines.map(l => l.length))))
              : Math.min(15, Math.max(10, (node.r * 1.8) / Math.max(...lines.map(l => l.length))));

            return (
              <g key={node.id} onClick={() => setSelected(isSel ? null : node)} style={{ cursor: 'pointer' }}>
                {node.type !== 'absence' && <circle cx={node.x+3} cy={node.y+4} r={node.r} fill="rgba(0,0,0,0.10)" />}
                <circle cx={node.x} cy={node.y} r={node.r}
                  fill={s.fill}
                  stroke={node.type === 'absence' ? '#888888' : isSel ? '#000000' : 'none'}
                  strokeWidth={node.type === 'absence' ? 2.5 : isSel ? 3 : 0}
                  strokeDasharray={node.type === 'absence' ? '8,5' : undefined} />
                {lines.map((line, li) => (
                  <text key={li} x={node.x} y={startY + li * lineH}
                    textAnchor="middle" dominantBaseline="middle"
                    fontFamily="Georgia, serif" fontSize={fontSize}
                    fill={s.text} fontWeight={li === 0 ? 'bold' : 'normal'}>
                    {line}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>

        {/* Floating tooltip */}
        {selected && (() => {
          const tipW = 340, tipH = 220;
          const scale = 1; // SVG renders 1:1
          const nodeScreenX = selected.x;
          const nodeScreenY = selected.y;
          // Flip left if near right edge
          const flipLeft = nodeScreenX > W - tipW - 80;
          const left = flipLeft ? nodeScreenX - selected.r - tipW - 12 : nodeScreenX + selected.r + 12;
          const top = Math.min(Math.max(nodeScreenY - tipH / 2, 8), H - tipH - 8);
          const accentColor = NODE_STYLES[selected.type]?.fill || '#5AACAA';
          return (
            <div style={{
              position: 'absolute', left, top, width: tipW,
              background: '#1A1A2E', borderRadius: 8,
              borderLeft: `4px solid ${accentColor}`,
              boxShadow: '0 4px 24px rgba(0,0,0,0.45)',
              padding: '16px 18px', zIndex: 10, pointerEvents: 'all'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div>
                  <div style={{ color: accentColor, fontSize: 9, fontFamily: 'monospace', letterSpacing: 1.5, marginBottom: 4 }}>
                    {selected.type.replace(/-/g, ' / ').toUpperCase()}
                  </div>
                  <div style={{ color: '#FFFFFF', fontSize: 14, fontWeight: 'bold', lineHeight: 1.4 }}>
                    {selected.label.replace(/\n/g, ' ')}
                  </div>
                </div>
                <button onClick={() => setSelected(null)} style={{
                  background: 'none', border: '1px solid #444466', color: '#8888AA',
                  padding: '2px 8px', cursor: 'pointer', borderRadius: 4,
                  fontFamily: 'Georgia, serif', fontSize: 14, flexShrink: 0, marginLeft: 8
                }}>×</button>
              </div>
              <div style={{ color: '#CCCCDD', fontSize: 12.5, lineHeight: 1.8, maxHeight: 160, overflowY: 'auto' }}>
                {selected.desc}
              </div>
            </div>
          );
        })()}
      </div>

      {/* Analysis panel / About This Map */}
      <div style={{ background: '#1A1A2E', borderTop: '4px solid #2A2A4E', padding: '20px 36px', minHeight: 120 }}>
        <div style={{ color: '#FFFFFF', fontSize: 22, fontWeight: 'bold', marginBottom: 14 }}>About This Map</div>
        <p style={{ color: '#9999BB', fontSize: 16, fontFamily: 'Georgia, serif', lineHeight: 1.9, margin: 0 }}>
          This influence map traces the structural forces, conditions, and actors that shape whether a Junction Triangle resident's expressed interest in community converts into genuine participation in caring-with — or defaults to thin participation. Circle size reflects structural influence on the system: the larger the circle, the greater the capacity to shape conditions for or against commitment. Macro forces operate at the level of policy and platform logic. Structural conditions are the terrain those forces produce. Conversations for possibilities are the solutions and substitutes residents encounter. Conversations for action are the rare infrastructures capable of enabling binding commitment. Most pathways end at thin participation. Very few cross into caring-with. That asymmetry is the village paradox.
        </p>
      </div>

      <div style={{ padding: '24px 36px 40px', display: 'flex', gap: 60, flexWrap: 'wrap', borderTop: '1px solid #DDDDCC' }}>
        <div>
          <div style={{ color: '#888', fontSize: 10, fontFamily: 'monospace', letterSpacing: 1.5, marginBottom: 14 }}>
            RELATIONSHIP TYPES (Jones, 2014)
          </div>
          {Object.entries(REL_STYLES).map(([type, s]) => (
            <div key={type} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
              <svg width={64} height={18} style={{ flexShrink: 0 }}>
                {type === 'conflict'
                  ? <path d="M 2 9 L 10 3 L 18 15 L 26 3 L 34 15 L 42 3 L 50 15 L 56 9"
                      fill="none" stroke={s.stroke} strokeWidth={s.sw} />
                  : type === 'alliance'
                  ? <><line x1={2} y1={6} x2={54} y2={6} stroke={s.stroke} strokeWidth={2.5} />
                      <line x1={2} y1={12} x2={50} y2={12} stroke={s.stroke} strokeWidth={2.5} />
                      <polygon points="50,2 62,9 50,16" fill={s.stroke} /></>
                  : <><line x1={2} y1={9} x2={50} y2={9}
                        stroke={s.stroke} strokeWidth={s.sw} strokeDasharray={s.dash || undefined} />
                      <polygon points="50,5 62,9 50,13" fill={s.stroke} /></>
                }
              </svg>
              <span style={{ color: '#333', fontSize: 13, fontFamily: 'Georgia, serif' }}>{s.label}</span>
            </div>
          ))}
        </div>

        <div>
          <div style={{ color: '#888', fontSize: 10, fontFamily: 'monospace', letterSpacing: 1.5, marginBottom: 14 }}>
            NODE TYPES · SIZE = STRUCTURAL INFLUENCE
          </div>
          {[
            ['macro',        'Macro force'],
            ['structural',   'Structural condition'],
            ['absence',      'Structural absence'],
            ['anchor',       'The paradox — resident expressing interest'],
            ['thin',         'Solution producing thin participation'],
            ['caring',       'Caring-with infrastructure'],
            ['partial',      'Partial / constrained pathway'],
            ['emergent',     'Informal / emergent solution'],
            ['extractive',   'Extractive force'],
            ['outcome-good', 'Outcome: participation in caring-with'],
            ['outcome-bad',  'Outcome: thin participation'],
          ].map(([type, label]) => {
            const s = NODE_STYLES[type];
            return (
              <div key={type} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <div style={{
                  width: 20, height: 20, borderRadius: '50%',
                  background: s.fill,
                  border: type === 'absence' ? '2px dashed #888888' : 'none',
                  flexShrink: 0
                }} />
                <span style={{ color: '#333', fontSize: 13, fontFamily: 'Georgia, serif' }}>{label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

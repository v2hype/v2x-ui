import { useId, useMemo } from 'react';
import type { ReactNode } from 'react';
import { Card, theme } from 'antd';

import { Sparkline } from '@/components/viz';
import { mean, peak } from './useOverviewHistory';
import OverviewRangeSelect from './OverviewRangeSelect';
import type { OverviewRange } from './OverviewRangeSelect';

interface VitalTileProps {
  available?: boolean;
  icon: ReactNode;
  label: string;
  percent: number;
  statusColor: string;
  detail: string;
  footLeft: ReactNode;
  footRight: ReactNode;
  data: number[];
  isMobile: boolean;
  range?: OverviewRange;
  onRangeChange?: (range: OverviewRange) => void;
}

const ignoreRangeChange = () => undefined;

export default function VitalTile({
  available = true,
  icon,
  label,
  percent,
  statusColor,
  detail,
  footLeft,
  footRight,
  data,
  isMobile,
  range = 2,
  onRangeChange = ignoreRangeChange,
}: VitalTileProps) {
  const { token } = theme.useToken();
  const labelId = useId();
  const meanColor = token.colorTextTertiary;

  const referenceLines = useMemo(
    () => (data.length > 1 ? [{ y: mean(data), dash: '3 4', color: meanColor }] : []),
    [data, meanColor],
  );

  const clamped = Math.max(0, Math.min(100, available ? percent : 0));
  const ringR = 16;
  const ringC = 2 * Math.PI * ringR;
  const ringOffset = ringC * (1 - clamped / 100);

  return (
    <Card
      hoverable
      className="ov-tile"
      styles={{ body: { padding: 0 } }}
      role="group"
      aria-labelledby={labelId}
    >
      <div className="ov-tile-head">
        <span className="ov-tile-icon-badge">{icon}</span>
        <span className="ov-kicker" id={labelId}>
          {label}
        </span>
      </div>

      <div className="ov-tile-main-row">
        <div className="ov-tile-value">
          <span className="ov-tile-number">{available ? percent.toFixed(1) : '—'}</span>
          {available && <span className="ov-tile-unit">%</span>}
        </div>
        {available && (
          <svg className="ov-tile-ring" width="42" height="42" viewBox="0 0 42 42" aria-hidden="true">
            <circle className="ov-tile-ring-bg" cx="21" cy="21" r={ringR} strokeWidth="3.5" fill="none" />
            <circle
              className="ov-tile-ring-fg"
              cx="21"
              cy="21"
              r={ringR}
              strokeWidth="3.5"
              fill="none"
              stroke={statusColor}
              strokeDasharray={ringC}
              strokeDashoffset={ringOffset}
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>

      <div className="ov-tile-detail">{available ? detail : '—'}</div>

      {available && (
        <div className="ov-tile-progress-wrap" aria-hidden="true">
          <div
            className="ov-tile-progress-fill"
            style={{ width: `${clamped}%`, backgroundColor: statusColor }}
          />
        </div>
      )}

      <div className="ov-tile-foot">
        <span dir="auto">{available ? footLeft : '—'}</span>
        <span dir="auto">{available ? footRight : '—'}</span>
      </div>

      <div className="ov-range-toolbar">
        <OverviewRangeSelect value={range} onChange={onRangeChange} />
      </div>
      <div className="ov-tile-chart">
        <Sparkline
          data={data}
          height={isMobile ? 48 : 62}
          strokeWidth={1.5}
          fillOpacity={0.3}
          showGrid={false}
          showMarker={false}
          valueMax={peak(data) > 0 ? null : 100}
          stroke={statusColor}
          referenceLines={referenceLines}
          yFormatter={(v) => `${v.toFixed(0)}%`}
          name1={label}
        />
      </div>
    </Card>
  );
}

/** Home page: a slim live strip saying which major exchanges are open right now (links to Trading Times). */
import { t } from '@/i18n';
import { statusAt, type Exchange } from '@/lib/market-hours';
import { DEFAULT_ZONE, STATE_STYLE, deviceZone, useNow } from '@/components/times/shared';
import { nextLabel } from '@/components/times/StatusGrid';

export default function MarketStrip({ exchanges, href }: { exchanges: Exchange[]; href: string }) {
  const now = useNow(30000);
  const zone = deviceZone() ?? DEFAULT_ZONE;
  return (
    <div className="market-strip">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm">
        <a href={href} className="tap font-semibold">
          {t('home.strip.title')} →
        </a>
        {exchanges.map((ex) => {
          const s = statusAt(ex, now);
          const next = nextLabel(s, now, zone);
          return (
            <span key={ex.id} className="whitespace-nowrap">
              <span aria-hidden="true">{STATE_STYLE[s.state].symbol}</span> <b className="font-semibold">{ex.shortName}</b>{' '}
              <span className="strip-muted">
                {t(`tt.state.${s.state}`)}
                {s.state === 'open' && next ? ` · ${next}` : ''}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

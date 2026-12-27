/** Home page: a slim live strip saying which major exchanges are open right now (links to Trading Times). */
import { getLocale, intlLocale, t } from '@/i18n';
import { nextRegularOpen, statusAt, zonedTime, type Exchange } from '@/lib/market-hours';
import { DEFAULT_ZONE, STATE_STYLE, deviceZone, fmtDuration, useNow } from '@/components/times/shared';

const DAY = 24 * 3600 * 1000;

export default function MarketStrip({ exchanges, href }: { exchanges: Exchange[]; href: string }) {
  const now = useNow(30000);
  const zone = deviceZone() ?? DEFAULT_ZONE;
  const weekday = (d: Date) => new Intl.DateTimeFormat(intlLocale[getLocale()], { weekday: 'short', timeZone: zone }).format(d);
  return (
    <div className="market-strip">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm">
        <a href={href} className="tap font-semibold">
          {t('home.strip.title')} →
        </a>
        {exchanges.map((ex) => {
          const s = statusAt(ex, now);
          // Open: when it closes. Otherwise: when continuous trading starts next (in the viewer's time zone).
          let extra: string | null = null;
          if (s.state === 'open') {
            if (s.nextChange) extra = t('home.strip.closesIn', { time: fmtDuration(s.nextChange.getTime() - now.getTime()) });
          } else {
            const open = nextRegularOpen(ex, now);
            if (open) {
              const ms = open.getTime() - now.getTime();
              extra = ms < DAY ? t('home.strip.opensIn', { time: fmtDuration(ms) }) : t('home.strip.opensAt', { when: `${weekday(open)} ${zonedTime(open, zone)}` });
            }
          }
          // On a narrow screen a long line wraps between its parts (never inside one), and the wrapped
          // part lines up under the exchange name, so nothing runs past the edge of the bar.
          return (
            <span key={ex.id} className="strip-item">
              <span className="whitespace-nowrap">
                <span aria-hidden="true" className="strip-symbol">
                  {STATE_STYLE[s.state].symbol}
                </span>
                <b className="font-semibold">{ex.shortName}</b>
              </span>{' '}
              <span className="strip-muted">
                <span className="whitespace-nowrap">
                  {t(`tt.state.${s.state}`)}
                  {extra ? ' ·' : ''}
                </span>
                {extra ? (
                  <>
                    {' '}
                    <span className="whitespace-nowrap">{extra}</span>
                  </>
                ) : null}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

import { Link } from 'react-router';
import { dayCount, type Item } from '@trekmate/shared';
import { Icon } from '../../components/Icon';
import { dates, money } from '../../components/ui';
import { tripDay, useTrip } from './trip-context';

function costLabel(item: Pick<Item, 'estimatedCost'>) {
  if (item.estimatedCost == null) return null;
  return item.estimatedCost === 0 ? 'Ước tính: Miễn phí' : 'Ước tính: ' + money(item.estimatedCost);
}

/** F-S2-08, DEC-20. Bản in hoặc lưu PDF cho cả chuyến bằng window.print() và @media print. */
export function PrintPage() {
  const { trip } = useTrip();
  const totalDays = dayCount(trip);
  const priced = trip.items.filter((i) => i.estimatedCost != null);
  const totalEstimated = priced.reduce((sum, i) => sum + i.estimatedCost!, 0);

  return (
    <div className="print-sheet narrow stack gap-5">
      <div className="no-print row justify-between">
        <Link to="../itinerary" className="inline-flex min-h-11 items-center">
          ← Quay lại lịch trình
        </Link>
        {trip.items.length > 0 && (
          <button type="button" onClick={() => window.print()}>
            In
          </button>
        )}
      </div>

      <section className="card stack gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl">{trip.name}</h2>
          <small className="tag">{totalDays} ngày</small>
        </div>
        <p>
          {trip.destination} · {dates(trip.startDate, trip.endDate)} · {trip.travelerCount} người
        </p>
        {priced.length > 0 && (
          <p className="text-sm tabular-nums">
            Tổng chi phí ước tính: <strong className="text-ink">{money(totalEstimated)}</strong>
          </p>
        )}
      </section>

      {!trip.items.length ? (
        <div className="card empty">
          <Icon name="calendar" className="text-brand mx-auto size-8" />
          <p>Chuyến đi chưa có lịch trình.</p>
          <div>
            <Link className="btn secondary" to="../itinerary">
              Quay lại lịch trình
            </Link>
          </div>
        </div>
      ) : (
        Array.from({ length: totalDays }, (_, index) => {
          const day = index + 1;
          const info = tripDay(trip, day);
          const rows = trip.items.filter((i) => i.day === day).sort((a, b) => a.order - b.order);
          return (
            <section key={day} className="print-day stack gap-3">
              <h3>
                Ngày {day} · {info.weekday}, {info.date}
              </h3>
              {!rows.length ? (
                <p className="card">Chưa có hoạt động</p>
              ) : (
                <ol className="stack gap-3">
                  {rows.map((item) => {
                    const cost = costLabel(item);
                    return (
                      <li key={item.id} className="print-item card stack gap-1">
                        <p className="text-sm">
                          <strong className="text-brand text-base tabular-nums">
                            {item.startTime || 'Chưa có giờ'}
                          </strong>
                          {item.durationMin ? ' · ' + item.durationMin + ' phút' : ''}
                          {cost ? ' · ' + cost : ''}
                        </p>
                        <strong className="text-ink text-base">{item.title}</strong>
                        {item.placeName && <p className="text-sm">{item.placeName}</p>}
                      </li>
                    );
                  })}
                </ol>
              )}
            </section>
          );
        })
      )}
    </div>
  );
}

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Outlet, Route, Routes } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import type { Item, TripView } from '@trekmate/shared';
import { ItineraryPage } from '../src/pages/trip/ItineraryPage';
import { PrintPage } from '../src/pages/trip/PrintPage';

vi.mock('../src/lib/firestore', () => ({ db: {} }));
vi.mock('firebase/firestore', () => ({
  collection: vi.fn(),
  doc: vi.fn(),
  onSnapshot: () => () => {},
}));

const baseTrip: TripView = {
  id: 't1',
  name: 'Đà Nẵng 3N2Đ',
  destination: 'Đà Nẵng',
  startDate: '2028-05-01',
  endDate: '2028-05-03',
  travelerCount: 4,
  organizerId: 'u1',
  memberIds: ['u1', 'u2'],
  members: [],
  inviteLinks: [],
  pendingInvites: 0,
  tasks: [],
  items: [],
  budget: null,
};

const sampleItems: Item[] = [
  {
    id: 'i2',
    day: 1,
    order: 1,
    startTime: '14:00',
    durationMin: 90,
    title: 'Tắm biển Mỹ Khê',
    placeName: 'Bãi biển Mỹ Khê',
    estimatedCost: 0,
    verified: true,
    source: 'ai',
  },
  {
    id: 'i1',
    day: 1,
    order: 0,
    startTime: '08:00',
    durationMin: 60,
    title: 'Ăn mì Quảng',
    placeName: 'Mì Quảng Bà Mua',
    estimatedCost: 240000,
    verified: true,
    source: 'ai',
  },
  {
    id: 'i3',
    day: 3,
    order: 0,
    title: 'Mua quà lưu niệm',
    verified: false,
    source: 'manual',
  },
];

function renderRoute(path: string, value: Partial<TripView> = {}, owner = true) {
  const refresh = vi.fn(async () => {});
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route
          path="/app/trips/:tripId"
          element={
            <Outlet
              context={{ trip: { ...baseTrip, ...value }, owner, path: '/trips/t1', refresh }}
            />
          }
        >
          <Route path="itinerary" element={<ItineraryPage />} />
          <Route path="print" element={<PrintPage />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
  return refresh;
}

describe('F-S2-08: In hoặc lưu PDF lịch trình (DEC-20)', () => {
  it.each([
    ['Người tổ chức', true],
    ['Thành viên thường', false],
  ])('TC-PRINT-01-01: %s thấy link "In hoặc lưu PDF" trên trang Lịch trình', (_, owner) => {
    renderRoute('/app/trips/t1/itinerary', { items: sampleItems }, owner);
    const link = screen.getByRole('link', { name: 'In hoặc lưu PDF' });
    expect(link).toBeVisible();
    expect(link).toHaveAttribute('href', '/app/trips/t1/print');
  });

  it('TC-PRINT-01-02: trang in hiện đủ thông tin chuyến, mọi ngày theo thứ tự và chi tiết hoạt động', () => {
    renderRoute('/app/trips/t1/print', { items: sampleItems }, false);
    expect(screen.getByRole('heading', { name: 'Đà Nẵng 3N2Đ' })).toBeVisible();
    expect(screen.getByText(/Đà Nẵng · 01\/05\/2028 – 03\/05\/2028/)).toBeVisible();

    const dayHeadings = screen
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent);
    expect(dayHeadings).toEqual([
      expect.stringContaining('Ngày 1'),
      expect.stringContaining('Ngày 2'),
      expect.stringContaining('Ngày 3'),
    ]);

    // Sắp đúng thứ tự order trong ngày 1 (i1 trước i2 dù mảng đầu vào đảo ngược)
    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('08:00');
    expect(items[0]).toHaveTextContent('Ăn mì Quảng');
    expect(items[0]).toHaveTextContent('Mì Quảng Bà Mua');
    expect(items[0]).toHaveTextContent('240.000 ₫');
    expect(items[1]).toHaveTextContent('14:00');
    expect(items[1]).toHaveTextContent('Tắm biển Mỹ Khê');
    expect(items[1]).toHaveTextContent('Miễn phí');
    expect(items[2]).toHaveTextContent('Mua quà lưu niệm');
    expect(items[2]).not.toHaveTextContent('₫');
  });

  it('TC-PRINT-01-03: bấm nút In gọi window.print(); thanh điều khiển ẩn khi in và hoạt động chống cắt trang', () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {});
    renderRoute('/app/trips/t1/print', { items: sampleItems });
    const button = screen.getByRole('button', { name: 'In' });
    expect(button.closest('.no-print')).not.toBeNull();
    fireEvent.click(button);
    expect(print).toHaveBeenCalledOnce();

    for (const item of screen.getAllByRole('listitem')) {
      expect(item).toHaveClass('print-item');
    }
  });

  it('TC-PRINT-01-04: ngày trống ghi "Chưa có hoạt động"', () => {
    renderRoute('/app/trips/t1/print', { items: sampleItems });
    const day2 = screen.getByRole('heading', { name: /Ngày 2/ }).closest('section');
    expect(day2).toHaveTextContent('Chưa có hoạt động');
  });

  it('TC-PRINT-01-05: chuyến chưa có lịch trình hiện thông báo và link quay về Lịch trình', () => {
    renderRoute('/app/trips/t1/print', { items: [] });
    expect(screen.getByText('Chuyến đi chưa có lịch trình.')).toBeVisible();
    const backLinks = screen.getAllByRole('link', { name: /Lịch trình/i });
    expect(backLinks.some((el) => el.getAttribute('href') === '/app/trips/t1/itinerary')).toBe(
      true,
    );
    expect(screen.queryByRole('button', { name: 'In' })).toBeNull();
  });

  it('TC-PRINT-01-06: CSS @media print định dạng khổ A4, ẩn thanh điều hướng và không cắt đôi hoạt động', () => {
    const stylesCss = readFileSync(resolve(process.cwd(), 'src/styles/index.css'), 'utf8');
    expect(stylesCss).toContain('@media print');
    expect(stylesCss).toMatch(/@page\s*\{[^}]*size:\s*A4/s);
    expect(stylesCss).toMatch(/\.print-item\s*\{[^}]*break-inside:\s*avoid/s);
    expect(stylesCss).toContain('.no-print');
  });
});

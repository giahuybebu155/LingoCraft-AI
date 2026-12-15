import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { AppRoutes } from '../src/app/routes';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('Routes', () => {
  it('TC-SETUP-01-07: trang chủ hiện trạng thái API khi /health trả ok', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({ status: 'ok', service: 'trekmate-api', version: '0.1.0', time: '' }),
        {
          status: 200,
        },
      ),
    );
    renderAt('/');
    expect(await screen.findByText(/API hoạt động/)).toBeInTheDocument();
  });

  it('TC-SETUP-01-08: trang chủ báo lỗi khi API không kết nối được', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));
    renderAt('/');
    expect(await screen.findByText('Không kết nối được API')).toBeInTheDocument();
  });

  it('TC-SYS-01-01: đường dẫn lạ → SYS-01 trạng thái 404', () => {
    renderAt('/khong-co-trang-nay');
    expect(screen.getByRole('heading', { name: 'Không tìm thấy trang' })).toBeInTheDocument();
  });
});

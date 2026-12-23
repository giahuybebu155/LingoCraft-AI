/**
 * USER-01 — Chuyến của tôi. Bản khung từ US-AUTH-03 (AC01: vào USER-01, thấy trạng thái rỗng).
 * US-TRIP-01 thay bằng danh sách thật (GET /trips), thêm trạng thái loading, lỗi; US-TRIP-02 nối nút Tạo chuyến.
 * Chữ theo 02-design-system/prototype/index.html USER-01 trạng thái empty.
 */
export function TripsPage() {
  return (
    <main className="mx-auto min-h-dvh max-w-[1200px] p-6">
      <h1 className="text-[28px] leading-tight font-bold">Chuyến của tôi</h1>
      <section className="rounded-card bg-surface border-line mt-6 border p-6 text-center">
        <h2 className="text-xl font-semibold">Bạn chưa có chuyến nào</h2>
        <p className="text-ink-muted mt-2">Tạo chuyến đầu tiên để bắt đầu lập lịch cùng nhóm.</p>
      </section>
    </main>
  );
}

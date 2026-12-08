/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
const { filterByStatus } = require('./filters');

function renderTabs(tasks, current) {
  const normalizedCurrent = typeof current === 'string'
    ? current.trim().toLowerCase()
    : 'all';
  const selected = ['all', 'active', 'done'].includes(normalizedCurrent)
    ? normalizedCurrent
    : 'all';

  const tabs = [
    ['all', 'Tất cả', filterByStatus(tasks, 'all').length],
    ['active', 'Đang làm', filterByStatus(tasks, 'active').length],
    ['done', 'Đã xong', filterByStatus(tasks, 'done').length],
  ];

  return tabs.map(([status, label, count]) => {
    const tab = `${label} (${count})`;
    return status === selected ? `[${tab}]` : tab;
  }).join(' · ');
}
module.exports = { renderTabs };

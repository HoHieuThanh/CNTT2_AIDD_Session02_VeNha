/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }

  const today = todayLocal(now);
  const counts = new Map();

  for (const task of tasks) {
    if (!task || task.done === true || !isValidDueDate(task.due) || task.due >= today) {
      continue;
    }

    const assignee = typeof task.assignee === 'string' && task.assignee.trim()
      ? task.assignee.trim()
      : 'Chưa giao';
    counts.set(assignee, (counts.get(assignee) || 0) + 1);
  }

  return Object.fromEntries(counts);
}

function todayLocal(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isValidDueDate(due) {
  if (typeof due !== 'string') return false;

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(due);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12) return false;

  const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [31, leapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return day >= 1 && day <= daysInMonth[month - 1];
}

module.exports = { countOverdueByAssignee };

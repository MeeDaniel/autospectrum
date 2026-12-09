import { describe, expect, it } from 'vitest';
import { isAuditItem } from './AuditSection';

describe('audit response validation', () => {
  it('accepts a PostgreSQL bigserial ID without losing its precision', () => {
    const item = {
      id: '9223372036854775807',
      actor_id: 'staff-1',
      actor_login: 'desk',
      action: 'booking.update',
      entity: 'booking',
      entity_id: 'booking-1',
      created_at: '2026-10-12T00:00:00.000Z',
    };

    expect(isAuditItem(item)).toBe(true);
  });
});

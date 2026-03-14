/**
 * Scheduler Service
 *
 * Periodically checks project health and generates alerts:
 * - Tasks behind schedule (estimated_end passed but not done)
 * - Tasks blocked too long
 * - Deadline risks (not enough time to complete dependencies)
 * - Stale tasks (no progress for N days)
 */

// TODO: Implement with node-cron
export class SchedulerService {
  start() {
    console.log("[scheduler] Not yet implemented");
  }
}

export const scheduler = new SchedulerService();

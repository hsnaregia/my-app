import test from "node:test";
import assert from "node:assert/strict";

import {
  fromDateInputValue,
  restorePersistedTasks,
  toDateInputValue,
  validateTaskInput,
} from "../src/store/task-utils.mjs";

test("converts local date input values without UTC day shifts", () => {
  const date = fromDateInputValue("2024-02-29");
  assert.ok(date instanceof Date);
  assert.equal(date.getFullYear(), 2024);
  assert.equal(date.getMonth(), 1);
  assert.equal(date.getDate(), 29);
  assert.equal(toDateInputValue(date), "2024-02-29");
});

test("rejects malformed and impossible calendar dates", () => {
  for (const value of ["", "2024-2-01", "2023-02-29", "2024-13-01", "abc"]) {
    assert.equal(fromDateInputValue(value), undefined);
  }
  assert.equal(toDateInputValue(undefined), "");
  assert.equal(toDateInputValue(new Date("invalid")), "");

  const earlyYear = fromDateInputValue("0005-01-01");
  assert.ok(earlyYear instanceof Date);
  assert.equal(earlyYear.getFullYear(), 5);
  assert.equal(toDateInputValue(earlyYear), "0005-01-01");
});

test("validates title, description, due date, and date ordering", () => {
  const base = {
    title: "Build feature",
    description: "Finish the task",
    startDate: new Date(2026, 0, 1),
    dueDate: new Date(2026, 0, 2),
  };

  assert.equal(validateTaskInput(base), null);
  assert.match(validateTaskInput({ ...base, title: "   " }), /title and description/);
  assert.match(validateTaskInput({ ...base, description: "" }), /title and description/);
  assert.match(validateTaskInput({ ...base, dueDate: undefined }), /valid due date/);
  assert.match(validateTaskInput({ ...base, dueDate: null }), /valid due date/);
  assert.match(
    validateTaskInput({ ...base, startDate: new Date(2026, 0, 3) }),
    /start date cannot be after/
  );
});

test("restores serialized dates and valid task fields", () => {
  const tasks = restorePersistedTasks([
    {
      id: "task-1",
      title: "  Ship it ",
      description: "  First release ",
      dueDate: "2026-03-04T00:00:00.000Z",
      startDate: "2026-03-01T00:00:00.000Z",
      priority: 3,
      status: "active",
    },
  ]);

  assert.equal(tasks.length, 1);
  assert.equal(tasks[0].title, "Ship it");
  assert.equal(tasks[0].description, "First release");
  assert.ok(tasks[0].dueDate instanceof Date);
  assert.ok(tasks[0].startDate instanceof Date);
  assert.equal(tasks[0].priority, 3);
  assert.equal(tasks[0].status, "active");
});

test("drops unusable records and normalizes invalid metadata", () => {
  const tasks = restorePersistedTasks([
    null,
    "not-a-task",
    { id: "", title: "Missing ID", description: "bad", dueDate: "2026-01-01" },
    { id: "missing-due", title: "No due", description: "bad" },
    { id: "null-due", title: "Null due", description: "bad", dueDate: null },
    {
      id: "task-2",
      title: " Valid task ",
      description: " Valid description ",
      dueDate: "2026-01-05",
      startDate: "invalid",
      priority: 8,
      status: "unknown",
    },
  ]);

  assert.equal(tasks.length, 1);
  assert.equal(tasks[0].startDate, undefined);
  assert.equal(tasks[0].priority, 1);
  assert.equal(tasks[0].status, "draft");
  assert.equal(tasks[0].title, "Valid task");
});

test("handles unexpected persisted collection shapes", () => {
  assert.deepEqual(restorePersistedTasks(null), []);
  assert.deepEqual(restorePersistedTasks({ tasks: [] }), []);
});

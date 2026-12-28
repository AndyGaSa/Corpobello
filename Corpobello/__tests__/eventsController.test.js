import { describe, test, expect, mock } from 'bun:test';

const Event = {
  create: mock(async () => ({})),
  find: mock(async () => ({})),
  findByIdAndDelete: mock(async () => ({})),
};
mock.module('../models/eventsModel', () => ({ default: Event }));

const { createEvent, getEvent, deleteEvent } = await import('../lib/controllers/eventsController');

const makeRes = () => ({ send: mock(() => {}), status: mock(() => {}) });

describe('Given a createEvent function', () => {
  test('When it resolves, Then res.send should have been called', async () => {
    const res = makeRes();
    Event.create.mockResolvedValue({});
    await createEvent({ body: {} }, res);
    expect(res.send).toHaveBeenCalled();
  });

  test('When it rejects, Then handleError sends the error', async () => {
    const res = makeRes();
    Event.create.mockRejectedValue(new Error('boom'));
    await createEvent({ body: {} }, res);
    expect(res.send).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(500);
  });
});

describe('Given a getEvent function', () => {
  test('When it resolves, Then res.send should have been called', async () => {
    const res = makeRes();
    Event.find.mockResolvedValue({});
    await getEvent({ body: { userId: '612cf9b35e57cf0e5d389876' } }, res);
    expect(res.send).toHaveBeenCalled();
  });

  test('When it rejects, Then handleError sends the error', async () => {
    const res = makeRes();
    Event.find.mockRejectedValue(new Error('boom'));
    await getEvent({ body: {}, query: {} }, res);
    expect(res.status).toHaveBeenCalledWith(500);
  });
});

describe('Given a deleteEvent function', () => {
  test('When it resolves, Then res.send should have been called', async () => {
    const res = makeRes();
    Event.findByIdAndDelete.mockResolvedValue({});
    await deleteEvent({ body: {}, query: {} }, res);
    expect(res.send).toHaveBeenCalled();
  });

  test('When it rejects, Then handleError sends the error', async () => {
    const res = makeRes();
    Event.findByIdAndDelete.mockRejectedValue(new Error('boom'));
    await deleteEvent({ body: {}, query: {} }, res);
    expect(res.status).toHaveBeenCalledWith(500);
  });
});

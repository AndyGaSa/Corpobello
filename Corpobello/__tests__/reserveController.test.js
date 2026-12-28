import { describe, test, expect, mock } from 'bun:test';

const Reserve = {
  create: mock(async () => ({})),
  find: mock(async () => ({})),
  findByIdAndDelete: mock(async () => ({ date: '2026-01-01' })),
  findByIdAndUpdate: mock(async () => ({})),
};
const Calendar = {
  find: mock(async () => ({})),
  findOne: mock(async () => null),
  create: mock(async (doc) => doc),
  findOneAndUpdate: mock(async () => ({})),
};
const verify = mock((token, secret, callback) => callback(null, { sub: '1' }));

mock.module('../models/reserveModel', () => ({ default: Reserve }));
mock.module('../models/calendarModel', () => ({ default: Calendar }));
mock.module('jsonwebtoken', () => ({ verify, sign: mock(async () => 'jwt') }));

const { createNewReserve, getReserves, getReservesAuthorized, deleteReserve, updateReserve } =
  await import('../lib/controllers/reserveController');

const makeRes = () => ({
  send: mock(() => {}),
  status: mock(() => ({ json: mock(() => {}) })),
  json: mock(() => {}),
});
const reserveBody = () => ({
  service: 'spa',
  date: { day: '2026-01-01', hour: '10', minute: '0' },
});

describe('Given a createNewReserve function', () => {
  test('When it resolves, Then res.send should have been called', async () => {
    const res = makeRes();
    Reserve.create.mockResolvedValue({});
    Calendar.findOne.mockResolvedValue(null);
    await createNewReserve({ body: reserveBody() }, res);
    expect(res.send).toHaveBeenCalled();
  });

  test('When it rejects, Then handleError sends the error', async () => {
    const res = makeRes();
    Reserve.create.mockRejectedValue(new Error('boom'));
    await createNewReserve({ body: reserveBody() }, res);
    expect(res.status).toHaveBeenCalledWith(500);
  });
});

describe('Given a getReserves function', () => {
  test('When it resolves, Then res.send should have been called', async () => {
    const res = makeRes();
    Reserve.find.mockResolvedValue({});
    await getReserves({ body: {}, query: { reserveId: '' } }, res);
    expect(res.send).toHaveBeenCalled();
  });

  test('When authorized, Then verify should have been called', async () => {
    const res = makeRes();
    Reserve.find.mockResolvedValue({});
    getReservesAuthorized(
      { body: { userEmail: 'a@b.c' }, headers: { authorization: 'token' } },
      res,
    );
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(verify).toHaveBeenCalled();
    expect(res.send).toHaveBeenCalled();
  });

  test('When it rejects, Then handleError sends the error', async () => {
    const res = makeRes();
    Reserve.find.mockRejectedValue(new Error('boom'));
    await getReserves({ body: {}, query: { reserveId: '' } }, res);
    expect(res.status).toHaveBeenCalledWith(500);
  });
});

describe('Given a deleteReserve function', () => {
  test('When it resolves, Then res.send should have been called', async () => {
    const res = makeRes();
    Reserve.findByIdAndDelete.mockResolvedValue({ date: '2026-01-01' });
    await deleteReserve({ body: { reserveId: '1' }, query: {} }, res);
    expect(res.send).toHaveBeenCalled();
  });

  test('When it rejects, Then handleError sends the error', async () => {
    const res = makeRes();
    Reserve.findByIdAndDelete.mockRejectedValue(new Error('boom'));
    await deleteReserve({ body: { reserveId: '1' }, query: {} }, res);
    expect(res.status).toHaveBeenCalledWith(500);
  });
});

describe('Given an updateReserve function', () => {
  test('When it resolves, Then res.send should have been called', async () => {
    const res = makeRes();
    Reserve.findByIdAndUpdate.mockResolvedValue({});
    await updateReserve({ body: { reserveId: '1', date: {} }, query: {} }, res);
    expect(res.send).toHaveBeenCalled();
  });

  test('When it rejects, Then handleError sends the error', async () => {
    const res = makeRes();
    Reserve.findByIdAndUpdate.mockRejectedValue(new Error('boom'));
    await updateReserve({ body: { reserveId: '1', date: {} }, query: {} }, res);
    expect(res.status).toHaveBeenCalledWith(500);
  });
});

import { describe, test, expect, mock } from 'bun:test';

const User = {
  create: mock(async () => ({})),
  findOne: mock(async () => null),
  findByIdAndUpdate: mock(async () => ({ email: 'a@b.c', name: 'Andy' })),
};
mock.module('../models/userModel', () => ({ default: User }));
mock.module('bcrypt', () => ({
  default: {
    hash: mock((password, rounds, callback) => callback(null, 'hashed')),
    compare: mock((password, hash, callback) => callback(null, true)),
  },
}));

const { createNewUser, login, updateUser } = await import('../lib/controllers/userController');

const makeRes = () => ({
  send: mock(() => {}),
  status: mock(() => {}),
  json: mock(() => {}),
  setHeader: mock(() => {}),
});

describe('Given a createNewUser function', () => {
  test('When the user does not exist, Then res.send should have been called', async () => {
    const res = makeRes();
    User.findOne.mockResolvedValue(null);
    User.create.mockResolvedValue({});
    await createNewUser({ body: { email: 'asda', password: 'secret' } }, res);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(res.send).toHaveBeenCalled();
  });

  test('When the user already exists, Then it says so', async () => {
    const res = makeRes();
    User.findOne.mockResolvedValue(true);
    await createNewUser({ body: { email: 'asda' } }, res);
    expect(res.status).toHaveBeenCalledWith(409);
    expect(res.send).toHaveBeenCalledWith('Ya existe un usuario con ese email');
  });

  test('When it rejects, Then handleError sends the error', async () => {
    const res = makeRes();
    User.findOne.mockRejectedValue(new Error('boom'));
    await createNewUser({ body: { email: 'asda' } }, res);
    expect(res.status).toHaveBeenCalledWith(500);
  });
});

describe('Given a login function', () => {
  test('When it resolves, Then res.json should have been called', async () => {
    const res = makeRes();
    User.findOne.mockResolvedValue({
      name: 'Andy',
      email: 'a@b.c',
      image: '',
      description: '',
      gender: '',
    });
    await login({ body: { email: 'a@b.c' } }, res);
    expect(res.json).toHaveBeenCalled();
  });

  test('When it rejects, Then handleError sends the error', async () => {
    const res = makeRes();
    User.findOne.mockRejectedValue(new Error('boom'));
    await login({ body: { email: 'a@b.c' } }, res);
    expect(res.status).toHaveBeenCalledWith(500);
  });
});

describe('Given an updateUser function', () => {
  test('When it resolves, Then res.send should have been called', async () => {
    const res = makeRes();
    User.findOne.mockResolvedValue({ _id: '1' });
    User.findByIdAndUpdate.mockResolvedValue({ email: 'a@b.c', name: 'Andy' });
    await updateUser({ query: { userId: '' }, body: { email: 'a@b.c' } }, res);
    expect(res.send).toHaveBeenCalled();
  });

  test('When it rejects, Then handleError sends the error', async () => {
    const res = makeRes();
    User.findOne.mockRejectedValue(new Error('boom'));
    await updateUser({ query: { userId: '' }, body: { email: 'a@b.c' } }, res);
    expect(res.status).toHaveBeenCalledWith(500);
  });
});

import { validateTransferRequest } from '../src/services/validation/validator';

const mockResponse = () => {
  const res: any = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe('validateTransferRequest', () => {
  it('accepts valid transfer payload and calls next', () => {
    const req: any = { body: { account_from: 'a-1', account_to: 'a-2', amount: 10.25 } };
    const res = mockResponse();
    const next = jest.fn();

    validateTransferRequest(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(res.status).not.toHaveBeenCalled();
  });

  it('rejects non-positive amount', () => {
    const req: any = { body: { account_from: 'a-1', account_to: 'a-2', amount: -1 } };
    const res = mockResponse();
    const next = jest.fn();

    validateTransferRequest(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
      error: 'Validation Failed',
      errors: expect.objectContaining({ amount: ['Amount must be greater than zero'] })
    }));
    expect(next).not.toHaveBeenCalled();
  });

  it('rejects amount provided as a string', () => {
    const req: any = { body: { account_from: 'a-1', account_to: 'a-2', amount: '10' } };
    const res = mockResponse();
    const next = jest.fn();

    validateTransferRequest(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();
  });
});

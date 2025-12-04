export default (err: string, code = 500) => {
  const error = new Error(err) as Error & { statusCode: number };
  error.statusCode = code;
  throw error;
};

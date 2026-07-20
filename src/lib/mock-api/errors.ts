export class MockApiError extends Error {
  constructor(
    message: string,
    public readonly code = "MOCK_API_ERROR",
  ) {
    super(message);
    this.name = "MockApiError";
  }
}

export function maybeMockError(rate = 0): void {
  if (Math.random() < rate) {
    throw new MockApiError("Simulated request failure.");
  }
}

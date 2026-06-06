type RequestBody = Record<string, unknown>;

export class ApiService {
  constructor(
    private readonly baseUrl = 'http://localhost:4900',
    private readonly token?: string,
  ) {}

  register(body: RequestBody) {
    return this.post('/auth/register', body);
  }

  login(body: RequestBody) {
    return this.post('/auth/login', body);
  }

  properties(query = '') {
    return this.get(`/properties${query}`);
  }

  property(id: string) {
    return this.get(`/properties/${id}`);
  }

  search(query: string) {
    return this.get(`/properties/search${query}`);
  }

  favorite(propertyId: string) {
    return this.post(`/properties/${propertyId}/favorite`, {});
  }

  favorites() {
    return this.get('/favorites');
  }

  inquiry(body: RequestBody) {
    return this.post('/inquiries', body);
  }

  agent(id: string) {
    return this.get(`/agents/${id}`);
  }

  propertyTypes() {
    return this.get('/property-types');
  }

  private async get(path: string) {
    const response = await fetch(`${this.baseUrl}${path}`, {
      headers: this.headers(),
    });
    return this.decode(response);
  }

  private async post(path: string, body: RequestBody) {
    const response = await fetch(`${this.baseUrl}${path}`, {
      method: 'POST',
      headers: this.headers(),
      body: JSON.stringify(body),
    });
    return this.decode(response);
  }

  private headers() {
    return {
      'Content-Type': 'application/json',
      ...(this.token ? {Authorization: `Bearer ${this.token}`} : {}),
    };
  }

  private async decode(response: Response) {
    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.message ?? 'Request failed');
    }
    return payload;
  }
}

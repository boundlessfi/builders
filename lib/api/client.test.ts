import { afterEach, describe, expect, it, vi } from 'vitest';

import { ApiError, apiFetch } from '@/lib/api/client';

describe('apiFetch', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('unwraps data on a successful API envelope and normalizes the request path', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          success: true,
          message: 'OK',
          data: { items: ['alice', 'bob'], total: 2 },
          meta: {
            timestamp: '2026-04-01T00:00:00.000Z',
            requestId: 'req-123',
          },
        }),
        {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }
      )
    );
    vi.stubGlobal('fetch', fetchMock);

    const result = await apiFetch<{ items: string[]; total: number }>(
      'users/directory?limit=2',
      {
        headers: { 'X-Custom': 'boundless' },
      }
    );

    expect(result).toEqual({ items: ['alice', 'bob'], total: 2 });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(
      'https://stage-api.boundlessfi.xyz/api/users/directory?limit=2',
      expect.objectContaining({
        headers: {
          Accept: 'application/json',
          'X-Custom': 'boundless',
        },
      })
    );
  });

  it('accepts paths that already start with a leading slash', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          success: true,
          message: 'OK',
          data: { healthy: true },
          meta: {
            timestamp: '2026-04-01T00:00:00.000Z',
            requestId: 'req-124',
          },
        }),
        { status: 200 }
      )
    );
    vi.stubGlobal('fetch', fetchMock);

    await expect(apiFetch<{ healthy: boolean }>('/health')).resolves.toEqual({
      healthy: true,
    });
    expect(fetchMock).toHaveBeenCalledWith(
      'https://stage-api.boundlessfi.xyz/api/health',
      expect.any(Object)
    );
  });

  it('throws ApiError with envelope details and requestId on a structured API error', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          success: false,
          message: ['limit must not be less than 1', 'sort must be valid'],
          errors: [{ field: 'limit', message: 'must be positive' }],
          meta: {
            timestamp: '2026-04-01T00:00:00.000Z',
            requestId: 'req-err-400',
          },
        }),
        { status: 400 }
      )
    );
    vi.stubGlobal('fetch', fetchMock);

    await expect(apiFetch('/users/directory?limit=0')).rejects.toMatchObject({
      name: 'ApiError',
      message: 'limit must not be less than 1, sort must be valid',
      status: 400,
      url: 'https://stage-api.boundlessfi.xyz/api/users/directory?limit=0',
      details: [{ field: 'limit', message: 'must be positive' }],
      requestId: 'req-err-400',
    });
  });

  it('throws ApiError with a string envelope message when a single message is returned', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          success: false,
          message: 'Builder not found',
          meta: {
            timestamp: '2026-04-01T00:00:00.000Z',
            requestId: 'req-err-404',
          },
        }),
        { status: 404 }
      )
    );
    vi.stubGlobal('fetch', fetchMock);

    let caught: unknown;
    try {
      await apiFetch('/users/unknown');
    } catch (error) {
      caught = error;
    }

    expect(caught).toBeInstanceOf(ApiError);
    expect(caught).toMatchObject({
      message: 'Builder not found',
      status: 404,
      details: [],
      requestId: 'req-err-404',
    });
  });

  it('handles non-JSON bodies on both error and 200 responses', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response('<html>502 Bad Gateway</html>', {
          status: 502,
          headers: { 'Content-Type': 'text/html' },
        })
      )
      .mockResolvedValueOnce(
        new Response('not valid json', {
          status: 200,
          headers: { 'Content-Type': 'text/plain' },
        })
      );
    vi.stubGlobal('fetch', fetchMock);

    await expect(apiFetch('/users/directory')).rejects.toMatchObject({
      name: 'ApiError',
      message: 'Request to /users/directory failed with 502.',
      status: 502,
      url: 'https://stage-api.boundlessfi.xyz/api/users/directory',
      details: [],
      requestId: undefined,
    });

    await expect(apiFetch('/users/directory')).rejects.toMatchObject({
      name: 'ApiError',
      message: 'Response from /users/directory was not a valid API envelope.',
      status: 200,
      url: 'https://stage-api.boundlessfi.xyz/api/users/directory',
    });
  });

  it('throws ApiError when a 200 response does not match the success envelope shape', async () => {
    const wrongShapes = [
      '',
      JSON.stringify({ items: [] }),
      JSON.stringify({ success: true, message: 'Missing data field' }),
      JSON.stringify({
        success: false,
        message: 'Marked failed with 200 status',
      }),
      JSON.stringify(['unexpected', 'array']),
    ];

    const fetchMock = vi.fn();
    for (const payload of wrongShapes) {
      fetchMock.mockResolvedValueOnce(new Response(payload, { status: 200 }));
    }
    vi.stubGlobal('fetch', fetchMock);

    for (let i = 0; i < wrongShapes.length; i += 1) {
      await expect(apiFetch('/projects')).rejects.toMatchObject({
        name: 'ApiError',
        message: 'Response from /projects was not a valid API envelope.',
        status: 200,
        url: 'https://stage-api.boundlessfi.xyz/api/projects',
      });
    }
  });
});

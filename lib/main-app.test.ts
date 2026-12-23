import { describe, expect, it } from 'vitest';

import { mainAppUrl, profileUrl, projectUrl } from '@/lib/main-app';

describe('mainAppUrl', () => {
  it('prepends the main Boundless app origin when the path has a leading slash', () => {
    expect(mainAppUrl('/projects')).toBe('https://boundlessfi.xyz/projects');
    expect(mainAppUrl('/')).toBe('https://boundlessfi.xyz/');
  });

  it('normalizes paths passed without a leading slash', () => {
    expect(mainAppUrl('profile/jane')).toBe(
      'https://boundlessfi.xyz/profile/jane'
    );
    expect(mainAppUrl('')).toBe('https://boundlessfi.xyz/');
  });
});

describe('profileUrl', () => {
  it('builds a public builder profile URL on the main app', () => {
    expect(profileUrl('ada-lovelace')).toBe(
      'https://boundlessfi.xyz/profile/ada-lovelace'
    );
  });

  it('URL-encodes usernames with spaces, reserved characters, and non-ASCII characters', () => {
    expect(profileUrl('jane doe/dev?tab=bio#top')).toBe(
      'https://boundlessfi.xyz/profile/jane%20doe%2Fdev%3Ftab%3Dbio%23top'
    );
    expect(profileUrl('alíce+bob@stellar')).toBe(
      'https://boundlessfi.xyz/profile/al%C3%ADce%2Bbob%40stellar'
    );
  });
});

describe('projectUrl', () => {
  it('builds a public project URL on the main app', () => {
    expect(projectUrl('boundless-escrow')).toBe(
      'https://boundlessfi.xyz/projects/boundless-escrow'
    );
  });

  it('URL-encodes project slugs containing special characters', () => {
    expect(projectUrl('stellar pay/v2 & sdk#1')).toBe(
      'https://boundlessfi.xyz/projects/stellar%20pay%2Fv2%20%26%20sdk%231'
    );
  });
});

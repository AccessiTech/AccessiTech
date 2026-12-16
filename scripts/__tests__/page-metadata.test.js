import { describe, expect, it } from 'vitest';
import homeMetadata from '../../src/App/meta';
import aboutMetadata from '../../src/pages/About/meta';
import contactMetadata from '../../src/pages/Contact/meta';

describe('static page metadata', () => {
  it('introduces conor and his availability in homepage metadata', () => {
    expect(homeMetadata.title).toContain('conor kelly');
    expect(homeMetadata.description).toContain('full-time opportunities and contract work');
    expect(homeMetadata.canonical).toBe('https://www.accessi.tech/');
  });
  it.each([
    ['/about', aboutMetadata],
    ['/contact', contactMetadata],
  ])('uses page-specific metadata for %s', (route, metadata) => {
    expect(metadata.canonical).toBe(`https://www.accessi.tech${route}`);
    expect(metadata.title).not.toBe('AccessiTech | Home');
    expect(metadata.description).toBeTruthy();
  });

  it('describes conor as a practitioner and welcomes both kinds of work', () => {
    expect(aboutMetadata.description).toContain('digital accessibility specialist');
    expect(contactMetadata.description).toContain('full-time opportunities');
    expect(contactMetadata.description).toContain('contract work');
  });
});

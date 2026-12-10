import fs from 'node:fs';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {describe, expect, it} from 'vitest';
import {assertMainSurface, assertPublicRepositorySurface, assertPublicReadmeProjection} from '../scripts/hybrid-release-boundary.mjs';

const policy = JSON.parse(fs.readFileSync('scripts/public-readme-policy.json', 'utf8'));
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const baseline = execFileSync('git', ['show', `${policy.baseCommit}:README.md`]);
const candidate = fs.readFileSync('README.md');
const sha = (bytes: Buffer) => crypto.createHash('sha256').update(bytes).digest('hex');
const blob = (bytes: Buffer) => crypto.createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
const forge = (changed: Buffer) => ({...policy, repositorySha256: sha(changed), repositoryReadmeGitBlob: blob(changed)});

describe('public Git README and immutable package boundary', () => {
  it('admits exactly the current-version token change and the reviewed edits against the owner baseline', () => {
    const main = execFileSync('git', ['show', 'origin/main:README.md']);
    expect(assertPublicReadmeProjection(baseline, candidate, policy, main, pkg.version).status).toBe('VERIFIED');
    expect(policy.versionCorrection.to).toBe(pkg.version);
    let restored = candidate.toString();
    for (const edit of [...policy.edits].reverse()) restored = restored.replace(edit.after, edit.before);
    restored = restored.replace(policy.versionCorrection.after, policy.versionCorrection.before);
    expect(Buffer.from(restored).equals(baseline)).toBe(true);
  });

  it.each(['before', 'after'])('admits main %s the protected README merge', state => {
    expect(assertPublicReadmeProjection(baseline, candidate, policy, state === 'before' ? baseline : candidate, pkg.version).status).toBe('VERIFIED');
  });

  it('retains the unchanged strict npm policy and rejects the Git README as package bytes', () => {
    expect(assertPublicRepositorySurface(process.cwd()).status).toBe('VERIFIED');
    expect(sha(fs.readFileSync('scripts/hybrid-release-files.json'))).toBe('511c0eaede7627e27b257f7dc675570c08ff32c94e0241f5efa9f7da88455c23');
    expect(policy.frozenPackageSha256).toBe('05e0b15b2967a0dc0d22107a72e97f0898f7792e1a714e555ba7f00a6c1b5756');
    expect(() => assertMainSurface(process.cwd())).toThrow('unreviewed publication bytes: README.md');
  });

  it.each(['\n', '\nUnreviewed claim.\n'])('rejects extra owner-byte edits even with a matching proposed digest: %j', suffix => {
    const changed = Buffer.concat([candidate, Buffer.from(suffix)]);
    expect(() => assertPublicReadmeProjection(baseline, changed, forge(changed), baseline, pkg.version)).toThrow('only the reviewed version token correction');
  });

  it('rejects a wrong version instead of the authorized successor', () => {
    const changed = Buffer.from(candidate.toString().replace(policy.versionCorrection.after, policy.versionCorrection.after.replace(pkg.version, '0.1.41')));
    expect(() => assertPublicReadmeProjection(baseline, changed, policy, baseline, pkg.version)).toThrow('only the reviewed version token correction');
  });

  it('rejects a policy whose target is not the package version being released', () => {
    expect(() => assertPublicReadmeProjection(baseline, candidate, policy, baseline, '0.1.39')).toThrow('invalid public README version correction');
  });

  it('rejects the previous README and a version-string-only change, even with matching proposed digests', () => {
    expect(() => assertPublicReadmeProjection(baseline, baseline, forge(baseline), baseline, pkg.version)).toThrow('only the reviewed version token correction');
    const tokenOnly = Buffer.from(baseline.toString().replace(policy.versionCorrection.before, policy.versionCorrection.after));
    expect(() => assertPublicReadmeProjection(baseline, tokenOnly, forge(tokenOnly), baseline, pkg.version)).toThrow('only the reviewed version token correction');
  });

  it('rejects an edited release summary even with a matching proposed digest', () => {
    const changed = Buffer.from(candidate.toString().replace('Sustainable incremental builds.**', 'Sustainable incremental builds.** Unreviewed claim.'));
    expect(changed.equals(candidate)).toBe(false);
    expect(() => assertPublicReadmeProjection(baseline, changed, forge(changed), baseline, pkg.version)).toThrow('only the reviewed version token correction');
  });

  it('rejects a reviewed edit whose text no longer matches its pinned digest', () => {
    const edits = policy.edits.map((edit: {after: string}, i: number) => i === 0 ? {...edit, after: `${edit.after}Unreviewed claim.\n`} : edit);
    expect(() => assertPublicReadmeProjection(baseline, candidate, {...policy, edits}, baseline, pkg.version)).toThrow('invalid public README release summary');
  });

  it('rejects a duplicate version anchor rather than changing multiple occurrences', () => {
    const changed = Buffer.concat([baseline, Buffer.from(policy.versionCorrection.before)]);
    const forged = {...policy, baseSha256: sha(changed), baseReadmeGitBlob: blob(changed)};
    expect(() => assertPublicReadmeProjection(changed, candidate, forged, changed, pkg.version)).toThrow('anchor must occur exactly once');
  });

  it('fails closed when current main contains another owner edit', () => {
    const moved = Buffer.concat([baseline, Buffer.from('\nOwner update.\n')]);
    expect(() => assertPublicReadmeProjection(baseline, candidate, policy, moved, pkg.version)).toThrow('current public main README moved');
  });
});

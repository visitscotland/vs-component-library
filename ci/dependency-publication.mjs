import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// This helper runs in safe-outputs.steps, after trusted checkout and artifact
// download. It uses only built-ins: the publisher does not install dependencies.
export function preparePublication(reportRoot, outputPath) {
    const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
    const validation = read(resolve(reportRoot, 'validation.json'));
    assert.equal(validation.passed, true, 'Publication requires successful host validation');
    assert.equal(validation.reviewAccepted, true, 'Publication requires an accepted immutable review');
    assert.ok(validation.changed.length > 0, 'A no-op must not enter PR publication');
    assert.ok(validation.branch, 'Publication requires the host-prepared branch');
    const output = read(outputPath);
    assert.deepEqual(output.errors || [], [], 'Agent output contains errors');
    assert.equal(output.items.length, 1);
    const item = output.items[0];
    assert.equal(item.type, 'create_pull_request');
    assert.equal(item.title, 'Dependency security and pin refresh');
    assert.equal(item.branch, validation.branch);
    assert.equal(item.body, 'host-validated-report', 'Reviewer must request the host report, not supply PR prose');
    item.body = readFileSync(resolve(reportRoot, 'pr-body.md'), 'utf8');
    assert.ok(item.body.trim(), 'The host report must not be empty');
    // Replace only prose in the exact output file consumed by the PR handler.
    writeFileSync(outputPath, JSON.stringify(output, null, 2));
    return output;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    preparePublication(process.argv[2], process.argv[3]);
}

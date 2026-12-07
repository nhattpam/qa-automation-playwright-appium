import Ajv from 'ajv';
import { readdirSync, readFileSync } from 'fs';
import path from 'path';

// Loads every *.schema.json once, keyed by file name, so schemas can $ref each other.
const ajv = new Ajv({ allErrors: true });
const schemaDir = path.join(__dirname, 'schemas');
for (const file of readdirSync(schemaDir).filter((f) => f.endsWith('.schema.json'))) {
  ajv.addSchema(JSON.parse(readFileSync(path.join(schemaDir, file), 'utf-8')), file);
}

export function validateSchema(schemaName: string, body: unknown): void {
  const validate = ajv.getSchema(`${schemaName}.schema.json`);
  if (!validate) throw new Error(`Unknown schema: ${schemaName}`);
  if (!validate(body)) {
    throw new Error(`Response does not match ${schemaName} schema:\n${ajv.errorsText(validate.errors, { separator: '\n' })}`);
  }
}

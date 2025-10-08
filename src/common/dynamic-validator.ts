/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { BadRequestException } from '@nestjs/common';

export type SchemaType = 'string' | 'number' | 'boolean' | 'numericString';
export type Schema = Record<string, SchemaType>;

export function validatePayload(payload: any, schema: Schema) {
  const missing: string[] = [];
  const wrong: string[] = [];

  for (const [key, type] of Object.entries(schema)) {
    if (!(key in payload)) {
      missing.push(key);
      continue;
    }

    const val = payload[key];

    if (type === 'string') {
      if (typeof val !== 'string') wrong.push(`${key} should be string`);
    } else if (type === 'number') {
      if (typeof val !== 'number') wrong.push(`${key} should be number`);
    } else if (type === 'boolean') {
      if (typeof val !== 'boolean') wrong.push(`${key} should be boolean`);
    } else if (type === 'numericString') {
      if (typeof val !== 'string' || val.trim() === '' || isNaN(Number(val))) {
        wrong.push(`${key} should be string numeric`);
      }
    }
  }

  if (missing.length || wrong.length) {
    const messages: string[] = [];
    if (missing.length) messages.push(`Missing fields: ${missing.join(', ')}`);
    if (wrong.length) messages.push(`Type errors: ${wrong.join('; ')}`);
    throw new BadRequestException(messages.join(' | '));
  }

  return true;
}

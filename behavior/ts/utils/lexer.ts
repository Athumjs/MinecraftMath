import { keywords } from "./tokens/keywords";
import { operators } from "./tokens/operators";

export interface Tokens {
  type: string;
  value: string;
}

export function lexer(arg: string, isVars: boolean): Tokens[] {
  const tokens: Tokens[] = [];
  let index = 0;

  while (index < arg.length) {
    const token = arg[index];

    if (/\s/.test(token)) {
      index++;
      continue;
    }

    if (token === "=" && isVars) {
      index++;

      tokens.push({
        type: "ASSIGN",
        value: token,
      });

      continue;
    }

    if (token === ";" && isVars) {
      index++;

      tokens.push({
        type: "END",
        value: token,
      });

      continue;
    }

    if (token === ",") {
      index++;

      tokens.push({
        type: "COMMA",
        value: token,
      });

      continue;
    }

    if (/[a-zA-Z_]/.test(token)) {
      const start = index;
      while (arg[index] && /[a-zA-Z0-9_\.]/.test(arg[index])) index++;
      const value = arg.slice(start, index);

      if (keywords[value]) {
        tokens.push({
          type: keywords[value],
          value,
        });
      } else {
        tokens.push({
          type: "IDENTIFIER",
          value,
        });
      }

      continue;
    }

    if (/\d/.test(token)) {
      const start = index;
      while (arg[index] && /[0-9\.]/.test(arg[index])) index++;
      const value = arg.slice(start, index);

      tokens.push({
        type: "NUMBER",
        value,
      });

      continue;
    }

    if (operators[token]) {
      index++;

      tokens.push({
        type: operators[token],
        value: token,
      });

      continue;
    }

    throw new Error(`'${token}'§c Unexpected or invalid token.`);
  }

  return tokens;
}

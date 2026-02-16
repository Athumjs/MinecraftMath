import { evaluator } from "../../utils/evaluator";
import { lexer } from "../../utils/lexer";
import { parser } from "../../utils/parser/parser";
import { Variable } from "./math";

export function mathFunc(arg: string, variables: Record<string, Variable>) {
  const tokens = lexer(arg, false);

  const ast = parser(tokens, false);

  return evaluator(ast, variables);
}

import { evaluator } from "../../utils/evaluator";
import { lexer } from "../../utils/lexer";
import { parser } from "../../utils/parser/parser";
import { Variable } from "./math";

export function varsFunc(arg: string, variables: Record<string, Variable>) {
  const tokens = lexer(arg, true);

  const ast = parser(tokens, true);

  evaluator(ast, variables);
}

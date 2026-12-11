function hasMultipleStatements(statements) {
  if (statements.length > 1) return true;
  const [statement] = statements;
  return statement?.type === "BlockStatement" && hasMultipleStatements(statement.body);
}

export default {
  meta: { name: "local" },
  rules: {
    "single-statement-switch-case": {
      create(context) {
        return {
          SwitchCase(node) {
            if (hasMultipleStatements(node.consequent)) {
              context.report({ node, message: "Use at most one statement per switch branch." });
            }
          },
        };
      },
    },
    "no-let": {
      create(context) {
        return {
          VariableDeclaration(node) {
            if (node.kind === "let" && node.parent?.type !== "ForStatement") {
              context.report({ node, message: "Use const instead of let." });
            }
          },
        };
      },
    },
  },
};

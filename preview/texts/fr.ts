export default import.meta.glob<{
  readonly default: Readonly<Record<string, unknown>>;
}>("./fr/**/*.ts");

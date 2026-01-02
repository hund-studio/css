const css = (...classNames: (string | number | boolean | null | undefined)[]) =>
  classNames.flatMap((i) => (!!i ? [i] : [])).join(" ");

export default css;

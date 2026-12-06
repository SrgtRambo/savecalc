// Next 15.5's generated next-env.d.ts only declares image modules, not
// global CSS imports. This declaration covers side-effect CSS imports.
declare module "*.css" {
  const content: Record<string, string>;
  export default content;
}

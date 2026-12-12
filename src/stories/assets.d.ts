/** An image a story imports: Vite serves it, and gives its address. */
declare module "*.svg" {
  const src: string;
  export default src;
}

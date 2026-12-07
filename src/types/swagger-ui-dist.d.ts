declare module 'swagger-ui-dist' {
  const swaggerUiDist: {
    getAbsoluteFSPath: () => string;
    absolutePath: () => string;
  };
  export default swaggerUiDist;
}

declare module 'react-test-renderer' {
  export const act: (callback: () => void | Promise<void>) => Promise<void>;
  export const create: (element: React.ReactElement) => {
    root: {
      findAll: (predicate: (node: { props: Record<string, unknown> }) => boolean) => Array<{ props: Record<string, unknown> }>;
      findAllByType: (type: unknown) => Array<{ props: Record<string, unknown> }>;
    };
    update: (element: React.ReactElement) => void;
  };
}

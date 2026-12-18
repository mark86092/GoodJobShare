import React from 'react';

import FetchBox from 'utils/fetchBox';

import PageBoxesRenderer, {
  PageBoxesRendererProps,
  PageData,
} from './PageBoxesRenderer';

type PageBoxRendererProps<T extends PageData> = Omit<
  PageBoxesRendererProps<T, []>,
  'boxes' | 'render'
> & {
  box: FetchBox<T | null>;
  render: (data: T) => React.ReactNode;
};

const PageBoxRenderer = <T extends PageData>({
  box,
  render,
  ...props
}: PageBoxRendererProps<T>): React.ReactNode => (
  <PageBoxesRenderer<T, []>
    {...props}
    boxes={[box]}
    render={([data]): React.ReactNode => render(data)}
  />
);

export default PageBoxRenderer;

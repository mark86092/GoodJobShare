import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';

import { PageType, TabType } from 'constants/companyJobTitle';
import FetchBox, { getError, getFetched, toFetching } from 'utils/fetchBox';

import PageBoxesRenderer from './PageBoxesRenderer';

type Page = { name: string; count: number };

const renderPage = (
  boxes: [FetchBox<Page | null>, FetchBox<number>, FetchBox<string | null>],
): void => {
  render(
    <MemoryRouter>
      <PageBoxesRenderer<Page, [number, string | null]>
        pageType={PageType.COMPANY}
        pageName="良興"
        tabType={TabType.GENDER_FRIENDLY}
        boxes={boxes}
        render={([page, extra, maybe]): React.ReactNode => (
          <div data-testid="content">
            {JSON.stringify({ page, extra, maybe })}
          </div>
        )}
      />
    </MemoryRouter>,
  );
};

const page = getFetched<Page | null>({ name: '良興', count: 1 });

describe('PageBoxesRenderer', () => {
  it('全部抓到才 render，並依序傳入各 box 的資料', () => {
    renderPage([page, getFetched(2), getFetched(null)]);

    expect(screen.getByTestId('content')).toHaveTextContent(
      JSON.stringify({
        page: { name: '良興', count: 1 },
        extra: 2,
        maybe: null,
      }),
    );
  });

  it('其餘 box 還在抓時不 render', () => {
    renderPage([page, toFetching(), getFetched(null)]);

    expect(screen.queryByTestId('content')).not.toBeInTheDocument();
  });

  it('其餘 box 失敗時不 render', () => {
    renderPage([page, getFetched(2), getError(new Error('x'))]);

    expect(screen.queryByTestId('content')).not.toBeInTheDocument();
  });
});

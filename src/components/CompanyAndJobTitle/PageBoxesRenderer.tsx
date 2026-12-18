import React from 'react';
import { useLocation } from 'react-router-dom';

import NotFoundStatus from 'common/routing/NotFound';
import Redirect from 'common/routing/Redirect';
import { BoxesRenderer } from 'common/StatusRenderer';
import {
  PageType,
  replacePageNameInPath,
  TabType,
} from 'constants/companyJobTitle';
import FetchBox from 'utils/fetchBox';

import EmptyView from './EmptyView';

export interface PageData {
  name: string;
}

export type PageBoxesRendererProps<P extends PageData, R extends unknown[]> = {
  pageName: string;
  pageType: PageType;
  tabType: TabType;
  // 第一個 box 決定頁面存在與否（null → 404、名稱不符 → redirect），其餘一起等
  boxes: [
    FetchBox<P | null>,
    ...{
      [K in keyof R]: FetchBox<R[K]>;
    },
  ];
  render: (data: [P, ...R]) => React.ReactNode;
};

const PageBoxesRenderer = <P extends PageData, R extends unknown[]>({
  pageName,
  pageType,
  tabType,
  boxes,
  render,
}: PageBoxesRendererProps<P, R>): React.ReactNode => {
  const { pathname } = useLocation();

  /* 處理
   * 1. 當 fetching                   --> 應顯示 Loading (目前由 BoxesRenderer 處理)
   * 2. 當 box.data === null          --> 應顯示 NotFoundStatus (後端無公司)
   * 3. 當 box.data.name !== pageName --> 應 Redirect (done)
   * 4. 當 box.data.dataCount === 0   --> 應顯示 NotFoundStatus (後端無資料)
   * 5. 當 box.data.資料 === []       --> 應顯示 NotFoundStatus (通常是 pagination 超出範圍) (交給 render 處理)
   */
  return (
    <BoxesRenderer<[P | null, ...R]>
      boxes={boxes}
      render={([pageData, ...rest]): React.ReactNode => {
        if (!pageData) {
          return (
            <NotFoundStatus status={404}>
              <EmptyView pageName={pageName} tabType={tabType} />
            </NotFoundStatus>
          );
        }
        if (pageData.name !== pageName) {
          const path = replacePageNameInPath({
            pathname,
            pageType,
            pageName: pageData.name,
          });
          return <Redirect to={path} />;
        }
        return render([pageData, ...rest]);
      }}
    />
  );
};

export default PageBoxesRenderer;

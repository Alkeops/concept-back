import { MF_NAME } from '@/shared/base.constants';
import { Table as AntdTable, TableProps } from 'antd';
import styled from 'styled-components';

export const Table = <T extends Record<string, any>>(props: TableProps<T>) => {
  return <StyledTable {...props} />;
};

const StyledTable = styled(AntdTable)<any>`
  && {
    .${MF_NAME}-table-thead {
      .${MF_NAME}-table-cell {
        font-weight: 600;
        font-size: 14px;
      }
    }
    .${MF_NAME}-table-cell {
      background: white;
      border: none;
      color: var(--clr-ink-weak);
      padding: 16px 8px;
      &::before {
        display: none;
      }
      @media (min-width: 1440px) {
        padding: 16px;
      }
    }
    .${MF_NAME}-table-row {
      .${MF_NAME}-table-cell {
        border-bottom: 1px solid var(--clr-line-border);
      }
    }
    .${MF_NAME}-table-cell-fix-left {
      background: white !important;
      z-index: 1;
      position: sticky;
    }
    .${MF_NAME}-table-thead .${MF_NAME}-table-cell-fix-left {
      background: white !important;
      z-index: 2;
    }
    .${MF_NAME}-table-cell-scrollbar {
      display: none;
    }
  }
`;

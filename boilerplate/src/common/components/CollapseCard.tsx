import { FC, useEffect, useState, ReactNode } from 'react';
import { Button, Collapse } from 'antd';
import { DownOutlined, SettingOutlined } from '@ant-design/icons';
import { LabeledValue } from './LabeledValue';
import styled, { css } from 'styled-components';
import { CollapseProps } from 'antd';
import { MF_NAME } from '@/shared/base.constants';

export type THeaderItem = {
  label: string;
  value: string;
};

export type TCollapseCardProps = {
  header: {
    category: string;
    title: string;
    subtitle: string;
    position?: 'start' | 'end';
    items?: THeaderItem[];
  };
  headerComponent?: ReactNode;
  children: ReactNode;
  className?: string;
  active?: boolean;
  onChange?: (open: boolean) => void;
  handleExtra?: () => void;
  antdCollapseProps?: CollapseProps;
};

export const CollapseCard: FC<TCollapseCardProps> = ({
  active,
  antdCollapseProps,
  children,
  className,
  header,
  headerComponent,
  handleExtra,
  onChange
}) => {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (active !== undefined) setOpen(active);
  }, [active]);

  const handleChange = () => {
    onChange?.(!open);
    setOpen(!open);
  };

  return (
    <StyledCollapse
      isOpen={open}
      collapsible="header"
      activeKey={open ? '1' : '0'}
      onChange={handleChange}
      className={className}
      ghost
      expandIconPosition="end"
      expandIcon={() => (
        <StyledIcon
          $isOpen={open}
          onClick={(e) => {
            e.stopPropagation();
            handleChange();
          }}
        />
      )}
      {...antdCollapseProps}
      items={[
        {
          key: '1',
          label: (
            <HeaderWrapper>
              <HeaderTitle>
                <HeaderCategory>{header.category}</HeaderCategory>
                <HeaderTitleText>{header.title}</HeaderTitleText>
                <HeaderSubtitle>{header.subtitle}</HeaderSubtitle>
              </HeaderTitle>
              <HeaderContent style={{ justifyContent: `flex-${header.position || 'end'}` }}>
                {headerComponent ||
                  (header.items
                    ? header.items.map(({ label, value }, i) => <LabeledValue label={label} value={value} key={i} />)
                    : null)}
              </HeaderContent>
            </HeaderWrapper>
          ),
          children: open && children,
          extra: handleExtra ? (
            <Button
              type="text"
              style={{
                marginRight: '-12px'
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleExtra();
              }}
            >
              <SettingOutlined
                style={{
                  fontSize: '1.3rem',
                  color: 'var(--clr-ink-weak)',
                  transform: 'rotate(90deg)',
                  transition: '0.3s'
                }}
              />
            </Button>
          ) : undefined
        }
      ]}
    />
  );
};

const StyledCollapse = styled(Collapse)<{ isOpen: boolean }>`
  && {
    background: var(--clr-white);
    border-radius: 0.8rem;
    border: 1px solid #e5e8eb;
    box-shadow: 0 6px 14px 0 #21222414;
    overflow: hidden;
    padding: 0;
    transition: 0.28s;

    .${MF_NAME}-collapse-header {
      align-items: center !important;
      padding: 1.5rem !important;
      width: 100%;
    }

    .${MF_NAME}-collapse-header-text {
      padding-right: 4rem;
      width: 100%;
    }

    ${({ isOpen }) =>
      isOpen &&
      `
    .${MF_NAME}-collapse-header {
      background: var(--clr-background) !important;
      border-radius: 0 !important;
    }
    
    .${MF_NAME}-collapse-content-box {
      background: var(--clr-white) !important;
      border-top: 1px solid #ECEFF3 !important;
      padding: 8px 4px !important;
    }
  `};
  }
`;

const HeaderWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 3rem;
  width: 100%;
`;

const HeaderTitle = styled.div`
  width: max-content;
  flex-direction: column;
  display: flex;
  span {
    white-space: nowrap;
  }
`;

const HeaderContent = styled.div`
  align-items: center;
  display: flex;
  gap: 2rem;
  width: 100%;
`;

const HeaderCategory = styled.span`
  color: var(--clr-ink-weak);
  font-size: 12px;
  font-weight: 600;
  @media (min-width: 1440px) {
    font-size: 13px;
  }
`;

const HeaderTitleText = styled.span`
  color: var(--clr-ink);
  font-size: 16px;
  font-weight: 700;
  @media (min-width: 1440px) {
    font-size: 17px;
  }
`;

const HeaderSubtitle = styled.span`
  color: var(--clr-ink);
  font-size: 14px;
  @media (min-width: 1440px) {
    font-size: 15px;
  }
`;

const StyledIcon = styled(DownOutlined)<{ $isOpen: boolean }>`
  && {
    cursor: pointer;
    display: grid !important;
    font-size: 0.9rem !important;
    height: 3rem !important;
    place-items: center;
    width: 3.5rem !important;
    transition: transform 0.3s;
    ${({ $isOpen }) =>
      $isOpen &&
      css`
        transform: rotate(-180deg) !important;
      `};
  }
`;

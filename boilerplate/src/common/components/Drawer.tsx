import { MF_NAME } from '@/shared/base.constants';
import { CloseOutlined } from '@ant-design/icons';
import { Button, Drawer as AntdDrawer, DrawerProps, Flex } from 'antd';
import styled from 'styled-components';

export const Drawer = ({
  title,
  children,
  containerStyle,
  ...props
}: DrawerProps & { title: string; containerStyle?: React.CSSProperties }) => {
  return (
    <StyledDrawer open={!!open} onClose={props.onClose} destroyOnClose {...props}>
      <Flex vertical style={{ overflow: 'hidden', height: '100%' }}>
        <Header align="center" justify="space-between" gap={8}>
          <Flex vertical style={{ paddingTop: '8px' }}>
            <HeaderTitle>{title}</HeaderTitle>
          </Flex>
          <StyledClose shape="circle" type="primary" onClick={props.onClose} size={'middle'}>
            <CloseOutlined />
          </StyledClose>
        </Header>
        <Container style={containerStyle}>{children}</Container>
      </Flex>
    </StyledDrawer>
  );
};

const StyledClose = styled(Button)`
  background-color: #2e2c36;
  &:hover {
    background-color: #2e2c36e1;
  }
`;
const StyledDrawer = styled(AntdDrawer)`
  && {
    .${MF_NAME}-drawer-header {
      border-bottom: none;
      justify-content: flex-end;
      display: none !important;
    }
    .${MF_NAME}-drawer-header-title {
      flex: 0;
      padding-right: 16px;
    }
    .${MF_NAME}-drawer-body {
      padding: 0;
    }
  }
`;

const Header = styled(Flex)`
  width: 100%;
  padding: 16px 16px 4px 24px;
  flex-shrink: 0;
  height: 60px;
  position: relative;
  &::before {
    content: '';
    position: absolute;
    top: calc(100% + 0px);
    left: 0;
    right: 0;
    background: white;
    z-index: 1;
    height: 16px;
  }
`;

const HeaderTitle = styled.span`
  color: var(--clr-ink-strong);
  font-size: 23px;
  font-weight: 800;
  cursor: default;
`;

const Container = styled.div`
  padding: 16px 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow: hidden;
`;

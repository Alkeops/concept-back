import { ConfigProvider, App as AppContext } from 'antd';
import { ReactQueryProvider } from '@/common/providers';
import i18nConfig from './i18n/i18n.config';
import i18n from 'i18next';
import dayjs from 'dayjs';
import { AppStyle } from './App.style';
import { Router } from './router';
import { theme } from 'turbo-wms-antd-config';
import { MF_NAME } from './shared/base.constants';
import { getLocale } from '@/utils/global.ts';
import isoWeek from 'dayjs/plugin/isoWeek';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(isoWeek);
dayjs.locale(i18n.language, { weekStart: 1 });
dayjs.extend(customParseFormat);
i18nConfig.init({ debug: false });

const customTheme = {
  ...theme,
  components: {
    ...theme.components,
    Button: { borderRadius: 12 }
  }
};

function App() {
  return (
    <ConfigProvider theme={customTheme} prefixCls={MF_NAME} locale={getLocale(i18n.language)}>
      <AppContext style={{ height: '100%', width: '100%', position: 'relative' }}>
        <AppStyle />
        <ReactQueryProvider>
          <Router />
        </ReactQueryProvider>
      </AppContext>
    </ConfigProvider>
  );
}

export default App;

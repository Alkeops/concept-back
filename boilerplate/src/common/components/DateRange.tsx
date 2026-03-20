import { useEffect, useMemo } from 'react';
import { DatePicker, Flex } from 'antd';
import styled from 'styled-components';
import dayjs, { Dayjs } from 'dayjs';
import { MF_NAME } from '@/shared/base.constants';
import { useTranslation } from 'react-i18next';

const { RangePicker } = DatePicker;

export interface Preset {
  label: string;
  value: [string, string];
}

export interface DateRangeProps {
  value?: [string | null, string | null];
  onChange: (dates: [string | null, string | null]) => void;
  presets?: Preset[];
  format?: string;
  showTime?: boolean;
  placeholder?: [string, string];
  minWidth?: number | string;
  className?: string;
  disabledPast?: boolean;
  disabledFuture?: boolean;
  minDate?: string;
  maxDate?: string;
  disabled?: boolean;
  maxDays?: number;
  allowClear?: boolean;
}

export const DateRange: React.FC<DateRangeProps> = ({
  value,
  onChange,
  presets = [],
  format = 'YYYY-MM-DD',
  showTime = false,
  placeholder = ['Start date', 'End date'],
  minWidth = 350,
  className,
  disabledPast = false,
  disabledFuture = false,
  minDate,
  maxDate,
  disabled = false,
  maxDays,
  allowClear = true
}) => {
  const { i18n } = useTranslation();

  useEffect(() => {
    dayjs.locale(i18n.language, { weekStart: 1 });
  }, [i18n.language]);

  const pickerValue = useMemo(() => {
    if (!value) return undefined;
    const [start, end] = value;
    return [start ? dayjs(start, format) : null, end ? dayjs(end, format) : null] as [Dayjs | null, Dayjs | null];
  }, [value, format]);

  const memoPresets = useMemo(
    () =>
      presets.map(({ label, value }) => ({
        label,
        value: value.map((d) => dayjs(d, format)) as [Dayjs, Dayjs]
      })),
    [presets, format]
  );

  const finalMinDate = useMemo(() => {
    if (minDate) return dayjs(minDate, format);
    if (disabledPast) return dayjs().startOf('day');
    return undefined;
  }, [minDate, disabledPast, format]);

  const finalMaxDate = useMemo(() => {
    if (maxDate) return dayjs(maxDate, format);
    if (disabledFuture) return dayjs().endOf('day');
    return undefined;
  }, [maxDate, disabledFuture, format]);

  const customDisabledDate = useMemo(() => {
    if (!maxDays) return undefined;

    return (current: Dayjs, { from }: { from?: Dayjs }) => {
      if (!from) return false;

      const maxEndDate = from.add(maxDays - 1, 'days');
      const minEndDate = from.subtract(maxDays - 1, 'days');
      return current.isAfter(maxEndDate, 'day') || current.isBefore(minEndDate, 'day');
    };
  }, [maxDays]);

  return (
    <Flex vertical gap={8} className={className}>
      <StyledRangePicker
        disabled={disabled}
        presets={memoPresets}
        minDate={finalMinDate}
        maxDate={finalMaxDate}
        disabledDate={customDisabledDate}
        value={pickerValue as [Dayjs, Dayjs]}
        onChange={(dates) => {
          if (!dates || !dates[0] || !dates[1]) {
            onChange([null, null]);
          } else {
            onChange([dates[0].format(format), dates[1].format(format)]);
          }
        }}
        format={format}
        showTime={showTime}
        placeholder={placeholder}
        style={{ minWidth }}
        allowClear={allowClear}
      />
    </Flex>
  );
};

const StyledRangePicker = styled(RangePicker)`
  height: 32px;

  .${MF_NAME}-picker-input > input {
    height: 40px;
    padding: 4px 8px;
    font-size: 12px;
    font-weight: 500;

    &::placeholder {
      color: #6a696e !important;
    }
  }

  .${MF_NAME}-picker {
    border-color: var(--clr-line-border);
  }

  &.${MF_NAME}-picker-focused, &:hover {
    border-color: var(--clr-ink) !important;
    box-shadow: none;
  }

  .${MF_NAME}-picker-clear {
    top: 50%;
    transform: translateY(-50%);
  }
`;
